// src/models/ChefReceita.js
import { DataTypes } from "sequelize";
import sequelize from '../config/sequelize.js'

const ChefReceita = sequelize.define("ChefReceita", {

}, {
  tableName: "chef_receitas",
  timestamps: false
});

export default ChefReceita;
