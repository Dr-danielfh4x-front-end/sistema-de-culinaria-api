import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const Curtida = sequelize.define('Curtida', {
usuarioId: { type: DataTypes.INTEGER, allowNull: false },
receitaId: { type: DataTypes.INTEGER, allowNull: false },
})


export default Curtida;