import { apiRequest } from './client';

export interface BackendProfile {
  id?: string;
  username?: string;
  display_name?: string;
  avatar_url?: string | null;
  bio?: string | null;
  location?: string | null;
  socials?: Record<string, string>;
  created_at?: string;
}

export interface UpdateProfilePayload {
  username?: string;
  display_name?: string;
  avatar_url?: string | null;
  bio?: string | null;
  location?: string | null;
  socials?: Record<string, string>;
}

export async function getPublicProfile(
  username: string,
  signal?: AbortSignal,
): Promise<BackendProfile> {
  return apiRequest<BackendProfile>(
    `/api/v1/profile/${encodeURIComponent(username.trim())}`,
    { method: 'GET', requireAuth: false, signal },
  );
}

export async function updateMyProfile(
  payload: UpdateProfilePayload,
): Promise<BackendProfile> {
  // Strip undefined fields so unedited profile fields are not overwritten
  const cleanPayload: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) cleanPayload[key] = value;
  }
  return apiRequest<BackendProfile>('/api/v1/profile', {
    method: 'PUT',
    body: cleanPayload,
  });
}
