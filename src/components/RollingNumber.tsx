import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export default function RollingNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  return (
    <span className="rolling-number" ref={ref}>
      <span className="visually-hidden">{value}</span>
      {String(value).split('').map((digit, index) => {
        const stop = `${-Number(digit) * 10}%`;
        const start = `${-((Number(digit) + 9) % 10) * 10}%`;
        return (
          <span className="rolling-window" key={index} aria-hidden="true">
            <motion.span initial={false} animate={{ y: visible && !reduced ? [start, stop] : stop }} transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}>
              {Array.from({ length: 10 }, (_, step) => <span key={step}>{step}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
