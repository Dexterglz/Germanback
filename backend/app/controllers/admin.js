const sql = require('mssql');
const config = require('../config/db');

exports.getAdmins = async (req,res)=>{
    const pool = await sql.connect(config);

    const result = await pool.request()
    .query(`
        SELECT a.*, u.nombre, u.correo
        FROM admins a
        INNER JOIN usuarios u ON a.id_usuario = u.id_usuario
    `);

    res.json(result.recordset);
};