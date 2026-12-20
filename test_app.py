import unittest
from tempfile import TemporaryDirectory
from contextlib import chdir
from fastapi.testclient import TestClient
from app import app


class TestReview(unittest.TestCase):
    def test_restart(self):
        data = dict(number="CHG1", cmdb_ci="pos-api", build="r43", backout_plan="restore r42")
        with TemporaryDirectory() as tmp, chdir(tmp):
            with TestClient(app) as client:
                packet = client.post("/review", json=data).json()
                self.assertTrue(packet["pending"])
            with TestClient(app) as client:
                url = "/review/" + packet["thread"] + "?decision=escalate"
                self.assertEqual(client.post(url).json()["disposition"], "escalate")
                self.assertEqual(client.post(url).status_code, 409)
                data["build"] = "r42"
                self.assertFalse(client.post("/review", json=data).json()["pending"])
