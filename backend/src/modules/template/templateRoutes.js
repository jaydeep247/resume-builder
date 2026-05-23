const express = require('express');
const router = express.Router();
const { getTemplates, getTemplate } = require('./templateController');

// GET /api/templates
router.get('/', getTemplates);

// GET /api/templates/:id
router.get('/:id', getTemplate);

module.exports = router;
