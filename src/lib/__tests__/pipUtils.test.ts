import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  isNativePipSupported,
  isVideoInNativePip,
  safeEnterNativePip,
  safeExitNativePip,
} from '../pipUtils';

describe('pipUtils', () => {
  const originalDoc = globalThis.document;

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(globalThis, 'document', {
      value: originalDoc,
      configurable: true,
    });
  });

  it('reports unsupported cleanly when pictureInPictureEnabled is false or missing', () => {
    Object.defineProperty(globalThis, 'document', {
      value: { pictureInPictureEnabled: false },
      configurable: true,
    });
    expect(isNativePipSupported()).toBe(false);

    const fakeVideo = {
      disablePictureInPicture: false,
      requestPictureInPicture: vi.fn(),
    } as unknown as HTMLVideoElement;
    expect(isNativePipSupported(fakeVideo)).toBe(false);
  });

  it('reports unsupported when video has disablePictureInPicture=true', () => {
    Object.defineProperty(globalThis, 'document', {
      value: { pictureInPictureEnabled: true },
      configurable: true,
    });
    const fakeVideo = {
      disablePictureInPicture: true,
      requestPictureInPicture: vi.fn(),
    } as unknown as HTMLVideoElement;
    expect(isNativePipSupported(fakeVideo)).toBe(false);
  });

  it('handles browser PiP rejection without throwing', async () => {
    Object.defineProperty(globalThis, 'document', {
      value: {
        pictureInPictureEnabled: true,
        pictureInPictureElement: null,
      },
      configurable: true,
    });
    const fakeVideo = {
      disablePictureInPicture: false,
      requestPictureInPicture: vi.fn().mockRejectedValue(new Error('NotAllowedError')),
    } as unknown as HTMLVideoElement;

    const result = await safeEnterNativePip(fakeVideo);
    expect(result).toEqual({ ok: false, reason: 'rejected' });
  });

  it('skips requestPictureInPicture if video is already in native PiP', async () => {
    const req = vi.fn();
    const fakeVideo = {
      disablePictureInPicture: false,
      requestPictureInPicture: req,
    } as unknown as HTMLVideoElement;

    Object.defineProperty(globalThis, 'document', {
      value: {
        pictureInPictureEnabled: true,
        pictureInPictureElement: fakeVideo,
      },
      configurable: true,
    });

    expect(isVideoInNativePip(fakeVideo)).toBe(true);
    const result = await safeEnterNativePip(fakeVideo);
    expect(result).toEqual({ ok: true });
    expect(req).not.toHaveBeenCalled();
  });

  it('exits native PiP safely and handles exit rejections', async () => {
    const exitOk = vi.fn().mockResolvedValue(undefined);
    const fakeVideo = {} as HTMLVideoElement;
    Object.defineProperty(globalThis, 'document', {
      value: {
        pictureInPictureEnabled: true,
        pictureInPictureElement: fakeVideo,
        exitPictureInPicture: exitOk,
      },
      configurable: true,
    });

    expect(await safeExitNativePip(fakeVideo)).toBe(true);
    expect(exitOk).toHaveBeenCalledTimes(1);

    const exitFail = vi.fn().mockRejectedValue(new Error('InvalidStateError'));
    Object.defineProperty(globalThis, 'document', {
      value: {
        pictureInPictureEnabled: true,
        pictureInPictureElement: fakeVideo,
        exitPictureInPicture: exitFail,
      },
      configurable: true,
    });
    expect(await safeExitNativePip(fakeVideo)).toBe(false);
  });
});
