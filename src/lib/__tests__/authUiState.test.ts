import { describe, expect, it } from 'vitest';
import { getAvatarInitials, resolveAuthUiState } from '../authUiState';

describe('resolveAuthUiState', () => {
  it('returns loading while initial session is resolving and user is not yet signed in', () => {
    expect(resolveAuthUiState({ signedIn: false, loading: true })).toBe('loading');
  });

  it('returns unauthenticated only when session check finished and user is logged out', () => {
    expect(resolveAuthUiState({ signedIn: false, loading: false })).toBe('unauthenticated');
  });

  it('returns authenticated whenever a valid session exists, even if profile/refresh is loading', () => {
    expect(resolveAuthUiState({ signedIn: true, loading: false })).toBe('authenticated');
    expect(resolveAuthUiState({ signedIn: true, loading: true })).toBe('authenticated');
  });
});

describe('getAvatarInitials', () => {
  it('derives clean uppercase initials from usernames and display names', () => {
    expect(getAvatarInitials('adiaditya144')).toBe('AD');
    expect(getAvatarInitials('John Doe')).toBe('JD');
    expect(getAvatarInitials('A')).toBe('A');
    expect(getAvatarInitials('')).toBe('U');
    expect(getAvatarInitials(null)).toBe('U');
  });
});
