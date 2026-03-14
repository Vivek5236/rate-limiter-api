import express from "express";
import dataRoutes from "./routes/dataRoutes.js";

const app = express();

app.use(express.json());

app.use("/data", dataRoutes);

export default app;