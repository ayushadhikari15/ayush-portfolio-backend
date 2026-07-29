const express = require('express');
const { getProfile, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');



const router = express.Router();

// GET request profile dekhne ke liye
router.get('/', getProfile);

// PUT request profile ko create ya update karne ke liye (Kyunki profile ek hi hoti hai)
router.put('/', protect, updateProfile); 

router.post('/', protect, updateProfile);


module.exports = router;