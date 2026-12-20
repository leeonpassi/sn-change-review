// Script step in a background Flow Designer action. Configure the named message first.
(function execute(inputs, outputs) {
    var payload = {number: String(inputs.number), cmdb_ci: String(inputs.ci_name),
        build: String(inputs.build), backout_plan: String(inputs.backout_plan || "")};
    var request = new sn_ws.RESTMessageV2("Release evidence", "submit");
    request.setHttpTimeout(55000);
    request.setRequestHeader("Content-Type", "application/json");
    if (!/^[a-zA-Z0-9_-]{8,80}$/.test(String(inputs.operation_id))) throw new Error("Invalid operation ID");
    request.setRequestHeader("Idempotency-Key", String(inputs.operation_id));
    request.setRequestBody(JSON.stringify(payload));
    var response = request.execute();
    outputs.status = Number(response.getStatusCode());
    outputs.trace = response.getHeader("X-Request-ID") || "";
    outputs.result = outputs.status === 200 ? response.getBody() : "";
})(inputs, outputs);
