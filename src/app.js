import express from "express";
import cors from "cors";
import InventarioRouter from "./service/InventarioService.js";

const app = express();

// Permitir peticiones desde otros origenes
app.use(cors());

// Permitir recibir datos en formato JSON
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});

// Todos los servicios del inventario viven bajo /inventario
app.use("/inventario", InventarioRouter);

export default app;
