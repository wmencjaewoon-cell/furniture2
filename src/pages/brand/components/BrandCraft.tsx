import { useTranslation } from 'react-i18next';

export default function BrandCraft() {
  const { t } = useTranslation();
  const metrics = t('brand.craft.metrics', { returnObjects: true }) as Array<{ value: string; unit: string; label: string }>;
  return (
    <section className="bg-background-100 py-24 lg:py-32">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="h-[600px] w-full overflow-hidden rounded-lg lg:h-[760px]"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1500&q=88" alt={t('brand.craft.imageAlt')} className="h-full w-full object-cover object-top" /></div>
        <div><p className="eyebrow">{t('brand.craft.eyebrow')}</p><h2 className="mt-5 whitespace-pre-line text-4xl font-medium leading-tight text-primary-950 md:text-6xl">{t('brand.craft.title')}</h2><div className="mt-8 space-y-5 font-light leading-8 text-foreground-700"><p>{t('brand.craft.body1')}</p><p>{t('brand.craft.body2')}</p></div><div className="mt-12 grid grid-cols-3 gap-4 border-t border-primary-200 pt-8">{metrics.map((metric) => <div key={metric.label}><div><strong className="font-heading text-4xl font-semibold text-primary-800 md:text-5xl">{metric.value}</strong><span className="ml-1 text-[10px] font-semibold text-accent-700">{metric.unit}</span></div><p className="mt-2 text-xs leading-5 text-foreground-500">{metric.label}</p></div>)}</div></div>
      </div>
    </section>
  );
}
