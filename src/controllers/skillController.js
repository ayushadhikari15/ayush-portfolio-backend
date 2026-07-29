const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch all skills (Public)
exports.getSkills = async (req, res) => {
  try {
    const skills = await prisma.skill.findMany();
    res.status(200).json({ success: true, data: skills });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// POST: Add a new skill (Protected - Only Admin)
exports.createSkill = async (req, res) => {
  try {
    const { name, category, proficiency } = req.body;
    const skill = await prisma.skill.create({
      data: { name, category, proficiency }
    });
    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};