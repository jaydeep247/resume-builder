const express = require('express');
const router = express.Router();
const { listSections, getSection, updateSection } = require('../controllers/resumeController');

router.get('/', listSections);
router.get('/:section', getSection);
router.put('/:section', updateSection);

module.exports = router;
