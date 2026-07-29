const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// POST: Send a message (Public - Anyone can send)
exports.sendMessage = async (req, res) => {
  try {
    const { sender_name, email, subject, message } = req.body;
    const newMessage = await prisma.message.create({
      data: { sender_name, email, subject, message }
    });
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// GET: Read messages (Protected - Only Admin)
exports.getMessages = async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { created_at: 'desc' } // Naye messages pehle dikhenge
    });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};