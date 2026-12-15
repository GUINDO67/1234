exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 200, body: 'ok' };
  const u = JSON.parse(event.body || '{}');
  const msg = u.message || u.channel_post;
  if (msg && msg.text) {
    const m = msg.text.match(/#N(\d+)/);
    const text = m ? 'Jeu #' + m[1] + ' reçu.' : 'Envoie un jeu : #N123.';
    await fetch('https://api.telegram.org/bot' + process.env.BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: msg.chat.id, text })
    });
  }
  return { statusCode: 200, body: 'ok' };
};
