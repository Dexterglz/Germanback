const express = require('express');
const router = express.Router();

const usuario = require('../controllers/usuario');

router.get('/', usuario.getUsuarios);
router.post('/', usuario.crearUsuario);

module.exports = router;