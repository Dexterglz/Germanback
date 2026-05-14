import express from "express";

import authRoutes from "./app/controllers/auth.js";
import institutionRoutes from "./app/controllers/institutions.js";
import doctorRoutes from "./app/controllers/doctors.js";
import patientRoutes from "./app/controllers/patients.js";
import appointmentRoutes from "./app/controllers/appointments.js";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/institutions", institutionRoutes);
app.use("/doctors", doctorRoutes);
app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);

app.listen(3000, () => console.log("Servidor OK 🚀"));