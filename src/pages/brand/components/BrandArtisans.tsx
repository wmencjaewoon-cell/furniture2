import { useTranslation } from 'react-i18next';
import { koArtisans } from '@/mocks/ko/brand';
import { enArtisans } from '@/mocks/en/brand';

export default function BrandArtisans() {
  const { t, i18n } = useTranslation();
  const artisans = i18n.language === 'en' ? enArtisans : koArtisans;
  return (
    <section className="bg-primary-950 py-24 text-background-50 lg:py-32">
      <div className="section-shell">
        <div className="max-w-3xl"><p className="eyebrow text-accent-300">{t('brand.artisans.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium md:text-6xl">{t('brand.artisans.title')}</h2><p className="mt-5 text-background-200">{t('brand.artisans.description')}</p></div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {artisans.map((artisan) => <article key={artisan.name} className="group"><div className="h-[480px] w-full overflow-hidden rounded-lg bg-primary-900"><img src={artisan.image} alt={artisan.name} className="h-full w-full object-cover object-top opacity-85 saturate-[0.68] transition-all duration-600 group-hover:scale-[1.025] group-hover:opacity-100 group-hover:saturate-[0.9]" /></div><div className="border-t border-accent-500/30 pt-6"><p className="text-[10px] font-semibold tracking-[0.22em] text-accent-300">{artisan.role} · {t('brand.artisans.career', { years: artisan.years })}</p><h3 className="mt-3 text-3xl font-medium">{artisan.name}</h3><blockquote className="mt-5 border-l border-accent-500 pl-5 font-heading text-xl italic text-background-200">“{artisan.quote}”</blockquote></div></article>)}
        </div>
      </div>
    </section>
  );
}
