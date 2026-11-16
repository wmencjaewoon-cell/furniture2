import { useTranslation } from 'react-i18next';
import type { WorkCategory } from '@/pages/portfolio/types';

export type CategoryValue = 'all' | WorkCategory;

interface Props {
  value: CategoryValue;
  count: number;
  onChange: (value: CategoryValue) => void;
}

const categories: CategoryValue[] = ['all', 'dining', 'living', 'bedroom', 'office', 'hospitality'];

export default function CategoryFilter({ value, count, onChange }: Props) {
  const { t } = useTranslation();
  return (
    <div className="sticky top-20 z-30 border-b border-primary-100 bg-background-50/95 lg:top-24">
      <div className="section-shell flex min-h-20 items-center justify-between gap-6 overflow-x-auto py-3">
        <div className="flex items-center gap-2" role="group" aria-label={t('portfolio.filter.label')}>
          {categories.map((category) => <button key={category} type="button" onClick={() => onChange(category)} aria-pressed={value === category} className={'focus-ring rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ' + (value === category ? 'bg-primary-800 text-background-50' : 'bg-background-100 text-foreground-700 hover:bg-primary-100')}>{t('portfolio.filter.' + category)}</button>)}
        </div>
        <p className="shrink-0 text-xs font-medium text-foreground-500">{t('portfolio.filter.count', { count })}</p>
      </div>
    </div>
  );
}
