import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { jerseyDesigns, jerseySheetUrl, type JerseyDesign, type Language } from '../lib/site';
import { useHydrated } from '../lib/useHydrated';

const angles = [
  { id: 'front', ms: 'Depan', en: 'Front' },
  { id: 'back', ms: 'Belakang', en: 'Back' },
  { id: 'sleeves', ms: 'Lengan', en: 'Sleeves' },
] as const;

export default function JerseyPreview({ lang }: { lang: Language }) {
  const [selected, setSelected] = useState(0);
  const [design, setDesign] = useState<JerseyDesign>('orange');
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const angle = angles[selected];
  const artwork = jerseyDesigns[design];
  const [x, y, width, height] = artwork.views[angle.id];

  useEffect(() => {
    const linkedDesign = new URLSearchParams(window.location.search).get('design');
    let savedDesign;
    try { savedDesign = sessionStorage.getItem('rekarise-jersey-design'); } catch {}
    const preferred = linkedDesign ?? savedDesign;
    if (preferred === 'navy' || preferred === 'orange') setDesign(preferred);
  }, []);

  function chooseDesign(choice: JerseyDesign) {
    setDesign(choice);
    try { sessionStorage.setItem('rekarise-jersey-design', choice); } catch {}
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', stiffness: 460, damping: 34 }}>
      <section className="jersey-preview" aria-label={lang === 'ms' ? 'Pandangan reka bentuk jersi' : 'Jersey design views'}>
        <div className="jersey-colors" role="group" aria-label={lang === 'ms' ? 'Pilih warna jersi' : 'Choose a jersey colour'}>
          {(['orange', 'navy'] as const).map((choice) => (
            <button key={choice} type="button" disabled={!hydrated} aria-pressed={choice === design} onClick={() => chooseDesign(choice)}>
              <span className="jersey-swatch" style={{ backgroundColor: jerseyDesigns[choice].color }} aria-hidden="true" />
              {jerseyDesigns[choice][lang]}
            </button>
          ))}
        </div>
        <div className="angle-control" role="group" aria-label={lang === 'ms' ? 'Pilih pandangan' : 'Choose a view'}>
          {angles.map((item, index) => (
            <button key={item.id} type="button" disabled={!hydrated} aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {index === selected && <motion.span layoutId="selected-angle" className="angle-indicator" />}
              <span>{item[lang]}</span>
            </button>
          ))}
        </div>
        <div className="angle-stage" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.figure key={`${design}-${angle.id}`} className="angle-image" style={{ aspectRatio: `${width} / ${height}` }} initial={{ opacity: 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.14 } }}>
              <img
                src={artwork.src}
                alt={lang === 'ms' ? `Jersi ${artwork.ms.toLowerCase()}, pandangan ${angle.ms.toLowerCase()}` : `${artwork.en} jersey, ${angle.en.toLowerCase()} view`}
                width={artwork.width}
                height={artwork.height}
                style={{ width: `${artwork.width / width * 100}%`, left: `${-x / width * 100}%`, top: `${-y / height * 100}%` }}
              />
            </motion.figure>
          </AnimatePresence>
        </div>
        <a className="text-link" href={jerseySheetUrl(lang, design)}>
          {lang === 'ms' ? 'Lihat helaian asal' : 'View the original design sheet'}<ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>
    </MotionConfig>
  );
}
