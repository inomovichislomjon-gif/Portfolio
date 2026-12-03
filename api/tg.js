export default async function handler(req, res) {
  const r = await fetch('https://t.me/s/inomovichuz');
  const html = await r.text();
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  res.status(200).send(html);
}
