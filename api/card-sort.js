// Results store for the card sort (public/card-sort), backed by a private
// Vercel Blob store. Each session is one JSON file; the edited cards are
// another. The page reads everything with GET and writes one document at a
// time with POST, so every phone and laptop shares the same Results page.
//
//   GET    /api/card-sort                -> { sessions: [...], config: {...} | null }
//   GET    /api/card-sort?collection=usability -> { sessions: [...] } (the usability test)
//   POST   /api/card-sort  { path, data } -> saves sessions/<id>, usability/<id> or config/study
//   DELETE /api/card-sort?path=sessions/<id>
//
// Needs BLOB_READ_WRITE_TOKEN (added when the store was connected to the project).
import { del, get, list, put } from '@vercel/blob';

const ROOT = 'card-sort/';
const MAX_BYTES = 250 * 1024;
const PATH = /^((sessions|usability)\/[A-Za-z0-9_-]{1,80}|config\/study)$/;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

async function readJson(pathname) {
  const result = await get(pathname, { access: 'private' });
  if (!result) return null;
  try {
    return JSON.parse(await new Response(result.stream).text());
  } catch {
    return null;
  }
}

export async function GET(request) {
  const usability = !!request && new URL(request.url).searchParams.get('collection') === 'usability';
  try {
    const blobs = [];
    let cursor;
    do {
      const page = await list({ prefix: ROOT + (usability ? 'usability/' : 'sessions/'), cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    const sessions = (await Promise.all(blobs.map((b) => readJson(b.pathname)))).filter(Boolean);
    if (usability) return json({ sessions });
    const config = await readJson(ROOT + 'config/study.json');
    return json({ sessions, config });
  } catch (e) {
    return json({ error: 'unavailable', message: String((e && e.message) || e) }, 503);
  }
}

export async function POST(request) {
  let body;
  try {
    const text = await request.text();
    if (text.length > MAX_BYTES) return json({ error: 'invalid_argument', message: 'Too large' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: 'invalid_argument', message: 'Not JSON' }, 400);
  }
  const path = body && body.path;
  const data = body && body.data;
  if (typeof path !== 'string' || !PATH.test(path) || !data || typeof data !== 'object' || Array.isArray(data)) {
    return json({ error: 'invalid_argument', message: 'Bad path or data' }, 400);
  }
  try {
    await put(ROOT + path + '.json', JSON.stringify(data), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
    });
    return json({ ok: true });
  } catch (e) {
    return json({ error: 'unavailable', message: String((e && e.message) || e) }, 503);
  }
}

export async function DELETE(request) {
  const path = new URL(request.url).searchParams.get('path') || '';
  if (!PATH.test(path)) return json({ error: 'invalid_argument', message: 'Bad path' }, 400);
  try {
    await del(ROOT + path + '.json');
    return json({ ok: true });
  } catch (e) {
    return json({ error: 'unavailable', message: String((e && e.message) || e) }, 503);
  }
}
