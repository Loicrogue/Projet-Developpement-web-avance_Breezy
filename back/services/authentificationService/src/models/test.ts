import { poolPromise } from "../db/db";

export async function getAllLogins() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Login');
    return result.recordset;
}

(async () => {
    try {
        const logins = await getAllLogins();
        console.log('Logins:', logins);
    } catch (error) {
        console.error('Error fetching logins:', error);
    }
})();