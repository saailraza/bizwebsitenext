import { useCallback } from 'react';

export async function api(method, url, body) {
  if (!url.endsWith('/')) url += '/';
  const res = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try {
    data = await res.json();
  } catch (e) {}
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong.');
    err.status = res.status;
    throw err;
  }
  return data;
}

export function useGuard(onAuth, say) {
  return useCallback(
    (e) => {
      if (e.status === 401) {
        onAuth();
        return;
      }
      say(e.message, true);
    },
    [onAuth, say]
  );
}

export const lines = (a) => (Array.isArray(a) ? a.join('\n') : '');
export const splitLines = (t) => String(t || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
export const paras = (a) => (Array.isArray(a) ? a.join('\n\n') : '');
export const splitParas = (t) => String(t || '').split(/\n\s*\n/).map((x) => x.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
