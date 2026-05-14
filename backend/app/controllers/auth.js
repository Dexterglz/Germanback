const sql = require('mssql');
const jwt = require('jsonwebtoken');
const config = require('../config/db');

exports.login = async (req, res) => {
    const { correo, password } = req.body;

    try {
        const pool = await sql.connect(config);

        const result = await pool.request()
            .input('correo', sql.VarChar, correo)
            .input('password', sql.VarChar, password)
            .query(`
                SELECT u.id_usuario, u.nombre, r.nombre_rol
                FROM usuarios u
                INNER JOIN roles r ON u.id_rol = r.id_rol
                WHERE correo = @correo AND password = @password
            `);

        if(result.recordset.length === 0)
            return res.status(401).json({message:"Credenciales incorrectas"});

        const user = result.recordset[0];

        const token = jwt.sign(user, "SECRET_KEY", {expiresIn:"8h"});

        res.json({
            token,
            user
        });

    } catch(err){
        res.status(500).json(err);
    }
};