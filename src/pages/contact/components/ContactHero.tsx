import { useTranslation } from 'react-i18next';

export default function ContactHero() {
  const { t } = useTranslation();
  return (
    <section className="relative h-[620px] overflow-hidden bg-primary-950 text-background-50">
      <img src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=2200&q=88" alt={t('contact.hero.imageAlt')} className="h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-primary-950/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/25 to-transparent" />
      <div className="section-shell absolute inset-0 flex items-end pb-20 pt-32"><div className="max-w-4xl"><p className="eyebrow flex items-center gap-4 text-accent-300"><span className="h-px w-14 bg-accent-400" />{t('contact.hero.eyebrow')}</p><h1 className="text-balance mt-6 whitespace-pre-line text-6xl font-medium leading-[1.02] tracking-[-0.02em] md:text-8xl">{t('contact.hero.title')}</h1><p className="mt-7 max-w-xl border-l border-accent-500/70 pl-5 text-lg font-light leading-8 text-background-100">{t('contact.hero.description')}</p></div></div>
    </section>
  );
}
