
const express = require('express');
require('dotenv').config(); 
const cors = require('cors');
const http = require('http');
const connectDB = require('./config/db');
const messageRoutes = require('./routes/messageRoutes');
const configureSocket = require('./socket/socket');
const authRoutes = require('./routes/auth'); 
const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/messages', messageRoutes);
app.use('/api/auth', authRoutes); 

// Configure Socket.IO
const io = require('socket.io')(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://192.168.43.27:3000'], // Allow frontend to connect
    methods: ['GET', 'POST'],
  },
});
configureSocket(io);

// Start Server
const PORT = process.env.PORT || 5000;
//const HOST = '192.168.1.3'; // Bind to all network interfaces
const HOST = '192.168.43.27';

server.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});


