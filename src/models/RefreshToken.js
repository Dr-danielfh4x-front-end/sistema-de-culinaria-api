import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const RefreshToken = sequelize.define('RefreshToken', {
token: { type: DataTypes.STRING, allowNull: false, unique: true },
usuarioId: { type: DataTypes.INTEGER, allowNull: false },
exp: { type: DataTypes.DATE, allowNull: false },
})


export default RefreshToken;