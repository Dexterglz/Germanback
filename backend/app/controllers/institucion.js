const sql = require('mssql');
const config = require('../config/db');

exports.getInstituciones = async (req,res)=>{
    const pool = await sql.connect(config);

    const result = await pool.request()
    .query("SELECT * FROM instituciones");

    res.json(result.recordset);
};

exports.crearInstitucion = async (req,res)=>{
    const {nombre,direccion,telefono} = req.body;

    const pool = await sql.connect(config);

    await pool.request()
    .input('nombre',sql.VarChar,nombre)
    .input('direccion',sql.VarChar,direccion)
    .input('telefono',sql.VarChar,telefono)
    .query(`
        INSERT INTO instituciones(nombre,direccion,telefono)
        VALUES(@nombre,@direccion,@telefono)
    `);

    res.json({message:"Institucion creada"});
};