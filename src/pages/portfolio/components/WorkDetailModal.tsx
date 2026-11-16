import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import type { PortfolioWork } from '@/pages/portfolio/types';

interface Props {
  work: PortfolioWork;
  index: number;
  total: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function WorkDetailModal({ work, index, total, onClose, onPrevious, onNext }: Props) {
  const { t } = useTranslation();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNext, onPrevious]);

  const infoRows = [
    ['location', work.info.location], ['year', work.info.year], ['designer', work.info.designer]
  ].filter((row): row is string[] => Boolean(row[1]));

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-background-50 text-foreground-900" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button ref={closeRef} type="button" onClick={onClose} className="focus-ring fixed right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-background-50 text-2xl text-primary-950 lg:right-10 lg:top-8" aria-label={t('common.close')}><i className="ri-close-line" aria-hidden="true" /></button>

      <div className="h-[62vh] min-h-[480px] w-full bg-primary-950"><img src={work.image} alt={work.title} className="h-full w-full object-cover object-top" /></div>
      <div className="section-shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-700">{t('portfolio.filter.' + work.category)} · {work.year}</p>
            <h2 id="project-title" className="mt-4 text-5xl font-medium text-primary-950 md:text-7xl">{work.title}</h2>
            <p className="mt-4 text-sm text-foreground-500">{work.location}</p>
            <div className="mt-12"><h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-700">{t('portfolio.modal.story')}</h3><div className="mt-5 space-y-5 text-base font-light leading-8 text-foreground-700">{work.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
          </div>
          <div className="lg:pt-5">
            <h3 className="border-b border-primary-300 pb-4 font-label text-xs font-semibold tracking-[0.24em] text-primary-900">{t('portfolio.modal.info')}</h3>
            <table className="w-full border-collapse"><tbody>{infoRows.map(([key, value]) => <tr key={key} className="border-b border-primary-100"><th scope="row" className="w-[110px] py-4 pr-4 text-left text-xs font-semibold text-foreground-500">{t('portfolio.modal.' + key)}</th><td className="py-4 text-sm text-foreground-800">{value}</td></tr>)}</tbody></table>
          </div>
        </div>

        <div className="mt-20"><h3 className="font-label text-xs font-semibold tracking-[0.24em] text-accent-700">{t('portfolio.modal.gallery')}</h3><div className="mt-6 grid gap-6 md:grid-cols-2">{work.gallery.map((image, imageIndex) => <div key={image} className="h-[420px] w-full overflow-hidden rounded-lg lg:h-[620px]"><img src={image} alt={t('portfolio.modal.imageAlt', { title: work.title, index: imageIndex + 1 })} className="h-full w-full object-cover object-top" /></div>)}</div></div>

        <div className="mt-16 flex items-center justify-between border-t border-primary-200 pt-8">
          <button type="button" onClick={onPrevious} className="focus-ring rounded-md py-3 text-left text-sm font-semibold text-primary-900 whitespace-nowrap"><i className="ri-arrow-left-line mr-2" aria-hidden="true" />{t('common.previous')}</button>
          <span className="hidden text-xs tracking-[0.2em] text-foreground-400 sm:block">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <button type="button" onClick={onNext} className="focus-ring rounded-md py-3 text-right text-sm font-semibold text-primary-900 whitespace-nowrap">{t('common.next')}<i className="ri-arrow-right-line ml-2" aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
