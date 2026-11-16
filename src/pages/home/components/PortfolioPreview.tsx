import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { koPortfolioWorks } from '@/mocks/ko/portfolioWorks';
import { enPortfolioWorks } from '@/mocks/en/portfolioWorks';

export default function PortfolioPreview() {
  const { t, i18n } = useTranslation();
  const works = (i18n.language === 'en' ? enPortfolioWorks : koPortfolioWorks).slice(0, 4);
  return (
    <section className="bg-background-100 py-28 lg:py-40">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div><p className="eyebrow flex items-center gap-4"><span className="h-px w-12 bg-accent-500" />{t('home.portfolio.eyebrow')}</p><h2 className="text-balance mt-5 text-5xl font-medium leading-[1.04] text-primary-950 md:text-6xl">{t('home.portfolio.title')}</h2><p className="mt-5 max-w-2xl leading-7 text-foreground-600">{t('home.portfolio.description')}</p></div>
          <Link to="/portfolio" className="focus-ring inline-flex items-center self-start rounded-md border border-primary-700 px-6 py-3 text-sm font-semibold text-primary-900 whitespace-nowrap hover:bg-primary-800 hover:text-background-50 md:self-auto">{t('common.viewAll')}<i className="ri-arrow-right-line ml-2" aria-hidden="true" /></Link>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {works.map((work, index) => <Link key={work.id} to="/portfolio" className={'focus-ring group rounded-lg ' + (index % 2 ? 'lg:mt-14' : '')}><div className="relative h-[440px] w-full overflow-hidden rounded-lg bg-primary-100"><img src={work.image} alt={work.title} className="h-full w-full object-cover object-top saturate-[0.82] transition-all duration-600 group-hover:scale-[1.025] group-hover:saturate-100" /><span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full border border-accent-300/80 bg-primary-950/55 text-accent-200 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"><i className="ri-arrow-right-up-line text-lg" aria-hidden="true" /></span><span className="absolute left-4 top-4 font-heading text-sm text-background-50/80">0{index + 1}</span></div><div className="border-t border-accent-500/25 pt-5"><p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-accent-700">{t('portfolio.filter.' + work.category)} · {work.year}</p><h3 className="mt-3 text-3xl font-medium text-primary-950">{work.title}</h3><p className="mt-2 text-xs tracking-wide text-foreground-500">{work.location}</p></div></Link>)}
        </div>
      </div>
    </section>
  );
}
