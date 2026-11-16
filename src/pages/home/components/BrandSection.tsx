import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function BrandSection() {
  const { t } = useTranslation();
  return (
    <section className="overflow-hidden bg-primary-950 text-background-50">
      <div className="grid min-h-[700px] lg:grid-cols-2">
        <div className="section-shell flex items-center py-24 lg:py-32 lg:pl-[max(3rem,calc((100vw-1440px)/2+5rem))]">
          <div className="relative max-w-xl">
            <span className="editorial-number pointer-events-none absolute -right-8 -top-16 text-[150px] text-accent-400/10" aria-hidden="true">39</span>
            <p className="eyebrow text-accent-300">{t('home.brand.eyebrow')}</p>
            <h2 className="text-balance relative mt-6 whitespace-pre-line text-5xl font-medium leading-[1.05] md:text-6xl">{t('home.brand.title')}</h2>
            <p className="mt-8 text-base font-light leading-8 text-background-200">{t('home.brand.body')}</p>
            <blockquote className="mt-10 border-l border-accent-500 pl-6"><p className="font-heading text-2xl italic text-background-100">“{t('home.brand.quote')}”</p><cite className="mt-3 block text-xs not-italic tracking-wider text-background-300">— {t('home.brand.quoteBy')}</cite></blockquote>
            <Link to="/brand" className="focus-ring mt-10 inline-flex items-center rounded-md border border-background-50/40 px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors hover:border-accent-300 hover:text-accent-200">{t('common.learnMore')}<i className="ri-arrow-right-up-line ml-2" aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="h-[520px] w-full lg:h-full"><img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1600&q=88" alt={t('home.brand.imageAlt')} className="h-full w-full object-cover object-top saturate-[0.72]" /></div>
      </div>
    </section>
  );
}
