// Archivo de conexión
const sql = require('mssql');

const dbConnect = async () => {
    const dbConfig = {
        user: process.env.USERDB,
        password: process.env.PASSWORD,
        server: process.env.SERVER,
        database: process.env.DATABASE,
        options: {
            encrypt: true,
            trustServerCertificate: true,
        },
    };

    try {
        const pool = await sql.connect(dbConfig);
        return pool; // Retorna el objeto pool
    } catch (err) {
        console.error('Error al conectarse a la base de datos:', err);
        throw err; // Importante para propagar el error
    }
}

module.exports = { dbConnect }
