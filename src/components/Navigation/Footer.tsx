import { Link } from 'react-router-dom';
import { BRAND_LOGO } from '../../lib/brand';
import { useTheme } from '../ThemeContext';
import { AdSenseBanner } from '../Ads/AdSenseBanner';

const THEMES = ['dark', 'anilist', 'catppuccin'] as const;
type ThemeName = (typeof THEMES)[number];

const THEME_LABELS: Record<ThemeName, string> = {
  dark: 'Dark',
  anilist: 'AniList',
  catppuccin: 'Catppuccin',
};

const Footer = () => {
  const { theme, setTheme } = useTheme();

  return (
    <footer className='siteFooter'>
      <AdSenseBanner placement='footer' minHeight={90} />
      <Link to='/' className='footerBrand' aria-label='AnimeLive home'>
        <img src={BRAND_LOGO} alt='AnimeLive' width='40' height='40' />
        <span>AnimeLive</span>
      </Link>

      <p className='footerDisclaimer' data-nosnippet>
        AnimeLive — Your Anime. Your World. AnimeLive does not host, store, or distribute media files. All content is
        linked from third-party providers.
      </p>

      <nav className='footerNav' aria-label='Footer'>
        <Link to='/about'>About</Link>
        <Link to='/faq'>FAQ</Link>
        <Link to='/privacy'>Privacy</Link>
        <Link to='/terms'>Terms</Link>
        <Link to='/dmca'>DMCA</Link>
        <Link to='/license'>AGPL License</Link>
        <Link to='/community-guidelines'>Community Guidelines</Link>
      </nav>

      <div className='footerMeta' data-nosnippet>
        <span>© 2026 AnimeLive Contributors · AGPL-3.0 · v2.1.0</span>
        <details className='footerTheme'>
          <summary>Theme</summary>
          <div className='footerThemeOptions'>
            {THEMES.map((name) => (
              <button
                key={name}
                type='button'
                onClick={() => setTheme(name as never)}
                data-current={theme === name}
                aria-pressed={theme === name}
              >
                {THEME_LABELS[name]}
              </button>
            ))}
          </div>
        </details>
      </div>

      <p className='footerAttribution' data-nosnippet>
        This product uses TMDB and the TMDB APIs but is not endorsed, certified,
        or otherwise approved by TMDB. Not affiliated with AniList or any
        studio.
      </p>
    </footer>
  );
};

export default Footer;
