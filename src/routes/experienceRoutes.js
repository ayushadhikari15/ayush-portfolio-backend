const express = require('express');
const { getExperience, createExperience } = require('../controllers/experienceController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getExperience);
router.post('/', protect, createExperience);


// Kisi specific ID wale data ko update (Edit) karne ke liye
router.put('/:id', protect, updateControllerFunction);

// Kisi specific ID wale data ko delete karne ke liye
router.delete('/:id', protect, deleteControllerFunction);


module.exports = router;