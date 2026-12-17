export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
  });
}

export function errorResponse(
  message: string,
  status = 400,
  extraHeaders: Record<string, string> = {},
): Response {
  return jsonResponse({ error: message }, status, extraHeaders);
}

export async function readJsonBody<T = Record<string, unknown>>(
  req: Request,
  maxBytes = 64 * 1024,
): Promise<{ ok: true; data: T } | { ok: false; response: Response }> {
  const contentLength = Number(req.headers.get('Content-Length') || 0);
  if (contentLength > maxBytes) {
    return { ok: false, response: errorResponse('request body too large', 413) };
  }
  const text = await req.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    return { ok: false, response: errorResponse('request body too large', 413) };
  }
  if (!text.trim()) {
    return { ok: true, data: {} as T };
  }
  try {
    return { ok: true, data: JSON.parse(text) as T };
  } catch {
    return { ok: false, response: errorResponse('invalid JSON payload', 400) };
  }
}

export function parsePositiveInt(raw: string | undefined): number | null {
  if (!raw || !/^\d+$/.test(raw.trim())) return null;
  const n = Number(raw.trim());
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}
