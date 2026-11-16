import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function BrandCTA() {
  const { t } = useTranslation();
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-primary-950">
      <img src="https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=2200&q=88" alt={t('brand.cta.imageAlt')} className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-primary-950/65" />
      <div className="section-shell relative flex min-h-[620px] items-center justify-center py-24 text-center text-background-50"><div className="max-w-3xl"><p className="eyebrow text-accent-300">{t('brand.cta.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium md:text-6xl">{t('brand.cta.title')}</h2><p className="mx-auto mt-6 max-w-2xl leading-8 text-background-100">{t('brand.cta.description')}</p><Link to="/contact" className="focus-ring mt-9 inline-flex items-center rounded-md bg-accent-500 px-7 py-4 text-sm font-semibold text-primary-950 whitespace-nowrap hover:bg-accent-300">{t('brand.cta.button')}<i className="ri-calendar-event-line ml-2" aria-hidden="true" /></Link></div></div>
    </section>
  );
}
