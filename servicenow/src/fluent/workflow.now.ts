import { Acl, ApplicationMenu, BusinessRule, Record, RestMessage, Role, StringColumn, Table } from '@servicenow/sdk/core'

export const requester = Role({
    name: 'x_lab_cab.requester',
    description: 'Submit Release Evidence requests and read own results',
})

export const x_lab_cab_request = Table({
    name: 'x_lab_cab_request',
    label: 'Release Evidence Request',
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    createAccessControls: false,
    schema: {
        change_number: StringColumn({ label: 'Change number', maxLength: 28, mandatory: true }),
        ci_key: StringColumn({ label: 'Configuration item key', maxLength: 100, mandatory: true }),
        build_ref: StringColumn({ label: 'Build identifier', maxLength: 100, mandatory: true }),
        rollback: StringColumn({ label: 'Backout plan', maxLength: 4000, mandatory: true }),
        stage: StringColumn({ label: 'Processing state', maxLength: 40, readOnly: true, default: 'queued' }),
        outcome: StringColumn({ label: 'Advisory result', maxLength: 8000, readOnly: true }),
        trace_id: StringColumn({ label: 'API trace ID', maxLength: 64, readOnly: true }),
    },
})

Acl({ $id: Now.ID['submit'], type: 'record', table: 'x_lab_cab_request', operation: 'create', roles: [requester] })
Acl({ $id: Now.ID['own'], type: 'record', table: 'x_lab_cab_request', operation: 'read', roles: [requester],
    script: 'answer = current.getValue("sys_created_by") == gs.getUserName();' })
Acl({ $id: Now.ID['no-edit'], type: 'record', table: 'x_lab_cab_request', operation: 'write', script: 'answer = false;' })
Acl({ $id: Now.ID['no-delete'], type: 'record', table: 'x_lab_cab_request', operation: 'delete', script: 'answer = false;' })

const menu = ApplicationMenu({ $id: Now.ID['menu'], title: 'Release Evidence', roles: [requester], active: true })
Record({
    $id: Now.ID['list'], table: 'sys_app_module',
    data: { title: 'Requests', application: menu, link_type: 'LIST', name: 'x_lab_cab_request',
            roles: ['x_lab_cab.requester'], active: true, order: 100 },
})

RestMessage({
    $id: Now.ID['gateway'], name: 'Release Evidence',
    endpoint: 'https://gateway.invalid/review',
    functions: [{ name: 'submit', httpMethod: 'POST', endpoint: 'https://gateway.invalid/review' }],
})

BusinessRule({
    $id: Now.ID['initialize'], name: 'Clear caller-supplied results', table: 'x_lab_cab_request',
    action: ['insert'], when: 'before', active: true, order: 100,
    script: "current.setValue('stage', 'queued'); current.setValue('outcome', ''); current.setValue('trace_id', '');",
})

BusinessRule({
    $id: Now.ID['dispatch'], name: 'Dispatch Release Evidence', table: 'x_lab_cab_request',
    action: ['insert'], when: 'async', active: true, order: 200,
    script: Now.include('../server/dispatch.server.js'),
})
