const express = require('express');
const app = express();

app.use(express.json());

// Ruta - Pregunta 7
app.post('/registro', (req, res) => {
    const nombre = req.body.nombre;
    const mensaje = req.body.mensaje;

    res.json({
        estado: "datos recibidos",
        nombre: nombre,
        mensaje: mensaje
    });
});

// Ruta - Pregunta 8
app.post('/incidencia', (req, res) => {
    const tipo = req.body.tipo;
    const descripcion = req.body.descripcion;

    res.json({
        mensaje: "Incidencia registrada",
        tipo: tipo,
        descripcion: descripcion
    });
});

app.listen(3000, () => {
    console.log('Servidor ejecutandose en puerto 3000');
});