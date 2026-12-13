const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    titulo: 'IMÁGENES FUTURAS // CONCEPTO VISUAL EN PRIMERA PERSONA',
    subtitulo: 'PRIMER VISTAZO A LA INTERFAZ DE SUPERVIVENCIA Y AMBIENTACIÓN DE CADA ERA',
    imagenes: [
      {
        archivo: 'lavaanachronism.jpg',
        era: 'ERA 01 // EL ORIGEN DEL MUNDO',
        titulo: 'Infierno Volcánico',
        descripcion:
          'Ríos de lava activa, lluvia de meteoritos y una atmósfera irrespirable mientras te abres paso con una lanza primitiva frente a criaturas prehistóricas.'
      },
      {
        archivo: '/hieloanachronism.jpg',
        era: 'ERA 02 // PERIODO CRIOGÉNICO',
        titulo: 'Supervivencia Bajo Cero',
        descripcion:
          'Ventiscas implacables e hipotermia al límite en un cañón glacial donde un depredador acecha entre la nieve.'
      },
      {
        archivo: '/insectoanachronism.jpg',
        era: 'ERA 03 // CARBONÍFERO',
        titulo: 'Selva de los Insectos Gigantes',
        descripcion:
          'Bosques húmedos dominados por artrópodos colosales como escorpiones gigantes y libélulas prehistóricas, armado apenas con un hacha de piedra.'
      },
      {
        archivo: '/rexanachronism.jpg',
        era: 'ERA 04 // ERA JURÁSICA',
        titulo: 'Cara a Cara con el Depredador Alfa',
        descripcion:
          'Bajo una tormenta nocturna en la jungla, tensas tu arco primitivo frente al rugido mortal de un Tyrannosaurus Rex.'
      },
      {
        archivo: '/strangerAnachronism.jpg',
        era: 'PAQUETE EXTRA // EL OTRO LADO',
        titulo: 'Pesadilla en Hawkins Invertido',
        descripcion:
          'Esporas tóxicas, tormentas rojas y enredaderas vivientes mientras empuñas un bate con alambre de púas frente a un Demogorgon.'
      }
    ]
  });
});

module.exports = router;
