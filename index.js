// Importar librerías
import express from "express";
import cors from "cors";

// Importar rutas
import ordenesRoutes from "./routes/ordenes.js";

// Crear aplicación
const app = express();

// Configuraciones
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST Mantenimiento Plus S.A.S."
  });
});

// Usar rutas
app.use("/ordenes", ordenesRoutes);

// Puerto
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
