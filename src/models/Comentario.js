import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const Comentario = sequelize.define('Comentario', {
usuarioId: { type: DataTypes.INTEGER, allowNull: false },
receitaId: { type: DataTypes.INTEGER, allowNull: false },
texto: { type: DataTypes.TEXT, allowNull: false },
avaliacao: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
aprovado: { type: DataTypes.BOOLEAN, defaultValue: true },
})


export default Comentario;