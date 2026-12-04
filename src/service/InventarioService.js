import { Router } from "express";

const InventarioRouter = Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

// Lista que simula ser la base de datos
const inventario = [
    { id: 1, nombre: "Poción de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50 },
    { id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250 },
    { id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100 }
];

// Contador para generar el id automaticamente (no se repite aunque se borren objetos)
let siguienteId = 4;

// POST /inventario -> registrar un objeto
InventarioRouter.post("/", (req, res) => {
    // En Express 5 req.body es undefined si no se manda body
    const { nombre, tipo, cantidad, valor } = req.body ?? {};

    // VALIDACIONES
    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre es obligatorio y debe ser texto" });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser un entero mayor a cero" });
    }

    if (!Number.isFinite(valor) || valor < 0) {
        return res.status(400).json({ error: "El valor debe ser un numero y no puede ser negativo" });
    }

    // LOGICA
    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json({ message: "Objeto registrado correctamente", objeto: nuevoObjeto });
});

// GET /inventario -> devolver todos los objetos disponibles
InventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

// PATCH /inventario/:id/usar -> usar una unidad de un objeto
InventarioRouter.patch("/:id/usar", (req, res) => {
    const id = Number(req.params.id);

    // VALIDACIONES
    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "El id debe ser un numero entero" });
    }

    const posicion = inventario.findIndex(objeto => objeto.id === id);

    if (posicion === -1) {
        return res.status(404).json({ error: "Objeto no encontrado" });
    }

    const objeto = inventario[posicion];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No quedan unidades de este objeto" });
    }

    // LOGICA
    objeto.cantidad--;

    // Si ya no quedan unidades, se elimina del inventario
    if (objeto.cantidad === 0) {
        inventario.splice(posicion, 1);
        return res.status(200).json({ message: "Objeto utilizado y eliminado del inventario", objeto });
    }

    res.status(200).json({ message: "Objeto utilizado correctamente", objeto });
});

export default InventarioRouter;
