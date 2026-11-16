import { useTranslation } from 'react-i18next';
import { koContactCards } from '@/mocks/ko/contact';
import { enContactCards } from '@/mocks/en/contact';

export default function ContactInfo() {
  const { t, i18n } = useTranslation();
  const cards = i18n.language === 'en' ? enContactCards : koContactCards;
  return (
    <section className="bg-background-50 py-20 lg:py-24">
      <div className="section-shell">
        <div className="max-w-2xl"><h2 className="text-4xl font-medium text-primary-950 md:text-5xl">{t('contact.info.title')}</h2><p className="mt-4 text-foreground-600">{t('contact.info.description')}</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => <a key={card.title} href={card.action} target={card.action.startsWith('http') ? '_blank' : undefined} rel={card.action.startsWith('http') ? 'noreferrer' : undefined} className="focus-ring group rounded-lg border border-primary-200 bg-background-100 p-6 transition-colors hover:bg-primary-800"><div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent-500 text-2xl text-primary-800 transition-colors group-hover:bg-accent-500 group-hover:text-primary-950"><i className={card.icon} aria-hidden="true" /></div><p className="mt-6 text-xs font-semibold tracking-[0.15em] text-accent-700 group-hover:text-accent-300">{card.title}</p><p className="mt-2 break-words text-sm font-medium leading-6 text-foreground-800 group-hover:text-background-50">{card.value}</p></a>)}
        </div>
      </div>
    </section>
  );
}
