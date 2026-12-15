import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

let motion: ReturnType<typeof gsap.matchMedia> | undefined;

function reset() {
  motion?.revert();
  motion = undefined;
}

function animateTitle() {
  reset();
  const hero = document.getElementById('hero');
  const title = hero?.querySelector<HTMLElement>('#studio-title');
  const word = title?.querySelector<HTMLElement>('[data-cover-word]');
  const dot = title?.querySelector<HTMLElement>('.cover-title-dot');
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!hero || !title || !word || !dot) return;

  motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const split = SplitText.create(word, { type: 'chars', tag: 'span', aria: 'none' });
    const characters = [...split.chars, dot];
    const center = (characters.length - 1) / 2;

    gsap.to(characters, {
      xPercent: (index: number) => (index - center) * 3.5,
      yPercent: (index: number) => -25 - Math.sin(index / (characters.length - 1) * Math.PI) * 24,
      rotation: (index: number) => (index - center) * 1.5,
      opacity: .45,
      stagger: { each: .04, from: 'center' },
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: hero,
        start: () => `top ${header?.offsetHeight ?? 0}px`,
        end: () => `+=${Math.max(135, title.offsetHeight * 1.3)}`,
        scrub: .35,
      },
    });

    return () => split.revert();
  });
}

document.addEventListener('astro:page-load', animateTitle);
document.addEventListener('astro:before-swap', reset);
