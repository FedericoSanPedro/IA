const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');

router.post('/documents', documentController.createDocument);
router.get('/documents', documentController.getDocuments);

module.exports = router;
