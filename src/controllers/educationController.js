const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch all education records (Public)
exports.getEducation = async (req, res) => {
  try {
    const educationList = await prisma.education.findMany({
      orderBy: { created_at: 'desc' }
    });
    res.status(200).json({ success: true, data: educationList });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// POST: Add new education (Protected)
exports.createEducation = async (req, res) => {
  try {
    const { institution, degree, start_date, end_date, description } = req.body;
    const newEducation = await prisma.education.create({
      data: { institution, degree, start_date, end_date, description }
    });
    res.status(201).json({ success: true, data: newEducation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};