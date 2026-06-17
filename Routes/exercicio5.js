const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto.model.js');

router.get('/exercicio5', async (req, res) => {
    try {
        const produto = await Produto.findByPk(1);

        console.log('Nome:', produto.nome);
        console.log('Preço:', produto.preco);

        res.send(produto);

    } catch (error) {
        console.error(error);
        res.send('Erro: ' + error.message);
    }
});

module.exports = router;