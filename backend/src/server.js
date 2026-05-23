require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./modules/auth/authRoutes');
const resumeRoutes = require('./modules/resume/resumeRoutes');
const templateRoutes = require('./modules/template/templateRoutes');
const db = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/templates', templateRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4001;

db.connect().then(() => {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Auth service listening on http://localhost:${PORT}`);
  });
});
