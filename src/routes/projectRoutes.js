const express = require('express');
const { getProjects, createProject } = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route (Frontend par projects dikhane ke liye)
router.get('/', getProjects);

// Protected route (Sirf tumhare admin panel se add karne ke liye)
router.post('/', protect, createProject);

module.exports = router;