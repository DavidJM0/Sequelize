const express = require('express');
const router = express.Router();
const Produto = require('../models/Produto.model.js');

router.get('/exercicio4', async (req, res) => {
    try {
        await Produto.create({ nome: 'Arroz',    preco: 5.99  });
        await Produto.create({ nome: 'Feijão',   preco: 8.50  });
        await Produto.create({ nome: 'Macarrão', preco: 3.75  });

        const produtos = await Produto.findAll();

        console.log(produtos);

        res.send(produtos);

    } catch (error) {
        console.error(error);
        res.send('Erro: ' + error.message);
    }
});

module.exports = router;