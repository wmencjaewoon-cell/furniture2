import { useTranslation } from 'react-i18next';
import { koPortfolioMeta } from '@/mocks/ko/portfolio';

export default function PortfolioHero() {
  const { t } = useTranslation();
  return (
    <section className="relative h-[620px] overflow-hidden bg-primary-950 text-background-50">
      <img src={koPortfolioMeta.heroImage} alt={t('portfolio.hero.imageAlt')} className="h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-primary-950/68" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/25 to-transparent" />
      <div className="section-shell absolute inset-0 flex items-end pb-20 pt-32">
        <div className="max-w-4xl"><p className="eyebrow flex items-center gap-4 text-accent-300"><span className="h-px w-14 bg-accent-400" />{t('portfolio.hero.eyebrow')}</p><h1 className="text-balance mt-6 text-6xl font-medium leading-[1.02] tracking-[-0.02em] md:text-8xl">{t('portfolio.hero.title')}</h1><p className="mt-7 max-w-xl border-l border-accent-500/70 pl-5 text-base font-light leading-8 text-background-100">{t('portfolio.hero.description')}</p></div>
      </div>
    </section>
  );
}
