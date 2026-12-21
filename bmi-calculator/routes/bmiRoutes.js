const express = require('express');
const { renderHomePage, handleCalculateBmi } = require('../controllers/bmiController');

const router = express.Router();

router.get('/', renderHomePage);
router.post('/calculate-bmi', handleCalculateBmi);

module.exports = router;