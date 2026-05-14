import express from "express";
import cors from "cors";
import { getConnection } from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend funcionando 🚀");
});

app.get("/users", async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request().query("SELECT * FROM usuarios");

    res.json(result.recordset);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* 👇 ESTA LINEA ES LA IMPORTANTE */
export default app;