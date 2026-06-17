const express = require('express');
const sequelize = require('./config/db.js');

const app = express();

const exercicio4 = require('./routes/exercicio4.js');
app.use('/', exercicio4)

const exercicio5 = require('./routes/exercicio5.js');
app.use('/', exercicio5);

const exercicio6 = require('./routes/exercicio6.js');
app.use('/', exercicio6)

const exercicio7 = require('./routes/exercicio7.js');
app.use('/',exercicio7)

async function conectarBD() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: false });
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
  } catch (erro) {
    console.error('Erro ao conectar:', erro);
  }
}

conectarBD();

app.listen(3000, () => {
    console.log('Servidor rodando');
});