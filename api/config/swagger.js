
const documentacao = {
    openapi: '3.0.3',
    info: {
        title: 'API de Produtos',
        description: 'Documentação da API de Produtos',
        version: '1.0.0'
    },
    servers: [
        {
            url: 'https://api-nu-seven-11.vercel.app'
        }
    ],
    tags: [
        { name: 'Usuários', description: 'Operações relacionadas aos usuários' },
        { name: 'Categorias', description: 'Operações relacionadas as categorias' },
        { name: 'Subcategorias', description: 'Operações relacionadas as subcategorias' },
        { name: 'Transacoes', description: 'Operações relacionadas as transacoes' },
    ],
    paths: {
        "/usuarios": {
            get: {
                tags: ["Usuários"],
                summary: "Listar todos os usuários",
                security: [
                    {
                        bearerAuth: []
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Usuarios' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Usuários'],
                summary: 'Cadastrar novo usuário',
                description: "Recebe nome, email, senha para cadastrar novo usuário",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário cadastrado com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/usuarios/{id_usuario}": {
            put: {
                tags: ['Usuários'],
                summary: 'Atualizar todos os dados do usuário',
                description: 'Atualiza todos os dados de um usuário existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Usuario" },
                            example: {
                                nome: "Ricardo Santos",
                                email: "ricardo5@sesisp.com",
                                senha: "senhaAtualizada",
                                tipo_acesso: "admin"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Usuário atualizado com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Usuários'],
                summary: 'Remover Usuário',
                description: 'Remove usuário existente pelo ID',
                parameters: [
                    {
                        name: "id_usuario",
                        in: "path",
                        required: true,
                        description: "ID do usuário a ser removido",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Usuário removido com sucesso!"
                    },
                    404: {
                        description: "Usuário não encontrado",
                        content: {
                            "application/json": {
                                example: { message: "Usuário não encontrado" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        "/login": {
            post: {
                tags: ['Usuários'],
                summary: 'Realizar Login',
                description: "Autentica um usuário e retorna seus dados",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Login_Usuario"
                            }
                        }
                    }
                },
                responses: {
                    200: {
                        description: "Login realizado com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Resposta_Login"
                                }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/categorias": {
            get: {
                tags: ["Categorias"],
                summary: "Listar todos as Categorias",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Categorias' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Categorias'],
                summary: 'Cadastrar nova categoria',
                description: "Recebe nome, email, senha para cadastrar nova categoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Categoria"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/categorias/{id_categoria}": {
            put: {
                tags: ['Categorias'],
                summary: 'Atualizar todos os dados da categoria',
                description: 'Atualiza todos os dados de uma categoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser atualizada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Categoria" },
                            example: {
                                nome: "Alimentação",
                                descricao: "Mac Donald's",
                                cor: "#fff",
                                icone: "nomeicone",
                                tipo: "E"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Categoria atualizada com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Categoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Categorias'],
                summary: 'Remover Categoria',
                description: 'Remove categoria existente pelo ID',
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID da categoria a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Categoria removida com sucesso!"
                    },
                    404: {
                        description: "Categoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "Categoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        "/subcategorias": {
            get: {
                tags: ["Subcategorias"],
                summary: "Listar todos as subcategorias",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/ListarSubcategorias' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Subcategorias'],
                summary: 'Cadastrar nova categoria',
                description: "Recebe nome para cadastrar nova Subcategoria",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Subcategoria"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Subcategoria cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/subcategorias/{id_subcategoria}": {
            put: {
                tags: ['Subcategorias'],
                summary: 'Atualizar todos os dados da subcategoria',
                description: 'Atualiza todos os dados de uma subcategoria existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser atualizada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Subcategoria" },
                            example: {
                                nome: "Alimentação",
                                id_categoria: 1
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "subcategoria atualizada com sucesso!"
                    },
                    404: {
                        description: "subcategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "subcategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Subcategorias'],
                summary: 'Remover subcategoria',
                description: 'Remove subcategoria existente pelo ID',
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "subcategoria removida com sucesso!"
                    },
                    404: {
                        description: "subcategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "subcategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        "/transacoes": {
            get: {
                tags: ["Transacoes"],
                summary: "Listar todos as transacoes",
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Transacoes' }
                                }
                            }
                        }
                    }
                }
            },
            post: {
                tags: ['Transacoes'],
                summary: 'Cadastrar nova transacao',
                description: "Recebe nome para cadastrar nova transacao",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Cadastrar_Transacao"
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "Transacao cadastrada com sucesso!"
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }
                }
            }
        },
        "/transacoes/{id_transacao}": {
            put: {
                tags: ['Transacoes'],
                summary: 'Atualizar todos os dados da transação',
                description: 'Atualiza todos os dados de uma transação existente, é necessário enviar todos os campos',
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser atualizada",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Atualizar_Transacao" },
                            example: {
                                descricao: "consulta",
                                data_registro: "06/04/2026",
                                data_vencimento: "16/04/2026",
                                data_pagamento: "20/04/2026",
                                valor: 150,
                                tipo: "E",
                                id_subcategoria: 1,
                                id_categoria: 1
                            }
                        }
                    }
                },
                responses: {
                    201: {
                        description: "subcategoria atualizada com sucesso!"
                    },
                    404: {
                        description: "subcategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "subcategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }

            },
            delete: {
                tags: ['Transacoes'],
                summary: 'Remover transacao',
                description: 'Remove transacao existente pelo ID',
                parameters: [
                    {
                        name: "id_transacao",
                        in: "path",
                        required: true,
                        description: "ID da subcategoria a ser removida",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "subcategoria removida com sucesso!"
                    },
                    404: {
                        description: "subcategoria não encontrada",
                        content: {
                            "application/json": {
                                example: { message: "subcategoria não encontrada" }
                            }
                        }
                    },
                    500: {
                        description: "Erro interno no servidor"
                    }

                }
            },

        },
        "/transacoes/tipo/{tipo}": {
            get: {
                tags: ["Transacoes"],
                summary: "Listar todos os tipos",
                parameters: [
                    {
                        name: "tipo",
                        in: "path",
                        required: true,
                        description: "ID do tipo a ser atualizado",
                        schema: {
                            type: 'string',
                            enum: ["E", "S"],
                            example: 'E'
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Transacoes' }
                                }
                            }
                        }
                    }
                }
            }
        },
        "/transacoes/categoria/{id_categoria}": {
            get: {
                tags: ["Transacoes"],
                summary: "Listar todos as categorias",
                parameters: [
                    {
                        name: "id_categoria",
                        in: "path",
                        required: true,
                        description: "ID do tipo a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Transacoes' }
                                }
                            }
                        }
                    }
                }
            }
        },
        "/transacoes/subcategoria/{id_subcategoria}": {
            get: {
                tags: ["Transacoes"],
                summary: "Listar todos as categorias",
                parameters: [
                    {
                        name: "id_subcategoria",
                        in: "path",
                        required: true,
                        description: "ID do tipo a ser atualizado",
                        schema: {
                            type: 'integer',
                            example: 1
                        }
                    }
                ],
                responses: {
                    200: {
                        description: "Dados obtidos com sucesso!",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: { $ref: '#/components/schemas/Listar_Transacoes' }
                                }
                            }
                        }
                    }
                }
            }
        },
        "/dashboard": {
            "get": {
                "summary": "Obtém todos os dados consolidados do dashboard",
                "description": "Retorna o resumo do mês atual, gastos por categoria, maiores despesas, evolução mensal e as transações mais recentes em uma única chamada.",
                "responses": {
                    "200": {
                        "description": "Dados do dashboard retornados com sucesso.",
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "properties": {
                                        "resumoMesAtual": {
                                            "type": "object",
                                            "properties": {
                                                "entradas": { "type": "number", "example": 5500.00 },
                                                "saidas": { "type": "number", "example": 3200.50 },
                                                "saldo": { "type": "number", "example": 2299.50 }
                                            }
                                        },
                                        "categorias": {
                                            "type": "array",
                                            "items": {
                                                "type": "object",
                                                "properties": {
                                                    "nome": { "type": "string", "example": "Alimentação" },
                                                    "total": { "type": "number", "example": 1250.00 }
                                                }
                                            }
                                        },
                                        "maioresGastos": {
                                            "type": "array",
                                            "items": {
                                                "type": "object",
                                                "properties": {
                                                    "descricao": { "type": "string", "example": "Aluguel" },
                                                    "valor": { "type": "number", "example": 1500.00 },
                                                    "data": { "type": "string", "example": "10/05/2026" }
                                                }
                                            }
                                        },
                                        "evolucaoMensal": {
                                            "type": "array",
                                            "items": {
                                                "type": "object",
                                                "properties": {
                                                    "mes": { "type": "string", "example": "05/2026" },
                                                    "entradas": { "type": "number", "example": 5500.00 },
                                                    "saidas": { "type": "number", "example": 3200.50 }
                                                }
                                            }
                                        },
                                        "ultimasTransacoes": {
                                            "type": "array",
                                            "items": {
                                                "type": "object",
                                                "properties": {
                                                    "descricao": { "type": "string", "example": "Supermercado" },
                                                    "valor": { "type": "number", "example": 180.30 },
                                                    "tipo": { "type": "string", "example": "S", "description": "E para Entrada, S para Saída" },
                                                    "data": { "type": "string", "example": "17/05/2026" }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "500": {
                        "description": "Erro interno do servidor ao processar as consultas do banco.",
                        "content": {
                            "application/json": {
                                "schema": {
                                    "type": "object",
                                    "properties": {
                                        "error": { "type": "string", "example": "An error occurred while executing the query" }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

    },
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Insira o token JWT obtido no login'
            }
        },
        schemas: {
            Listar_Usuarios: {
                type: 'object',
                properties: {
                    id: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo@email.com" },
                    senha: { type: "string", example: "senha123" },
                    tipo_acesso: { type: "string", example: "admin" }
                }
            },
            Cadastrar_Usuario: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Ricardo" },
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "admin" }
                }
            },
            Atualizar_Usuario: {
                type: 'object',
                required: ["nome", "email", "senha"],
                properties: {
                    nome: { type: "string", example: "Nina" },
                    email: { type: "string", example: "nina@email.com" },
                    senha: { type: "string", example: "Senha123" },
                    tipo_acesso: { type: "string", example: "admin" }
                }
            },
            Login_Usuario: {
                type: 'object',
                required: ['email', 'senha'],
                properties: {
                    email: { type: "string", example: "ricardo2@email.com" },
                    senha: { type: "string", example: "Senha123" }
                }
            },
            Listar_Categorias: {
                type: 'object',
                properties: {
                    id_categoria: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Alimentação" },
                    descricao: { type: "string", example: "Mac Donald's" },
                    cor: { type: "string", example: "#fff" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" },

                }
            },
            Cadastrar_Categoria: {
                type: 'object',
                properties: {
                    nome: { type: "string", example: "Alimentação" },
                    descricao: { type: "string", example: "Mac Donald's" },
                    cor: { type: "string", example: "#fff" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" },
                }
            },
            Atualizar_Categoria: {
                type: 'object',
                required: ["nome", "descricao", "cor", "icone", "tipo"],
                properties: {
                    nome: { type: "string", example: "Alimentação" },
                    descricao: { type: "string", example: "Mac Donald's" },
                    cor: { type: "string", example: "#fff" },
                    icone: { type: "string", example: "nomeicone" },
                    tipo: { type: "string", example: "E" },
                }
            },
            Listar_Subcategorias: {
                type: 'object',
                properties: {
                    id_subcategoria: { type: "integer", example: 1 },
                    nome: { type: "string", example: "Lazer" },
                    nome_categoria: { type: "string", example: "Alimentacao" }
                }
            },
            Cadastrar_Subcategoria: {


                type: 'object',
                properties: {
                    nome: { type: "string", example: "Lazer" },
                    id_categoria: { type: "integer", example: 1 }
                }
            },
            Atualizar_Subcategoria: {
                type: 'object',
                required: ["nome"],
                properties: {
                    nome: { type: "string", example: "Lazer" },
                    id_categoria: { type: "integer", example: 1 }
                }
            },
            Listar_Transacoes: {
                type: 'object',
                properties: {
                    id_transacao: { type: "integer", example: 1 },
                    descricao: { type: "string", example: "consulta" },
                    data_registro: { type: "string", example: "06/04/2026" },
                    data_vencimento: { type: "string", example: "16/04/2026" },
                    data_pagamento: { type: "string", example: "20/04/2026" },
                    valor: { type: "number", example: 150.00 },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    nome_subcategoria: { type: "string", example: "Lazer" },
                    nome_categoria: { type: "string", example: "Alimentacao" }
                }
            },
            Cadastrar_Transacao: {
                type: 'object',
                properties: {
                    descricao: { type: "string", example: "consulta" },
                    data_registro: { type: "string", example: "2026-04-06" },
                    data_vencimento: { type: "string", example: "2026-04-16" },
                    data_pagamento: { type: "string", example: "2026-04-20" },
                    valor: { type: "number", example: 150.00 },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    id_subcategoria: { type: "integer", example: 1 },
                    id_categoria: { type: "integer", example: 1 },
                    id_usuario: { type: "integer", example: 1 }
                }
            },
            Atualizar_Transacao: {
                type: 'object',
                properties: {
                    descricao: { type: "string", example: "consulta" },
                    data_registro: { type: "string", example: "06/04/2026" },
                    data_vencimento: { type: "string", example: "16/04/2026" },
                    data_pagamento: { type: "string", example: "20/04/2026" },
                    valor: { type: 'number', example: 150 },
                    tipo: { type: "string", enum: ["E", "S"], example: "E" },
                    id_subcategoria: { type: "integer", example: 1 },
                    id_categoria: { type: "integer", example: 1 }
                }
            },
        }
    }
}
export default documentacao