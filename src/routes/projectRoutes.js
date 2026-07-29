const express = require('express');
// Yahan updateProject aur deleteProject ko bhi import karna padega
const { getProjects, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route (Frontend par projects dikhane ke liye)
router.get('/', getProjects);

// Protected route (Sirf tumhare admin panel se add karne ke liye)
router.post('/', protect, createProject);

// Kisi specific ID wale data ko update (Edit) karne ke liye
router.put('/:id', protect, updateProject);

// Kisi specific ID wale data ko delete karne ke liye
router.delete('/:id', protect, deleteProject);

module.exports = router;