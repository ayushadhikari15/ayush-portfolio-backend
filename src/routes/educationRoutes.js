const express = require('express');
const { getEducation, createEducation } = require('../controllers/educationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getEducation);
router.post('/', protect, createEducation);

module.exports = router;