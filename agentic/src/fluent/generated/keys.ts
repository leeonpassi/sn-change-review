import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    aa263110d96c5f3a82e81dc19f757cd5: {
                        table: 'sn_aia_usecase'
                        id: 'aa263110d96c5f3a82e81dc19f757cd5'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '2e53e864a13545ad968546cc5c751c1d'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '8fa98b858168494a848e87e25046c853'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'f1b3799400704854b2ad1047bfbfd93f'
                    }
                    cee4f09c56cc543cbbfea20c25fbd6e4: {
                        table: 'sn_aia_agent'
                        id: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '90f5993231e140f19af2a1c0232c1490'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'e05e6d018e434a1a9c1421ddf09bbfc8'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '5a3015c506f14131883de2018e4acbca'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: 'd1ef857ed1554ee68b56d0b4bcd52681'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'cfba55bd2bd54f91828bb77780a57268'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: 'b93e4117e6f34d1a81d87480d345eb71'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '1f8bb5b7eb004bcb8cc7f29af2191ae8'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '08ab07afa4a84a58bd06a3d1e9ef93b0'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '80a35bd50ae94fb1a15024d0d6dd8ad0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '52bd6db28ea447778efda722f5e0bfff'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: 'b1dfb712744e451ebdbb16b3ae2ebbba'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: 'fcaceff059a64abeb18c9e129cb17c4a'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '3100e38dffee4ed78196e4ba9a32523f'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'fa25118081fa462fbda1c23e7dd7bb9c'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '0181c5d012074f58ac9b4cbb06e5150d'
                        key: {
                            application_file: 'd9aa8ab8fe5d47158ab2fbe128a89c93'
                            source_artifact: '4aa3a41913f641c6ac1b5a938ae82df3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '106a6db54f1942378c762d4d02c39c67'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '1c82a46bab21491d81293f0466f91d3a'
                        key: {
                            name: 'x_snc_ai_change_case'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '26177aa78f2646c0b209e51304103103'
                        key: {
                            name: 'x_snc_ai_change/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2bdce7d2b34f479db3dcf6ec293f9b0a'
                        key: {
                            sys_security_acl: 'b1dfb712744e451ebdbb16b3ae2ebbba'
                            sys_user_role: {
                                id: '3cc3621294f8476ea0cc81230d76d11e'
                                key: {
                                    name: 'x_snc_ai_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2bf3d0ce87f240f381ae5bb9c036fc2a'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: '3c0076872a29490aa9a1ab4c1771b786'
                        key: {
                            agent: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '3cc3621294f8476ea0cc81230d76d11e'
                        key: {
                            name: 'x_snc_ai_change.operator'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '4aa3a41913f641c6ac1b5a938ae82df3'
                        key: {
                            name: 'x_snc_ai_change_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53c05ecb33aa4a1787c9575eeb927900'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5d74ef5b6ee2448b94195da4b50c62d6'
                        key: {
                            name: 'x_snc_ai_change_case'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '611e40b9bd674c649677a45a42a0a59a'
                        key: {
                            agent: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                            tool: 'ece2e8cde8a340a9af70310ed20c3592'
                            name: 'x_snc_ai_change_inspect'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '649fd93a78a54bc4b51d14a4f295ee13'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '6c3d7113716f4dacbe97281a8d7b0bd1'
                        key: {
                            name: 'x_snc_ai_change/bundle'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '702d123489a442ea8149502b6e25ce46'
                        key: {
                            agent: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '70d039a6d0cf48278835a269c59bb2a1'
                        key: {
                            sys_security_acl: '80a35bd50ae94fb1a15024d0d6dd8ad0'
                            sys_user_role: {
                                id: '3cc3621294f8476ea0cc81230d76d11e'
                                key: {
                                    name: 'x_snc_ai_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7547676b4d624ff49fcee93ebebb6b20'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7d04968021b94c74b269052c3ddd9fb1'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '7d0812106b7a4b31b2ef29787955e169'
                        key: {
                            agent: 'aa263110d96c5f3a82e81dc19f757cd5'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '81f65766b06647bd83f9ba1f546a4d67'
                        key: {
                            name: 'Change Review specialists'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: '860a0f8199344fa79fbd1e7f6ad9f89b'
                        key: {
                            name: 'x_snc_ai_change_brief'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '9a665c34da00418cab902df28348d781'
                        key: {
                            application_file: '26177aa78f2646c0b209e51304103103'
                            source_artifact: '4aa3a41913f641c6ac1b5a938ae82df3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5eb1a3a588f4b969f4fa88e7a8d495c'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: 'bd5011e9e9ae4c29a2522d1833b12add'
                        key: {
                            usecase_configuration: 'aa263110d96c5f3a82e81dc19f757cd5'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'bf76b7ec123345f59b3924f9c6333b04'
                        key: {
                            application_file: '6c3d7113716f4dacbe97281a8d7b0bd1'
                            source_artifact: '4aa3a41913f641c6ac1b5a938ae82df3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c368f4855d7a42509bcd9dc2c055ea31'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'c89953f10df24a93890232e083ea5bc6'
                        key: {
                            agent: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                            tool: '860a0f8199344fa79fbd1e7f6ad9f89b'
                            name: 'x_snc_ai_change_brief'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'cd471705d352484ca7514bcee155b362'
                        key: {
                            agent: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                            team: {
                                id: '81f65766b06647bd83f9ba1f546a4d67'
                                key: {
                                    name: 'Change Review specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'ce7d868f014340c8a483763f962b857f'
                        key: {
                            target_id: 'cee4f09c56cc543cbbfea20c25fbd6e4'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfa05ce2f2814e5a937431113e9805d4'
                        key: {
                            sys_security_acl: 'd1ef857ed1554ee68b56d0b4bcd52681'
                            sys_user_role: {
                                id: '3cc3621294f8476ea0cc81230d76d11e'
                                key: {
                                    name: 'x_snc_ai_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'd95caf55c75a4475a1a74dfe5cc79b80'
                        key: {
                            target_id: 'aa263110d96c5f3a82e81dc19f757cd5'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'd9aa8ab8fe5d47158ab2fbe128a89c93'
                        key: {
                            endpoint: 'x_snc_ai_change_assist.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e9ab5eaea41f4b7c8ef34ef021d98171'
                        key: {
                            sys_security_acl: '2e53e864a13545ad968546cc5c751c1d'
                            sys_user_role: {
                                id: '3cc3621294f8476ea0cc81230d76d11e'
                                key: {
                                    name: 'x_snc_ai_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'ece2e8cde8a340a9af70310ed20c3592'
                        key: {
                            name: 'x_snc_ai_change_inspect'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f549bb5fc40b47c6b1c0658a69880ad8'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f9f0aaf9272a475abce35120bc1114a6'
                        key: {
                            sys_security_acl: 'cfba55bd2bd54f91828bb77780a57268'
                            sys_user_role: {
                                id: '3cc3621294f8476ea0cc81230d76d11e'
                                key: {
                                    name: 'x_snc_ai_change.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc6a29c257a0414c895280f710844c74'
                        key: {
                            name: 'x_snc_ai_change_case'
                            element: 'subject'
                        }
                    },
                ]
            }
        }
    }
}
