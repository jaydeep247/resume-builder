const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resume-builder';

async function connect() {
  try {
    await mongoose.connect(MONGODB_URI, {
      // useNewUrlParser/useUnifiedTopology not required in mongoose >=6
    });
    // eslint-disable-next-line no-console
    console.log('Connected to MongoDB');
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

module.exports = { connect };
