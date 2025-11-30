const express = require('express');
const router = express.Router();
const mealsController = require('../controllers/meals.controller');

router.post('/', mealsController.createMeal);
router.get('/', mealsController.getMeals);
router.get('/metrics', mealsController.getMetrics);
router.get('/:id', mealsController.getMealById);
router.put('/:id', mealsController.updateMeal);
router.delete('/:id', mealsController.deleteMeal);

module.exports = router;
