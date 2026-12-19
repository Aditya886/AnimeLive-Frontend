import { describe, expect, it } from 'vitest';
import {
  getAdSenseConfig,
  getImaPrerollConfig,
  getProviderFailoverConfig,
  isValidAdSensePublisherId,
  isValidAdSenseSlotId,
  isValidVastTagUrl,
} from '../adsConfig';

describe('adsConfig', () => {
  it('disables AdSense when publisher or slot IDs are missing or invalid', () => {
    expect(isValidAdSensePublisherId('')).toBe(false);
    expect(isValidAdSensePublisherId('fake-id')).toBe(false);
    expect(isValidAdSensePublisherId('ca-pub-1234567890123456')).toBe(true);
    expect(isValidAdSenseSlotId('1234567890')).toBe(true);
    expect(isValidAdSenseSlotId('abc')).toBe(false);

    const disabled = getAdSenseConfig({});
    expect(disabled.enabled).toBe(false);

    const enabled = getAdSenseConfig({
      VITE_ADSENSE_CLIENT_ID: 'ca-pub-1234567890123456',
      VITE_ADSENSE_SLOT_HOME: '1111111111',
    });
    expect(enabled.enabled).toBe(true);
    expect(enabled.slots.home).toBe('1111111111');
  });

  it('requires both enabled flag and valid VAST URL for IMA pre-roll', () => {
    expect(isValidVastTagUrl('')).toBe(false);
    expect(isValidVastTagUrl('javascript:alert(1)')).toBe(false);
    expect(isValidVastTagUrl('https://pubads.g.doubleclick.net/gampad/ads')).toBe(true);

    expect(
      getImaPrerollConfig({
        VITE_IMA_PREROLL_ENABLED: 'true',
        VITE_IMA_VAST_TAG_URL: '',
      }).enabled,
    ).toBe(false);

    const cfg = getImaPrerollConfig({
      VITE_IMA_PREROLL_ENABLED: 'true',
      VITE_IMA_VAST_TAG_URL: 'https://pubads.g.doubleclick.net/gampad/ads',
      VITE_IMA_AD_TIMEOUT_MS: '6000',
    });
    expect(cfg.enabled).toBe(true);
    expect(cfg.adTimeoutMs).toBe(6000);
  });

  it('parses provider failover configuration safely', () => {
    const cfg = getProviderFailoverConfig({
      VITE_PROVIDER_MAX_FAILOVER_ATTEMPTS: '4',
      VITE_PROVIDER_COOLDOWN_MS: '90000',
      VITE_PROVIDER_PRIORITIES: 'alpha:1,beta:2',
    });
    expect(cfg.maxProviders).toBe(6);
    expect(cfg.maxFailoverAttempts).toBe(4);
    expect(cfg.cooldownMs).toBe(90000);
    expect(cfg.priorityOverrides).toEqual({ alpha: 1, beta: 2 });
  });
});
