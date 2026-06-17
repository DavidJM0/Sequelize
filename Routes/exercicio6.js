const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto.model.js');

router.get('/exercicio6', async (req, res) => {
    try {
        const produto = await Produto.findByPk(1);

        produto.preco = 10.00;
        await produto.save();

        console.log('Preço atualizado:', produto.preco);

        res.send(produto);

    } catch (error) {
        console.error(error);
        res.send('Erro: ' + error.message);
    }
});

module.exports = router;