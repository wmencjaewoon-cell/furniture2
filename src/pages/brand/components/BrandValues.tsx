import { useTranslation } from 'react-i18next';

export default function BrandValues() {
  const { t } = useTranslation();
  const items = t('brand.values.items', { returnObjects: true }) as Array<{ icon: string; title: string; text: string }>;
  return (
    <section className="bg-background-50 py-24 lg:py-32">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center"><p className="eyebrow">{t('brand.values.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('brand.values.title')}</h2><p className="mt-5 leading-7 text-foreground-600">{t('brand.values.description')}</p></div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((item, index) => <article key={item.title} className="group relative overflow-hidden rounded-lg border border-accent-500/25 bg-background-100 p-8 transition-colors duration-500 hover:bg-primary-900 md:p-10"><span className="editorial-number absolute right-5 top-3 text-8xl transition-colors group-hover:text-accent-400/20">0{index + 1}</span><div className="relative"><div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent-500 text-3xl text-accent-700 transition-colors duration-500 group-hover:bg-accent-500 group-hover:text-primary-950"><i className={item.icon} aria-hidden="true" /></div><div className="mt-12 h-px w-10 bg-accent-500 transition-all duration-500 group-hover:w-20" /><h3 className="mt-5 text-3xl font-medium text-primary-950 group-hover:text-background-50">{item.title}</h3><p className="mt-4 text-sm font-light leading-7 text-foreground-600 group-hover:text-background-200">{item.text}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}
