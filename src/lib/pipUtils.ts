/**
 * Pure, defensive helpers for the native browser Picture-in-Picture API
 * (`document.pictureInPicture` / `video.requestPictureInPicture`).
 *
 * Gracefully handles unsupported browsers (e.g. iOS Safari, older Firefox),
 * already-active PiP states, and browser permission/gesture rejections.
 */

export function isNativePipSupported(video?: HTMLVideoElement | null): boolean {
  if (typeof document === 'undefined') return false;
  if (!('pictureInPictureEnabled' in document) || !document.pictureInPictureEnabled) {
    return false;
  }
  if (video) {
    if (video.disablePictureInPicture) return false;
    return typeof video.requestPictureInPicture === 'function';
  }
  return (
    typeof HTMLVideoElement !== 'undefined' &&
    typeof HTMLVideoElement.prototype?.requestPictureInPicture === 'function'
  );
}

export function isVideoInNativePip(video?: HTMLVideoElement | null): boolean {
  if (typeof document === 'undefined') return false;
  const activeEl = document.pictureInPictureElement;
  if (!activeEl) return false;
  if (video) return activeEl === video;
  return true;
}

export async function safeEnterNativePip(
  video: HTMLVideoElement | null | undefined,
): Promise<{ ok: boolean; reason?: 'unsupported' | 'rejected' }> {
  if (!video || !isNativePipSupported(video)) {
    return { ok: false, reason: 'unsupported' };
  }
  if (isVideoInNativePip(video)) {
    return { ok: true };
  }
  try {
    await video.requestPictureInPicture();
    return { ok: true };
  } catch {
    return { ok: false, reason: 'rejected' };
  }
}

export async function safeExitNativePip(
  video?: HTMLVideoElement | null,
): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const activeEl = document.pictureInPictureElement;
  if (!activeEl) return false;
  if (video && activeEl !== video) return false;
  if (typeof document.exitPictureInPicture !== 'function') return false;
  try {
    await document.exitPictureInPicture();
    return true;
  } catch {
    return false;
  }
}
