const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch all projects (Public - Anyone can see)
exports.getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { created_at: 'desc' } // Naye projects pehle dikhenge
    });
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// POST: Add a new project (Protected - Only Admin)
exports.createProject = async (req, res) => {
  try {
    const { title, description, category, technologies, github_url, live_url } = req.body;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        category,
        technologies, // JSON format mein hoga (e.g., ["Node.js", "React"])
        github_url,
        live_url
      }
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};