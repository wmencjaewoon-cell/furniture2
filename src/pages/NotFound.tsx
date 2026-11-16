import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <section className="flex min-h-[760px] items-center bg-background-100 pt-24">
      <div className="section-shell py-24 text-center">
        <p className="font-heading text-[150px] font-semibold leading-none text-primary-200 md:text-[220px]">{t('notFound.code')}</p>
        <p className="eyebrow -mt-5">{t('notFound.eyebrow')}</p>
        <h1 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('notFound.title')}</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-foreground-600">{t('notFound.description')}</p>
        <Link to="/" className="focus-ring mt-8 inline-flex items-center rounded-md bg-primary-800 px-7 py-4 text-sm font-semibold text-background-50 whitespace-nowrap hover:bg-primary-700"><i className="ri-home-4-line mr-2" aria-hidden="true" />{t('notFound.button')}</Link>
      </div>
    </section>
  );
}
