import { webHeadline, type Language, type Project } from '../lib/site';

interface Props {
  project: Project['id'];
  lang: Language;
  jerseyImage: string;
  jerseySrcSet?: string;
  priority?: boolean;
}

export default function ProjectArt({ project, lang, jerseyImage, jerseySrcSet, priority = false }: Props) {
  if (project === 'jersey') {
    return (
      <div className="project-art jersey-art">
        <img src={jerseyImage} srcSet={jerseySrcSet} sizes={jerseySrcSet ? '(max-width: 660px) 94vw, 68vw' : undefined} alt="" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" width="1536" height="1024" />
      </div>
    );
  }

  if (project === 'rsvp') {
    return (
      <div className="project-art invitation-art" aria-hidden="true">
        <span className="invitation-shadow" />
        <div className="invitation-paper">
          <span className="invitation-flourish">❦</span>
          <span className="invitation-small">WALIMATULURUS</span>
          <span className="invitation-names">Hana Sofea <i>&amp;</i> Imran Hakimi</span>
          <span className="invitation-small">12 JUN 2027</span>
        </div>
      </div>
    );
  }

  if (project === 'card') {
    return (
      <div className="project-art card-art" aria-hidden="true">
        <span className="card-face card-front" />
        <span className="card-face card-back" />
      </div>
    );
  }

  const [headline, accent] = webHeadline[lang];
  return (
    <div className="project-art website-art" aria-hidden="true">
      <div className="mini-browser">
        <div className="mini-toolbar"><i /><i /><i /><span>rekarise.</span></div>
        <div className="mini-site">
          <strong>{headline}<em>{accent}</em></strong>
          <span />
        </div>
      </div>
    </div>
  );
}
