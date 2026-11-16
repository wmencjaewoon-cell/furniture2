import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import PortfolioHero from '@/pages/portfolio/components/PortfolioHero';
import CategoryFilter, { type CategoryValue } from '@/pages/portfolio/components/CategoryFilter';
import WorkCard from '@/pages/portfolio/components/WorkCard';
import WorkDetailModal from '@/pages/portfolio/components/WorkDetailModal';
import PortfolioCTA from '@/pages/portfolio/components/PortfolioCTA';
import { koPortfolioWorks } from '@/mocks/ko/portfolioWorks';
import { enPortfolioWorks } from '@/mocks/en/portfolioWorks';
import type { PortfolioWork } from '@/pages/portfolio/types';

export default function PortfolioPage() {
  const { i18n } = useTranslation();
  const [category, setCategory] = useState<CategoryValue>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const works = i18n.language === 'en' ? enPortfolioWorks : koPortfolioWorks;
  const filtered = useMemo(() => category === 'all' ? works : works.filter((work) => work.category === category), [category, works]);
  const selectedIndex = selectedId ? works.findIndex((work) => work.id === selectedId) : -1;
  const selected = selectedIndex >= 0 ? works[selectedIndex] : null;

  const close = useCallback(() => setSelectedId(null), []);
  const previous = useCallback(() => setSelectedId(works[(selectedIndex - 1 + works.length) % works.length].id), [selectedIndex, works]);
  const next = useCallback(() => setSelectedId(works[(selectedIndex + 1) % works.length].id), [selectedIndex, works]);
  const open = (work: PortfolioWork) => setSelectedId(work.id);

  return (
    <>
      <PortfolioHero />
      <CategoryFilter value={category} count={filtered.length} onChange={setCategory} />
      <section className="bg-background-50 py-16 lg:py-24">
        <div className="section-shell">
          <div key={category} className="grid animate-fade-in gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((work) => <WorkCard key={work.id} work={work} onOpen={open} />)}
          </div>
        </div>
      </section>
      <PortfolioCTA />
      {selected && <WorkDetailModal work={selected} index={selectedIndex} total={works.length} onClose={close} onPrevious={previous} onNext={next} />}
    </>
  );
}
