

const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Save a message
router.post('/', async (req, res) => {
  try {
    const { user, message } = req.body;
    console.log('Saving message:', { user, message }); // Log the message
    const newMessage = new Message({ user, message });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Error saving message:', error); // Log the error
    res.status(500).json({ error: error.message });
  }
});



router.get('/:user1/:user2', async (req, res) => {
  const { user1, user2 } = req.params;

  try {
    const messages = await Message.find({
      $or: [
        { sender: user1, receiver: user2 },
        { sender: user2, receiver: user1 },
      ],
    }).sort({ timestamp: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});


module.exports = router;