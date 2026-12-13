const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    titulo: 'ANACHRONISM',
    subtitulo: 'UNA EXPERIENCIA INMERSIVA DE SUPERVIVENCIA TEMPORAL',
    sinopsis:
      'Todo comienza una noche cualquiera cuando te quedas dormido viendo un video sobre cuánto tiempo podría sobrevivir un ser humano en las distintas eras de la Tierra. Al cerrar los ojos, la línea del tiempo se fractura y despiertas atrapado físicamente en el pasado profundo: eres un anacronismo viviente, un intruso fuera de su época luchando por respirar, refugiarse y mantenerse con vida en un mundo que aún no pertenece a la humanidad.',
    experiencia:
      'En Anachronism cada paso pone a prueba tu instinto de supervivencia frente a entornos implacables. Tu cuerpo siente el impacto real de cada periodo histórico: el calor volcánico y la atmósfera irrespirable del origen del mundo, el frío congelante de la Edad de Hielo, la densa selva del Carbonífero dominada por insectos colosales y la tensión constante de caminar entre dinosaurios gigantes. Solo tomando las decisiones correctas bajo presión podrás resistir cada era hasta lograr despertar.',
    eras: [
      {
        nombre: 'El Origen del Mundo (Era Volcánica)',
        descripcion: 'Ríos de lava, lluvia de meteoritos, tormentas eléctricas y aire tóxico donde cada segundo cuenta.'
      },
      {
        nombre: 'Periodo Criogénico (Edad de Hielo)',
        descripcion: 'Glaciares interminables, ventiscas brutales y temperaturas extremas que amenazan con congelarte.'
      },
      {
        nombre: 'Era de los Insectos Gigantes (Carbonífero)',
        descripcion: 'Pantanos oscuros cargados de oxígeno y depredadores prehistóricos de escala monstruosa.'
      },
      {
        nombre: 'Era Jurásica (Dominio de los Dinosaurios)',
        descripcion: 'Selvas nocturnas donde el sigilo lo es todo frente a bestias colosales y el implacable T-Rex.'
      }
    ]
  });
});

module.exports = router;
