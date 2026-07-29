const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// 1. Sabhi routes ko yahan import karo
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');
const messageRoutes = require('./routes/messageRoutes');
const educationRoutes = require('./routes/educationRoutes');
const experienceRoutes = require('./routes/experienceRoutes');
const profileRoutes = require('./routes/profileRoutes');

// 2. App yahan initialize ho raha hai
const app = express();


app.set('trust proxy', 1);


// 3. Middlewares for Security and Logging
app.use(helmet());
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests
app.use(morgan('dev')); // Logs API requests in the terminal

// 4. Basic Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { success: false, message: 'Too many requests, please try again later.' }
});
app.use('/api', limiter);

// 5. APIs Routes (app initialize hone ke baad hi routes aayenge)
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/experience', experienceRoutes);
app.use('/api/profile', profileRoutes);

// 6. Test Route
app.get('/', (req, res) => {
  res.json({ success: true, message: "Ayush's Portfolio API is running!" });
});

// 7. 404 Route handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

module.exports = app;