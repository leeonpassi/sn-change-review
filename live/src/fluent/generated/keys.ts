import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'e8d837332fef4417a0b814afa879cd3e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b9edf6567ffb49358b6273ab4b14bd4f'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '4c07893803e6451a9c78982b6a26c5b3'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '6fec022d28024890bcb4ad489a120189'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: 'bdd8dbcd0a174b79a316d36112ce6e8e'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'dba983419aae41ef96ea2d5dfa9dc3ed'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '8dc191bb6110401e9d9459b12800c0a4'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '9325dd46d1f44229a06952983bcc1f6c'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '5073bb113f0a4f2cbd11e779d5b9b6e7'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '2370fe502ed74a648a40d5805ef901a5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '665422d232834a7491dae0b55aebc25c'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'b95646e5fa6d42938138754518d261d0'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '1a8e697c90db40d6a3c392672177d614'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '09e5e389689e4d9fb935a0833d7dd025'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f3b030588864be5ab93e5f0ee545221'
                        key: {
                            sys_security_acl: 'b95646e5fa6d42938138754518d261d0'
                            sys_user_role: {
                                id: 'bc9186bb394341d0b222ca2f9b65d2da'
                                key: {
                                    name: 'x_snc_wf_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1c6197ff4ccf4b00b05882ff52c414db'
                        key: {
                            name: 'x_snc_wf_change_case'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '29d4c1e71d12456abb81b1ed5df17bed'
                        key: {
                            name: 'x_snc_wf_change_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ef7c61dadfd4b49ac5488017cdcd0d4'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '419de20cf8ac4bb6bdaa6d7c1733062c'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46e4bd9c45a3479a88aba7b5327e9879'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '54fc71b09219412cb71bb265b35d9f40'
                        key: {
                            sys_security_acl: 'dba983419aae41ef96ea2d5dfa9dc3ed'
                            sys_user_role: {
                                id: 'bc9186bb394341d0b222ca2f9b65d2da'
                                key: {
                                    name: 'x_snc_wf_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '592d13822adb4d4f9be27b9884ee779a'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '687884735f9f468ab122d82f21f85777'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '7766586d997b4d62ac087a26a8ea7b96'
                        key: {
                            name: 'x_snc_wf_change/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9dccb8fd88bd4f58994c3cea4b73f9bb'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a9e9dbccd16543f49090e4d1c05b3a8d'
                        key: {
                            sys_security_acl: '2370fe502ed74a648a40d5805ef901a5'
                            sys_user_role: {
                                id: 'bc9186bb394341d0b222ca2f9b65d2da'
                                key: {
                                    name: 'x_snc_wf_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'aa01015d674e490b8ad2d7bf761432dd'
                        key: {
                            endpoint: 'x_snc_wf_change_live.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3c3eb2d79a44622b4cfde9a6f08dd20'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b4d62407bdab490698d33d6d638c6328'
                        key: {
                            name: 'x_snc_wf_change/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'bc9186bb394341d0b222ca2f9b65d2da'
                        key: {
                            name: 'x_snc_wf_change.operator'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd21da45032a843e5ac8410610f8f14b1'
                        key: {
                            application_file: 'aa01015d674e490b8ad2d7bf761432dd'
                            source_artifact: '29d4c1e71d12456abb81b1ed5df17bed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4344c15bc7b45059636205d0983f00d'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd813292417154836bc069547028d04e6'
                        key: {
                            application_file: '7766586d997b4d62ac087a26a8ea7b96'
                            source_artifact: '29d4c1e71d12456abb81b1ed5df17bed'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'df164fd6028943c29321414cf9af5064'
                        key: {
                            application_file: 'b4d62407bdab490698d33d6d638c6328'
                            source_artifact: '29d4c1e71d12456abb81b1ed5df17bed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e52333b6ee214d388ede9f47035c3dfa'
                        key: {
                            name: 'x_snc_wf_change_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e657cc875efd463085483fc532aef82d'
                        key: {
                            name: 'x_snc_wf_change_case'
                        }
                    },
                ]
            }
        }
    }
}
