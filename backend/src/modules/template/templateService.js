const Template = require('./templateModel');

// Helper to seed initial templates when the app starts or when requested
async function seedTemplates() {
  const count = await Template.countDocuments();
  if (count === 0) {
    const defaultTemplates = [
      { name: 'Minimalist', description: 'Clean and simple, perfect for most industries.', componentId: 'minimalist', thumbnail: '/images/minimalist-thumb.jpg' },
      { name: 'Modern', description: 'Bold and professional layout.', componentId: 'modern', thumbnail: '/images/modern-thumb.jpg', isPremium: true },
      { name: 'Classic', description: 'Traditional resume format with a strong focus on experience.', componentId: 'classic', thumbnail: '/images/classic-thumb.jpg' },
    ];
    await Template.insertMany(defaultTemplates);
  }
}

async function getAllTemplates() {
  await seedTemplates(); // Ensure templates exist in DB
  return Template.find({});
}

async function getTemplateById(id) {
  return Template.findById(id);
}

module.exports = {
  getAllTemplates,
  getTemplateById,
  seedTemplates,
};
