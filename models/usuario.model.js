const { DataTypes } = require('sequelize');
const sequelize = require('../config/bd.js');

const Usuario = sequelize.define(
    'Usuario',
    {
        nome:{ type: DataTypes.STRING, },

        email:{ type: DataTypes.STRING, },

        idade:{ type: DataTypes.INTEGER, },
    },
    {
        tableName:'Usuario'
    }
);

module.exports = Usuario;