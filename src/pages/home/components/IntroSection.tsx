import { useTranslation } from 'react-i18next';

export default function IntroSection() {
  const { t } = useTranslation();
  const metrics = t('home.intro.metrics', { returnObjects: true }) as Array<{ value: string; unit: string; label: string }>;

  return (
    <section className="bg-background-50 py-28 lg:py-40">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="relative">
          <span className="absolute -left-3 top-12 h-2/3 w-px bg-accent-500 md:-left-5" aria-hidden="true" />
          <div className="h-[520px] w-full overflow-hidden rounded-lg lg:h-[720px]"><img src="https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=1400&q=88" alt={t('home.intro.imageAlt')} className="h-full w-full object-cover object-top saturate-[0.82]" /></div>
          <div className="absolute -bottom-8 right-0 h-36 w-36 rounded-tl-lg bg-accent-600 p-6 text-background-50 md:h-44 md:w-44"><span className="font-heading text-5xl font-semibold">1987</span><span className="mt-3 block text-xs tracking-[0.2em]">SEOUL</span></div>
        </div>
        <div className="lg:py-8">
          <p className="eyebrow">{t('home.intro.eyebrow')}</p>
          <h2 className="text-balance mt-5 whitespace-pre-line text-5xl font-medium leading-[1.05] text-primary-950 md:text-6xl">{t('home.intro.title')}</h2>
          <div className="mt-8 max-w-xl space-y-5 text-base font-light leading-8 text-foreground-700"><p>{t('home.intro.body1')}</p><p>{t('home.intro.body2')}</p></div>
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-accent-500/30 pt-10">
            {metrics.map((metric) => <div key={metric.label} className="border-l border-accent-500/45 pl-5"><div className="flex items-end gap-2"><strong className="font-heading text-5xl font-medium leading-none text-primary-900 md:text-6xl">{metric.value}</strong><span className="pb-1 font-label text-[9px] font-semibold tracking-[0.2em] text-accent-700">{metric.unit}</span></div><p className="mt-3 text-[11px] leading-5 text-foreground-500">{metric.label}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
