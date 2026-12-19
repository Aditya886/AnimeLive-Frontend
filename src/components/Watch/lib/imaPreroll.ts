import { getImaPrerollConfig, isValidVastTagUrl } from '../../../lib/adsConfig';

export interface ImaSdkNamespace {
  AdDisplayContainer: new (
    containerElement: HTMLElement,
    videoElement?: HTMLVideoElement,
  ) => {
    initialize: () => void;
    destroy?: () => void;
  };
  AdsLoader: new (adDisplayContainer: unknown) => {
    addEventListener: (
      event: string,
      handler: (event: any) => void,
      capture?: boolean,
    ) => void;
    requestAds: (adsRequest: Record<string, unknown>) => void;
    destroy?: () => void;
  };
  AdsRequest: new () => {
    adTagUrl: string;
    linearAdSlotWidth: number;
    linearAdSlotHeight: number;
    nonLinearAdSlotWidth?: number;
    nonLinearAdSlotHeight?: number;
  };
  AdsRenderingSettings: new () => object;
  ViewMode: {
    NORMAL: string;
  };
  AdsManagerLoadedEvent: {
    Type: {
      ADS_MANAGER_LOADED: string;
    };
  };
  AdErrorEvent: {
    Type: {
      AD_ERROR: string;
    };
  };
  AdEvent: {
    Type: {
      CONTENT_PAUSE_REQUESTED: string;
      CONTENT_RESUME_REQUESTED: string;
      ALL_ADS_COMPLETED: string;
      STARTED: string;
      SKIPPED: string;
      COMPLETE: string;
    };
  };
}

declare global {
  interface Window {
    google?: {
      ima?: ImaSdkNamespace;
    };
  }
}

export const IMA_SDK_URL = 'https://imasdk.googleapis.com/js/sdkloader/ima3.js';

let imaSdkPromise: Promise<ImaSdkNamespace | null> | null = null;

export function loadImaSdk(): Promise<ImaSdkNamespace | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.google?.ima) return Promise.resolve(window.google.ima);
  if (imaSdkPromise) return imaSdkPromise;

  imaSdkPromise = new Promise<ImaSdkNamespace | null>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-animelive-ima="true"]',
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(window.google?.ima ?? null), {
        once: true,
      });
      existing.addEventListener('error', () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.dataset.animeliveIma = 'true';
    script.src = IMA_SDK_URL;
    script.onload = () => resolve(window.google?.ima ?? null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return imaSdkPromise;
}

export function resetImaSdkLoaderForTests(): void {
  imaSdkPromise = null;
}

export interface ImaPrerollCallbacks {
  onPauseContent: () => void;
  onResumeContent: () => void;
  onAdStarted?: () => void;
  onAdSkipped?: () => void;
  onAdCompleted?: () => void;
  onAdError?: (reason: string) => void;
}

export interface ImaPrerollStats {
  requestedKeys: string[];
  viewedCount: number;
  skippedCount: number;
  completedCount: number;
  errorCount: number;
}

export class ImaPrerollController {
  private readonly requestedKeys = new Set<string>();
  private readonly loadSdk: () => Promise<ImaSdkNamespace | null>;
  private activeAdsManager: {
    init?: (w: number, h: number, mode: string) => void;
    start?: () => void;
    resize?: (w: number, h: number, mode: string) => void;
    destroy?: () => void;
    addEventListener?: (t: string, cb: (e?: any) => void) => void;
  } | null = null;
  private activeAdsLoader: { destroy?: () => void } | null = null;
  private activeDisplayContainer: { destroy?: () => void } | null = null;
  private timeoutHandle: ReturnType<typeof setTimeout> | null = null;
  private destroyed = false;
  private adPlaying = false;

  public readonly stats: ImaPrerollStats = {
    requestedKeys: [],
    viewedCount: 0,
    skippedCount: 0,
    completedCount: 0,
    errorCount: 0,
  };

  constructor(options?: {
    loadSdk?: () => Promise<ImaSdkNamespace | null>;
  }) {
    this.loadSdk = options?.loadSdk ?? loadImaSdk;
  }

  hasRequestedForSession(sessionKey: string): boolean {
    return this.requestedKeys.has(sessionKey);
  }

  isAdPlaying(): boolean {
    return this.adPlaying;
  }

  resize(width: number, height: number): void {
    if (this.destroyed || !this.activeAdsManager?.resize) return;
    const ima = typeof window !== 'undefined' ? window.google?.ima : undefined;
    try {
      this.activeAdsManager.resize(
        Math.max(1, width),
        Math.max(1, height),
        ima?.ViewMode?.NORMAL ?? 'normal',
      );
    } catch {
      // ignore resize errors
    }
  }

  async requestPreroll(options: {
    sessionKey: string;
    adContainer: HTMLElement;
    videoElement: HTMLVideoElement;
    callbacks: ImaPrerollCallbacks;
    vastTagUrl?: string;
    enabled?: boolean;
    adTimeoutMs?: number;
  }): Promise<'skipped_duplicate' | 'disabled' | 'started' | 'fallback'> {
    if (this.destroyed) return 'fallback';

    const cfg = getImaPrerollConfig();
    const enabled = options.enabled ?? cfg.enabled;
    const vastTagUrl = (options.vastTagUrl ?? cfg.vastTagUrl).trim();
    const adTimeoutMs = options.adTimeoutMs ?? cfg.adTimeoutMs;

    if (!enabled || !isValidVastTagUrl(vastTagUrl)) {
      options.callbacks.onResumeContent();
      return 'disabled';
    }

    if (this.requestedKeys.has(options.sessionKey)) {
      return 'skipped_duplicate';
    }
    this.requestedKeys.add(options.sessionKey);
    this.stats.requestedKeys.push(options.sessionKey);

    const ima = await this.loadSdk();
    if (this.destroyed || !ima) {
      this.stats.errorCount += 1;
      options.callbacks.onAdError?.('ima_sdk_unavailable');
      options.callbacks.onResumeContent();
      return 'fallback';
    }

    return new Promise<'started' | 'fallback'>((resolve) => {
      let settled = false;
      const clearTimer = () => {
        if (this.timeoutHandle !== null) {
          clearTimeout(this.timeoutHandle);
          this.timeoutHandle = null;
        }
      };

      const finishWithFallback = (reason: string) => {
        if (settled) return;
        settled = true;
        clearTimer();
        this.adPlaying = false;
        this.cleanupAdObjects();
        this.stats.errorCount += 1;
        options.callbacks.onAdError?.(reason);
        options.callbacks.onResumeContent();
        resolve('fallback');
      };

      this.timeoutHandle = setTimeout(() => {
        finishWithFallback('ad_request_timeout');
      }, adTimeoutMs);

      try {
        const displayContainer = new ima.AdDisplayContainer(
          options.adContainer,
          options.videoElement,
        );
        displayContainer.initialize();
        this.activeDisplayContainer = displayContainer;

        const adsLoader = new ima.AdsLoader(displayContainer);
        this.activeAdsLoader = adsLoader;

        adsLoader.addEventListener(
          ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,
          (loadedEvent: any) => {
            if (this.destroyed) return;
            clearTimer();
            try {
              const renderingSettings = new ima.AdsRenderingSettings();
              const adsManager = loadedEvent.getAdsManager(
                options.videoElement,
                renderingSettings,
              );
              this.activeAdsManager = adsManager;

              adsManager.addEventListener?.(
                ima.AdErrorEvent.Type.AD_ERROR,
                () => finishWithFallback('ads_manager_error'),
              );
              adsManager.addEventListener?.(
                ima.AdEvent.Type.CONTENT_PAUSE_REQUESTED,
                () => {
                  this.adPlaying = true;
                  options.callbacks.onPauseContent();
                },
              );
              adsManager.addEventListener?.(
                ima.AdEvent.Type.CONTENT_RESUME_REQUESTED,
                () => {
                  this.adPlaying = false;
                  options.callbacks.onResumeContent();
                },
              );
              adsManager.addEventListener?.(ima.AdEvent.Type.STARTED, () => {
                this.stats.viewedCount += 1;
                options.callbacks.onAdStarted?.();
              });
              adsManager.addEventListener?.(ima.AdEvent.Type.SKIPPED, () => {
                this.adPlaying = false;
                this.stats.skippedCount += 1;
                options.callbacks.onAdSkipped?.();
                this.cleanupAdObjects();
                options.callbacks.onResumeContent();
              });
              adsManager.addEventListener?.(
                ima.AdEvent.Type.ALL_ADS_COMPLETED,
                () => {
                  this.adPlaying = false;
                  this.stats.completedCount += 1;
                  options.callbacks.onAdCompleted?.();
                  this.cleanupAdObjects();
                  options.callbacks.onResumeContent();
                },
              );

              const rect = options.adContainer.getBoundingClientRect?.() ?? {
                width: 640,
                height: 360,
              };
              const width = Math.max(300, Math.round(rect.width || 640));
              const height = Math.max(180, Math.round(rect.height || 360));
              adsManager.init?.(width, height, ima.ViewMode.NORMAL);
              adsManager.start?.();
              if (!settled) {
                settled = true;
                resolve('started');
              }
            } catch {
              finishWithFallback('ads_manager_init_failed');
            }
          },
          false,
        );

        adsLoader.addEventListener(
          ima.AdErrorEvent.Type.AD_ERROR,
          () => finishWithFallback('ads_loader_error'),
          false,
        );

        const adsRequest = new ima.AdsRequest();
        adsRequest.adTagUrl = vastTagUrl;
        const rect = options.adContainer.getBoundingClientRect?.() ?? {
          width: 640,
          height: 360,
        };
        const width = Math.max(300, Math.round(rect.width || 640));
        const height = Math.max(180, Math.round(rect.height || 360));
        adsRequest.linearAdSlotWidth = width;
        adsRequest.linearAdSlotHeight = height;
        adsRequest.nonLinearAdSlotWidth = width;
        adsRequest.nonLinearAdSlotHeight = Math.round(height / 3);

        adsLoader.requestAds(adsRequest);
      } catch {
        finishWithFallback('ima_request_exception');
      }
    });
  }

  private cleanupAdObjects(): void {
    try {
      this.activeAdsManager?.destroy?.();
    } catch {
      // ignore
    }
    this.activeAdsManager = null;
    try {
      this.activeAdsLoader?.destroy?.();
    } catch {
      // ignore
    }
    this.activeAdsLoader = null;
    try {
      this.activeDisplayContainer?.destroy?.();
    } catch {
      // ignore
    }
    this.activeDisplayContainer = null;
  }

  destroy(): void {
    this.destroyed = true;
    this.adPlaying = false;
    if (this.timeoutHandle !== null) {
      clearTimeout(this.timeoutHandle);
      this.timeoutHandle = null;
    }
    this.cleanupAdObjects();
  }
}
