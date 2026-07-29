const express = require('express');
const { sendMessage, getMessages } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', sendMessage); // Public (No auth required)
router.get('/', protect, getMessages); // Auth required to read

module.exports = router;