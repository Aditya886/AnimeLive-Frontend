export type AuthUiState = 'authenticated' | 'loading' | 'unauthenticated';

/**
 * Determines which auth chrome state to render without flickering logged-out
 * Login / Sign Up buttons while the initial session check is still running.
 */
export function resolveAuthUiState({
  signedIn,
  loading,
}: {
  signedIn: boolean;
  loading: boolean;
}): AuthUiState {
  if (signedIn) return 'authenticated';
  if (loading) return 'loading';
  return 'unauthenticated';
}

/**
 * Derive 1-2 uppercase initials for the circular profile avatar so the header
 * never renders a broken <img> icon or fallback alt text.
 */
export function getAvatarInitials(name?: string | null): string {
  const cleaned = String(name || '').trim();
  if (!cleaned) return 'U';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}
