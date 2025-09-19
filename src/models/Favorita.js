import { DataTypes } from 'sequelize'
import sequelize from '../config/sequelize.js'


const Favorita = sequelize.define('Favorita', {
usuarioId: { type: DataTypes.INTEGER, allowNull: false },
receitaId: { type: DataTypes.INTEGER, allowNull: false },
dataAdicionada: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
categoria: DataTypes.STRING,
observacoes: DataTypes.STRING,
prioridade: { type: DataTypes.ENUM('baixa', 'media', 'alta'), defaultValue: 'media' },
tentativasPreparo: { type: DataTypes.INTEGER, defaultValue: 0 },
})


export default Favorita;