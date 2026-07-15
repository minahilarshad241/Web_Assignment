const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const groupRoutes = require('./routes/groupRoutes');
const userRoutes = require('./routes/user');

dotenv.config();

const app = express();
const START_PORT = parseInt(process.env.PORT, 10) || 5000;
const MAX_PORT_TRIES = 5;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'StudyNest backend is running' });
});

const startServer = (port, attempt = 1) => {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      if (attempt >= MAX_PORT_TRIES) {
        console.error(`Port ${port} is already in use and no fallback port available after ${attempt} attempts.`);
        process.exit(1);
      }

      const nextPort = port + 1;
      console.warn(`Port ${port} is in use. Trying port ${nextPort}...`);
      startServer(nextPort, attempt + 1);
    } else {
      console.error('Server error:', error);
      process.exit(1);
    }
  });
};

connectDB()
  .then(() => {
    startServer(START_PORT);
  })
  .catch((error) => {
    console.error('Failed to connect to database:', error.message);
    process.exit(1);
  });
