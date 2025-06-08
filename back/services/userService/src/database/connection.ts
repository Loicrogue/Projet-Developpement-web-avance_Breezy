import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize({
  database: process.env.DATABASE_DB,
  dialect: "mssql",
  username: process.env.USER_DB,
  password: process.env.PASSWORD_DB,
  host: process.env.SERVER_DB,
  port: Number(process.env.PORT_DB),
  dialectOptions: {
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  },
});

export default sequelize;