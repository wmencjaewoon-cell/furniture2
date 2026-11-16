import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const links = [{ to: '/', label: t('nav.home') }, { to: '/portfolio', label: t('nav.portfolio') }, { to: '/brand', label: t('nav.brand') }, { to: '/contact', label: t('nav.contact') }];

  return (
    <footer className="relative bg-primary-950 text-background-100">
      <div className="gold-rule absolute inset-x-0 top-0" />
      <div className="section-shell py-20 lg:py-24">
        <div className="grid gap-12 border-b border-background-50/15 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="focus-ring inline-flex items-center gap-4 rounded-md font-heading text-3xl font-semibold tracking-wider">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-400 text-xl text-accent-300">W</span>{t('brandName')}
            </Link>
            <p className="mt-5 max-w-xs text-sm font-light leading-7 text-background-200">{t('footer.description')}</p>
          </div>
          <div>
            <h2 className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-accent-300">{t('footer.menu')}</h2>
            <ul className="mt-5 space-y-3">
              {links.map((link) => <li key={link.to}><Link to={link.to} className="focus-ring rounded-md text-sm text-background-200 transition-colors hover:text-background-50">{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-accent-300">{t('footer.contact')}</h2>
            <div className="mt-5 space-y-3 text-sm text-background-200">
              <a href="tel:0514621987" className="focus-ring block rounded-md font-heading text-xl tracking-wide text-background-100 hover:text-accent-200">051-462-1987</a>
              <a href="mailto:wmenc@woomyeong.kr" className="focus-ring block rounded-md font-heading text-lg tracking-wide text-background-100 hover:text-accent-200">wmenc@woomyeong.kr</a>
              <a href="https://maps.google.com/?q=87+Seongsui-ro+Seoul" target="_blank" rel="noreferrer" className="focus-ring block rounded-md leading-6 hover:text-background-50">{t('footer.address')}</a>
            </div>
          </div>
          <div>
            <h2 className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-accent-300">{t('footer.hours')}</h2>
            <div className="mt-5 space-y-2 text-sm text-background-200"><p>{t('footer.weekdays')}</p><p>{t('footer.saturday')}</p><p>{t('footer.closed')}</p></div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-7 text-xs text-background-300 md:flex-row md:items-center md:justify-between">
          <p>{t('footer.rights')}</p>
          <div className="flex gap-5"><Link to="/contact" className="focus-ring rounded-md hover:text-background-50">{t('footer.privacy')}</Link><Link to="/contact" className="focus-ring rounded-md hover:text-background-50">{t('footer.terms')}</Link></div>
        </div>
      </div>
    </footer>
  );
}
