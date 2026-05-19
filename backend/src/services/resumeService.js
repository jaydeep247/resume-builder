const Resume = require('../models/resumeModel');

const DEFAULT_SECTIONS = {
  personal: {
    fullName: 'Jordan Alexander',
    title: 'Senior Product Designer',
    email: 'jordan@email.com',
    phone: '+1 555 123 4567',
    location: 'London, UK',
    website: 'linkedin.com/in/jordan',
  },
  summary: {
    summary: 'Senior designer with 8+ years building enterprise SaaS. Specialized in design systems and accessibility.',
  },
  experience: [
    {
      id: 'exp-1',
      title: 'Senior Product Designer',
      company: 'Metasphere Digital',
      start: 'Jan 2021',
      end: 'Present',
      description: 'Led design system migration for 40+ teams. Increased velocity 30%.',
    },
    {
      id: 'exp-2',
      title: 'Visual Designer',
      company: 'Hyperline',
      start: '2018',
      end: '2021',
      description: 'Built brand and product visuals for a fast-growing startup.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of Design',
      degree: 'B.Des. Interaction Design',
      start: '2014',
      end: '2018',
    },
  ],
  skills: ['Figma', 'Design Systems', 'React', 'Tailwind', 'Accessibility', 'Prototyping'],
  projects: [
    {
      id: 'proj-1',
      name: 'Design System Redesign',
      description: 'Unified 40+ product surfaces with reusable tokens and components.',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Google UX Design Certificate',
      issuer: 'Google',
      year: '2020',
    },
  ],
  languages: ['English', 'French'],
};

function ensureDefaultResume() {
  return Resume.findOneAndUpdate(
    { key: 'default' },
    { $setOnInsert: { key: 'default', sections: DEFAULT_SECTIONS } },
    { new: true, upsert: true }
  );
}

async function getSections() {
  const resume = await ensureDefaultResume();
  return resume.sections || DEFAULT_SECTIONS;
}

async function getSection(section) {
  const sections = await getSections();
  return sections.get ? sections.get(section) : sections[section];
}

async function updateSection(section, value) {
  const resume = await ensureDefaultResume();
  const sections = resume.sections instanceof Map ? Object.fromEntries(resume.sections) : { ...(resume.sections || {}) };
  sections[section] = value;
  resume.sections = sections;
  await resume.save();
  return sections[section];
}

module.exports = {
  DEFAULT_SECTIONS,
  getSections,
  getSection,
  updateSection,
};
