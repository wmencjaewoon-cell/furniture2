import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { koFaqs } from '@/mocks/ko/contact';
import { enFaqs } from '@/mocks/en/contact';

export default function ContactFaq() {
  const { t, i18n } = useTranslation();
  const faqs = i18n.language === 'en' ? enFaqs : koFaqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="bg-background-100 py-24 lg:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
        <div><p className="eyebrow">{t('contact.faq.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('contact.faq.title')}</h2><p className="mt-5 leading-7 text-foreground-600">{t('contact.faq.description')}</p></div>
        <div className="border-t border-primary-300">
          {faqs.map((faq, index) => { const open = openIndex === index; return <article key={faq.question} className="border-b border-primary-200"><h3><button type="button" onClick={() => setOpenIndex(open ? null : index)} className="focus-ring flex w-full items-center justify-between gap-6 rounded-md py-6 text-left font-heading text-xl font-semibold text-primary-950 whitespace-normal md:text-2xl" aria-expanded={open} aria-label={open ? t('contact.faq.close') : t('contact.faq.open')}><span>{faq.question}</span><i className={(open ? 'ri-subtract-line' : 'ri-add-line') + ' shrink-0 text-accent-700'} aria-hidden="true" /></button></h3>{open && <p className="animate-fade-in pb-7 pr-10 text-sm font-light leading-7 text-foreground-600">{faq.answer}</p>}</article>; })}
        </div>
      </div>
    </section>
  );
}
