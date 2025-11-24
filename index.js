const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

//Rutas principales
app.use("/autor", require('./routes/autor'))
app.use("/genero", require('./routes/genero'))
app.use("/libro", require('./routes/libro'))

//Ruta de bienvenida
app.use("/",(req, res)=>{
    res.json({"message":"Bienvenido a mi api"})
} )

//Escuchar desde el puerto declarado que en este caso es 3000
app.listen(PORT, ()=>{
    console.log("Escuchando desde el puerto: "+ PORT);
})
