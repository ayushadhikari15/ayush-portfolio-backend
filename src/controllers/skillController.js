const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getSkills = async (req, res) => {
  try {
    const skills = await prisma.skill.findMany();
    res.status(200).json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.createSkill = async (req, res) => {
  try {
    const skill = await prisma.skill.create({ data: req.body });
    res.status(201).json(skill);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateSkill = async (req, res) => {
  try {
    const data = { ...req.body };
    delete data.id;

    const skill = await prisma.skill.update({
      where: { id: parseInt(req.params.id) },
      data: data
    });
    res.status(200).json(skill);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    await prisma.skill.delete({ where: { id: parseInt(req.params.id) } });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};