const express = require("express");
const router = express.Router();
const pool = require("../database/database");

//Obtener todos los libros
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM libro");
    res.json(result[0]);
  } catch (error) {
    console.log("error " + error);
    res.status(500).json({ error: "Error al obtener los libros" });
  }
});
// Obtener todos los libros con información completa
router.get("/full", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        libro.titulo, 
        libro.editorial, 
        autor.nombre AS autor, 
        genero.nombre AS genero 
      FROM libro
      INNER JOIN autor ON autor.id = libro.id_autor
      INNER JOIN genero ON genero.id = libro.id_genero
    `);

    res.json(result[0]);
  } catch (error) {
    console.log("ERROR: " + error);
    res.status(500).json({ error: "Ha ocurrido un error desde el servidor" });
  }
});

//Obtener un libro especifico
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM libro WHERE id=?", [id]);
    res.json(result[0]);
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al obtener al libro" });
  }
});

//Obtener libro por genero
router.get("/genero/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM libro WHERE id_genero = ?",
      [id]
    );
    if (result.rows.length != 0) {
      res.json(result[0]);
    }
    res
      .status(404)
      .json({ message: "No existe un libro con el genero buscado" });
  } catch (error) {
    console.log("ERROR: " + error);
    res
      .status(500)
      .json({ error: "Ocurrio un error al obtener libros por genero" });
  }
});

//Obtener libros por autor
router.get("/autor/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM libro WHERE id_autor = $1", [
      id,
    ]);
    if (result.rows.length != 0) {
      res.json(result.rows);
    }
    res
      .status(401)
      .json({ message: "No existe un libro con el autor buscado" });
  } catch (error) {
    console.log("ERROR: " + error);
    res
      .status(500)
      .json({ error: "Ocurrio un error al obtener libros por autor" });
  }
});

//Crear libro
router.post("/", async (req, res) => {
  try {
    const { titulo, editorial, id_autor, id_genero } = req.body;
    if ((!titulo, !editorial, !id_autor, !id_genero)) {
      res
        .status(400)
        .json({
          message: "Verifique que los datos esten completos o sintaxis",
        });
    }
    const result = await pool.query(
      "INSERT INTO libro (titulo,editorial,id_autor,id_genero) VALUES(?,?,?,?)",
      [titulo, editorial, id_autor, id_genero]
    );
    res.status(201).json({id: result.insertId, titulo, editorial, id_autor, id_genero});
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al crear libro" });
  }
});

//Actualizar libro
router.put("/:id", async (req, res) => {
  try {
    const { titulo, editorial, id_autor, id_genero } = req.body;
    const { id } = req.params;
    const result = await pool.query(
      "UPDATE libro SET titulo=?, editorial=?, id_autor=?, id_genero=? WHERE id=?",
      [titulo, editorial, id_autor, id_genero, id]
    );
    res.status(200).json({id, titulo, editorial, id_autor, id_genero});
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al actualizar libro" });
  }
});

//Eliminar libro
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM libro WHERE id=$1 RETURNING *",
      [id]
    );
    res
      .status(200)
      .json({ message: "Se ha eliminado correctamente el libro con id" });
  } catch (error) {
    console.log("error" + error);
    res.status(500).json({ error: "Error al eliminar libro" });
  }
});

module.exports = router;
