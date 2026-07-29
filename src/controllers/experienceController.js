const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch all experience records (Public)
exports.getExperience = async (req, res) => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { created_at: 'desc' }
    });
    res.status(200).json({ success: true, data: experiences });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// POST: Add new experience (Protected)
exports.createExperience = async (req, res) => {
  try {
    const { company, role, start_date, end_date, description } = req.body;
    const newExperience = await prisma.experience.create({
      data: { company, role, start_date, end_date, description }
    });
    res.status(201).json({ success: true, data: newExperience });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};