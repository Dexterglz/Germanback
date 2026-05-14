const express = require('express');
const router = express.Router();

const doctor = require('../controllers/doctor');

router.get('/', doctor.getDoctores);

module.exports = router;