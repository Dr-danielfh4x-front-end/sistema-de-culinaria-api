import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const TokenBlacklist = sequelize.define('TokenBlacklist', {
jti: { type: DataTypes.STRING, allowNull: false, unique: true },
exp: { type: DataTypes.DATE, allowNull: false },
})


export default TokenBlacklist;