/**
 * Optional casual inspection deterrent.
 *
 * Note: Client-side JavaScript cannot prevent someone from opening browser
 * Developer Tools (for example via browser menus or before page load). This
 * module only discourages casual right-click and shortcut inspection while
 * preserving typing, forms, accessibility, video playback, and navigation.
 *
 * Set `VITE_ENABLE_INSPECTION_DETERRENT=true` to enable the deterrent.
 */

export const INSPECTION_DETERRENT_ENABLED =
  import.meta.env.VITE_ENABLE_INSPECTION_DETERRENT === 'true';

export interface DeterrentOptions {
  enabled?: boolean;
}

export function isEditableEventTarget(target: EventTarget | null): boolean {
  if (!target || typeof (target as HTMLElement).tagName !== 'string') {
    return false;
  }
  const el = target as HTMLElement;
  const tag = el.tagName.toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return true;
  }
  if (el.isContentEditable) {
    return true;
  }
  return typeof el.closest === 'function' && Boolean(el.closest('[contenteditable="true"]'));
}

export function isBlockedDevtoolsShortcut(
  event: Pick<KeyboardEvent, 'key' | 'code' | 'ctrlKey' | 'metaKey' | 'shiftKey' | 'altKey'>,
): boolean {
  const key = (event.key || '').toLowerCase();

  // F12
  if (key === 'f12' || event.code === 'F12') {
    return true;
  }

  // Windows/Linux: Ctrl+Shift+I/J/C or Ctrl+U (view source)
  if (event.ctrlKey && !event.metaKey && !event.altKey) {
    if (event.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
      return true;
    }
    if (!event.shiftKey && key === 'u') {
      return true;
    }
  }

  // macOS: Cmd+Option+I/J/C or Cmd+Option+U (or Cmd+U)
  if (event.metaKey && !event.ctrlKey) {
    if (event.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u')) {
      return true;
    }
  }

  return false;
}

export function initInspectionDeterrent(
  options: DeterrentOptions = {},
): () => void {
  const enabled = options.enabled ?? INSPECTION_DETERRENT_ENABLED;
  if (!enabled || typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {};
  }

  const onContextMenu = (event: MouseEvent) => {
    if (isEditableEventTarget(event.target)) {
      return;
    }
    event.preventDefault();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (isEditableEventTarget(event.target)) {
      return;
    }
    if (isBlockedDevtoolsShortcut(event)) {
      event.preventDefault();
    }
  };

  document.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('keydown', onKeyDown, true);

  return () => {
    document.removeEventListener('contextmenu', onContextMenu);
    window.removeEventListener('keydown', onKeyDown, true);
  };
}
