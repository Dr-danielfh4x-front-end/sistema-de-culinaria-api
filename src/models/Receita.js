import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const Receita = sequelize.define('Receita', {
titulo: { type: DataTypes.STRING, allowNull: false },
descricao: DataTypes.TEXT,
ingredientes: DataTypes.TEXT,
modoPreparo: DataTypes.TEXT,
tempoPreparo: DataTypes.INTEGER,
porcoes: DataTypes.INTEGER,
dificuldade: { type: DataTypes.ENUM('facil', 'media', 'dificil'), defaultValue: 'facil' },
imagemPrato: DataTypes.STRING,
})


export default Receita;