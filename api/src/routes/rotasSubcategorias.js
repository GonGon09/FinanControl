import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/subcategorias', async (req, res) => {
    try {
        const comando = `select * from subcategorias where ativo = true`
        const subcategorias = await BD.query(comando)
        return res.status(200).json(subcategorias.rows)
    }
    catch (error) {
        console.error('Erro ao listar subcategorias', error.message)
        return res.status(500).json({ error: 'Erro ao listar subcategorias' })
    }
})

router.post('/subcategorias', async (req, res) => {
    const {nome, id_categoria} = req.body;

    try {
        console.log(req.body);

        const comando = `insert into subcategorias( nome, id_categoria)
                        values($1, $2)`;
        const valores = [ nome, id_categoria]

        await BD.query(comando, valores)
        return res.status(201).json("Subcategoria cadastrada com sucesso!")

    } catch (error) {
        console.error('Erro ao cadastrar subcategoria', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar subcategoria' })
    }


})


router.put('/subcategorias/:id_subcategoria', async (req, res) => {
    //quando recebo dados por parametros, recebemos ela na URL
    const { id_subcategoria } = req.params;
    //quando recebo dados pelo body, recebmos no corpo da página
    const {nome, id_categoria} = req.body;

    try {
        const verificar_categoria = await BD.query(`select * from subcategorias where id_subcategoria = $1`, [id_subcategoria])
        if (verificar_categoria.rows.length == 0) {
            return res.status(404).json({ message: "Categoria não encontrada" })
        }
        const comando = 'UPDATE subcategorias SET nome = $1, id_categoria = $2 where id_subcategoria = $3'
        const valores = [nome, id_categoria,id_subcategoria];
        await BD.query(comando, valores)
        return res.status(200).json('Subcategoria atualizado com sucesso')
    } catch (error) {
        console.error('Erro ao atualizar Subcategoria', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar Subcategoria' })
    }


})

router.patch('/subcategorias/:subcategorias', async (req, res) => {
    const { id_subcategoria } = req.params;
    const {nome, id_categoria} = req.body;
    try {
        const verificar_subcategoria = await BD.query(`select * from subcategorias where id_subcategoria= $1`, [id_subcategoria])
        if (verificar_subcategoria.rows.length === 0) {
            return res.status(404).json({ message: 'Subcategoria não encontrada' })
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (nome !== undefined) {
            campos.push(`nome = $${contador}`)
            valores.push(nome)
            contador++;
        }
        if (id_categoria !== undefined) {
            campos.push(`id_categoria = $${contador}`)
            valores.push(id_categoria)
            contador++;
        }

        if (campos.row.length === 0) {
            returnres.status(400).json({ message: 'Nenhum campo para atualizar' })
        }
        valores.push(id_subcategoria)
        const comando = `UPDATE subcategorias set ${campos.join(', ')}, where id_subcategorias = $${contador}`
        await BD.query(comando, valores)
        return res.status(200).json("subCategorias atualizadas com sucesso")
    } catch (error) {
        console.error('Erro ao atualizar subcategorias', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar subcategorias' })
    }

})

router.delete('/subcategorias/:id_subcategoria', async (req, res) => {

    const { id_subcategoria } = req.params;

    try {
        const verificar_subcategoria = await BD.query(`select * from subcategorias where id_subcategoria= $1`, [id_subcategoria])
        if (verificar_subcategoria.rows.length === 0) {
            return res.status(404).json({ message: 'Subcategoria removida' })
        }
        const comando = "update subcategorias set ativo = false where id_subcategoria = $1"
        await BD.query(comando, [id_subcategoria])
    } catch (error) {
        console.error('Erro ao remover subcategorias', error.message);
        return res.status(500).json({ error: 'Erro ao remover subcategorias' })
    }

})



export default router
