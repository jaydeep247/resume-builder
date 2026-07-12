const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const MAX_TEXT_LENGTH = 30000;

function normalizeText(text) {
  return String(text || '')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
    .slice(0, MAX_TEXT_LENGTH);
}

async function parseResumeUpload(file) {
  if (!file?.buffer) {
    const err = new Error('Please upload a resume file.');
    err.status = 400;
    throw err;
  }

  const mime = file.mimetype;
  const name = (file.originalname || '').toLowerCase();
  let text = '';

  if (mime === 'application/pdf' || name.endsWith('.pdf')) {
    const parsed = await pdfParse(file.buffer);
    text = parsed.text;
  } else if (
    mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    name.endsWith('.docx')
  ) {
    const parsed = await mammoth.extractRawText({ buffer: file.buffer });
    text = parsed.value;
  } else if (mime.startsWith('text/') || name.endsWith('.txt') || name.endsWith('.md')) {
    text = file.buffer.toString('utf8');
  } else {
    const err = new Error('Unsupported resume file. Upload PDF, DOCX, TXT, or MD.');
    err.status = 400;
    throw err;
  }

  const normalized = normalizeText(text);
  if (normalized.length < 80) {
    const err = new Error('Could not read enough resume text from this file. Try a text-based PDF, DOCX, or TXT file.');
    err.status = 400;
    throw err;
  }

  return {
    fileName: file.originalname,
    mimeType: file.mimetype,
    text: normalized,
  };
}

module.exports = { parseResumeUpload };
