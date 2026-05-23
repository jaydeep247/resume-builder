const templateService = require('./templateService');

async function getTemplates(req, res) {
  try {
    const templates = await templateService.getAllTemplates();
    res.json({ templates });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getTemplate(req, res) {
  try {
    const template = await templateService.getTemplateById(req.params.id);
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json({ template });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { getTemplates, getTemplate };
