const express = require('express');
const cors = require('cors');

const app = express();
const port = 5000;

// Enable CORS for development (allows your frontend to access this backend)
app.use(cors());

// Simulated messages data
const messages = [
  { id: 1, user: 'Alice', message: 'Hey team, morning!', timestamp: '2025-07-29T08:01:00Z' },
  { id: 2, user: 'Bob', message: 'Morning Alice!', timestamp: '2025-07-29T08:01:15Z' },
  { id: 3, user: 'Charlie', message: 'Anyone up for lunch later?', timestamp: '2025-07-29T08:02:00Z' },
  { id: 4, user: 'Alice', message: 'Count me in.', timestamp: '2025-07-29T08:02:10Z' },
  { id: 5, user: 'Bob', message: 'Same here!', timestamp: '2025-07-29T08:02:20Z' }
];

// GET /api/messages: Returns the 5 most recent messages
app.get('/api/messages', (req, res) => {
  res.json(messages);
});

// Simulated /ws/chat for real-time events (SSE)
app.get('/ws/chat', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  // Simulating message stream
  let index = 0;
  const messageInterval = setInterval(() => {
    const event = messages[index % messages.length];
    res.write(`data: ${JSON.stringify(event)}\n\n`);
    index++;
  }, 2000); // Send a new message every 2 seconds

  // Simulating typing event
  const typingInterval = setInterval(() => {
    const typingEvent = { user: 'Charlie', typing: true };
    res.write(`data: ${JSON.stringify(typingEvent)}\n\n`);
  }, 5000); // Simulate typing event every 5 seconds

  // Close connection after 30 seconds
  setTimeout(() => {
    clearInterval(messageInterval);
    clearInterval(typingInterval);
    res.end();
  }, 30000); // Stop the stream after 30 seconds
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
