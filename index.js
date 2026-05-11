// index.js
import express from "express";
import cors from "cors";
import ordenesRoutes from "./routes/ordenes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Mostrar archivos estáticos
app.use(express.static("public"));

// API
app.use("/ordenes", ordenesRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});