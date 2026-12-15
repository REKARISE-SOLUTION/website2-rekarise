import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { caseUrl, projects, type Language } from '../lib/site';
import { useHydrated } from '../lib/useHydrated';
import ProjectArt from './ProjectArt';

interface Props { lang: Language; jerseyImage: string; jerseySrcSet: string }

const filters = [
  { id: 'all', ms: 'Semua', en: 'All' },
  { id: 'design', ms: 'Reka bentuk', en: 'Design' },
  { id: 'web', ms: 'Web & RSVP', en: 'Web & RSVP' },
] as const;

export default function Portfolio({ lang, jerseyImage, jerseySrcSet }: Props) {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');
  const hydrated = useHydrated();
  const results = projects.filter((project) => filter === 'all' || filter === project.category);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 360, damping: 33 }}>
      <div className="portfolio-toolbar" role="group" aria-label={lang === 'ms' ? 'Tapis projek' : 'Filter projects'}>
        {filters.map((item) => (
          <button key={item.id} type="button" disabled={!hydrated} onClick={() => setFilter(item.id)} aria-pressed={item.id === filter}>{item[lang]}</button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        {lang === 'ms' ? `${results.length} projek dipaparkan` : `${results.length} projects shown`}
      </p>
      <div className="portfolio-grid" data-scroll-ribbon={filter === 'all' ? '' : undefined}>
        <AnimatePresence initial={false}>
          {results.map((project) => (
            <motion.article key={project.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} className="project-card">
              <a href={caseUrl(lang, project)} className="project-link">
                <ProjectArt project={project.id} lang={lang} jerseyImage={jerseyImage} jerseySrcSet={jerseySrcSet} />
                <div className="project-caption">
                  <div><p>{project[lang].label}</p><h3>{project[lang].title}</h3></div>
                  <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
