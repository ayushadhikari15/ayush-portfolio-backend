const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getEducation = async (req, res) => {
  try {
    const education = await prisma.education.findMany({ orderBy: { created_at: 'desc' } });
    res.status(200).json(education);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.createEducation = async (req, res) => {
  try {
    const education = await prisma.education.create({ data: req.body });
    res.status(201).json(education);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateEducation = async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.id;
    delete data.created_at;

    const education = await prisma.education.update({
      where: { id: parseInt(req.params.id) },
      data: data
    });
    res.status(200).json(education);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteEducation = async (req, res) => {
  try {
    await prisma.education.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};