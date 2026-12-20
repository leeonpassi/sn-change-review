from contextlib import asynccontextmanager
from typing import TypedDict, Literal
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command, interrupt
from pydantic import BaseModel, Field


class Change(BaseModel):
    number: str = Field(pattern="^CHG[0-9]+$")
    cmdb_ci: str
    build: str
    backout_plan: str


class State(TypedDict):
    change: dict
    evidence: str
    impact: str
    disposition: str


# Synthetic CI dependency and deployment rehearsal tools.
DEPENDENCIES = {"pos-api": "Store payments", "catalog": "Product search"}
REHEARSED = {("pos-api", "r42"), ("catalog", "r17")}


def impact_agent(state):
    return {"impact": DEPENDENCIES.get(state["change"]["cmdb_ci"], "unknown")}


def rollback_agent(state):
    c = state["change"]
    verified = (c["cmdb_ci"], c["build"]) in REHEARSED and c["backout_plan"].strip()
    return {"evidence": "matched" if verified else "missing"}


def supervisor(state):
    if state["impact"] == "unknown" or state["evidence"] != "matched":
        return "review"
    return "ready"


def review(state):
    decision = interrupt({"packet": state, "options": ["return", "escalate"]})
    return {"disposition": decision}


def compile_graph(saver):
    graph = StateGraph(State)
    graph.add_node("impact", impact_agent)
    graph.add_node("rollback", rollback_agent)
    graph.add_node("review", review)
    graph.add_node("ready", lambda s: {"disposition": "ready for CAB"})
    for name in ["impact", "rollback"]:
        graph.add_edge(START, name)
    graph.add_node("join", lambda s: {})
    graph.add_edge(["impact", "rollback"], "join")
    graph.add_conditional_edges("join", supervisor, ["review", "ready"])
    for name in ["review", "ready"]:
        graph.add_edge(name, END)
    return graph.compile(checkpointer=saver)


@asynccontextmanager
async def lifespan(app):
    with SqliteSaver.from_conn_string("reviews.db") as saver:
        app.state.graph = compile_graph(saver)
        yield


app = FastAPI(title="Release evidence review", lifespan=lifespan)


def run(thread, payload):
    config = {"configurable": {"thread_id": thread}}
    graph = app.state.graph
    if isinstance(payload, Command) and not graph.get_state(config).next:
        raise HTTPException(409, "No pending review")
    graph.invoke(payload, config)
    snapshot = graph.get_state(config)
    return dict(thread=thread, pending=bool(snapshot.next), **snapshot.values)


@app.post("/review")
def start(change: Change):
    return run(uuid4().hex, {"change": change.model_dump()})


@app.post("/review/{thread}")
def resume(thread: str, decision: Literal["return", "escalate"]):
    return run(thread, Command(resume=decision))
