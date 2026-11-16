import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { koPortfolioMeta } from '@/mocks/ko/portfolio';

export default function PortfolioCTA() {
  const { t } = useTranslation();
  return (
    <section className="relative min-h-[480px] overflow-hidden bg-primary-950">
      <img src={koPortfolioMeta.ctaImage} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-primary-950/70" />
      <div className="section-shell relative flex min-h-[480px] items-center justify-center py-20 text-center text-background-50">
        <div className="max-w-3xl"><p className="eyebrow text-accent-300">{t('portfolio.cta.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium md:text-6xl">{t('portfolio.cta.title')}</h2><p className="mx-auto mt-5 max-w-2xl leading-8 text-background-100">{t('portfolio.cta.description')}</p><Link to="/contact" className="focus-ring mt-8 inline-flex items-center rounded-md bg-accent-500 px-7 py-4 text-sm font-semibold text-primary-950 whitespace-nowrap hover:bg-accent-300">{t('common.inquire')}<i className="ri-arrow-right-line ml-2" aria-hidden="true" /></Link></div></div>
    </section>
  );
}
