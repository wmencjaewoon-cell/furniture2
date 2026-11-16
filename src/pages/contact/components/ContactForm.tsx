import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  spaceType: string;
  budget: string;
  message: string;
  privacy: boolean;
}

const initialValues: FormValues = {
  name: '', email: '', phone: '', inquiryType: '', spaceType: '', budget: '', message: '', privacy: false,
};

const fieldClass = 'focus-ring mt-2 w-full rounded-md border border-primary-200 bg-background-50 px-4 py-3.5 text-sm text-foreground-900 placeholder:text-foreground-300';

export default function ContactForm() {
  const { t } = useTranslation();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');
  const inquiryTypes = t('contact.form.types', { returnObjects: true }) as string[];
  const spaceTypes = t('contact.form.spaces', { returnObjects: true }) as string[];
  const budgets = t('contact.form.budgets', { returnObjects: true }) as string[];
  const guideSteps = t('contact.form.guideSteps', { returnObjects: true }) as string[];

  const update = (key: keyof FormValues, value: string | boolean) => {
    setValues((current) => ({ ...current, [key]: value }));
    setValidationError('');
    if (status === 'error') setStatus('idle');
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const requiredMissing = !values.name.trim() || !values.email.trim() || !values.phone.trim() || !values.inquiryType || !values.spaceType || !values.message.trim();
    if (requiredMissing) {
      setValidationError(t('contact.form.requiredError'));
      return;
    }
    if (!values.privacy) {
      setValidationError(t('contact.form.privacyError'));
      return;
    }

    setStatus('submitting');
    setValidationError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const responseText = await response.text();
      const payload: unknown = JSON.parse(responseText);
      if (!response.ok || typeof payload !== 'object' || payload === null || !('code' in payload) || payload.code !== 'OK') {
        throw new Error('FORM_SUBMIT_FAILED');
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="bg-background-100 py-24 lg:py-32">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl"><p className="eyebrow">{t('contact.form.eyebrow')}</p><h2 className="mt-5 text-4xl font-medium text-primary-950 md:text-6xl">{t('contact.form.title')}</h2><p className="mt-5 leading-8 text-foreground-600">{t('contact.form.description')}</p></div>
        <div className="grid overflow-hidden rounded-lg border border-primary-200 bg-background-50 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="bg-primary-950 p-8 text-background-50 md:p-12">
            <h3 className="text-3xl font-semibold">{t('contact.form.guideTitle')}</h3>
            <ol className="mt-9 space-y-8">
              {guideSteps.map((step, index) => <li key={step} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent-500 font-heading text-lg text-accent-300">{index + 1}</span><p className="pt-1 text-sm font-light leading-7 text-background-200">{step}</p></li>)}
            </ol>
            <div className="mt-10 rounded-lg bg-primary-900 p-5"><p className="flex gap-3 text-sm leading-6 text-background-200"><i className="ri-time-line mt-0.5 text-lg text-accent-300" aria-hidden="true" />{t('contact.form.guideNote')}</p></div>
          </aside>

          <div className="p-7 md:p-12">
            {status === 'success' ? (
              <div className="flex min-h-[620px] items-center justify-center text-center" aria-live="polite">
                <div className="max-w-lg"><span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent-200 text-4xl text-accent-800"><i className="ri-check-line" aria-hidden="true" /></span><h3 className="mt-7 text-4xl font-semibold text-primary-950">{t('contact.form.successTitle')}</h3><p className="mt-5 leading-8 text-foreground-600">{t('contact.form.successBody')}</p><button type="button" onClick={() => { setValues(initialValues); setStatus('idle'); }} className="focus-ring mt-8 rounded-md border border-primary-700 px-6 py-3 text-sm font-semibold text-primary-900 whitespace-nowrap hover:bg-primary-800 hover:text-background-50">{t('contact.form.another')}</button></div>
              </div>
            ) : (
              <form onSubmit={submit} data-readdy-form noValidate>
                <input type="text" name="companyWebsite" value="" readOnly tabIndex={-1} aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" />
                <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.name')} <span className="text-accent-700">*</span><input type="text" value={values.name} onChange={(event) => update('name', event.target.value)} placeholder={t('contact.form.namePlaceholder')} className={fieldClass} autoComplete="name" /></label>
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.email')} <span className="text-accent-700">*</span><input type="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder={t('contact.form.emailPlaceholder')} className={fieldClass} autoComplete="email" /></label>
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.phone')} <span className="text-accent-700">*</span><input type="tel" value={values.phone} onChange={(event) => update('phone', event.target.value)} placeholder={t('contact.form.phonePlaceholder')} className={fieldClass} autoComplete="tel" /></label>
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.inquiryType')} <span className="text-accent-700">*</span><select value={values.inquiryType} onChange={(event) => update('inquiryType', event.target.value)} className={fieldClass}><option value="">{t('contact.form.select')}</option>{inquiryTypes.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.spaceType')} <span className="text-accent-700">*</span><select value={values.spaceType} onChange={(event) => update('spaceType', event.target.value)} className={fieldClass}><option value="">{t('contact.form.select')}</option>{spaceTypes.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
                  <label className="text-sm font-semibold text-foreground-800">{t('contact.form.budget')}<select value={values.budget} onChange={(event) => update('budget', event.target.value)} className={fieldClass}><option value="">{t('contact.form.select')}</option>{budgets.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
                </div>
                <label className="mt-6 block text-sm font-semibold text-foreground-800">{t('contact.form.message')} <span className="text-accent-700">*</span><textarea value={values.message} onChange={(event) => update('message', event.target.value)} maxLength={500} rows={7} placeholder={t('contact.form.messagePlaceholder')} className={fieldClass + ' resize-y'} /><span className="mt-2 block text-right text-xs text-foreground-400">{t('contact.form.charCount', { count: values.message.length })}</span></label>
                <label className="mt-6 flex cursor-pointer items-start gap-3"><input type="checkbox" checked={values.privacy} onChange={(event) => update('privacy', event.target.checked)} className="focus-ring mt-1 h-4 w-4 rounded border-primary-300 accent-primary-800" /><span><span className="text-sm font-semibold text-foreground-800">{t('contact.form.privacy')} <span className="text-accent-700">*</span></span><span className="mt-1 block text-xs leading-5 text-foreground-500">{t('contact.form.privacyDetail')}</span></span></label>
                {(validationError || status === 'error') && <p className="mt-5 rounded-md bg-secondary-100 px-4 py-3 text-sm font-medium text-secondary-800" role="alert">{validationError || t('contact.form.error')}</p>}
                <button type="submit" disabled={status === 'submitting'} className="focus-ring mt-7 w-full rounded-md bg-primary-800 px-7 py-4 text-sm font-semibold text-background-50 whitespace-nowrap transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-300">{status === 'submitting' ? t('contact.form.submitting') : t('contact.form.submit')}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
