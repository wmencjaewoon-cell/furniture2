import { useEffect, useRef } from 'react';

interface LightboxImage {
  src: string;
  alt: string;
}

interface Props {
  images: LightboxImage[];
  currentIndex: number;
  title: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function ImageLightbox({
  images,
  currentIndex,
  title,
  closeLabel,
  previousLabel,
  nextLabel,
  onClose,
  onPrevious,
  onNext,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const currentImage = images[currentIndex];

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrevious();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-950/95 px-4 py-20 text-background-50 backdrop-blur-sm sm:px-16 lg:px-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="pointer-events-none absolute inset-x-4 top-5 flex items-center justify-between sm:inset-x-8 sm:top-7">
        <div>
          <h3 id="lightbox-title" className="font-heading text-lg font-medium sm:text-xl">{title}</h3>
          <p className="mt-1 text-[10px] tracking-[0.24em] text-background-300">
            {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="focus-ring pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-background-50/25 bg-primary-950/50 text-2xl transition-colors hover:bg-background-50 hover:text-primary-950"
          aria-label={closeLabel}
        >
          <i className="ri-close-line" aria-hidden="true" />
        </button>
      </div>

      <img
        src={currentImage.src}
        alt={currentImage.alt}
        className="max-h-[calc(100vh-10rem)] max-w-full select-none object-contain shadow-2xl"
      />

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={onPrevious}
            className="focus-ring absolute bottom-5 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-background-50/25 bg-primary-950/65 text-2xl transition-colors hover:bg-background-50 hover:text-primary-950 sm:bottom-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2 lg:left-10"
            aria-label={previousLabel}
          >
            <i className="ri-arrow-left-line" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNext}
            className="focus-ring absolute bottom-5 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-background-50/25 bg-primary-950/65 text-2xl transition-colors hover:bg-background-50 hover:text-primary-950 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2 lg:right-10"
            aria-label={nextLabel}
          >
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
