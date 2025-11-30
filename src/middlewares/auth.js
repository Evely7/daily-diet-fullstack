module.exports = function(req, res, next) {
  const userId = req.header('x-user-id');
  if (!userId) return res.status(401).json({ error: 'User not identified. Send x-user-id header.' });
  req.userId = userId;
  next();
};
