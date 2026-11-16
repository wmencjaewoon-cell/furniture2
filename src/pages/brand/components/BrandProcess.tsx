import { useTranslation } from 'react-i18next';
import { koProcessImages } from '@/mocks/ko/brand';

export default function BrandProcess() {
  const { t } = useTranslation();
  const steps = t('brand.process.steps', { returnObjects: true }) as Array<{ title: string; text: string }>;
  return (
    <section className="bg-background-50 py-24 lg:py-32">
      <div className="section-shell">
        <div className="max-w-3xl"><p className="eyebrow">{t('brand.process.eyebrow')}
          </p><h2 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('brand.process.title')}</h2>
          <p className="mt-5 text-2xl text-foreground-600">{t('brand.process.description')}</p></div>
        <div className="mt-16 space-y-16 lg:space-y-24">
          {steps.map((step, index) => <article key={step.title} className={'grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ' + (index % 2 ? 'lg:[&>*:first-child]:order-2' : '')}><div className="h-[420px] w-full overflow-hidden rounded-lg lg:h-[560px]"><img src={koProcessImages[index]} alt={t('brand.process.imageAlt', { step: step.title })} className="h-full w-full object-cover object-top saturate-[0.78]" /></div><div className="relative py-6"><span className="editorial-number text-8xl md:text-[150px]">{String(index + 1).padStart(2, '0')}</span><div className="-mt-8 ml-5 border-l border-accent-500/60 pl-6 md:-mt-14 md:ml-10 md:pl-8"><h3 className="text-4xl font-medium text-primary-950 md:text-5xl">{step.title}</h3><p className="mt-5 max-w-lg font-light leading-8 text-foreground-700">{step.text}</p></div></div></article>)}
        </div>
      </div>
    </section>
  );
}
