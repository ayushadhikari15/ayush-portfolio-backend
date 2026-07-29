const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getExperience = async (req, res) => {
  try {
    const experience = await prisma.experience.findMany({ orderBy: { created_at: 'desc' } });
    res.status(200).json(experience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.createExperience = async (req, res) => {
  try {
    const experience = await prisma.experience.create({ data: req.body });
    res.status(201).json(experience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateExperience = async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.id;
    delete data.created_at;

    const experience = await prisma.experience.update({
      where: { id: parseInt(req.params.id) },
      data: data
    });
    res.status(200).json(experience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteExperience = async (req, res) => {
  try {
    await prisma.experience.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};