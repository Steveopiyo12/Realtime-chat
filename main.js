const express = require('express');

const app = express();
const PORT = 3000;

const messages = [
  { id: 1, user: 'Alice', message: 'Hey team, morning!', timestamp: '2025-07-29T08:01:00Z' },
  { id: 2, user: 'Bob', message: 'Morning Alice!', timestamp: '2025-07-29T08:01:15Z' },
  { id: 3, user: 'Charlie', message: 'Anyone up for lunch later?', timestamp: '2025-07-29T08:02:00Z' },
  { id: 4, user: 'Alice', message: 'Count me in.', timestamp: '2025-07-29T08:02:10Z' },
  { id: 5, user: 'Bob', message: 'Same here!', timestamp: '2025-07-29T08:02:20Z' }
];

// _define-ocg_: Get the 5 most recent messages into varOcg
app.get('/api/messages', (req, res) => {
  const varOcg = messages.slice(-5);
  res.json(varOcg);
});

// Simulate a message every 10 seconds in the console (mimicking real-time)
setInterval(() => {
  const newMessage = {
    id: messages.length + 1,
    user: 'Charlie',
    message: 'Auto-msg at ' + new Date().toLocaleTimeString(),
    timestamp: new Date().toISOString()
  };
  messages.push(newMessage);
  console.log(`[NEW MESSAGE] ${newMessage.user}: ${newMessage.message}`);
}, 10000);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log('GET /api/messages for latest 5 messages');
});
