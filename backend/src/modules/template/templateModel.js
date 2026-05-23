const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  thumbnail: { type: String }, // URL to image thumbnail
  componentId: { type: String, required: true, unique: true }, // Identifier for the frontend to render the right component
  isPremium: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Template', templateSchema);
