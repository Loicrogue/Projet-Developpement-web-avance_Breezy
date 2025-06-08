import { ConnectionPool } from 'mssql';
import dotenv from "dotenv";
dotenv.config();

const config = {
    user: process.env.USER_DB,
    password: process.env.PASSWORD_DB,
    server: process.env.SERVER_DB,
    database: process.env.DATABASE_DB,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const poolPromise = new ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('Connected to MSSQL');
        return pool;
    })
    .catch(err => {
        console.log('Database Connection Failed!', err);
        throw err;
    });

export default poolPromise;
