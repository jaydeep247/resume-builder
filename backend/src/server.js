require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4001;

db.connect().then(() => {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Auth service listening on http://localhost:${PORT}`);
  });
});
