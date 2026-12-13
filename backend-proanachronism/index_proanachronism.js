const express = require('express');
const cors = require('cors');
const path = require('path');

const generalRouter = require('./general');
const paquetesRouter = require('./paquetes');
const imgftrRouter = require('./imgftr');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/general', generalRouter);
app.use('/paquetes', paquetesRouter);
app.use('/imgftr', imgftrRouter);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});