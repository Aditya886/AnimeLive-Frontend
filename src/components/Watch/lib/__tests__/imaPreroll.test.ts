import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ImaPrerollController,
  type ImaSdkNamespace,
} from '../imaPreroll';

function createFakeImaEnv() {
  const loaderListeners: Record<string, (e?: any) => void> = {};
  const managerListeners: Record<string, (e?: any) => void> = {};
  const destroyMocks = {
    manager: vi.fn(),
    loader: vi.fn(),
    container: vi.fn(),
  };

  const sdk: ImaSdkNamespace = {
    AdDisplayContainer: class {
      initialize = vi.fn();
      destroy = destroyMocks.container;
    } as unknown as ImaSdkNamespace['AdDisplayContainer'],
    AdsLoader: class {
      addEventListener(type: string, cb: (e?: any) => void) {
        loaderListeners[type] = cb;
      }
      requestAds = vi.fn();
      destroy = destroyMocks.loader;
    } as unknown as ImaSdkNamespace['AdsLoader'],
    AdsRequest: class {
      adTagUrl = '';
      linearAdSlotWidth = 0;
      linearAdSlotHeight = 0;
    },
    AdsRenderingSettings: class {},
    ViewMode: { NORMAL: 'normal' },
    AdsManagerLoadedEvent: {
      Type: { ADS_MANAGER_LOADED: 'ADS_MANAGER_LOADED' },
    },
    AdErrorEvent: { Type: { AD_ERROR: 'AD_ERROR' } },
    AdEvent: {
      Type: {
        CONTENT_PAUSE_REQUESTED: 'CONTENT_PAUSE_REQUESTED',
        CONTENT_RESUME_REQUESTED: 'CONTENT_RESUME_REQUESTED',
        ALL_ADS_COMPLETED: 'ALL_ADS_COMPLETED',
        STARTED: 'STARTED',
        SKIPPED: 'SKIPPED',
        COMPLETE: 'COMPLETE',
      },
    },
  };

  const adsManager = {
    init: vi.fn(),
    start: vi.fn(),
    resize: vi.fn(),
    destroy: destroyMocks.manager,
    addEventListener: (type: string, cb: (e?: any) => void) => {
      managerListeners[type] = cb;
    },
  };

  const triggerManagerLoaded = () => {
    loaderListeners.ADS_MANAGER_LOADED?.({
      getAdsManager: () => adsManager,
    });
  };
  const triggerLoaderError = () => {
    loaderListeners.AD_ERROR?.();
  };

  return {
    sdk,
    adsManager,
    managerListeners,
    destroyMocks,
    triggerManagerLoaded,
    triggerLoaderError,
  };
}

function createFakeElements() {
  const adContainer = {
    getBoundingClientRect: () => ({ width: 800, height: 450 }),
  } as unknown as HTMLElement;
  const videoElement = {} as HTMLVideoElement;
  return { adContainer, videoElement };
}

describe('ImaPrerollController', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('plays an ad, counts view only on STARTED, and resumes content on ALL_ADS_COMPLETED', async () => {
    const fake = createFakeImaEnv();
    const controller = new ImaPrerollController({
      loadSdk: async () => fake.sdk,
    });
    const { adContainer, videoElement } = createFakeElements();
    const onPauseContent = vi.fn();
    const onResumeContent = vi.fn();
    const onAdCompleted = vi.fn();

    const promise = controller.requestPreroll({
      sessionKey: '21087:1',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      callbacks: { onPauseContent, onResumeContent, onAdCompleted },
    });

    await vi.waitFor(() => expect(fake.triggerManagerLoaded).toBeDefined());
    fake.triggerManagerLoaded();
    const status = await promise;
    expect(status).toBe('started');
    expect(controller.stats.viewedCount).toBe(0);

    fake.managerListeners.CONTENT_PAUSE_REQUESTED?.();
    fake.managerListeners.STARTED?.();
    expect(controller.stats.viewedCount).toBe(1);
    expect(onPauseContent).toHaveBeenCalledTimes(1);

    fake.managerListeners.ALL_ADS_COMPLETED?.();
    expect(controller.stats.completedCount).toBe(1);
    expect(onAdCompleted).toHaveBeenCalledTimes(1);
    expect(onResumeContent).toHaveBeenCalledTimes(1);
  });

  it('handles SKIPPED ads cleanly and resumes content', async () => {
    const fake = createFakeImaEnv();
    const controller = new ImaPrerollController({
      loadSdk: async () => fake.sdk,
    });
    const { adContainer, videoElement } = createFakeElements();
    const onResumeContent = vi.fn();
    const onAdSkipped = vi.fn();

    const promise = controller.requestPreroll({
      sessionKey: '21087:2',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      callbacks: {
        onPauseContent: vi.fn(),
        onResumeContent,
        onAdSkipped,
      },
    });

    await new Promise((r) => setTimeout(r, 0));
    fake.triggerManagerLoaded();
    await promise;

    fake.managerListeners.STARTED?.();
    fake.managerListeners.SKIPPED?.();
    expect(controller.stats.skippedCount).toBe(1);
    expect(onAdSkipped).toHaveBeenCalledTimes(1);
    expect(onResumeContent).toHaveBeenCalledTimes(1);
  });

  it('falls back and resumes content on ad error and on timeout without counting a view', async () => {
    const fake = createFakeImaEnv();
    const controller = new ImaPrerollController({
      loadSdk: async () => fake.sdk,
    });
    const { adContainer, videoElement } = createFakeElements();
    const onResumeContent = vi.fn();
    const onAdError = vi.fn();

    const errPromise = controller.requestPreroll({
      sessionKey: '21087:3',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      callbacks: { onPauseContent: vi.fn(), onResumeContent, onAdError },
    });

    await new Promise((r) => setTimeout(r, 0));
    fake.triggerLoaderError();
    expect(await errPromise).toBe('fallback');
    expect(controller.stats.viewedCount).toBe(0);
    expect(controller.stats.errorCount).toBe(1);
    expect(onAdError).toHaveBeenCalledWith('ads_loader_error');
    expect(onResumeContent).toHaveBeenCalledTimes(1);

    vi.useFakeTimers();
    const timeoutController = new ImaPrerollController({
      loadSdk: async () => fake.sdk,
    });
    const onTimeoutResume = vi.fn();
    const timeoutPromise = timeoutController.requestPreroll({
      sessionKey: '21087:4',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      adTimeoutMs: 1500,
      callbacks: { onPauseContent: vi.fn(), onResumeContent: onTimeoutResume },
    });
    await vi.advanceTimersByTimeAsync(1600);
    expect(await timeoutPromise).toBe('fallback');
    expect(onTimeoutResume).toHaveBeenCalledTimes(1);
  });

  it('prevents duplicate ad requests for the same session and cleans up on destroy()', async () => {
    const fake = createFakeImaEnv();
    const controller = new ImaPrerollController({
      loadSdk: async () => fake.sdk,
    });
    const { adContainer, videoElement } = createFakeElements();

    const first = controller.requestPreroll({
      sessionKey: '21087:5',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      callbacks: { onPauseContent: vi.fn(), onResumeContent: vi.fn() },
    });
    await new Promise((r) => setTimeout(r, 0));
    fake.triggerManagerLoaded();
    await first;

    const second = await controller.requestPreroll({
      sessionKey: '21087:5',
      adContainer,
      videoElement,
      enabled: true,
      vastTagUrl: 'https://ads.example.com/vast.xml',
      callbacks: { onPauseContent: vi.fn(), onResumeContent: vi.fn() },
    });
    expect(second).toBe('skipped_duplicate');
    expect(controller.stats.requestedKeys).toEqual(['21087:5']);

    controller.destroy();
    expect(fake.destroyMocks.manager).toHaveBeenCalledTimes(1);
    expect(fake.destroyMocks.loader).toHaveBeenCalledTimes(1);
    expect(fake.destroyMocks.container).toHaveBeenCalledTimes(1);
  });
});
