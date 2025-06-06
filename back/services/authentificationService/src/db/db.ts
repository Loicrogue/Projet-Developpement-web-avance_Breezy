import { ConnectionPool } from 'mssql';

const config = {
    user: 'sa',
    password: 'Brezzy1234!',
    server: 'localhost',
    database: 'AuthService',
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

export { poolPromise };
