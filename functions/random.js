export default async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const dir = url.searchParams.get('dir');

  if (!dir) {
    return new Response('missing dir parameter', { status: 400 });
  }

  if (!/^[a-zA-Z0-9._/-]+$/.test(dir) || dir.includes('..') || dir.startsWith('/')) {
    return new Response('invalid dir parameter', { status: 400 });
  }

  let map;
  try {
    const listUrl = new URL('/assets/list.json', url.origin);
    const resp = await fetch(listUrl.toString());

    if (!resp.ok) {
      return new Response('list.json not found', { status: 500 });
    }
    map = await resp.json();
  } catch {
    return new Response('failed to load list.json', { status: 500 });
  }

  const files = map[dir];
  if (!Array.isArray(files) || files.length === 0) {
    return new Response('no files in this directory', { status: 404 });
  }

  const picked = files[Math.floor(Math.random() * files.length)];
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL(picked, url.origin).toString(),
      'Cache-Control': 'no-store'
    }
  });
}
