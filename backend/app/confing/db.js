import sql from "mssql";

const dbConfig = {
    user: "sa",          // usuario SQL Server
    password: "123456",  // contraseña
    server: "localhost", // o 127.0.0.1
    database: "Expediente",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

export const connectDB = async () => {
    try {
        await sql.connect(dbConfig);
        console.log("✅ Conectado a SQL Server");
    } catch (error) {
        console.error("❌ Error conexión DB:", error);
    }
};

export default sql;