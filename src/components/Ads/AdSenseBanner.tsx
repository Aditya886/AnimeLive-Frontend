import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import {
  getAdSenseConfig,
  isValidAdSensePublisherId,
  isValidAdSenseSlotId,
} from '../../lib/adsConfig';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export type AdPlacement = 'home' | 'detail' | 'search' | 'footer';

interface AdSenseBannerProps {
  placement: AdPlacement;
  slotId?: string;
  minHeight?: number;
  className?: string;
}

let adsenseScriptLoaded = false;
let adsenseScriptLoading: Promise<void> | null = null;

function ensureAdSenseScript(publisherId: string): Promise<void> {
  if (adsenseScriptLoaded) return Promise.resolve();
  if (adsenseScriptLoading) return adsenseScriptLoading;
  if (typeof document === 'undefined') return Promise.resolve();

  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-animelive-adsense="true"]',
  );
  if (existing) {
    adsenseScriptLoaded = true;
    return Promise.resolve();
  }

  adsenseScriptLoading = new Promise<void>((resolve) => {
    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.animeliveAdsense = 'true';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      publisherId,
    )}`;
    script.onload = () => {
      adsenseScriptLoaded = true;
      resolve();
    };
    script.onerror = () => {
      resolve();
    };
    document.head.appendChild(script);
  });
  return adsenseScriptLoading;
}

const AdWrapper = styled.aside<{ $minHeight: number }>`
  width: 100%;
  max-width: 1200px;
  margin: 16px auto;
  padding: 8px 12px;
  min-height: ${({ $minHeight }) => $minHeight}px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.35);
  border: 1px solid rgba(148, 163, 184, 0.12);
  box-sizing: border-box;
`;

const AdLabel = styled.span`
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(148, 163, 184, 0.7);
  margin-bottom: 6px;
`;

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  placement,
  slotId,
  minHeight = 100,
  className,
}) => {
  const pushedRef = useRef(false);
  const config = getAdSenseConfig();
  const resolvedSlot = (slotId ?? config.slots[placement] ?? '').trim();

  const canRender =
    config.enabled &&
    isValidAdSensePublisherId(config.publisherId) &&
    isValidAdSenseSlotId(resolvedSlot);

  useEffect(() => {
    if (!canRender || pushedRef.current) return;
    let cancelled = false;
    void ensureAdSenseScript(config.publisherId).then(() => {
      if (cancelled || pushedRef.current) return;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushedRef.current = true;
      } catch {
        // Ad blockers or unapproved domains may reject push(); ignore safely.
      }
    });
    return () => {
      cancelled = true;
    };
  }, [canRender, config.publisherId]);

  if (!canRender) {
    return null;
  }

  return (
    <AdWrapper
      $minHeight={minHeight}
      className={className}
      aria-label='Advertisement'
      data-ad-placement={placement}
    >
      <AdLabel>Advertisement</AdLabel>
      <ins
        className='adsbygoogle'
        style={{ display: 'block', width: '100%', minHeight: `${minHeight - 24}px` }}
        data-ad-client={config.publisherId}
        data-ad-slot={resolvedSlot}
        data-ad-format='auto'
        data-full-width-responsive='true'
      />
    </AdWrapper>
  );
};
