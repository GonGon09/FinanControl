import { Router } from "express";
import { BD } from "../../db.js";
import bcrypt from 'bcrypt'
import { autenticarToken } from "../middlewares/autenticacao.js";
const router = Router();





//Criando o endpoint para listar todos os transacoes
router.get('/transacoes', async (req, res) => {
    try {
        //cria uma variavel para enviar o comando sql
        const query = `SELECT t.id_transacao, t.valor, t.descricao, to_char(t.data_registro, 'DD/MM/YYYY') AS data_registro,
         to_char(t.data_vencimento, 'DD/MM/YYYY') AS vencimento,
         to_char(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
         t.tipo,
         c.nome as nome_categoria,
         s.nome as nome_subcategoria
         From transacoes t
         left join categorias as c on t.id_categoria = c.id_categoria
         left join subcategorias s on t.id_subcategoria = s.id_subcategoria`

        //cria uma variavel para receber o retorno do sql
        const transacoes = await BD.query(query);

        //retorno para a pagina, o json com os dados 
        //buscados do sql
        return res.status(200).json(transacoes.rows);//200 ok
    } catch (error) {
        console.error('Erro ao listar usuários', error.message);
        return res.status(500).json({ error: 'Erro ao listar transacoes' })
    }
})




router.post('/transacoes', async (req, res) => {

    const {
        descricao,
        data_registro,
        data_vencimento,
        data_pagamento,
        valor,
        tipo,
        id_subcategoria,
        id_categoria,
        id_usuario
    } = req.body;

    try {

        const comando = `
            INSERT INTO transacoes
            (
                descricao,
                data_registro,
                data_vencimento,
                data_pagamento,
                valor,
                tipo,
                id_subcategoria,
                id_categoria,
                id_usuario
            )
            VALUES
            ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        `;

        const valores = [
            descricao,
            data_registro,
            data_vencimento,
            data_pagamento,
            valor,
            tipo,
            id_subcategoria,
            id_categoria,
            id_usuario
        ];

        await BD.query(comando, valores);

        console.log(comando, valores);

        return res.status(201).json({
            message: "Transação cadastrada."
        });

    } catch (error) {
        console.error('Erro ao cadastrar transação', error.message);

        return res.status(500).json({
            error: error.message
        });
    }
});





router.put('/transacoes/:id_transacao', async (req, res) => {
    // Id recebido via parametro
    const { id_transacao } = req.params;

    // Dados do transacao recebido via Corpo da página
    const { descricao, data_registro, data_vencimento, data_pagamento, valor, tipo, id_subcategoria, id_categoria } = req.body;
    try {
        // Atualiza todos os campos da tabela(PUT Substituição completa)
        const comando = `UPDATE transacoes SET descricao = $1, data_registro = $2, data_vencimento =$3, data_pagamento = $4, tipo = $5, valor = $6, 
        id_subcategoria = $7, id_categoria = $8 WHERE id_transacao = $9`;
        const valores = [descricao, data_registro, data_vencimento, data_pagamento, tipo, valor, id_subcategoria, id_categoria, id_transacao];
        await BD.query(comando, valores);

        return res.status(200).json('transacao foi atualizado!');
    } catch (error) {
        console.error('Erro ao atualizar usuários', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar transacoes' })
    }
})





router.delete('/transacoes/:id_transacao', async (req, res) => {
    const { id_transacao } = req.params;
    try {
        //Executa o comando de delete
        // const comando = `DELETE FROM transacoes WHERE id_transacao = $1`
        const comando = `delete from transacoes WHERE id_transacao = $1 `
        await BD.query(comando, [id_transacao])
        return res.status(200).json({ message: "transacao removido com sucesso" })
    } catch (error) {
        console.error('Erro ao atualizar transacao', error.message)
        return res.status(500).json({ message: "Erro interno so servidor" + error.message })
    }
})





router.get('/transacoes/tipo/:tipo', async (req, res) => {
    const { tipo } = req.params;

    try {
        if (tipo !== 'E' && tipo !== 'S') {
            return res.status(400).json({ message: 'Tipo inválido. Use E para entrada e S para saída' })
        }

        const query = `SELECT t.id_transacao, t.valor, t.descricao, to_char(t.data_registro, 'DD/MM/YYYY') AS data_registro,
         to_char(t.data_vencimento, 'DD/MM/YYYY') AS vencimento,
         to_char(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
         t.tipo,
         c.nome as nome_categoria,
         s.nome as nome_subcategoria
         From transacoes t
         left join categorias as c on t.id_categoria = c.id_categoria
         left join subcategorias s on t.id_subcategoria = s.id_subcategoria
         where t.tipo = $1
         order by t.data_registro DESC`

        //cria uma variavel para receber o retorno do sql
        const transacoes = await BD.query(query, [tipo]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao listar tipo', error.message)
        return res.status(500).json({ message: "Erro interno so servidor" + error.message })
    }
})





router.get('/transacoes/categoria/:id_categoria', async (req, res) => {
    const { id_categoria } = req.params;

    try {

        const query = `SELECT t.id_transacao, t.valor, t.descricao, to_char(t.data_registro, 'DD/MM/YYYY') AS data_registro,
         to_char(t.data_vencimento, 'DD/MM/YYYY') AS vencimento,
         to_char(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
         t.tipo,
         c.nome as nome_categoria,
         s.nome as nome_subcategoria
         From transacoes t
         left join categorias as c on t.id_categoria = c.id_categoria
         left join subcategorias s on t.id_subcategoria = s.id_subcategoria
         where t.id_categoria = $1
         order by t.data_registro DESC`

        //cria uma variavel para receber o retorno do sql
        const transacoes = await BD.query(query, [id_categoria]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao listar tipo', error.message)
        return res.status(500).json({ message: "Erro interno so servidor" + error.message })
    }
})





router.get('/transacoes/subcategoria/:id_subcategoria', async (req, res) => {
    const { id_subcategoria } = req.params;

    try {

        const query = `SELECT t.id_transacao, t.valor, t.descricao, to_char(t.data_registro, 'DD/MM/YYYY') AS data_registro,
         to_char(t.data_vencimento, 'DD/MM/YYYY') AS vencimento,
         to_char(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
         t.tipo,
         c.nome as nome_categoria,
         s.nome as nome_subcategoria
         From transacoes t
         left join categorias as c on t.id_categoria = c.id_categoria
         left join subcategorias s on t.id_subcategoria = s.id_subcategoria
         where t.id_subcategoria = $1
         order by t.data_registro DESC`

        //cria uma variavel para receber o retorno do sql
        const transacoes = await BD.query(query, [id_subcategoria]);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao listar tipo', error.message)
        return res.status(500).json({ message: "Erro interno so servidor" + error.message })
    }
})

router.post('/transacoes/agendar', autenticarToken, async (req, res) => {
    const { valor, descricao, data_vencimento, data_pagamento, tipo, id_subcategoria, id_categoria } = req.body

    const id_usuario = req.usuario.id_usuario

    try {
        const consulta = `
            select id_transacao from transacoes where data_vencimento = to_date ($1, 'DD/MM/YYYY)
            AND id_categoria = $2
            AND id_usuario = $3`

        const conflito = await BD.query(consulta, [data_vencimento, id_categoria, id_usuario])

        if(conflito.rows.lenght > 0){
            return res.status(409).json({
                message: 'Já existe um agendamento nessa categoria'
            })
        }

        const comando = `insert into transacoes (valor, descricao, data_vencimento, data_pagamento, tipo, id_subcategoria,
        id_categoria, id_usuario) values($1, $2, $3, $4, $5, $6, $7, $8)`

        const valores = [valor, descricao, data_vencimento, data_pagamento, tipo, id_subcategoria,
        id_categoria, id_usuario]

        await BD.query(comando, valores)
    } catch (error) {
        console.error('Erro no agendamento', error.message)
        return res.status(500).json({error: 'Verifique o formato das datas'})
    }


})



export default router