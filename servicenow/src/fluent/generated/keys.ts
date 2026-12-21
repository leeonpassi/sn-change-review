import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '2f833303e39e440581a8de0149746a40'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: '84d4d79a934146f7892b922c6c248ac0'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '746dd042e1894abd8dcaa7cb8af4e282'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '08c347fb8cd948bc8ec41327265d3093'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '0156dd6f3f574b1ead0c6bf71af8c956'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '7cff85b9c2324bf4a92c5438ed10c3de'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: 'f5e407ddf00e45d5b0fc83beb3e3b664'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '7de275e023924f7f950632adc0056d9a'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'e65d05bafc704e64a83dd79c46551e7c'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '13d5a66f727640dca5b1715c269e66ff'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '8a0cd1d8d79f402084491b67ff50a616'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'fbb7c4810c7442cd850241fb4e8c9f41'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '1934d42c0eb64b0aa03096808122eb02'
                        key: {
                            name: 'x_lab_cab_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19b49b78f2d44f08a75e167fe66dc129'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2271d4a7f30b4acdba37c8d5914ccda4'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '29f7be119d8c45f092e01ff51933a5c9'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d6dff647525456abacbe4d0e697304f'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c4efc71b52f40c0b15ed514cad2f4e5'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'ci_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ca32479d9744f448552126233409ed2'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'change_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3d65abd9a9d04ab485c20970ccea6a59'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'rollback'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '44823f33f36a442aa67624a04bc8d78a'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'build_ref'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '456e35c0b24646e6ab20bdf9824bc55c'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '657631962f9947078c39631b97ca4d56'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'ci_key'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '68145815f5ef490fb024ace6a99b89fe'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6fac8e8e90b0412c84a77422af329680'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'change_number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72f89b5b64fd4b42a6ab254fedd73a9e'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '778618e9a529425c8a5dd7e46641f61f'
                        key: {
                            name: 'x_lab_cab.requester'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7afdae0a4c2c4dbaaa84e4fe7fe38f2e'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a00b367ab8dd4a24b34438c0aff5c6d5'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'build_ref'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'af5ae727f7734c66ad744ea2bd18239e'
                        key: {
                            sys_security_acl: 'e65d05bafc704e64a83dd79c46551e7c'
                            sys_user_role: {
                                id: '778618e9a529425c8a5dd7e46641f61f'
                                key: {
                                    name: 'x_lab_cab.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b995ce294070410e8799b9a5d5b89711'
                        key: {
                            name: 'x_lab_cab_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c690e90e7e9e4b5ca3e783fb2fa60d55'
                        key: {
                            name: 'x_lab_cab_request'
                            element: 'rollback'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'd3e1dab5210940819d96c45b42321728'
                        key: {
                            rest_message: '746dd042e1894abd8dcaa7cb8af4e282'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fccc5a5b9c4648d28d32e84482bc4067'
                        key: {
                            sys_security_acl: 'fbb7c4810c7442cd850241fb4e8c9f41'
                            sys_user_role: {
                                id: '778618e9a529425c8a5dd7e46641f61f'
                                key: {
                                    name: 'x_lab_cab.requester'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
