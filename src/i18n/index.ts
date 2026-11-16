import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { resources } from '@/i18n/local';

const savedLanguage = typeof window !== 'undefined' ? window.localStorage.getItem('woomyeong-language') : null;

void i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage === 'en' ? 'en' : 'ko',
  fallbackLng: 'ko',
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export { i18n };
