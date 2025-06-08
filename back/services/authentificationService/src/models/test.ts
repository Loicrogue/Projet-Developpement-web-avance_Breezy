import { ConnectionPool, IResult } from 'mssql';
import poolPromise  from '../db/db';
import Auth from './auth';

export async function getAllLogins(): Promise<Auth[]> {
    const pool: ConnectionPool = await poolPromise;
    const result: IResult<Auth> = await pool.request().query('SELECT * FROM Login');
    return result.recordset;
}

export function fetchAndLogLogins(): void {
    getAllLogins()
        .then((logins: Auth[]) => {
            console.log('Logins:', logins);
        })
        .catch((error: unknown) => {
            console.error('Error fetching logins:', error);
        });
}

fetchAndLogLogins();
