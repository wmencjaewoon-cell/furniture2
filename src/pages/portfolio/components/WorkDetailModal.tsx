import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ImageLightbox from '@/pages/portfolio/components/ImageLightbox';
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxImages = useMemo(() => [
    { src: work.image, alt: work.title },
    ...work.gallery.map((src, imageIndex) => ({
      src,
      alt: t('portfolio.modal.imageAlt', { title: work.title, index: imageIndex + 1 }),
    })),
  ], [t, work]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const previousImage = useCallback(() => {
    setLightboxIndex((current) => current === null ? 0 : (current - 1 + lightboxImages.length) % lightboxImages.length);
  }, [lightboxImages.length]);
  const nextImage = useCallback(() => {
    setLightboxIndex((current) => current === null ? 0 : (current + 1) % lightboxImages.length);
  }, [lightboxImages.length]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex !== null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, onClose, onNext, onPrevious]);

  const infoRows = [
    ['location', work.info.location], ['year', work.info.year], ['designer', work.info.designer]
  ].filter((row): row is string[] => Boolean(row[1]));

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-background-50 text-foreground-900" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button ref={closeRef} type="button" onClick={onClose} className="focus-ring fixed right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-background-50 text-2xl text-primary-950 lg:right-10 lg:top-8" aria-label={t('common.close')}><i className="ri-close-line" aria-hidden="true" /></button>

      <button
        type="button"
        onClick={() => setLightboxIndex(0)}
        className="group relative block h-[62vh] min-h-[480px] w-full overflow-hidden bg-primary-950 text-left"
        aria-label={t('portfolio.modal.enlargeImage', { title: work.title })}
      >
        <img src={work.image} alt={work.title} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]" />
        <span className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-background-50/50 bg-primary-950/45 text-xl text-background-50 backdrop-blur-sm transition-colors group-hover:bg-background-50 group-hover:text-primary-950 lg:bottom-10 lg:right-10">
          <i className="ri-fullscreen-line" aria-hidden="true" />
        </span>
      </button>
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

        <div className="mt-20"><h3 className="font-label text-xs font-semibold tracking-[0.24em] text-accent-700">{t('portfolio.modal.gallery')}</h3><div className="mt-6 grid gap-6 md:grid-cols-2">{work.gallery.map((image, imageIndex) => <button key={image} type="button" onClick={() => setLightboxIndex(imageIndex + 1)} className="focus-ring group relative h-[420px] w-full overflow-hidden rounded-lg bg-primary-100 lg:h-[620px]" aria-label={t('portfolio.modal.enlargeImage', { title: work.title })}><img src={image} alt={t('portfolio.modal.imageAlt', { title: work.title, index: imageIndex + 1 })} className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]" /><span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-background-50/50 bg-primary-950/45 text-lg text-background-50 opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100 group-focus-visible:opacity-100"><i className="ri-fullscreen-line" aria-hidden="true" /></span></button>)}</div></div>

        <div className="mt-16 flex items-center justify-between border-t border-primary-200 pt-8">
          <button type="button" onClick={onPrevious} className="focus-ring rounded-md py-3 text-left text-sm font-semibold text-primary-900 whitespace-nowrap"><i className="ri-arrow-left-line mr-2" aria-hidden="true" />{t('common.previous')}</button>
          <span className="hidden text-xs tracking-[0.2em] text-foreground-400 sm:block">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
          <button type="button" onClick={onNext} className="focus-ring rounded-md py-3 text-right text-sm font-semibold text-primary-900 whitespace-nowrap">{t('common.next')}<i className="ri-arrow-right-line ml-2" aria-hidden="true" /></button>
        </div>
      </div>
      {lightboxIndex !== null && (
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          title={work.title}
          closeLabel={t('common.close')}
          previousLabel={t('portfolio.modal.previousImage')}
          nextLabel={t('portfolio.modal.nextImage')}
          onClose={closeLightbox}
          onPrevious={previousImage}
          onNext={nextImage}
        />
      )}
    </div>
  );
}
