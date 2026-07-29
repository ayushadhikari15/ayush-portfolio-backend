const express = require('express');
const { getExperience, createExperience } = require('../controllers/experienceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getExperience);
router.post('/', protect, createExperience);

module.exports = router;