const { del, list } = require('@vercel/blob');

const SCORE_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'GET required' });
  }

  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret || req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const cutoff = Date.now() - SCORE_RETENTION_MS;
  let cursor;
  let scanned = 0;
  let deleted = 0;

  try {
    do {
      const page = await list({
        prefix: 'scores/',
        limit: 1000,
        cursor
      });
      const expiredUrls = page.blobs
        .filter(blob => new Date(blob.uploadedAt).getTime() < cutoff)
        .map(blob => blob.url);

      if (expiredUrls.length > 0) {
        await del(expiredUrls);
        deleted += expiredUrls.length;
      }

      scanned += page.blobs.length;
      cursor = page.cursor;
    } while (cursor);

    return res.status(200).json({ scanned, deleted });
  } catch (error) {
    console.error('Score image cleanup failed:', error);
    return res.status(500).json({ error: 'Could not clean up score images.' });
  }
};
