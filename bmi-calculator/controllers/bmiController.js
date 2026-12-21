const fs = require('node:fs/promises');
const path = require('node:path');
const { calculateBmi } = require('../models/bmiModel');

const VIEW_PATH = path.join(__dirname, '..', 'views', 'index.html');

async function renderHomePage(req, res, next) {
  try {
    const html = await fs.readFile(VIEW_PATH, 'utf8');
    res.status(200).type('html').send(html);
  } catch (err) {
    next(err);
  }
}

function handleCalculateBmi(req, res) {
  const { weight, height } = req.body || {};
  const result = calculateBmi(weight, height);

  if (!result.ok) {
    return res.status(400).json({ error: result.error });
  }

  return res.status(200).json({
    bmi: result.bmi,
    category: result.category
  });
}

module.exports = {
  renderHomePage,
  handleCalculateBmi
};