import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Player, type PlayerProps } from '../components/Watch/Video/Player';
import { isVideoInNativePip, safeExitNativePip } from '../lib/pipUtils';

interface ActivePlayerSession {
  props: PlayerProps;
  watchPath: string;
  hasPlaybackStarted: boolean;
}

interface PlayerStoreState {
  session: ActivePlayerSession | null;
  isAttached: boolean;
}

interface PersistentPlayerContextValue {
  attachWatchSlot: (
    props: PlayerProps,
    slotEl: HTMLElement,
    watchPath: string,
  ) => void;
  updateWatchProps: (props: PlayerProps, watchPath: string) => void;
  detachWatchSlot: (slotEl: HTMLElement) => void;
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

function propsDiffer(
  a: ActivePlayerSession | null,
  nextProps: PlayerProps,
  nextPath: string,
): boolean {
  if (!a) return true;
  if (a.watchPath !== nextPath) return true;
  const prev = a.props;
  return (
    prev.animeId !== nextProps.animeId ||
    prev.episode !== nextProps.episode ||
    prev.lang !== nextProps.lang ||
    prev.malId !== nextProps.malId ||
    prev.banner !== nextProps.banner ||
    prev.poster !== nextProps.poster ||
    prev.suppressPoster !== nextProps.suppressPoster ||
    prev.srcOverride !== nextProps.srcOverride ||
    prev.srcOverrideType !== nextProps.srcOverrideType ||
    prev.subsOverride !== nextProps.subsOverride ||
    prev.headersOverride !== nextProps.headersOverride ||
    prev.animeTitle !== nextProps.animeTitle ||
    prev.hasPrev !== nextProps.hasPrev ||
    prev.hasNext !== nextProps.hasNext ||
    prev.lightsOn !== nextProps.lightsOn ||
    prev.embedded !== nextProps.embedded ||
    prev.embeddedUrl !== nextProps.embeddedUrl ||
    prev.aspectRatio !== nextProps.aspectRatio ||
    prev.selectedServer !== nextProps.selectedServer ||
    prev.serversSub !== nextProps.serversSub ||
    prev.serversDub !== nextProps.serversDub
  );
}

interface StoreHandle {
  getState: () => PlayerStoreState;
  subscribe: (listener: () => void) => () => void;
  setState: (updater: (prev: PlayerStoreState) => PlayerStoreState) => void;
}

function PersistentPlayerOutlet({
  hostElement,
  store,
  floatingDockRef,
  closeFloatingPlayer,
}: {
  hostElement: HTMLDivElement | null;
  store: StoreHandle;
  floatingDockRef: React.RefObject<HTMLDivElement | null>;
  closeFloatingPlayer: () => Promise<void>;
}) {
  const [state, setState] = useState<PlayerStoreState>(() => store.getState());

  useEffect(() => {
    setState(store.getState());
    return store.subscribe(() => {
      setState(store.getState());
    });
  }, [store]);

  const handlePlaybackStarted = useCallback(() => {
    const current = store.getState();
    if (current.session && !current.session.hasPlaybackStarted) {
      store.setState((prev) =>
        prev.session
          ? {
              ...prev,
              session: { ...prev.session, hasPlaybackStarted: true },
            }
          : prev,
      );
    }
    current.session?.props.onPlaybackStart?.();
  }, [store]);

  const handleMiniDismiss = useCallback(() => {
    void closeFloatingPlayer();
  }, [closeFloatingPlayer]);

  const { session, isAttached } = state;
  const floatingOffRoute = Boolean(
    session && !isAttached && !session.props.embedded,
  );

  return (
    <>
      <div
        ref={floatingDockRef}
        aria-hidden='true'
        style={{
          position: 'fixed',
          width: 0,
          height: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          opacity: 0,
        }}
      />

      {hostElement && session
        ? createPortal(
            <Player
              {...session.props}
              onPlaybackStart={handlePlaybackStarted}
              floatingOffRoute={floatingOffRoute}
              onMiniDismiss={handleMiniDismiss}
            />,
            hostElement,
          )
        : null}
    </>
  );
}

export function PersistentPlayerProvider({
  children,
}: {
  children: ReactNode;
}) {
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
  const stateRef = useRef<PlayerStoreState>({
    session: null,
    isAttached: false,
  });
  const listenersRef = useRef(new Set<() => void>());

  const store = useMemo<StoreHandle>(
    () => ({
      getState: () => stateRef.current,
      subscribe: (listener) => {
        listenersRef.current.add(listener);
        return () => {
          listenersRef.current.delete(listener);
        };
      },
      setState: (updater) => {
        const next = updater(stateRef.current);
        if (next === stateRef.current) return;
        stateRef.current = next;
        listenersRef.current.forEach((listener) => listener());
      },
    }),
    [],
  );

  const attachWatchSlot = useCallback(
    (props: PlayerProps, slotEl: HTMLElement, watchPath: string) => {
      attachedSlotRef.current = slotEl;
      if (hostElement && hostElement.parentElement !== slotEl) {
        const video = getActiveVideo(hostElement);
        const wasPlaying = Boolean(video && !video.paused && !video.ended);
        slotEl.appendChild(hostElement);
        resumeIfReparentPaused(video, wasPlaying);
      }

      store.setState((prev) => ({
        isAttached: true,
        session: {
          props,
          watchPath,
          hasPlaybackStarted: prev.session?.hasPlaybackStarted ?? false,
        },
      }));
    },
    [hostElement, store],
  );

  const updateWatchProps = useCallback(
    (props: PlayerProps, watchPath: string) => {
      store.setState((prev) => {
        if (!propsDiffer(prev.session, props, watchPath)) {
          return prev;
        }
        const episodeChanged =
          prev.session?.props.animeId !== props.animeId ||
          prev.session?.props.episode !== props.episode;
        return {
          ...prev,
          session: {
            props,
            watchPath,
            hasPlaybackStarted: episodeChanged
              ? false
              : (prev.session?.hasPlaybackStarted ?? false),
          },
        };
      });
    },
    [store],
  );

  const detachWatchSlot = useCallback(
    (slotEl: HTMLElement) => {
      if (attachedSlotRef.current !== slotEl) return;
      attachedSlotRef.current = null;

      const video = getActiveVideo(hostElement);
      const wasPlaying = Boolean(video && !video.paused && !video.ended);
      const hasProgressed = Boolean(video && video.currentTime > 0);
      const inPip = isVideoInNativePip(video);

      const dock = floatingDockRef.current;
      if (hostElement && dock && hostElement.parentElement !== dock) {
        dock.appendChild(hostElement);
        resumeIfReparentPaused(video, wasPlaying);
      }

      store.setState((prev) => {
        if (!prev.session || prev.session.props.embedded) {
          return { isAttached: false, session: null };
        }
        if (
          !prev.session.hasPlaybackStarted &&
          !wasPlaying &&
          !hasProgressed &&
          !inPip
        ) {
          return { isAttached: false, session: null };
        }
        return {
          isAttached: false,
          session: {
            ...prev.session,
            hasPlaybackStarted: true,
          },
        };
      });
    },
    [hostElement, store],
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
    store.setState((prev) => ({ ...prev, session: null }));
  }, [hostElement, store]);

  const contextValue = useMemo<PersistentPlayerContextValue>(
    () => ({
      attachWatchSlot,
      updateWatchProps,
      detachWatchSlot,
    }),
    [attachWatchSlot, updateWatchProps, detachWatchSlot],
  );

  return (
    <PersistentPlayerContext.Provider value={contextValue}>
      {children}
      <PersistentPlayerOutlet
        hostElement={hostElement}
        store={store}
        floatingDockRef={floatingDockRef}
        closeFloatingPlayer={closeFloatingPlayer}
      />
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
