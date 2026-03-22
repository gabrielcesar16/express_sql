const express = require("express")
const router = express.Router()
const connection = require("../config/db")

//Rota para listar todos os usuarios (READ)
router.get("/", (req, res) => {
    connection.query("SELECT * FROM usuarios", (err, results) => {
        if (err) {
            res.status(500).send(`Erro ao buscar usuarios`)
            console.error(`Error: ${err}`)
            return
        }
        res.json(results)
    })
})

//Rota para adicionar novo usuario (CREATE)
router.post("/", (req, res) => {
   const { nome, idade } = req.body
   const sql = "INSERT INTO usuarios (nome, idade) VALUES (?, ?)"
   connection.query(sql, [nome, idade], (err, results) => {
    if (err) {
        res.status(500).send(`Erro ao inserir usuario`)
        console.error(`Error: ${err}`)
        return
    }
    res.status(201).send("Usuario inserido com sucesso")
   } ) 
})

//Rota para atualizar um usuario (UPDATE)

router.put("/:id", (req, res) => {
    const { id } = req.params
    const { nome, idade } = req.body
    const sql = "UPDATE usuarios SET nome = ?, idade = ? WHERE id = ?"
    connection.query(sql, [nome, idade, id], (err, results) => {
        if (err){
            res.status(500).send(`Erro ao inserir usuario`)
            console.error(`Error: ${err}`)
            return
        }
        if (results.affectedRows == 0 ){
            res.status(404).send("Usuario nao encontrado")
        }else {
            res.send("Usuario atualizado com sucesso")
        }

    })
})

//Rota para deletar um usuario (DELETE)

router.delete("/:id", (req, res) => {
    const {id} = req.params
    const sql = "DELTE FROM  usuarios WHERE id = ?"
    connection.query(sql, [id], (err, results) => {
        if (err){
            res.status(500).send(`Erro ao deletar usuario`)
            console.error(`Error: ${err}`)
            return
        }
        if (results.affectedRows == 0 ){
            res.status(404).send("Usuario nao encontrado")
        }else {
            res.send("Usuario deletado com sucesso")
        }

    })
})

module.exports = router