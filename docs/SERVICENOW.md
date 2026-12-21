> For the native request workflow use the [Now SDK guide](NOW-SDK.md). This page covers an optional Flow Designer alternative. Reuse the packaged REST message if installed. Avoid duplicate triggers.

# ServiceNow integration guide

## Configure in a sandbox

1. Deploy the API behind an authenticated HTTPS address reachable from the instance or a configured MID Server. The instance cannot use your laptop's loopback address.
2. Create an outbound REST Message named **Release evidence** with a method named **submit** using POST against the service base URL plus **/review**. Configure a trusted gateway to map the authenticated integration identity to the **submitter** bearer token. Strip caller-supplied authorization at that boundary. Never embed keys in scripts.
3. Create a background Flow Designer action with a Script step. Copy [action.js](../servicenow/action.js) and declare the inputs below using strings unless specified. Require the inputs before execution. Define outputs status (integer), trace (string) and result (string). Keep execution details restricted.
4. Branch on HTTP status before parsing result. An empty result or transport exception must go to the manual exception path. Preserve the trace for support. Treat response strings as untrusted data. The sample has no record writes.

## Input mapping and acceptance

Trigger when a change moves into readiness assessment. Map change_request.number, a stable CI identifier into ci_name, the build identifier from the delivery pipeline and backout_plan. Supply an operation_id for this assessment version. Use the same CI representation in POST /evidence. Restrict that second integration to the independent publisher.

When pending is true, route the reasons and thread to a CAB reviewer. A separate reviewer-authorized action can POST a decision to /review/{thread}. Map reviewer_reference from a trusted identity or task record. Read status with GET /review/{thread} after a timeout. Keep the final approval gate in Change Management. Test stale evidence and a duplicate reviewer submission.

## Change control

Validate the named message and action against synthetic records in subproduction. Verify that the least-privileged integration identity cannot invoke unrelated protected routes. Review timeout behavior, access logs and data retention. Disable the flow trigger to roll back. Reconcile in-flight records before removing the integration credential.

The adapter uses the [ServiceNow RESTMessageV2 API](https://www.servicenow.com/docs/r/api-reference/server-api-reference/c_RESTMessageV2API.html). The JavaScript is a deployment template. Instance configuration, scope permissions and connectivity must be verified separately.
