const express = require('express');
const app = express();

// Ruta principal
app.get('/', (req, res) => {
  res.send('Hola Mundo API 🚀');
});

// Ruta extra
app.get('/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde una API' });
});

// Levantar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});