import express from "express";

const router = express.Router();

// Base de datos temporal
let ordenes = [];

// Obtener todas las órdenes
router.get("/", (req, res) => {
  res.json(ordenes);
});

// Crear orden de trabajo
router.post("/", (req, res) => {

  const {
    cliente,
    impresora,
    problema,
    tecnico
  } = req.body;

  // Validación simple
  if (!cliente || !impresora || !problema || !tecnico) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  // Crear orden
  const nuevaOrden = {
    id: ordenes.length + 1,
    cliente,
    impresora,
    problema,
    tecnico,
    estado: "Pendiente"
  };

  // Guardar
  ordenes.push(nuevaOrden);

  // Respuesta
  res.status(201).json({
    mensaje: "Orden creada correctamente",
    orden: nuevaOrden
  });
});

// Actualizar estado
router.put("/:id", (req, res) => {

  const id = parseInt(req.params.id);
  const { estado } = req.body;

  const orden = ordenes.find(o => o.id === id);

  if (!orden) {
    return res.status(404).json({
      mensaje: "Orden no encontrada"
    });
  }

  orden.estado = estado;

  res.json({
    mensaje: "Estado actualizado",
    orden
  });
});

// Eliminar orden
router.delete("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  ordenes = ordenes.filter(o => o.id !== id);

  res.json({
    mensaje: "Orden eliminada"
  });
});

export default router;
