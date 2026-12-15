const PUBLIC_APP_URL = 'https://meditypeclick.borderlesstechnology.org/';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isPublicBlobUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      url.hostname.endsWith('.public.blob.vercel-storage.com');
  } catch (_error) {
    return false;
  }
}

module.exports = function handler(req, res) {
  const imageUrl = req.query.image;
  const score = req.query.score || 'MediType & Click Score';
  const title = req.query.title || 'MediType & Click Score';

  if (!isPublicBlobUrl(imageUrl)) {
    return res.status(400).send('A valid public score image URL is required.');
  }

  const safeImageUrl = escapeHtml(imageUrl);
  const safeScore = escapeHtml(score);
  const safeTitle = escapeHtml(title);
  const canonicalUrl = new URL('/api/share-score', PUBLIC_APP_URL);
  canonicalUrl.searchParams.set('image', imageUrl);
  canonicalUrl.searchParams.set('score', score);
  canonicalUrl.searchParams.set('title', title);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(200).send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeScore}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl.toString())}">
  <meta property="og:image" content="${safeImageUrl}">
  <meta property="og:image:secure_url" content="${safeImageUrl}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeScore}">
  <meta name="twitter:image" content="${safeImageUrl}">
  <title>${safeTitle}</title>
</head>
<body>
  <img src="${safeImageUrl}" alt="${safeTitle}" width="1200" height="630">
  <p>${safeScore}</p>
</body>
</html>`);
};
