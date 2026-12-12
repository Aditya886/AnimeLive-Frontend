import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LuBell, LuMenu, LuSearch } from 'react-icons/lu';
import { BRAND_LOGO } from '../../lib/brand';
import { useAuth } from '../../client/useAuth';
import { useAuth as useSupabaseAuth } from '../../hooks/useAuth';
import { avatarUrl, defaultAvatar } from '../../lib/avatars';
import { setUnreadFavicon } from '../../lib/faviconBadge';
import Notifications, { useNotifications } from '../Notifications';
import DropSearch from '../Navigation/DropSearch';
import { fetchAdvancedSearch, type Anime } from '../../index';
import { filterAdult, useNsfw } from '../../hooks/useNsfw';
import { FOCUSED_SHELL_ROUTES } from './navItems';

interface HeaderProps {
  onOpenMobileDrawer: () => void;
}

export const Header = ({ onOpenMobileDrawer }: HeaderProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const hidden = FOCUSED_SHELL_ROUTES.has(pathname);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const notifWrapRef = useRef<HTMLDivElement>(null);

  const { isLoggedIn, userData } = useAuth();
  const supabaseAuth = useSupabaseAuth();
  const supabaseUser = supabaseAuth?.user ?? null;
  const supabaseProfile = supabaseAuth?.profile ?? null;
  const { unreadCount, refresh: refreshUnread } = useNotifications();
  const { nsfwEnabled } = useNsfw();

  useEffect(() => {
    setUnreadFavicon(unreadCount > 0);
  }, [unreadCount]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchWrapRef.current && !searchWrapRef.current.contains(target)) {
        setDropOpen(false);
      }
      if (notifWrapRef.current && !notifWrapRef.current.contains(target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearching(false);
      setSearchError(false);
      return;
    }
    let cancelled = false;
    setSearching(true);
    setSearchError(false);
    const timer = window.setTimeout(async () => {
      try {
        const res = await fetchAdvancedSearch(trimmed, 1, 8);
        if (cancelled) return;
        const list = filterAdult(
          (res?.results ?? []) as Anime[],
          nsfwEnabled,
        ) as Anime[];
        setResults(list);
      } catch {
        if (!cancelled) setSearchError(true);
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, nsfwEnabled]);

  if (hidden) return null;

  const displayName =
    supabaseProfile?.display_name ||
    supabaseProfile?.username ||
    userData?.name ||
    'Profile';
  const avatar =
    (supabaseUser &&
      (supabaseAuth?.uploadedAvatarUrl ||
        avatarUrl(supabaseProfile?.avatar_url) ||
        defaultAvatar(supabaseUser.id).url)) ||
    userData?.avatar?.large ||
    null;
  const signedIn = Boolean(supabaseUser || isLoggedIn);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setDropOpen(false);
    navigate(trimmed ? `/search?query=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <header className='appHeader'>
      <div className='headerLeft'>
        <button
          type='button'
          className='headerMenuBtn'
          onClick={onOpenMobileDrawer}
          aria-label='Open navigation menu'
        >
          <LuMenu size={19} />
        </button>
        <Link to='/' className='headerBrandLink' aria-label='AnimeLive Home'>
          <img
            src={BRAND_LOGO}
            alt='AnimeLive'
            className='headerBrandLogo'
            width={30}
            height={30}
          />
          <span>
            Anime<span className='headerBrandAccent'>Live</span>
          </span>
        </Link>
      </div>

      <div className='headerRight'>
        <div className='headerSearchWrap' ref={searchWrapRef}>
          <form className='headerSearchBox' onSubmit={handleSubmit} role='search'>
            <LuSearch size={15} className='headerSearchIcon' aria-hidden='true' />
            <input
              ref={searchInputRef}
              type='search'
              className='headerSearchInput'
              placeholder='Search anime, movies or genres...'
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropOpen(true);
              }}
              onFocus={() => {
                if (query.trim().length >= 2) setDropOpen(true);
              }}
              aria-label='Search anime'
            />
          </form>
          <DropSearch
            results={results}
            isVisible={dropOpen && query.trim().length >= 2}
            isLoading={searching}
            error={searchError}
            query={query}
            onClear={() => {
              setQuery('');
              setResults([]);
              setDropOpen(false);
            }}
            onClose={() => setDropOpen(false)}
          />
        </div>

        {signedIn ? (
          <>
            <div style={{ position: 'relative' }} ref={notifWrapRef}>
              <button
                type='button'
                className='headerIconBtn'
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  void refreshUnread();
                }}
                aria-label='Notifications'
                aria-expanded={notifOpen}
                title='Notifications'
              >
                <LuBell size={16} />
                {unreadCount > 0 && <span className='headerBadgeDot' />}
              </button>
              <Notifications
                isOpen={notifOpen}
                onClose={() => {
                  setNotifOpen(false);
                  void refreshUnread();
                }}
              />
            </div>

            <Link to='/profile' className='headerProfileBtn' title={displayName}>
              <img
                src={avatar || BRAND_LOGO}
                alt={displayName}
                className='headerAvatar'
                width={26}
                height={26}
              />
              <span className='headerProfileName'>{displayName}</span>
            </Link>
          </>
        ) : (
          <div className='headerAuthActions'>
            <Link to='/login' className='headerBtnLogin'>
              Login
            </Link>
            <Link to='/signup' className='headerBtnSignup'>
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
