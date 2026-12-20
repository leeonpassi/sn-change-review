import json
import os
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from unittest.mock import patch

from fastapi.testclient import TestClient

import app


def headers(role):
    return {"Authorization": "Bearer " + role * 24, "Idempotency-Key": "request_001"}


class Contract(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        keys = {
            r: r * 24
            for r in (
                "ops",
                "field",
                "publisher",
                "reviewer",
                "submitter",
                "engineering",
                "monitor",
            )
        }
        self.enterContext(
            patch.dict(
                os.environ,
                DATA_DIR=tmp.name,
                ACCESS_KEYS=json.dumps(keys),
                OLLAMA_URL="",
                ALLOW_CLOUD="yes",
            )
        )
        self.client = self.enterContext(TestClient(app.app))

    def test_monitor(self):
        self.assertEqual(self.client.get("/health").status_code, 200)
        self.assertEqual(self.client.get("/metrics").status_code, 403)
        self.assertIn(
            "workflow_seconds",
            self.client.get("/metrics", headers=headers("monitor")).text,
        )

    change = dict(
        number="CHG1", cmdb_ci="pos-api", build="r42", backout_plan="restore previous"
    )
    decision = dict(
        action="escalate", rationale="Unknown dependency", reviewer_reference="CAB123"
    )
    url = "/review/request_001"

    def publish(self, hours=1, critical=False):
        from datetime import datetime, timedelta, timezone

        return self.client.post(
            "/evidence",
            headers=headers("publisher"),
            json=dict(
                ci="pos-api",
                build="r42",
                service="Store payments",
                critical=critical,
                rehearsal_passed=True,
                observed=(
                    datetime.now(timezone.utc) - timedelta(hours=hours)
                ).isoformat(),
                source_id="CI-12",
            ),
        )

    def start(self):
        return self.client.post(
            "/review", headers=headers("submitter"), json=self.change
        ).json()

    def test_ready(self):
        self.assertEqual(self.publish().status_code, 200)
        self.assertEqual(self.publish(2).status_code, 409)
        self.assertEqual(self.start()["disposition"], "ready for CAB")
        self.assertFalse(self.start()["pending"])

    def test_stale(self):
        self.publish(25, True)
        self.assertEqual(
            self.start()["reasons"], ["critical service", "stale evidence"]
        )

    def test_restart_and_race(self):
        self.assertTrue(self.start()["pending"])
        with TestClient(app.app) as second:
            self.assertEqual(
                second.post(
                    self.url, json=self.decision, headers=headers("submitter")
                ).status_code,
                403,
            )
            with ThreadPoolExecutor(2) as pool:
                statuses = list(
                    pool.map(
                        lambda _: (
                            second.post(
                                self.url,
                                json=self.decision,
                                headers=headers("reviewer"),
                            ).status_code
                        ),
                        range(2),
                    )
                )
            self.assertEqual(sorted(statuses), [200, 409])
            self.assertEqual(
                second.get(self.url + "/history", headers=headers("reviewer")).json()[
                    0
                ]["decision"],
                self.decision,
            )
