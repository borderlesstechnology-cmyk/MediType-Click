const { put } = require('@vercel/blob');

const MAX_SCORE_IMAGE_SIZE = 3 * 1024 * 1024;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'POST required' });
  }

  if (req.headers['content-type'] !== 'image/png') {
    return res.status(415).json({ error: 'Only PNG images are accepted' });
  }

  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_SCORE_IMAGE_SIZE) {
      return res.status(413).json({ error: 'Score image is too large' });
    }
    chunks.push(chunk);
  }

  if (size === 0) {
    return res.status(400).json({ error: 'Score image is empty' });
  }

  try {
    const blob = await put(
      `scores/${Date.now()}-${Math.random().toString(36).slice(2)}.png`,
      Buffer.concat(chunks),
      {
        access: 'public',
        contentType: 'image/png',
        ttlDays: 7
      }
    );

    return res.status(200).json({ url: blob.url });
  } catch (error) {
    console.error('Score image upload failed:', error);
    return res.status(500).json({ error: 'Could not upload the score image.' });
  }
};
