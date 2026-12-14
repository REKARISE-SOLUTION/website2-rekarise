export type Language = 'ms' | 'en';

export const webHeadline = {
  ms: ['Laman web', 'berkarakter.'],
  en: ['Websites with', 'character.'],
} as const;

export const galleryUrl = 'https://rekarise-studio.pages.dev/galeri/';
export const sehatiUrl = 'https://rekarise-studio.pages.dev/template_01_sehati/';
const studioHandle = 'rekarise.studio';
export const instagramUrl = `https://www.instagram.com/${studioHandle}/`;
export const instagramDmUrl = `https://ig.me/m/${studioHandle}`;
export const threadsUrl = `https://www.threads.com/@${studioHandle}`;
export const emailUrl = 'mailto:rekarisesolution@gmail.com';

export const jerseyDesigns = {
  orange: {
    ms: 'Jingga', en: 'Orange', color: '#d65324', src: '/images/jersey-design.png', width: 1508, height: 836,
    views: { front: [68, 266, 370, 500], back: [633, 266, 370, 500], sleeves: [1200, 115, 308, 655] },
  },
  navy: {
    ms: 'Biru gelap', en: 'Navy', color: '#22445e', src: '/images/jersey-navy.png', width: 1164, height: 430,
    views: { front: [14, 42, 296, 383], back: [459, 42, 295, 383], sleeves: [891, 48, 262, 378] },
  },
} as const;

export type JerseyDesign = keyof typeof jerseyDesigns;

const whatsappNumber = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');

export function whatsappUrl(message: string) {
  return whatsappNumber && /^\d{8,15}$/.test(whatsappNumber)
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : undefined;
}

export const services = [
  { id: 'web', ms: ['Laman web syarikat', 'Perkenalkan perniagaan dan servis anda dengan laman yang selesa dilayari di telefon.'], en: ['Company websites', 'Introduce your business and services with a site that feels right on any screen.'] },
  { id: 'poster', ms: ['Reka bentuk poster', 'Visual untuk promosi, pelancaran dan acara yang menyampaikan mesej dengan jelas.'], en: ['Poster design', 'Clear, eye-catching visuals for promotions, launches and events.'] },
  { id: 'card', ms: ['Kad bisnes', 'Kad dengan susun atur yang kemas dan identiti yang mudah diingati.'], en: ['Business cards', 'A clean, memorable design that carries your identity into every introduction.'] },
  { id: 'jersey', ms: ['Jersi khas', 'Reka corak, nombor dan warna yang mencerminkan identiti pasukan anda.'], en: ['Custom jerseys', 'Patterns, numbers and colours that give your team a look of its own.'] },
  { id: 'rsvp', ms: ['Kad kahwin & RSVP', 'Jemputan digital dengan butiran majlis dan pengesahan kehadiran tetamu.'], en: ['Wedding invitations & RSVP', 'Digital invitations with event details and a place for guests to respond.'] },
] as const;

export const jerseyProject = {
  id: 'jersey', category: 'design', slug: { ms: 'jersi', en: 'jersey' },
  ms: { title: 'Jersi sukan khas', label: 'Reka bentuk jersi', description: 'Dua reka bentuk bernombor 10 dalam warna jingga dan biru gelap, masing-masing dengan corak geometri dan susunan panel tersendiri.' },
  en: { title: 'Custom sports jersey', label: 'Jersey design', description: 'Two number 10 jersey designs in orange and navy, each with its own geometric pattern and panel layout.' },
} as const;

export const projects = [
  jerseyProject,
  {
    id: 'rsvp', category: 'web', slug: { ms: 'jemputan-sehati', en: 'sehati-invitation' },
    ms: { title: 'Sehati', label: 'Jemputan digital', description: 'Tema botani dalam koleksi Rekarise Studio, dengan atur cara majlis, maklumat lokasi dan demo pengesahan kehadiran.' },
    en: { title: 'Sehati', label: 'Digital invitation', description: 'A botanical design in the Rekarise Studio collection, with an event itinerary, location details and an RSVP demo.' },
  },
  {
    id: 'card', category: 'design', slug: { ms: 'kad-bisnes', en: 'business-card' },
    ms: { title: 'Kad bisnes dua muka', label: 'Reka bentuk kad', description: 'Contoh susun atur yang mempertemukan grafik berwarna pada muka depan dengan butiran hubungan yang tersusun di belakang.' },
    en: { title: 'Two-sided business card', label: 'Card design', description: 'A sample layout that pairs colour and motion on the front with neatly organised contact details on the back.' },
  },
  {
    id: 'web', category: 'web', slug: { ms: 'laman-rekarise', en: 'rekarise-website' },
    ms: { title: 'Laman web Rekarise', label: 'Pembangunan web', description: 'Laman yang sedang anda layari ialah contoh web Rekarise, dengan dua bahasa, reka bentuk gelap dan portfolio interaktif.' },
    en: { title: 'The Rekarise website', label: 'Web development', description: 'Explore Rekarise’s bilingual website and filter the interactive portfolio by project category.' },
  },
] as const;

export type Project = (typeof projects)[number];

export const caseUrl = (lang: Language, project: Project) =>
  lang === 'ms' ? `/projek/${project.slug.ms}/` : `/en/work/${project.slug.en}/`;

export const jerseySheetUrl = (lang: Language, design: JerseyDesign = 'orange') =>
  `${caseUrl(lang, jerseyProject)}${lang === 'ms' ? 'helaian' : 'sheet'}/${design === 'navy' ? (lang === 'ms' ? 'biru/' : 'navy/') : ''}`;

export const homeUrl = (lang: Language) => lang === 'ms' ? '/ms/' : '/';
