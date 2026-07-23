const resumeService = require('./resumeService');

async function listSections(req, res) {
  try {
    const sections = await resumeService.getSections();
    res.json({ sections });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createDraft(req, res) {
  try {
    const draft = await resumeService.createDraft(req.body || {});
    res.status(201).json(draft);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createResume(req, res) {
  return createDraft(req, res);
}

async function listDrafts(req, res) {
  try {
    const drafts = await resumeService.listDrafts();
    res.json({ drafts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listResumes(req, res) {
  try {
    const resumes = await resumeService.listResumes();
    res.json({ resumes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getDraft(req, res) {
  try {
    const { id } = req.params;
    const draft = await resumeService.getDraftByKey(id);
    if (!draft) return res.status(404).json({ error: 'Draft not found' });
    res.json(draft);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getResume(req, res) {
  try {
    const { id } = req.params;
    const resume = await resumeService.getResumeById(id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateDraft(req, res) {
  try {
    const { id } = req.params;
    const draft = await resumeService.updateDraftByKey(id, req.body || {});

    if (!draft) return res.status(404).json({ error: 'Draft not found' });

    res.json(draft);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateResume(req, res) {
  try {
    const { id } = req.params;
    const resume = await resumeService.updateResumeById(id, req.body || {});

    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteResume(req, res) {
  try {
    const { id } = req.params;
    const deleted = await resumeService.deleteByKey(id);
    if (!deleted) return res.status(404).json({ error: 'Resume not found' });
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function duplicateResume(req, res) {
  try {
    const { id } = req.params;
    const copy = await resumeService.duplicateDraft(id);
    if (!copy) return res.status(404).json({ error: 'Resume not found' });
    res.status(201).json(copy);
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

module.exports = {
  listSections,
  getSection,
  updateSection,
  createDraft,
  createResume,
  getDraft,
  getResume,
  listDrafts,
  listResumes,
  updateDraft,
  updateResume,
  deleteResume,
  duplicateResume,
};
