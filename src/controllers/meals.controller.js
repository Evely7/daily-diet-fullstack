const prisma = require('../db');
const { bestStreakInDiet } = require('../utils/metrics');

// CREATE MEAL
exports.createMeal = async (req, res) => {
  try {
    const { name, description, date, inDiet } = req.body;
    const userId = req.userId;

    if (!name || !date || typeof inDiet !== 'boolean') {
      return res.status(400).json({ error: 'Invalid payload: require name, date, inDiet(boolean)' });
    }

    const meal = await prisma.meal.create({
      data: { name, description, date: new Date(date), inDiet, userId },
      include: {
        user: {
          select: { name: true }
        }
      }
    });

    res.status(201).json(meal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET ALL MEALS
exports.getMeals = async (req, res) => {
  try {
    const meals = await prisma.meal.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'asc' },
      include: {
        user: {
          select: { name: true }
        }
      }
    });

    res.json(meals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET MEAL BY ID
exports.getMealById = async (req, res) => {
  try {
    const { id } = req.params;

    const meal = await prisma.meal.findUnique({
      where: { id },
      include: {
        user: {
          select: { name: true }
        }
      }
    });

    if (!meal) return res.status(404).json({ error: 'Not found' });
    if (meal.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });

    return res.json(meal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// UPDATE MEAL
exports.updateMeal = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, date, inDiet } = req.body;

    const meal = await prisma.meal.findUnique({ where: { id } });
    if (!meal) return res.status(404).json({ error: 'Not found' });
    if (meal.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });

    const updated = await prisma.meal.update({
      where: { id },
      data: { name, description, date: new Date(date), inDiet },
      include: {
        user: {
          select: { name: true }
        }
      }
    });

    return res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// DELETE MEAL
exports.deleteMeal = async (req, res) => {
  try {
    const { id } = req.params;

    const meal = await prisma.meal.findUnique({ where: { id } });
    if (!meal) return res.status(404).json({ error: 'Not found' });
    if (meal.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });

    await prisma.meal.delete({ where: { id } });
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// METRICS
exports.getMetrics = async (req, res) => {
  try {
    const meals = await prisma.meal.findMany({
      where: { userId: req.userId },
      orderBy: { date: 'asc' }
    });

    const total = meals.length;
    const inDiet = meals.filter(m => m.inDiet).length;
    const outDiet = total - inDiet;
    const bestStreak = bestStreakInDiet(meals);

    res.json({
      totalMeals: total,
      totalInDiet: inDiet,
      totalOutDiet: outDiet,
      bestStreakInDiet: bestStreak
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
