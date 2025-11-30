const prisma = require('../db');

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing name or email' });
    const user = await prisma.user.create({ data: { name, email }});
    return res.status(201).json(user);
  } catch (err) {
    if (err.code === 'P2002') { // unique constraint
      return res.status(400).json({ error: 'Email already in use' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getUser = async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({ where: { id }});
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json(user);
};
