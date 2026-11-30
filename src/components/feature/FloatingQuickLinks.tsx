import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const externalLinks = {
  instagram: 'https://www.instagram.com/',
  blog: 'https://blog.naver.com/',
} as const;

export default function FloatingQuickLinks() {
  const { t } = useTranslation();
  const itemClass = 'focus-ring group flex h-[66px] w-[66px] flex-col items-center justify-center gap-1.5 text-center text-[10px] font-semibold tracking-[-0.01em] transition-colors sm:h-[76px] sm:w-[76px] sm:text-[11px]';

  return (
    <nav
      className="fixed bottom-4 right-3 z-40 overflow-hidden rounded-lg border border-primary-950/15 bg-background-50 shadow-[0_12px_36px_rgba(35,27,21,0.22)] sm:bottom-8 sm:right-6"
      aria-label={t('quickLinks.label')}
    >
      <Link
        to="/contact"
        className={`${itemClass} bg-primary-900 text-background-50 hover:bg-primary-700`}
      >
        <i className="ri-chat-quote-line text-xl text-accent-300 transition-transform group-hover:-translate-y-0.5 sm:text-2xl" aria-hidden="true" />
        <span>{t('quickLinks.inquiry')}</span>
      </Link>
      <a
        href={externalLinks.instagram}
        target="_blank"
        rel="noreferrer"
        className={`${itemClass} border-t border-primary-100 bg-background-50 text-primary-950 hover:bg-background-100`}
      >
        <i className="ri-instagram-line text-xl text-accent-700 transition-transform group-hover:-translate-y-0.5 sm:text-2xl" aria-hidden="true" />
        <span>{t('quickLinks.instagram')}</span>
      </a>
      <a
        href={externalLinks.blog}
        target="_blank"
        rel="noreferrer"
        className={`${itemClass} border-t border-primary-100 bg-background-50 text-primary-950 hover:bg-background-100`}
      >
        <i className="ri-article-line text-xl text-accent-700 transition-transform group-hover:-translate-y-0.5 sm:text-2xl" aria-hidden="true" />
        <span>{t('quickLinks.blog')}</span>
      </a>
    </nav>
  );
}
