import { describe, expect, it } from 'vitest';
import {
  isBlockedDevtoolsShortcut,
  isEditableEventTarget,
} from '../inspectionDeterrent';

describe('inspectionDeterrent', () => {
  it('blocks F12, Ctrl+Shift+I/J/C, Ctrl+U, and Cmd+Opt+I/J/C/U', () => {
    expect(
      isBlockedDevtoolsShortcut({
        key: 'F12',
        code: 'F12',
        ctrlKey: false,
        metaKey: false,
        shiftKey: false,
        altKey: false,
      }),
    ).toBe(true);

    for (const key of ['I', 'j', 'C']) {
      expect(
        isBlockedDevtoolsShortcut({
          key,
          code: `Key${key.toUpperCase()}`,
          ctrlKey: true,
          metaKey: false,
          shiftKey: true,
          altKey: false,
        }),
      ).toBe(true);
    }

    expect(
      isBlockedDevtoolsShortcut({
        key: 'u',
        code: 'KeyU',
        ctrlKey: true,
        metaKey: false,
        shiftKey: false,
        altKey: false,
      }),
    ).toBe(true);

    for (const key of ['i', 'j', 'c', 'u']) {
      expect(
        isBlockedDevtoolsShortcut({
          key,
          code: `Key${key.toUpperCase()}`,
          ctrlKey: false,
          metaKey: true,
          shiftKey: false,
          altKey: true,
        }),
      ).toBe(true);
    }
  });

  it('allows normal playback, navigation, and typing shortcuts', () => {
    for (const sample of [
      { key: ' ', code: 'Space', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false },
      { key: 'ArrowRight', code: 'ArrowRight', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false },
      { key: 'ArrowLeft', code: 'ArrowLeft', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false },
      { key: 'f', code: 'KeyF', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false },
      { key: 'm', code: 'KeyM', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false },
      { key: 'c', code: 'KeyC', ctrlKey: true, metaKey: false, shiftKey: false, altKey: false },
      { key: 'v', code: 'KeyV', ctrlKey: false, metaKey: true, shiftKey: false, altKey: false },
    ]) {
      expect(isBlockedDevtoolsShortcut(sample)).toBe(false);
    }
  });

  it('recognizes editable targets so forms and inputs remain unaffected', () => {
    expect(isEditableEventTarget({ tagName: 'INPUT' } as unknown as EventTarget)).toBe(true);
    expect(isEditableEventTarget({ tagName: 'TEXTAREA' } as unknown as EventTarget)).toBe(true);
    expect(isEditableEventTarget({ tagName: 'SELECT' } as unknown as EventTarget)).toBe(true);
    expect(
      isEditableEventTarget({
        tagName: 'DIV',
        isContentEditable: true,
      } as unknown as EventTarget),
    ).toBe(true);
    expect(
      isEditableEventTarget({
        tagName: 'DIV',
        isContentEditable: false,
        closest: () => null,
      } as unknown as EventTarget),
    ).toBe(false);
  });
});
