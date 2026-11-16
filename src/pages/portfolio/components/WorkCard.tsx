import { useTranslation } from 'react-i18next';
import type { PortfolioWork } from '@/pages/portfolio/types';

interface Props { work: PortfolioWork; onOpen: (work: PortfolioWork) => void; }

export default function WorkCard({ work, onOpen }: Props) {
  const { t } = useTranslation();
  return (
    <article>
      <button type="button" onClick={() => onOpen(work)} className="focus-ring group block w-full rounded-lg text-left" aria-label={t('common.viewDetail') + ': ' + work.title}>
        <div className="relative h-[440px] w-full overflow-hidden rounded-lg bg-primary-100">
          <img src={work.image} alt={work.title} className="h-full w-full object-cover object-top saturate-[0.84] transition-all duration-600 group-hover:scale-[1.025] group-hover:saturate-100" />
          <div className="absolute inset-0 flex items-center justify-center bg-primary-950/0 transition-colors duration-500 group-hover:bg-primary-950/72 group-focus-visible:bg-primary-950/72">
            <div className="translate-y-4 text-center text-background-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent-300 text-2xl text-accent-200"><i className="ri-arrow-right-up-line" aria-hidden="true" /></span>
              <span className="mt-4 block text-[10px] font-semibold tracking-[0.24em] text-accent-100">{t('common.viewDetail')}</span>
            </div>
          </div>
        </div>
        <div className="border-t border-accent-500/25 pt-5"><div className="flex items-center justify-between gap-4"><p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-accent-700">{t('portfolio.filter.' + work.category)}</p><p className="font-heading text-sm text-foreground-500">{work.year}</p></div><h2 className="mt-3 font-heading text-3xl font-medium text-primary-950">{work.title}</h2><p className="mt-2 text-xs tracking-wide text-foreground-500">{work.location}</p></div>
      </button>
    </article>
  );
}
