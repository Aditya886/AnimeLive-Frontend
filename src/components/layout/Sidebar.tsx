import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import {
  FLOATING_SIDEBAR_ITEMS,
  FOCUSED_SHELL_ROUTES,
  type NavItemConfig,
} from './navItems';

export function isNavItemActive(
  item: NavItemConfig,
  pathname: string,
  hash: string,
): boolean {
  if (item.to === '/#genres') {
    return pathname === '/' && hash === '#genres';
  }
  if (item.end) {
    return pathname === item.to && hash !== '#genres';
  }
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

export const Sidebar = () => {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  if (FOCUSED_SHELL_ROUTES.has(pathname)) return null;

  if (!open) {
    return (
      <button
        type='button'
        className='floatingSidebarTrigger'
        onClick={() => setOpen(true)}
        aria-label='Open navigation sidebar'
        title='Open navigation'
      >
        <LuChevronRight size={18} />
      </button>
    );
  }

  return (
    <aside className='floatingSidebar' aria-label='Floating navigation'>
      <nav className='floatingSidebarNav' aria-label='Primary'>
        {FLOATING_SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(item, pathname, hash);
          return (
            <Link
              key={item.key}
              to={item.to}
              className='sidebarNavItem'
              data-active={active}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
            >
              <Icon aria-hidden='true' />
              <span className='sidebarTooltip' role='tooltip'>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <button
        type='button'
        className='sidebarCollapseBtn'
        onClick={() => setOpen(false)}
        aria-label='Collapse navigation sidebar'
      >
        <LuChevronLeft size={18} />
        <span className='sidebarTooltip' role='tooltip'>
          Hide menu
        </span>
      </button>
    </aside>
  );
};

export default Sidebar;
