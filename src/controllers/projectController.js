const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch all projects (Public - Anyone can see)
exports.getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { created_at: 'desc' } // Naye projects pehle dikhenge
    });
    // Frontend ko 'data' array chahiye hota hai (jaise res.json(projects) ya res.json({data: projects}))
    // Tumhara format { success: true, data: projects } hai, make sure admin.tsx isko handle kar raha ho.
    res.status(200).json(projects); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// POST: Add a new project (Protected - Only Admin)
exports.createProject = async (req, res) => {
  try {
    const { title, description, category, technologies, github_url, live_url, image_url, features } = req.body;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        category,
        technologies, 
        github_url,
        live_url,
        image_url,
        features
      }
    });

    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// PUT: Update an existing project (Edit)
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, category, technologies, github_url, live_url, image_url, features } = req.body;

    const updatedProject = await prisma.project.update({
      where: { 
        id: parseInt(id) // URL se id hamesha string aati hai, usko number mein convert karna zaroori hai
      },
      data: {
        title,
        description,
        category,
        technologies,
        github_url,
        live_url,
        image_url,
        features
      }
    });

    res.status(200).json(updatedProject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error updating project' });
  }
};

// DELETE: Delete a project
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.project.delete({
      where: { 
        id: parseInt(id) 
      }
    });

    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error deleting project' });
  }
};