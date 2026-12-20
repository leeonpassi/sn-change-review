# Architecture decision record · Release evidence review

**Question.** Can a CAB coordinator distinguish missing evidence from a verified release rehearsal and preserve the original evidence during human review?

```mermaid
flowchart TD
    P[Independent evidence publisher] --> E[(Evidence versions)]
    S[Change submitter] --> J[Bind operation ID and read one snapshot]
    E --> J
    J --> I[Impact worker]
    J --> R[Rollback worker]
    I --> A[Join and evaluate policy]
    R --> A
    A -. optional questions .-> M[Local model]
    A --> D{Any exception?}
    D -->|No| C[Ready for CAB]
    D -->|Yes| H[(Durable interrupt)]
    H --> V[Human reviewer]
    V --> T[Return or escalate]
```

## Policy and data ownership

The publisher owns CI and build evidence. A source ID links to a deployment or rehearsal record. Observations must advance time per CI/build pair. An exact duplicate of the latest observation is safe. Future and conflicting older observations fail. Prefer stable CI identifiers. A renamed CI or inconsistent display value can cause an evidence miss.

The requester provides the proposed build and plan. Both deterministic LangGraph workers inspect the same snapshot, avoiding an inconsistent join across a changing release. Impact checks service identity. Rollback requires a passing rehearsal and nonblank plan. Unknown service, a critical flag, age over 24 hours or missing rollback evidence each independently require review. A model may suggest questions about the plan. Its output never controls the branch. The workflow does not verify the correctness of the plan.

## Durable state machine

1. POST /review binds the operation ID to one submitted change and the then-current evidence. The original evidence remains attached even after newer evidence arrives.
2. A clean packet reaches ready for CAB. An exception records reasons and pauses at a LangGraph interrupt. The approval authority remains in ServiceNow.
3. A reviewer can return or escalate with a rationale and reference. GET history exposes checkpoint timestamps, pending nodes, reasons and recorded decisions. The reference is caller-asserted. A trusted upstream reviewer identity is required for attribution.
4. A repeated submission reads the checkpoint. A different change under that ID conflicts. Re-evaluate with a new ID after remediation. A second decision on a completed workflow conflicts.

SQLite holds evidence in service.db and graph state in reviews.db. Evidence reads and checkpoints span two databases. A crash before the first durable checkpoint can require a new snapshot. A process lock serializes all submissions and decisions including model waits. This protects one process at the cost of head-of-line blocking. Status reads can observe intermediate state. Disable advisory inference if review latency is excessive.

## Scale and validation

A two-client restart test reopens the checkpoint database and races two decisions. Exactly one succeeds. This does not establish multi-host safety. For scale, partition a durable queue by thread, enforce a database revision check on each transition, move advisory calls outside the critical section and add a transactional outbox before publishing outcomes. Monitor review age, stale evidence rate and repeated returns. Set checkpoint retention explicitly before using customer data.
