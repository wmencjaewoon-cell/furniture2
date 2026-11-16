import { useTranslation } from 'react-i18next';
import { koHistory } from '@/mocks/ko/brand';
import { enHistory } from '@/mocks/en/brand';

export default function BrandHistory() {
  const { t, i18n } = useTranslation();
  const history = i18n.language === 'en' ? enHistory : koHistory;
  return (
    <section className="bg-background-100 py-24 lg:py-32">
      <div className="section-shell grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div><div className="lg:sticky lg:top-36"><p className="eyebrow">{t('brand.history.eyebrow')}</p><h2 className="mt-5 whitespace-pre-line text-4xl font-medium leading-tight text-primary-950 md:text-6xl">{t('brand.history.title')}</h2><p className="mt-6 font-heading text-2xl italic text-accent-700">1987 — {t('brand.history.present')}</p></div></div>
        <div className="relative border-l border-primary-300 pl-8 md:pl-14">
          {history.map((item, index) => { const latest = index === history.length - 1; return <article key={item.year} className={'relative pb-14 last:pb-0 ' + (latest ? 'text-accent-700' : '')}><span className={'absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 md:-left-[61px] ' + (latest ? 'border-accent-600 bg-accent-500' : 'border-primary-500 bg-background-100')} /><div className="flex items-center gap-3"><time className={'font-heading text-4xl font-semibold ' + (latest ? 'text-accent-700' : 'text-primary-800')}>{item.year}</time>{latest && <span className="rounded-full bg-accent-200 px-3 py-1 text-[9px] font-bold tracking-[0.18em] text-accent-800">{t('brand.history.latest')}</span>}</div><h3 className="mt-4 text-2xl font-semibold text-primary-950">{item.title}</h3><p className="mt-3 max-w-xl font-light leading-7 text-foreground-600">{item.text}</p></article>; })}
        </div>
      </div>
    </section>
  );
}
