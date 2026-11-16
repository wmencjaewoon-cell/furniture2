import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const navItems = [
  { to: '/', key: 'nav.home' },
  { to: '/portfolio', key: 'nav.portfolio' },
  { to: '/brand', key: 'nav.brand' },
  { to: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = location.pathname === '/' || location.pathname === '/home';
  const isOverlay = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const changeLanguage = async () => {
    const next = i18n.language === 'ko' ? 'en' : 'ko';
    await i18n.changeLanguage(next);
    window.localStorage.setItem('woomyeong-language', next);
    document.documentElement.lang = next;
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${isOverlay ? 'border-background-50/15 bg-transparent text-background-50' : 'border-accent-500/20 bg-background-50/95 text-foreground-950'}`}>
      <div className="section-shell flex h-20 items-center justify-between lg:h-24">
        <Link to="/" className="focus-ring group flex items-center gap-3 rounded-md" aria-label={t('brandName')}>
          <span className={`flex h-9 w-9 items-center justify-center rounded-full border font-heading text-lg font-bold transition-colors ${isOverlay ? 'border-accent-300/80 text-accent-200' : 'border-accent-600 text-accent-700'}`}>W</span>
          <span className="font-heading text-xl font-semibold tracking-[0.12em] lg:text-2xl">{t('brandName')}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label={t('nav.open')}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `focus-ring rounded-md py-2 font-label text-sm font-medium transition-colors ${isActive ? (isOverlay ? 'text-accent-200' : 'text-accent-700') : (isOverlay ? 'text-background-50/80 hover:text-background-50' : 'text-foreground-700 hover:text-primary-800')}`}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button type="button" onClick={changeLanguage} className={`focus-ring rounded-md px-2 py-2 font-label text-xs font-semibold tracking-wider ${isOverlay ? 'text-background-50' : 'text-foreground-700'}`}>{t('nav.language')}</button>
          <Link to="/contact" className={`focus-ring rounded-md border px-5 py-3 font-label text-sm font-semibold whitespace-nowrap transition-colors ${isOverlay ? 'border-background-50 bg-background-50 text-primary-950 hover:bg-background-100' : 'border-primary-800 bg-primary-800 text-background-50 hover:bg-primary-700'}`}>{t('nav.inquiry')}</Link>
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} className="focus-ring flex h-11 w-11 items-center justify-center rounded-md lg:hidden" aria-expanded={open} aria-label={open ? t('nav.close') : t('nav.open')}>
          <i className={`${open ? 'ri-close-line' : 'ri-menu-3-line'} text-2xl`} aria-hidden="true" />
        </button>
      </div>

      {!isOverlay && <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-500/35 to-transparent" aria-hidden="true" />}
      {open && (
        <div className="border-t border-primary-100 bg-background-50 px-6 pb-8 pt-5 text-foreground-950 lg:hidden">
          <nav className="flex flex-col" aria-label={t('nav.open')}>
            {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `focus-ring rounded-md border-b border-primary-100 py-4 font-heading text-2xl ${isActive ? 'text-accent-700' : 'text-foreground-900'}`}>{t(item.key)}</NavLink>)}
          </nav>
          <div className="mt-6 flex items-center gap-3">
            <button type="button" onClick={changeLanguage} className="focus-ring rounded-md border border-primary-300 px-4 py-3 text-sm font-semibold">{t('nav.language')}</button>
            <Link to="/contact" className="focus-ring flex-1 rounded-md bg-primary-800 px-5 py-3 text-center text-sm font-semibold text-background-50 whitespace-nowrap">{t('nav.inquiry')}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
