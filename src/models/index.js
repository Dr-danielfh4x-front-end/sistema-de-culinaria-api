import sequelize from '../config/sequelize.js'
import Chef from './Chef.js';  
import ChefReceita from "./ChefReceita.js";  
import Comentario from './Comentario.js';  
import Curtida from './Curtida.js';  
import Favorita from './Favorita.js';  
import Receita from './Receita.js';  
import Usuario from './Usuario.js'; 
import RefreshToken from './RefreshToken.js';  
import TokenBlacklist from './TokenBlacklist.js';  

// Chef <-> Receita (N:N)
Chef.belongsToMany(Receita, { through: ChefReceita, foreignKey: 'chefId' })
Receita.belongsToMany(Chef, { through: ChefReceita, foreignKey: 'receitaId' })


// Usuario - Favoritas (1:N) e Receita - Favoritas (1:N)
Usuario.hasMany(Favorita, { foreignKey: 'usuarioId', onDelete: 'CASCADE' })
Favorita.belongsTo(Usuario, { foreignKey: 'usuarioId' })
Receita.hasMany(Favorita, { foreignKey: 'receitaId', onDelete: 'CASCADE' })
Favorita.belongsTo(Receita, { foreignKey: 'receitaId' })


// Usuario - Curtidas (1:N)
Usuario.hasMany(Curtida, { foreignKey: 'usuarioId', onDelete: 'CASCADE' })
Curtida.belongsTo(Usuario, { foreignKey: 'usuarioId' })
Receita.hasMany(Curtida, { foreignKey: 'receitaId', onDelete: 'CASCADE' })
Curtida.belongsTo(Receita, { foreignKey: 'receitaId' })


// Usuario - Comentarios (1:N)
Usuario.hasMany(Comentario, { foreignKey: 'usuarioId', onDelete: 'CASCADE' })
Comentario.belongsTo(Usuario, { foreignKey: 'usuarioId' })
Receita.hasMany(Comentario, { foreignKey: 'receitaId', onDelete: 'CASCADE' })
Comentario.belongsTo(Receita, { foreignKey: 'receitaId' })


// Tokens
Usuario.hasMany(RefreshToken, { foreignKey: 'usuarioId', onDelete: 'CASCADE' })
RefreshToken.belongsTo(Usuario, { foreignKey: 'usuarioId' })


export {
sequelize,
Usuario,
Chef,
Receita,
ChefReceita,
Favorita,
Curtida,
Comentario,
TokenBlacklist,
RefreshToken,
}