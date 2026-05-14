const sql = require('mssql');
const config = require('../config/db');

exports.getDoctores = async (req,res)=>{
    const pool = await sql.connect(config);

    const result = await pool.request()
    .query(`
        SELECT d.*, u.nombre, i.nombre AS institucion
        FROM doctores d
        INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
        INNER JOIN instituciones i ON d.id_institucion = i.id_institucion
    `);

    res.json(result.recordset);
};