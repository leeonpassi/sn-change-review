# Release evidence review

[ServiceNow conflict detection](https://www.servicenow.com/docs/r/it-service-management/change-management/c_ConflictDetection.html) checks schedules. This companion checks whether the proposed build has a rollback rehearsal and a known downstream service before CAB review. Track evidence gaps caught before the meeting.

Map change_request.number, cmdb_ci (display name), backout_plan and a pipeline build ID. Two deterministic LangGraph workers look up synthetic dependency and rehearsal records in parallel. The supervisor routes missing evidence to a human. Copy the returned thread into POST /review/{thread}?decision=escalate or use decision=return. Retry the original example with r42 for the ready path. No change is approved. A nonempty plan does not prove its quality.

Adapted Smart Claims src/agents/graph.py interrupt and SQLite checkpoint lifecycle. Replace the lookup maps with authorized CMDB and release pipeline reads before real use. The single-reviewer demo stores inputs in reviews.db and lacks concurrent reviewer locking.

## Run locally with Python 3.12

Use synthetic data only. Bind to loopback. This prototype has no production identity or access controls and makes no ServiceNow writes. For a sandbox integration deploy behind an authenticated HTTPS endpoint reachable by your instance or MID Server. Use the interactive API at /docs to inspect the schema.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest
python -m uvicorn app:app
```

In another terminal run the example below.

```sh
curl -H "Content-Type: application/json" -d '{"number":"CHG123","cmdb_ci":"pos-api","build":"r43","backout_plan":"Restore r42"}' http://127.0.0.1:8000/review
```
