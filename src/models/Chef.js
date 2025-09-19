import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const Chef = sequelize.define('Chef', {
nome: { type: DataTypes.STRING, allowNull: false },
biografia: DataTypes.TEXT,
especialidade: DataTypes.STRING,
experiencia: DataTypes.INTEGER,
nacionalidade: DataTypes.STRING,
})


export default Chef;