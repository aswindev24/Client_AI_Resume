const express = require('express');
const { chatInterview, getInterview } = require('../controllers/interviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/chat', protect, chatInterview);
router.get('/:id', protect, getInterview);

module.exports = router;
