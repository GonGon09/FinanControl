import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/categorias', async (req, res) => {
    try {
        const comando = `select * from categorias where ativo = true`
        const categorias = await BD.query(comando)
        return res.status(200).json(categorias.rows)
    }
    catch (error) {
        console.error('Erro ao listar categorias', error.message)
        return res.status(500).json({ error: 'Erro ao listar categorias' })
    }
})

router.post('/categorias', async (req, res) => {
    const { nome, descricao, cor, icone, tipo } = req.body;

    try {
        console.log(req.body);

        const comando = `insert into categorias( nome, descricao, cor, icone, tipo )
                        values($1, $2, $3, $4, $5)`;
        const valores = [ nome, descricao, cor, icone, tipo]

        await BD.query(comando, valores)
        return res.status(201).json("Categoria cadastrada com sucesso!")

    } catch (error) {
        console.error('Erro ao cadastrar categoria', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar categoria' })
    }


})


router.put('/categorias/:id_categoria', async (req, res) => {
    //quando recebo dados por parametros, recebemos ela na URL
    const { id_categoria } = req.params;
    //quando recebo dados pelo body, recebmos no corpo da página
    const { nome, descricao, cor, icone, tipo } = req.body;

    try {
        const verificar_categoria = await BD.query(`select * from categorias where id_categoria = $1`, [id_categoria])
        if (verificar_categoria.rows.length == 0) {
            return res.status(404).json({ message: "Categoria não encontrada" })
        }
        const comando = 'UPDATE categorias SET nome = $1, descricao = $2, cor = $3, icone = $4, tipo = $5 where id_categoria = $6'
        const valores = [nome, descricao, cor, icone, tipo, id_categoria];
        await BD.query(comando, valores)
        return res.status(200).json('Categoria atualizado com sucesso')
    } catch (error) {
        console.error('Erro ao atualizar categoria', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar usuário' })
    }


})

router.patch('/categorias/:categorias', async (req, res) => {
    const { id_categoria } = req.params;
    const { nome, descricao, cor, icone, tipo } = req.body;
    try {
        const verificar_categorias = await BD.query(`select * from categorias where id_categoria= $1`, [id_categoria])
        if (verificar_categorias.rows.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado' })
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (nome !== undefined) {
            campos.push(`nome = $${contador}`)
            valores.push(nome)
            contador++;
        }
        if (descricao !== undefined) {
            campos.push(`descricao = $${contador}`)
            valores.push(descricao)
            contador++;
        }
        if (cor !== undefined) {
            campos.push(`cor = $${contador}`)
            valores.push(cor)
            contador++;
        }
        if (icone !== undefined) {
            campos.push(`icone = $${contador}`)
            valores.push(icone)
            contador++;
        }
        if (tipo !== undefined) {
            campos.push(`tipo = $${contador}`)
            valores.push(tipo)
            contador++;
        }

        if (campos.row.length === 0) {
            returnres.status(400).json({ message: 'Nenhum campo para atualizar' })
        }
        valores.push(id_categoria)
        const comando = `UPDATE categorias set ${campos.join(', ')}, where id_categorias = $${contador}`
        await BD.query(comando, valores)
        return res.status(200).json("Categorias atualizadas com sucesso")
    } catch (error) {
        console.error('Erro ao atualizar categorias', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar categorias' })
    }

})

router.delete('/categorias/:id_categoria', async (req, res) => {

    const { id_categoria } = req.params;

    try {
        const verificar_categorias = await BD.query(`select * from categorias where id_categoria= $1`, [id_categoria])
        if (verificar_categorias.rows.length === 0) {
            return res.status(404).json({ message: 'Categoria removida' })
        }
        const comando = "update categorias set ativo = false where id_categoria = $1"
        await BD.query(comando, [id_categoria])
    } catch (error) {
        console.error('Erro ao remover categorias', error.message);
        return res.status(500).json({ error: 'Erro ao remover categorias' })
    }

})



export default router
