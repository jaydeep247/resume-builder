const Resume = require('./resumeModel');

const DEFAULT_SECTIONS = {
  title: 'Untitled Resume',
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
  },
  summary: '',
  workExperience: [
    {
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  education: [
    {
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  skills: [],
  projects: [
    {
      projectName: '',
      role: '',
      technologies: '',
      description: '',
    },
  ],
  certifications: [
    {
      certificationName: '',
      issuer: '',
      issueDate: '',
      credentialId: '',
    },
  ],
  languages: [
    {
      language: '',
      proficiency: '',
    },
  ],
};

function normalizeSections(sections = {}) {
  let source = sections instanceof Map ? Object.fromEntries(sections) : sections;
  
  // Unwrap if the client sent the data inside a `sections` property
  if (source && typeof source.sections === 'object' && !Array.isArray(source.sections)) {
    source = source.sections;
  }

  const personalInfo = source.personalInfo || source.personal || {};
  const workExperience = source.workExperience || source.experience || [];
  const summary = typeof source.summary === 'string' ? source.summary : source.summary?.summary || '';

  return {
    ...DEFAULT_SECTIONS,
    ...source,
    personalInfo: {
      ...DEFAULT_SECTIONS.personalInfo,
      ...personalInfo,
      jobTitle: personalInfo.jobTitle || personalInfo.title || '',
    },
    summary,
    workExperience: Array.isArray(workExperience) && workExperience.length > 0 ? workExperience : DEFAULT_SECTIONS.workExperience,
    education: Array.isArray(source.education) && source.education.length > 0 ? source.education : DEFAULT_SECTIONS.education,
    skills: Array.isArray(source.skills) ? source.skills : DEFAULT_SECTIONS.skills,
    projects: Array.isArray(source.projects) && source.projects.length > 0 ? source.projects : DEFAULT_SECTIONS.projects,
    certifications: Array.isArray(source.certifications) && source.certifications.length > 0 ? source.certifications : DEFAULT_SECTIONS.certifications,
    languages: Array.isArray(source.languages) && source.languages.length > 0 ? source.languages : DEFAULT_SECTIONS.languages,
  };
}

function serializeResume(resume) {
  if (!resume) return null;

  const plain = resume.toObject ? resume.toObject() : resume;
  return {
    ...plain,
    id: plain.key,
    resumeId: plain.key,
    sections: normalizeSections(plain.sections || DEFAULT_SECTIONS),
  };
}

function ensureDefaultResume() {
  return Resume.findOneAndUpdate(
    { key: 'default' },
    { $setOnInsert: { key: 'default', sections: DEFAULT_SECTIONS } },
    { new: true, upsert: true }
  );
}

async function createDraft(initialSections = {}) {
  const key = `draft-${Date.now()}`;
  const resume = await Resume.create({ key, sections: normalizeSections(initialSections) });
  return serializeResume(resume);
}

async function getDraftByKey(key) {
  const resume = await Resume.findOne({ key });
  return serializeResume(resume);
}

async function listDrafts() {
  const resumes = await Resume.find({}).sort({ updatedAt: -1, createdAt: -1 });
  return resumes.map(serializeResume);
}

async function listResumes() {
  return listDrafts();
}

async function getResumeById(id) {
  return getDraftByKey(id);
}

async function getSections() {
  const resume = await ensureDefaultResume();
  return normalizeSections(resume.sections || DEFAULT_SECTIONS);
}

async function getSection(section) {
  const sections = await getSections();
  return sections.get ? sections.get(section) : sections[section];
}

async function updateSection(section, value) {
  const resume = await ensureDefaultResume();
  const sections = resume.sections instanceof Map ? Object.fromEntries(resume.sections) : normalizeSections(resume.sections || {});
  sections[section] = value;
  resume.sections = sections;
  await resume.save();
  return sections[section];
}

async function updateDraftByKey(key, sections) {
  const resume = await Resume.findOne({ key });

  if (!resume) {
    return null;
  }

  resume.sections = normalizeSections({ ...(resume.sections instanceof Map ? Object.fromEntries(resume.sections) : resume.sections), ...sections });
  await resume.save();
  return serializeResume(resume);
}

async function updateResumeById(id, sections) {
  return updateDraftByKey(id, sections);
}

async function deleteByKey(key) {
  const result = await Resume.deleteOne({ key });
  return result.deletedCount > 0;
}

async function duplicateDraft(key) {
  const original = await Resume.findOne({ key });
  if (!original) return null;

  const newKey = `draft-${Date.now()}`;
  const originalSections = original.sections instanceof Map
    ? Object.fromEntries(original.sections)
    : original.sections || {};

  const duplicatedTitle = (originalSections.title || 'Untitled Resume') + ' (Copy)';
  const newSections = normalizeSections({ ...originalSections, title: duplicatedTitle });

  const copy = await Resume.create({ key: newKey, sections: newSections });
  return serializeResume(copy);
}

module.exports = {
  DEFAULT_SECTIONS,
  normalizeSections,
  serializeResume,
  getSections,
  getSection,
  updateSection,
  createDraft,
  getDraftByKey,
  listDrafts,
  listResumes,
  getResumeById,
  updateDraftByKey,
  updateResumeById,
  deleteByKey,
  duplicateDraft,
  ensureDefaultResume,
};
