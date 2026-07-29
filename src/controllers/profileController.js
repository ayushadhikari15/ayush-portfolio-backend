const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// GET: Fetch the profile (Public)
exports.getProfile = async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst(); 
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// PUT: Update or Create Profile (Protected)
exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, resume_url, github_url, linkedin_url } = req.body;
    const existingProfile = await prisma.profile.findFirst();

    let profile;
    if (existingProfile) {
      // Agar profile pehle se hai, toh update karo
      profile = await prisma.profile.update({
        where: { id: existingProfile.id },
        data: { name, bio, resume_url, github_url, linkedin_url }
      });
    } else {
      // Agar nahi hai, toh nayi banao
      profile = await prisma.profile.create({
        data: { name, bio, resume_url, github_url, linkedin_url }
      });
    }

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};