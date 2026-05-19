const resumeService = require('../services/resumeService');

async function listSections(req, res) {
  try {
    const sections = await resumeService.getSections();
    res.json({ sections });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getSection(req, res) {
  try {
    const { section } = req.params;
    const data = await resumeService.getSection(section);
    res.json({ section, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateSection(req, res) {
  try {
    const { section } = req.params;
    const updated = await resumeService.updateSection(section, req.body);
    res.json({ section, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { listSections, getSection, updateSection };
