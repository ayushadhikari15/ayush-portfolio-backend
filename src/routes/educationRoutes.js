const express = require('express');
const { getEducation, createEducation } = require('../controllers/educationController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getEducation);
router.post('/', protect, createEducation);


// Kisi specific ID wale data ko update (Edit) karne ke liye
router.put('/:id', protect, updateControllerFunction);

// Kisi specific ID wale data ko delete karne ke liye
router.delete('/:id', protect, deleteControllerFunction);

module.exports = router;