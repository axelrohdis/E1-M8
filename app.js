require("dotenv").config();

const express = require("express");
const app = express();
const PORT = 3000;

const sequelize = require("./database");
const Tarea = require("./models/tarea");

// middleware
app.use(express.json());

// conectar y sincronizar DB
sequelize.sync()
  .then(() => console.log("DB sincronizada"))
  .catch(err => console.error("Error DB:", err));

// ruta base
app.get("/", (req, res) => {
  res.send("API E1-M8 funcionando correctamente");
});


// CRUD:

// GET ALL
app.get("/tareas", async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener tareas" });
  }
});

// GET BY ID
app.get("/tareas/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByPk(req.params.id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar tarea" });
  }
});

// POST
app.post("/tareas", async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: "Error al crear tarea" });
  }
});

// PUT
app.put("/tareas/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByPk(req.params.id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    await tarea.update(req.body);

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar tarea" });
  }
});

// DELETE
app.delete("/tareas/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByPk(req.params.id);

    if (!tarea) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }

    await tarea.destroy();

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar tarea" });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});