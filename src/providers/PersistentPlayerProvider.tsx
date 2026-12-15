import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { LuMaximize2, LuPictureInPicture2, LuX } from 'react-icons/lu';
import { Player, type PlayerProps } from '../components/Watch/Video/Player';
import {
  isNativePipSupported,
  isVideoInNativePip,
  safeEnterNativePip,
  safeExitNativePip,
} from '../lib/pipUtils';

interface ActivePlayerSession {
  props: PlayerProps;
  watchPath: string;
  hasPlaybackStarted: boolean;
}

interface PersistentPlayerContextValue {
  attachWatchSlot: (
    props: PlayerProps,
    slotEl: HTMLElement,
    watchPath: string,
  ) => void;
  updateWatchProps: (props: PlayerProps, watchPath: string) => void;
  detachWatchSlot: (slotEl: HTMLElement) => void;
  closeFloatingPlayer: () => Promise<void>;
}

const PersistentPlayerContext =
  createContext<PersistentPlayerContextValue | null>(null);

function getActiveVideo(host: HTMLElement | null): HTMLVideoElement | null {
  if (!host) return null;
  return host.querySelector('video');
}

function resumeIfReparentPaused(
  video: HTMLVideoElement | null,
  wasPlaying: boolean,
) {
  if (!video || !wasPlaying) return;
  queueMicrotask(() => {
    if (video.paused && !video.ended) {
      video.play().catch(() => {
        // Browser autoplay/reparent policy blocked auto-resume
      });
    }
  });
}

export function PersistentPlayerProvider({
  children,
}: {
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const [hostElement] = useState<HTMLDivElement | null>(() => {
    if (typeof document === 'undefined') return null;
    const el = document.createElement('div');
    el.className = 'persistent-player-host';
    el.style.width = '100%';
    el.style.height = '100%';
    return el;
  });

  const floatingDockRef = useRef<HTMLDivElement | null>(null);
  const attachedSlotRef = useRef<HTMLElement | null>(null);
  const [session, setSession] = useState<ActivePlayerSession | null>(null);
  const [isAttached, setIsAttached] = useState(false);
  const [nativePipActive, setNativePipActive] = useState(false);

  const attachWatchSlot = useCallback(
    (props: PlayerProps, slotEl: HTMLElement, watchPath: string) => {
      attachedSlotRef.current = slotEl;
      setIsAttached(true);
      setSession((prev) => ({
        props,
        watchPath,
        hasPlaybackStarted: prev?.hasPlaybackStarted ?? false,
      }));

      if (hostElement && hostElement.parentElement !== slotEl) {
        const video = getActiveVideo(hostElement);
        const wasPlaying = Boolean(video && !video.paused && !video.ended);
        slotEl.appendChild(hostElement);
        resumeIfReparentPaused(video, wasPlaying);
      }
    },
    [hostElement],
  );

  const updateWatchProps = useCallback(
    (props: PlayerProps, watchPath: string) => {
      setSession((prev) => {
        if (!prev) {
          return { props, watchPath, hasPlaybackStarted: false };
        }
        const episodeChanged =
          prev.props.animeId !== props.animeId ||
          prev.props.episode !== props.episode;
        return {
          props,
          watchPath,
          hasPlaybackStarted: episodeChanged ? false : prev.hasPlaybackStarted,
        };
      });
    },
    [],
  );

  const detachWatchSlot = useCallback(
    (slotEl: HTMLElement) => {
      if (attachedSlotRef.current !== slotEl) return;
      attachedSlotRef.current = null;
      setIsAttached(false);

      const video = getActiveVideo(hostElement);
      const wasPlaying = Boolean(video && !video.paused && !video.ended);
      const hasProgressed = Boolean(video && video.currentTime > 0);
      const inPip = isVideoInNativePip(video);

      setSession((prev) => {
        if (!prev || prev.props.embedded) {
          return null;
        }
        if (!prev.hasPlaybackStarted && !wasPlaying && !hasProgressed && !inPip) {
          return null;
        }
        return {
          ...prev,
          hasPlaybackStarted: true,
        };
      });

      const dock = floatingDockRef.current;
      if (hostElement && dock && hostElement.parentElement !== dock) {
        dock.appendChild(hostElement);
        resumeIfReparentPaused(video, wasPlaying);
      }
    },
    [hostElement],
  );

  const closeFloatingPlayer = useCallback(async () => {
    const video = getActiveVideo(hostElement);
    await safeExitNativePip(video);
    if (video) {
      try {
        video.pause();
      } catch {
        // already detached
      }
    }
    setNativePipActive(false);
    setSession(null);
  }, [hostElement]);

  // Synchronize native browser Picture-in-Picture events with React state
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onEnterPip = (event: Event) => {
      const video = getActiveVideo(hostElement);
      if (!video || event.target === video) {
        setNativePipActive(true);
      }
    };
    const onLeavePip = (event: Event) => {
      const video = getActiveVideo(hostElement);
      if (!video || event.target === video) {
        setNativePipActive(false);
      }
    };
    document.addEventListener('enterpictureinpicture', onEnterPip, true);
    document.addEventListener('leavepictureinpicture', onLeavePip, true);
    return () => {
      document.removeEventListener('enterpictureinpicture', onEnterPip, true);
      document.removeEventListener('leavepictureinpicture', onLeavePip, true);
    };
  }, [hostElement]);

  const handleToggleNativePip = useCallback(async () => {
    const video = getActiveVideo(hostElement);
    if (isVideoInNativePip(video)) {
      await safeExitNativePip(video);
    } else {
      await safeEnterNativePip(video);
    }
  }, [hostElement]);

  const handlePlaybackStarted = useCallback(() => {
    setSession((prev) =>
      prev ? { ...prev, hasPlaybackStarted: true } : prev,
    );
    session?.props.onPlaybackStart?.();
  }, [session]);

  const isFloatingVisible = Boolean(
    session && !isAttached && !session.props.embedded,
  );
  const pipSupported = isNativePipSupported();

  return (
    <PersistentPlayerContext.Provider
      value={{
        attachWatchSlot,
        updateWatchProps,
        detachWatchSlot,
        closeFloatingPlayer,
      }}
    >
      {children}

      <div
        className='persistentMiniPlayer'
        data-visible={isFloatingVisible ? 'true' : 'false'}
        aria-hidden={!isFloatingVisible}
        style={
          isFloatingVisible
            ? undefined
            : {
                position: 'fixed',
                width: 0,
                height: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                opacity: 0,
              }
        }
      >
        {isFloatingVisible && session && (
          <div className='persistentMiniHeader'>
            <button
              type='button'
              className='persistentMiniTitle'
              onClick={() => navigate(session.watchPath)}
              title='Return to watch page'
            >
              {session.props.animeTitle || 'Now Playing'}
              {session.props.episode ? ` • Ep ${session.props.episode}` : ''}
            </button>
            <div className='persistentMiniActions'>
              {pipSupported && (
                <button
                  type='button'
                  className='persistentMiniBtn'
                  data-active={nativePipActive ? 'true' : 'false'}
                  onClick={() => void handleToggleNativePip()}
                  aria-label={
                    nativePipActive
                      ? 'Exit Picture-in-Picture'
                      : 'Enter Picture-in-Picture'
                  }
                  title={
                    nativePipActive
                      ? 'Exit Picture-in-Picture'
                      : 'Picture-in-Picture'
                  }
                >
                  <LuPictureInPicture2 size={14} />
                </button>
              )}
              <button
                type='button'
                className='persistentMiniBtn'
                onClick={() => navigate(session.watchPath)}
                aria-label='Return to watch page'
                title='Return to watch page'
              >
                <LuMaximize2 size={14} />
              </button>
              <button
                type='button'
                className='persistentMiniBtn persistentMiniBtn--close'
                onClick={() => void closeFloatingPlayer()}
                aria-label='Close mini-player'
                title='Close mini-player'
              >
                <LuX size={15} />
              </button>
            </div>
          </div>
        )}
        <div ref={floatingDockRef} className='persistentMiniStage' />
      </div>

      {hostElement && session
        ? createPortal(
            <Player
              {...session.props}
              onPlaybackStart={handlePlaybackStarted}
            />,
            hostElement,
          )
        : null}
    </PersistentPlayerContext.Provider>
  );
}

export function PersistentWatchPlayerSlot({
  watchPath,
  ...playerProps
}: PlayerProps & { watchPath: string }) {
  const ctx = useContext(PersistentPlayerContext);
  const slotRef = useRef<HTMLDivElement | null>(null);
  const latestPropsRef = useRef(playerProps);
  const latestPathRef = useRef(watchPath);
  latestPropsRef.current = playerProps;
  latestPathRef.current = watchPath;

  useLayoutEffect(() => {
    const slotEl = slotRef.current;
    if (!ctx || !slotEl) return;
    ctx.attachWatchSlot(latestPropsRef.current, slotEl, latestPathRef.current);
    return () => {
      ctx.detachWatchSlot(slotEl);
    };
  }, [ctx]);

  useEffect(() => {
    if (!ctx) return;
    ctx.updateWatchProps(playerProps, watchPath);
  });

  if (!ctx) {
    return <Player {...playerProps} />;
  }

  return (
    <div
      ref={slotRef}
      className='persistentWatchSlot'
      style={{ width: '100%', height: '100%' }}
    />
  );
}
