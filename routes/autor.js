const express = require("express");
const router = express.Router();
const pool = require("../database/database");

//Obtener todos los autores
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM autor");
    res.json(result[0]);
  } catch (error) {
    console.log("error " + error);
    res.status(500).json({ error: "Error al obtener datos de nuestra BDD" });
  }
});

//Obtener un autor especifico
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM autor WHERE id=?", [id]);
    res.json(result[0]);
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al obtener al autor" });
  }
});

//Crear autor
router.post("/", async (req, res) => {
  try {
    const { nombre, nacionalidad } = req.body;
    console.log(nombre + " " + nacionalidad);
    const result = await pool.query(
      "INSERT INTO autor (nombre,nacionalidad) VALUES (?,?)",
      [nombre, nacionalidad]
    );
    res.status(201).json({
      id: result[0].insertId,
      nombre,
      nacionalidad,
    });
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al crear autor" });
  }
});

//Actualizar autor
router.put("/:id", async (req, res) => {
  try {
    const { nombre, nacionalidad } = req.body;
    const { id } = req.params;
    const result = await pool.query(
      "UPDATE autor SET nombre=?, nacionalidad=? WHERE id=?",
      [nombre, nacionalidad, id]
    );
    res.status(200).json({id,nombre,nacionalidad});
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al actualizar autor" });
  }
});

//Eliminar autor
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM autor WHERE id=?",
      [id]
    );
    res
      .status(200)
      .json({ message: "Se ha eliminado correctamente el autor con id" });
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al eliminar autor" });
  }
});

module.exports = router;
