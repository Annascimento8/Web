const express = require('express')
const app = express()
const port = 3000
const path = require('path');

//disponibilizar os arquivos estaticos
app.use(express.static(path.join(__dirname, 'public')))

// criar a conexão com o banco de dados
const db = require ('./db');

app.get('/', (req, res) => {
  res.send('teste')
 // res.sendFile(path.join(_dirname, 'public', 'index.html'));
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
