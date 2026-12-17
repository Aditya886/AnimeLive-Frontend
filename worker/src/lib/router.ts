import type { RequestContext } from '../types/env';

export type Handler = (rc: RequestContext) => Promise<Response> | Response;

interface Route {
  method: string;
  segments: string[];
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  add(method: string, path: string, handler: Handler): void {
    const clean = path.replace(/\/+$/, '') || '/';
    const segments = clean === '/' ? [] : clean.slice(1).split('/');
    this.routes.push({ method: method.toUpperCase(), segments, handler });
  }

  get(path: string, handler: Handler): void {
    this.add('GET', path, handler);
  }
  head(path: string, handler: Handler): void {
    this.add('HEAD', path, handler);
  }
  post(path: string, handler: Handler): void {
    this.add('POST', path, handler);
  }
  put(path: string, handler: Handler): void {
    this.add('PUT', path, handler);
  }
  patch(path: string, handler: Handler): void {
    this.add('PATCH', path, handler);
  }
  delete(path: string, handler: Handler): void {
    this.add('DELETE', path, handler);
  }

  match(
    method: string,
    pathname: string,
  ): { handler: Handler; params: Record<string, string> } | null {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const reqSegs = clean === '/' ? [] : clean.slice(1).split('/');
    const upper = method.toUpperCase();

    for (const route of this.routes) {
      if (route.method !== upper) continue;
      if (route.segments.length !== reqSegs.length) continue;

      const params: Record<string, string> = {};
      let ok = true;
      for (let i = 0; i < route.segments.length; i += 1) {
        const pat = route.segments[i];
        const val = reqSegs[i];
        if (pat.startsWith('{') && pat.endsWith('}')) {
          params[pat.slice(1, -1)] = decodeURIComponent(val);
        } else if (pat !== val) {
          ok = false;
          break;
        }
      }
      if (ok) return { handler: route.handler, params };
    }
    return null;
  }
}
