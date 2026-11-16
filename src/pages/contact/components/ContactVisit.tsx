import { useTranslation } from 'react-i18next';

export default function ContactVisit() {
  const { t } = useTranslation();
  const details = [{ icon: 'ri-subway-line', title: t('contact.visit.subway'), text: t('contact.visit.subwayText') }, { icon: 'ri-parking-box-line', title: t('contact.visit.parking'), text: t('contact.visit.parkingText') }, { icon: 'ri-time-line', title: t('contact.visit.hours'), text: t('contact.visit.hoursText') }];
  return (
    <section className="bg-background-50 py-24 lg:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
        <div className="h-[520px] w-full overflow-hidden rounded-lg border border-primary-200"><iframe src="https://www.google.com/maps?q=87%20Seongsui-ro%20Seongdong-gu%20Seoul&output=embed" title={t('contact.visit.mapTitle')} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        <div><p className="eyebrow">{t('contact.visit.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('contact.visit.title')}</h2><p className="mt-5 leading-8 text-foreground-600">{t('contact.visit.description')}</p><div className="mt-9 space-y-6">{details.map((detail) => <div key={detail.title} className="flex gap-4 border-b border-primary-100 pb-5"><i className={detail.icon + ' mt-0.5 text-xl text-accent-700'} aria-hidden="true" /><div><h3 className="font-label text-sm font-semibold text-primary-900">{detail.title}</h3><p className="mt-1 text-sm leading-6 text-foreground-600">{detail.text}</p></div></div>)}</div><a href="tel:024621987" className="focus-ring mt-8 inline-flex items-center rounded-md bg-primary-800 px-6 py-3 text-sm font-semibold text-background-50 whitespace-nowrap hover:bg-primary-700"><i className="ri-phone-line mr-2" aria-hidden="true" />{t('contact.visit.call')}</a></div>
      </div>
    </section>
  );
}
