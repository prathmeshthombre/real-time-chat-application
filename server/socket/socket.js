


const Message = require('../models/Message');

const configureSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('sendMessage', async ({ user, message }) => {
      const newMsg = new Message({
        user,
        message,
        timestamp: Date.now(),
      });

      await newMsg.save();
      io.emit('receiveMessage', newMsg);
    });

    socket.on('disconnect', () => {
      console.log('A user disconnected:', socket.id);
    });
  });
};

module.exports = configureSocket;

