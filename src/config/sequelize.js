import { Sequelize } from "sequelize";

 const conn = new Sequelize("bookstore3G", "root", "123456789", {
  host: "localhost",
  dialect: "mysql",
  port: 3306,
});

export default conn;

