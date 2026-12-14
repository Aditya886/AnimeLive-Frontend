import { apiRequest } from './client';

export interface AdminStatsResponse {
  [key: string]: unknown;
}

export interface ClientLogPayload {
  level: 'info' | 'warn' | 'error';
  message: string;
  context?: Record<string, unknown>;
}

export async function fetchAdminStats(
  signal?: AbortSignal,
): Promise<AdminStatsResponse> {
  return apiRequest<AdminStatsResponse>('/api/v1/admin/stats', {
    method: 'GET',
    signal,
  });
}

export async function fetchBackendMetrics(
  signal?: AbortSignal,
): Promise<Record<string, unknown>> {
  return apiRequest<Record<string, unknown>>('/api/v1/metrics', {
    method: 'GET',
    signal,
  });
}

export async function postClientLog(payload: ClientLogPayload): Promise<void> {
  await apiRequest('/api/v1/logs', {
    method: 'POST',
    requireAuth: false,
    body: payload,
  });
}
