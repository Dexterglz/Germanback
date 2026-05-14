const sql = require('mssql');
const config = require('../config/db');

exports.getUsuarios = async (req,res)=>{
    const pool = await sql.connect(config);

    const result = await pool.request()
    .query(`
        SELECT u.*, r.nombre_rol
        FROM usuarios u
        INNER JOIN roles r ON u.id_rol = r.id_rol
    `);

    res.json(result.recordset);
};

exports.crearUsuario = async (req,res)=>{
    const {nombre,correo,password,id_rol} = req.body;

    const pool = await sql.connect(config);

    await pool.request()
    .input('nombre',sql.VarChar,nombre)
    .input('correo',sql.VarChar,correo)
    .input('password',sql.VarChar,password)
    .input('id_rol',sql.Int,id_rol)
    .query(`
        INSERT INTO usuarios(nombre,correo,password,id_rol)
        VALUES(@nombre,@correo,@password,@id_rol)
    `);

    res.json({message:"Usuario creado"});
};