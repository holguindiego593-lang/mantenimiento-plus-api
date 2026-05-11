import express from "express";

// Crear router
const router = express.Router();

// Base de datos temporal
let ordenes = [];

/*
========================================
OBTENER TODAS LAS ORDENES
GET /ordenes
========================================
*/
router.get("/", (req, res) => {

  res.json({
    total: ordenes.length,
    ordenes
  });

});

/*
========================================
CREAR ORDEN
POST /ordenes
========================================
*/
router.post("/", (req, res) => {

  const {
    cliente,
    impresora,
    problema,
    tecnico
  } = req.body;

  // Validación
  if (!cliente || !impresora || !problema || !tecnico) {

    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });

  }

  // Nueva orden
  const nuevaOrden = {
    id: ordenes.length + 1,
    cliente,
    impresora,
    problema,
    tecnico,
    estado: "Pendiente",
    fecha: new Date()
  };

  // Guardar
  ordenes.push(nuevaOrden);

  // Respuesta
  res.status(201).json({
    mensaje: "Orden creada correctamente",
    orden: nuevaOrden
  });

});

/*
========================================
ACTUALIZAR ESTADO
PUT /ordenes/:id
========================================
*/
router.put("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const { estado } = req.body;

  // Buscar orden
  const orden = ordenes.find(o => o.id === id);

  if (!orden) {

    return res.status(404).json({
      mensaje: "Orden no encontrada"
    });

  }

  // Actualizar estado
  orden.estado = estado;

  res.json({
    mensaje: "Estado actualizado",
    orden
  });

});

/*
========================================
ELIMINAR ORDEN
DELETE /ordenes/:id
========================================
*/
router.delete("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  // Filtrar órdenes
  ordenes = ordenes.filter(o => o.id !== id);

  res.json({
    mensaje: "Orden eliminada correctamente"
  });

});

/*
========================================
EXPORTAR ROUTER
========================================
*/
export default router;
