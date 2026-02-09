
const express = require('express');
const router = express.Router();
const { processPayment } = require('../Controllers/CartController');

router.post('/payment', processPayment);

module.exports = router;
