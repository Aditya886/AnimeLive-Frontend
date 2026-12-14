import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LuBookmark,
  LuCompass,
  LuFlame,
  LuHouse,
  LuMenu,
  LuX,
} from 'react-icons/lu';
import { BRAND_LOGO } from '../../lib/brand';
import {
  FOCUSED_SHELL_ROUTES,
  PRIMARY_SIDEBAR_ITEMS,
  SECONDARY_SIDEBAR_ITEMS,
} from './navItems';
import { isNavItemActive } from './Sidebar';
import '../Navigation/BottomNav.css';

interface MobileNavigationProps {
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
}

const isHiddenRoute = (path: string): boolean =>
  path === '/watch' ||
  path.startsWith('/watch/') ||
  FOCUSED_SHELL_ROUTES.has(path);

export const MobileNavigation = ({
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
}: MobileNavigationProps) => {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const hidden = isHiddenRoute(pathname);

  useEffect(() => {
    document.body.classList.toggle('has-bottom-nav', !hidden);
    return () => {
      document.body.classList.remove('has-bottom-nav');
    };
  }, [hidden]);

  useEffect(() => {
    onCloseDrawer();
  }, [pathname, hash, onCloseDrawer]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, onCloseDrawer]);

  const bottomTabs = [
    { key: 'home', label: 'Home', icon: LuHouse, to: '/' },
    { key: 'explore', label: 'Explore', icon: LuCompass, to: '/search' },
    { key: 'trending', label: 'Trending', icon: LuFlame, to: '/trending' },
    { key: 'watchlist', label: 'Watchlist', icon: LuBookmark, to: '/lists' },
  ];

  return (
    <>
      {drawerOpen && (
        <>
          <div
            className='mobileDrawerBackdrop'
            onClick={onCloseDrawer}
            aria-hidden='true'
          />
          <aside
            className='mobileDrawerPanel'
            aria-label='Mobile navigation drawer'
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.4rem 0.5rem 0.85rem',
                borderBottom: '1px solid var(--global-border-color)',
                marginBottom: '0.65rem',
              }}
            >
              <Link
                to='/'
                className='sidebarBrandLink'
                onClick={onCloseDrawer}
              >
                <img
                  src={BRAND_LOGO}
                  alt='AnimeLive'
                  className='sidebarBrandLogo'
                  width={28}
                  height={28}
                />
                <span className='sidebarBrandName'>
                  Anime<span className='sidebarBrandDot'>Live</span>
                </span>
              </Link>
              <button
                type='button'
                className='sidebarCollapseBtn'
                onClick={onCloseDrawer}
                aria-label='Close navigation drawer'
              >
                <LuX size={18} />
              </button>
            </div>

            <div className='sidebarSectionLabel'>Discover</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              {PRIMARY_SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item, pathname, hash);
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    className='sidebarNavItem'
                    data-active={active}
                    onClick={onCloseDrawer}
                  >
                    <Icon aria-hidden='true' />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--global-border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.2rem',
              }}
            >
              {SECONDARY_SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item, pathname, hash);
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    className='sidebarNavItem'
                    data-active={active}
                    onClick={onCloseDrawer}
                  >
                    <Icon aria-hidden='true' />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </aside>
        </>
      )}

      {!hidden && (
        <nav className='bottomNav' aria-label='Mobile navigation'>
          {bottomTabs.map(({ key, label, icon: Icon, to }) => {
            const active =
              to === '/'
                ? pathname === '/'
                : pathname === to || pathname.startsWith(`${to}/`);
            return (
              <button
                key={key}
                type='button'
                className='bottomNavTab'
                data-active={active}
                onClick={() => navigate(to)}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={17} aria-hidden='true' />
                <span>{label}</span>
              </button>
            );
          })}
          <button
            type='button'
            className='bottomNavTab'
            data-active={drawerOpen}
            onClick={onOpenDrawer}
            aria-label='More menu'
          >
            <LuMenu size={17} aria-hidden='true' />
            <span>Menu</span>
          </button>
        </nav>
      )}
    </>
  );
};

export default MobileNavigation;
