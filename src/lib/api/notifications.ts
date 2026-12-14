import { apiRequest } from './client';

export interface BackendNotification {
  id: string | number;
  type?: string;
  message?: string;
  anime_id?: number | null;
  read?: boolean | string | number;
  created_at?: string | null;
}

export async function fetchBackendNotifications(
  signal?: AbortSignal,
): Promise<BackendNotification[]> {
  const data = await apiRequest<
    BackendNotification[] | { notifications?: BackendNotification[] }
  >('/api/v1/notifications', { method: 'GET', signal });

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.notifications)) return data.notifications;
  return [];
}

export async function markBackendNotificationRead(id: string): Promise<void> {
  await apiRequest(`/api/v1/notifications/${encodeURIComponent(id)}/read`, {
    method: 'PUT',
  });
}

export async function markAllBackendNotificationsRead(): Promise<void> {
  await apiRequest('/api/v1/notifications/read-all', {
    method: 'PUT',
  });
}
