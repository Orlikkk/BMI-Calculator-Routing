function validateBmiInput(weight, height) {
  const numericWeight = Number(weight);
  const numericHeight = Number(height);

  if (weight === undefined || weight === null || weight === '' || !Number.isFinite(numericWeight) || numericWeight <= 0) {
    return { valid: false, error: 'Weight must be a finite positive number (in kg).' };
  }

  if (height === undefined || height === null || height === '' || !Number.isFinite(numericHeight) || numericHeight <= 0) {
    return { valid: false, error: 'Height must be a finite positive number (in m).' };
  }

  return { valid: true, weight: numericWeight, height: numericHeight };
}

function getBmiCategory(rawBmi) {
  if (rawBmi < 18.5) {
    return 'Underweight';
  }
  if (rawBmi < 25) {
    return 'Normal weight';
  }
  if (rawBmi < 30) {
    return 'Overweight';
  }
  return 'Obese';
}

function calculateBmi(weight, height) {
  const validation = validateBmiInput(weight, height);
  if (!validation.valid) {
    return { ok: false, error: validation.error };
  }

  const rawBmi = validation.weight / (validation.height * validation.height);
  const bmi = Number(rawBmi.toFixed(2));
  const category = getBmiCategory(rawBmi);

  return {
    ok: true,
    bmi,
    category
  };
}

module.exports = {
  calculateBmi
};