import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const heroImages = [
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2200&q=90',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90',
];

export default function HeroSlider() {
  const { t } = useTranslation();
  const slides = t('home.hero.slides', { returnObjects: true }) as Array<{ eyebrow: string; title: string; subtitle: string }>;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % heroImages.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <section className="relative h-screen min-h-[800px] overflow-hidden bg-primary-950 text-background-50" aria-roledescription="carousel">
      {heroImages.map((image, index) => (
        <div key={image} className={'absolute inset-0 transition-opacity duration-600 ' + (active === index ? 'opacity-100' : 'opacity-0')} aria-hidden={active !== index}>
          <img src={image} alt={t('home.hero.imageAlt')} className="h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-primary-950/68" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950/90 via-primary-950/35 to-primary-950/10" />
        </div>
      ))}

      <div className="section-shell relative z-10 flex h-full min-h-[800px] items-center pt-24">
        <div className="max-w-5xl pb-14">
          <p className="flex items-center gap-4 font-label text-[11px] font-semibold tracking-[0.34em] text-accent-300"><span className="h-px w-14 bg-accent-400" />{slides[active].eyebrow}</p>
          <h1 className="text-balance mt-8 whitespace-pre-line font-heading text-6xl font-medium leading-[0.96] tracking-[-0.025em] md:text-8xl lg:text-[104px]">{slides[active].title}</h1>
          <p className="mt-8 max-w-xl border-l border-accent-500/70 pl-5 text-base font-light leading-8 text-background-100 md:text-lg">{slides[active].subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/portfolio" className="focus-ring rounded-md bg-background-50 px-8 py-4 text-sm font-semibold text-primary-950 whitespace-nowrap transition-colors hover:bg-accent-100">{t('home.hero.primary')}<i className="ri-arrow-right-line ml-3" aria-hidden="true" /></Link>
            <Link to="/contact" className="focus-ring rounded-md border border-accent-400/80 px-8 py-4 text-sm font-semibold text-accent-200 whitespace-nowrap transition-colors hover:bg-accent-500/10 hover:text-background-50">{t('home.hero.secondary')}</Link>
          </div>
        </div>
      </div>

      <span className="editorial-number pointer-events-none absolute bottom-20 right-6 z-10 hidden text-[190px] lg:block xl:right-20">{String(active + 1).padStart(2, '0')}</span>

      <div className="section-shell absolute inset-x-0 bottom-7 z-20 flex items-end justify-between">
        <div className="flex items-end gap-4">
          {heroImages.map((_, index) => (
            <button key={index} type="button" onClick={() => setActive(index)} aria-label={t('home.hero.slideLabel', { index: index + 1 })} className={'focus-ring group flex w-12 flex-col gap-2 rounded-md text-left transition-all ' + (active === index ? 'text-accent-200' : 'text-background-50/55 hover:text-background-50')}>
              <span className="font-heading text-base">{String(index + 1).padStart(2, '0')}</span>
              <span className={'h-px transition-all duration-600 ' + (active === index ? 'w-12 bg-accent-400' : 'w-6 bg-background-50/35 group-hover:w-10')} />
            </button>
          ))}
          <button type="button" onClick={() => setPlaying((value) => !value)} className="focus-ring ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-background-50/40" aria-label={playing ? t('home.hero.pause') : t('home.hero.play')}><i className={playing ? 'ri-pause-mini-fill' : 'ri-play-mini-fill'} aria-hidden="true" /></button>
        </div>
        <p className="hidden items-center gap-3 font-label text-[10px] tracking-[0.26em] text-background-100 md:flex"><span className="h-px w-12 bg-background-50/50" />{t('home.hero.scroll')}</p>
      </div>
    </section>
  );
}
