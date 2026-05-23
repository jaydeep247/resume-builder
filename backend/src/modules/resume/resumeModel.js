const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'default' },
    sections: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
