const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Бот работает');
});

app.post('/', (req, res) => {
  const { session, request, version } = req.body || {};
  const userText = request?.original_utterance || request?.command || '';

  res.json({
    response: {
      text: userText
        ? `Сервер работает, ты сказал: ${userText}`
        : 'Привет! Сервер на Railway подключён к Марусе.',
      end_session: false,
    },
    session: {
      session_id: session?.session_id,
      message_id: session?.message_id,
      user_id: session?.user_id,
    },
    version: version || '1.0',
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${port}`);
});
