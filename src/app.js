const express = require('express');
const cors = require('cors');
const usersRoutes = require('./routes/users.routes');
const mealsRoutes = require('./routes/meals.routes');
const auth = require('./middlewares/auth');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', usersRoutes);
// meals routes require identification middleware
app.use('/api/meals', auth, mealsRoutes);

// healthcheck
app.get('/health', (req, res) => res.json({ status: 'ok' }));

module.exports = app;
