const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.js');

const Produto = sequelize.define(
    'Produto',
    {
        nome:{ type: DataTypes.STRING, },

        preco:{ type:DataTypes.FLOAT, },

    },
    {
        tableName:'Produto',
    }
);

module.exports = Produto;

