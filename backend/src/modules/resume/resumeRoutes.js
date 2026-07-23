const express = require('express');
const router = express.Router();
const { requireAuth } = require('../../middlewares/requireAuth');
const {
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
} = require('./resumeController');

router.use(requireAuth);

router.get('/', listResumes);
router.post('/', createResume);
router.get('/drafts', listDrafts);
router.get('/draft/:id', getDraft);
router.put('/draft/:id', updateDraft);
router.get('/:id', getResume);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);
router.post('/:id/duplicate', duplicateResume);
router.get('/section/:section', getSection);
router.put('/section/:section', updateSection);

module.exports = router;
