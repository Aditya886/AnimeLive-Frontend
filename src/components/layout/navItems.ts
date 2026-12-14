import type { IconType } from 'react-icons';
import {
  LuBookmark,
  LuCalendar,
  LuCircleHelp,
  LuCompass,
  LuFilm,
  LuFlame,
  LuHistory,
  LuHouse,
  LuInfo,
  LuSettings,
  LuTv,
} from 'react-icons/lu';

export interface NavItemConfig {
  key: string;
  label: string;
  to: string;
  icon: IconType;
  end?: boolean;
}

export const FLOATING_SIDEBAR_ITEMS: NavItemConfig[] = [
  { key: 'home', label: 'Home', to: '/', icon: LuHouse, end: true },
  { key: 'explore', label: 'Explore', to: '/search', icon: LuCompass },
  { key: 'trending', label: 'Trending', to: '/trending', icon: LuFlame },
  { key: 'movies', label: 'Movies', to: '/movies', icon: LuFilm },
  { key: 'series', label: 'TV Series', to: '/series', icon: LuTv },
  { key: 'schedule', label: 'Release Schedule', to: '/schedule', icon: LuCalendar },
  { key: 'watchlist', label: 'My Watchlist', to: '/lists', icon: LuBookmark },
  { key: 'history', label: 'Continue Watching', to: '/history', icon: LuHistory },
  { key: 'settings', label: 'Settings', to: '/settings', icon: LuSettings },
];

export const PRIMARY_SIDEBAR_ITEMS = FLOATING_SIDEBAR_ITEMS;

export const SECONDARY_SIDEBAR_ITEMS: NavItemConfig[] = [
  { key: 'help', label: 'Help', to: '/faq', icon: LuCircleHelp },
  { key: 'about', label: 'About', to: '/about', icon: LuInfo },
];

export const FOCUSED_SHELL_ROUTES = new Set([
  '/login',
  '/signup',
  '/auth/forgot-password',
  '/auth/new-password',
  '/privacy',
  '/terms',
  '/dmca',
  '/license',
  '/community-guidelines',
]);
