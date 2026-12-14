import { apiRequest } from './client';

export async function getUserSetting<T = unknown>(
  key: string,
  signal?: AbortSignal,
): Promise<T | null> {
  const data = await apiRequest<{ key?: string; value?: T } | T>(
    `/api/v1/settings/${encodeURIComponent(key)}`,
    { method: 'GET', signal },
  );
  if (data && typeof data === 'object' && 'value' in data) {
    return (data as { value?: T }).value ?? null;
  }
  return (data as T) ?? null;
}

export async function putUserSetting<T = unknown>(
  key: string,
  value: T,
): Promise<void> {
  await apiRequest(`/api/v1/settings/${encodeURIComponent(key)}`, {
    method: 'PUT',
    body: { value },
  });
}
