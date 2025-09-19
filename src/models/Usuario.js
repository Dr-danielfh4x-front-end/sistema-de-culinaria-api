import { DataTypes } from 'sequelize'
import bcrypt from 'bcrypt'
import sequelize from '../config/sequelize.js'


const Usuario = sequelize.define(
'Usuario',
{
nome: { type: DataTypes.STRING, allowNull: false },
email: { type: DataTypes.STRING, allowNull: false, unique: true },
senha: { type: DataTypes.STRING, allowNull: false },
telefone: DataTypes.STRING,
endereco: DataTypes.STRING,
tipoUsuario: { type: DataTypes.ENUM('comum', 'admin'), defaultValue: 'comum' },
ativo: { type: DataTypes.BOOLEAN, defaultValue: true },
},
{
hooks: {
beforeCreate: async (usuario) => {
const salt = await bcrypt.genSalt(10)
usuario.senha = await bcrypt.hash(usuario.senha, salt)

},
beforeUpdate: async (usuario) => {
if (usuario.changed('senha')) {
const salt = await bcrypt.genSalt(10)
usuario.senha = await bcrypt.hash(usuario.senha, salt)
}
},
},
}
)


export default Usuario;