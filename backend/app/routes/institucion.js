const express = require('express');
const router = express.Router();

const institucion = require('../controllers/institucion');

router.get('/', institucion.getInstituciones);
router.post('/', institucion.crearInstitucion);

module.exports = router;