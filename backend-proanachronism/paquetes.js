const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    titulo: 'PAQUETES DE EXPANSIÓN // UNIVERSOS ALTERNATIVOS',
    subtitulo: 'LA GRIETA TEMPORAL NO SOLO ROMPE EL PASADO DE LA TIERRA: TAMBIÉN CONECTA CON OTRAS REALIDADES HOSTILES',
    descripcionGeneral:
      'Además de las 4 eras prehistóricas base, Anachronism contará con 3 paquetes extra ambientados en universos icónicos de terror y ciencia ficción donde sobrevivir será todavía más implacable:',
    paquetes: [
      {
        codigo: 'PAQUETE 01',
        nombre: 'EL OTRO LADO (STRANGER THINGS)',
        colorAcento: '#ff2a55',
        ambientacion: 'Hawkins invertido, esporas tóxicas en el aire y tormentas rojas eléctricas.',
        amenaza:
          'Atrapado en una dimensión paralela corrupta, deberás moverte en silencio entre enredaderas vivientes, Demogorgons al acecho y la presencia psíquica de Vecna antes de que el portal se cierre para siempre.'
      },
      {
        codigo: 'PAQUETE 02',
        nombre: 'LA NIEBLA (THE MIST)',
        colorAcento: '#38bdf8',
        ambientacion: 'Visibilidad nula, silencio sepulcral y una bruma densa que oculta horrores interdimensionales.',
        amenaza:
          'Una tormenta abre una brecha hacia otra dimensión y cubre todo con una niebla impenetrable. Cada paso fuera del refugio te expone a criaturas colosales y depredadores invisibles que cazan al menor ruido.'
      },
      {
        codigo: 'PAQUETE 03',
        nombre: 'DÍA DE LA EMERGENCIA (GEARS OF WAR)',
        colorAcento: '#f97316',
        ambientacion: 'Ciudades en ruinas, agujeros de emergencia abriéndose en el suelo y fuego cruzado.',
        amenaza:
          'Caes en pleno planeta Sera justo cuando la Horda Locust emerge desde las profundidades. Sin armadura COG ni refuerzos, tendrás que sobrevivir entre escombros, Berserkers ciegos pero letales y Kryll que devoran todo en la oscuridad.'
      }
    ]
  });
});

module.exports = router;
