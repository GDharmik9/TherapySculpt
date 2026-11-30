import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-static';

function contentType(file: string): string {
  if (file.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (file.endsWith('.json')) return 'application/json; charset=utf-8';
  if (file.endsWith('.css')) return 'text/css; charset=utf-8';
  if (file.endsWith('.png')) return 'image/png';
  if (file.endsWith('.svg')) return 'image/svg+xml';
  if (file.endsWith('.ico')) return 'image/x-icon';
  if (file.endsWith('.woff2')) return 'font/woff2';
  return 'text/html; charset=utf-8';
}

export async function GET(request: Request): Promise<Response> {
  const pathname = new URL(request.url).pathname;
  const relativePath = pathname === '/mobile' || pathname === '/mobile/' ? 'index.html' : pathname.slice('/mobile/'.length);
  const root = path.resolve(process.cwd(), 'public/mobile');
  const file = path.resolve(root, relativePath);
  if (file !== root && !file.startsWith(`${root}${path.sep}`)) return new Response('Not found', { status: 404 });
  try {
    const body = await readFile(file);
    const responseBody = relativePath === 'index.html'
      ? body.toString('utf8').replaceAll('"/_expo/', '"/mobile/_expo/')
      : body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength) as ArrayBuffer;
    return new Response(responseBody, { headers: { 'Content-Type': contentType(file), 'Cache-Control': relativePath === 'index.html' ? 'no-cache' : 'public, max-age=31536000, immutable' } });
  } catch {
    return new Response('Mobile preview not found', { status: 404 });
  }
}
