"""Evidence is submitted independently of the change requester."""

from datetime import datetime, timezone

from fastapi import HTTPException
from pydantic import AwareDatetime, BaseModel, Field

from runtime import transaction


class Evidence(BaseModel):
    ci: str = Field(min_length=1, max_length=100)
    build: str = Field(min_length=1, max_length=100)
    service: str = Field(min_length=1, max_length=150)
    critical: bool
    rehearsal_passed: bool
    source_id: str = Field(pattern=r"^[a-zA-Z0-9._-]{3,100}$")
    observed: AwareDatetime


def publish(item: Evidence):
    ts = item.observed.timestamp()
    if ts > datetime.now(timezone.utc).timestamp():
        raise HTTPException(422, "Future evidence")
    with transaction() as db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS evidence(ci TEXT,build TEXT,ts REAL,body TEXT,PRIMARY KEY(ci,build,ts))"
        )
        old = db.execute(
            "SELECT ts,body FROM evidence WHERE ci=? AND build=? ORDER BY ts DESC LIMIT 1",
            (item.ci, item.build),
        ).fetchone()
        if old and old["ts"] >= ts:
            if old["body"] == item.model_dump_json():
                return item
            raise HTTPException(409, "Evidence must advance time")
        db.execute(
            "INSERT INTO evidence VALUES(?,?,?,?)",
            (item.ci, item.build, ts, item.model_dump_json()),
        )
    return item


def lookup(change):
    with transaction() as db:
        db.execute(
            "CREATE TABLE IF NOT EXISTS evidence(ci TEXT,build TEXT,ts REAL,body TEXT,PRIMARY KEY(ci,build,ts))"
        )
        row = db.execute(
            "SELECT body FROM evidence WHERE ci=? AND build=? ORDER BY ts DESC LIMIT 1",
            (change["cmdb_ci"], change["build"]),
        ).fetchone()
    return (
        Evidence.model_validate_json(row["body"]).model_dump(mode="json") if row else {}
    )
