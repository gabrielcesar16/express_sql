const mysql = require('mysql2')

const connection = mysql.createConnection({
    host: "localhost",
    user: "redes",
    password: "123456",
    database: "exemplo_db"
})

connection.connect((err) => {
    if (err){
        console.error(`Conexão com banco de dados falhou!: ${err}`)
        return
    }
    console.log(`Conexão com banco de dados bem sucedida!`)

    /*
    connection.end((endErr) => {
        if (endErr) {
            console.error(`Error ao encerrar conexeão: ${endErr}`)
            return
        }else {
            console.log(`Conexão encerrada com sucesso`)
        }
    })
    */
})

module.exports = connection