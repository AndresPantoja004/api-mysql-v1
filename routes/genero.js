const express = require('express');
const router = express.Router()
const pool = require('../database/database')


//Obtener todos los genero
router.get("/",async(req,res)=>{
    try {
        const result = await pool.query("SELECT * FROM genero")
        res.json(result[0])
    } catch (error) {
        console.log("error "+error)
        res.status(500).json({"error": "Error al obtener los generos"})
    }
})

//Obtener un genero especifico
router.get("/:id",async(req,res)=>{
    try {
        const {id} = req.params
        const result = await pool.query("SELECT * FROM genero WHERE id=?",[id])
        res.json(result[0])
    } catch (error) {
        console.log("error"+error)
        res.status(500).json({"error": "Error al obtener al genero"})
    }
})

//Crear genero
router.post("/",async(req,res)=>{
    try {
        const {nombre, descripcion} = req.body;
        const result = await pool.query("INSERT INTO genero (nombre,descripcion) VALUES(?,?)",[nombre,descripcion])
        res.status(201).json({id: result[0].insertId,nombre, descripcion})
    } catch (error) {
        console.log("error"+error)
        res.status(500).json({"error": "Error al crear genero"})
    }
})

//Actualizar genero
router.put("/:id",async(req,res)=>{
    try {
        const {nombre, descripcion} = req.body;
        const {id} = req.params
        const result = await pool.query("UPDATE genero SET nombre=?, descripcion=? WHERE id=? ",[nombre,descripcion, id])
        if(result){
            res.status(200).json({id,nombre,descripcion})
        }
        res.status(404).json({"message":"El id no existe o faltan campos por completar"})
    } catch (error) {
        console.log("error"+error)
        res.status(500).json({"error": "Error al actualizar genero"})
    }
})

//Eliminar genero
router.delete("/:id",async(req,res)=>{
    try {
        const {id} = req.params
        const result = await pool.query("DELETE FROM genero WHERE id=?",[id])
        if(result){
            res.status(200).json({"message":"Se ha eliminado correctamente el genero "+id})
        }
        res.status(404).json({"message":"El id no existe"})
    } catch (error) {
        console.log("error"+error)
        res.status(500).json({"error": "Error al eliminar genero"})
    }
})

module.exports = router;