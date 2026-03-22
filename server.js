const express = require('express')
const app = express()
const usuariosRoutes = require("./routes/usuarios")
const PORT = 3000


//Middleware para interpretar JSON no corpo da requisição
app.use(express.json())

app.use("/usuarios", usuariosRoutes)

app.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})