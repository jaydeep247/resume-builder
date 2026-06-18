const Template = require('./templateModel');
const { cached, invalidate } = require('../../lib/cache');

const CACHE_KEYS = {
  allTemplates: 'cache:templates:all',
  template: (id) => `cache:templates:${id}`,
};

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

    // Invalidate cache after seeding new templates
    await invalidate(CACHE_KEYS.allTemplates);
  }
}

async function getAllTemplates() {
  return cached(CACHE_KEYS.allTemplates, 3600, async () => {
    await seedTemplates(); // Ensure templates exist in DB
    const templates = await Template.find({});
    return templates.map((t) => t.toObject());
  });
}

async function getTemplateById(id) {
  return cached(CACHE_KEYS.template(id), 3600, async () => {
    const template = await Template.findById(id);
    return template ? template.toObject() : null;
  });
}

module.exports = {
  getAllTemplates,
  getTemplateById,
  seedTemplates,
};
