const express = require('express');
const router = express.Router();
const { getEdukasiDetail } = require('../controllers/edukasiDetailController');

router.get('/:id', getEdukasiDetail);

module.exports = router;