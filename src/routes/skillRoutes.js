const express = require('express');
const { getSkills, createSkill } = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getSkills);
router.post('/', protect, createSkill); // Auth required for creating


// Kisi specific ID wale data ko update (Edit) karne ke liye
router.put('/:id', protect, updateControllerFunction);

// Kisi specific ID wale data ko delete karne ke liye
router.delete('/:id', protect, deleteControllerFunction);

module.exports = router;