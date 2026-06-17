const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto.model.js');

router.get('/exercicio7', async (req, res) => {
    try {
        const produto = await Produto.findByPk(1);
        await produto.destroy();

        const produtos = await Produto.findAll();
        console.log('Produtos restantes:', produtos);

        res.send(produtos);

    } catch (error) {
        console.error(error);
        res.send('Erro: ' + error.message);
    }
});

module.exports = router;