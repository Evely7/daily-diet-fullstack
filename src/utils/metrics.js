function bestStreakInDiet(meals) {
  let best = 0;
  let current = 0;
  for (const meal of meals) {
    if (meal.inDiet) {
      current += 1;
      if (current > best) best = current;
    } else {
      current = 0;
    }
  }
  return best;
}

module.exports = { bestStreakInDiet };
