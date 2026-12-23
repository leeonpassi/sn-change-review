# Change Review Live

Check change readiness against the scheduled window, backout plan and affected service.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-change-review/releases/download/live-v1.0.0/x_snc_wf_change.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Change Review → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Release evidence review

[ServiceNow conflict detection](https://www.servicenow.com/docs/r/it-service-management/change-management/c_ConflictDetection.html) checks schedules. This companion checks whether the proposed build has a rollback rehearsal and a known downstream service before CAB review. Track evidence gaps caught before the meeting.

Adapted the Smart Claims interrupt and checkpoint lifecycle. An independent publisher supplies time-stamped evidence. Two deterministic LangGraph workers check service impact and rollback. Set OLLAMA_URL only for optional plan questions. No path approves or deploys a change.

## Docker deployment

For Docker Compose or macOS Podman Desktop with a running VM, use `./stack.sh up`, `./stack.sh ps` and `./stack.sh down`. The launcher generates missing local credentials once. It preserves the named volume on shutdown.

From a fresh checkout run `python3 bootstrap.py` once, then `docker compose up --build -d --wait`. Open [API docs](http://127.0.0.1:8102/docs). The API uses a named volume and binds to loopback. Follow the [deployment guide](docs/DEPLOY.md) for prerequisites, Podman, testing, rollback and release checks.

**ServiceNow packaging** · [Now SDK scoped application](docs/NOW-SDK.md) for Release Evidence. The app creates a request table, access controls, a navigator module, business rules and an outbound REST message. The Python API runs separately.

## Documentation

[Architecture decisions and diagram](docs/ARCHITECTURE.md) · [ServiceNow integration](docs/SERVICENOW.md) · [OpenAPI](docs/openapi.json) · [Deployment and recovery](docs/OPERATIONS.md)

## Local demonstration

Use Python 3.12 in the repository root. Generate credentials once. Keep .env private. The tests use temporary storage.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v
python bootstrap.py
python serve.py
```

In a second terminal in the same directory use the generated token. The interactive API is at http://127.0.0.1:8000/docs.

```sh
TOKEN=$(grep '^SUBMITTER_TOKEN=' .env | cut -d= -f2-)
curl -sS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: release_001' -d '{"number":"CHG123","cmdb_ci":"pos-api","build":"r42","backout_plan":"Restore r41"}' http://127.0.0.1:8000/review
```

With no evidence the packet pauses. Restart the server if desired, then use the reviewer role.

```sh
REVIEWER=$(grep '^REVIEWER_TOKEN=' .env | cut -d= -f2-)
curl -sS -H "Authorization: Bearer $REVIEWER" -H 'Content-Type: application/json' \
  -d '{"action":"escalate","rationale":"Rehearsal missing","reviewer_reference":"CAB123"}' http://127.0.0.1:8000/review/release_001
curl -sS -H "Authorization: Bearer $REVIEWER" http://127.0.0.1:8000/review/release_001/history
```

To exercise the ready path, publish evidence and repeat the original submission with release_002.

```sh
PUBLISHER=$(grep '^PUBLISHER_TOKEN=' .env | cut -d= -f2-)
curl -sS -H "Authorization: Bearer $PUBLISHER" -H 'Content-Type: application/json' \
  -d '{"ci":"pos-api","build":"r42","service":"Store payments","critical":false,"rehearsal_passed":true,"source_id":"CI-12","observed":"'$(date -u +%FT%TZ)'"}' http://127.0.0.1:8000/evidence
```

## Release scope

Single-node reference application for synthetic data. ServiceNow configuration, Docker execution, production load, identity federation and recovery drills require separate verification. The repository contains no customer records or live credentials.
