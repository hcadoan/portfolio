import { useEffect, useRef } from 'react';
import portrait from '../../assets/portrait.webp';
import styles from './Hero.module.scss';

// The HC logo on its 320-unit grid. The portrait takes the place of the small "A".
// `from` is where a block starts on load, in percent of its own size.
const blocks = [
  { x: 0, y: 0, w: 80, h: 320, from: [0, -130] },
  { x: 70, y: 120, w: 50, h: 80, from: [-110, 0] },
  { x: 110, y: 0, w: 80, h: 320, from: [0, 130] },
  { x: 150, y: 0, w: 170, h: 80, from: [130, 0] },
  { x: 150, y: 240, w: 170, h: 80, from: [130, 0] },
];

const percent = (value) => `${(value / 320) * 100}%`;

// Blurring the shapes and then sharpening the edge rounds every corner and makes
// neighbouring shapes flow into each other like liquid.
function LiquidFilter({ id, blur }) {
  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
      <feGaussianBlur stdDeviation={blur} />
      <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
    </filter>
  );
}

function Monogram() {
  const ref = useRef(null);

  useEffect(() => {
    const mark = ref.current;
    const hero = mark.parentElement.parentElement;

    // The droplets only move while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      mark.classList.toggle(styles.paused, !entry.isIntersecting);
    });
    observer.observe(mark);

    const canHover = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = mark.getBoundingClientRect();
        const limit = (value) => Math.min(1.12, Math.max(-0.12, value));
        const x = limit((event.clientX - box.left) / box.width);
        const y = limit((event.clientY - box.top) / box.height);
        mark.style.setProperty('--x', `${(x * box.width).toFixed(1)}px`);
        mark.style.setProperty('--y', `${(y * box.height).toFixed(1)}px`);
        mark.style.setProperty('--px', (x - 0.5).toFixed(3));
        mark.style.setProperty('--py', (y - 0.5).toFixed(3));
        mark.classList.add(styles.following);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      mark.classList.remove(styles.following);
      mark.style.setProperty('--px', 0);
      mark.style.setProperty('--py', 0);
    };
    if (canHover) {
      hero.addEventListener('pointermove', onMove, { passive: true });
      hero.addEventListener('pointerleave', onLeave);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={styles.mark}>
      <svg className={styles.filters} aria-hidden="true">
        <LiquidFilter id="liquid" blur={11} />
        <LiquidFilter id="liquid-small" blur={6} />
      </svg>
      <div className={styles.liquid} aria-hidden="true">
        {blocks.map(({ x, y, w, h, from }, index) => (
          <span
            key={index}
            className={styles.block}
            style={{
              left: percent(x),
              top: percent(y),
              width: percent(w),
              height: percent(h),
              '--from-x': `${from[0]}%`,
              '--from-y': `${from[1]}%`,
              '--order': index,
            }}
          />
        ))}
        <span className={`${styles.droplet} ${styles.wander}`} />
        <span className={`${styles.droplet} ${styles.pointer}`} />
      </div>
      <img className={styles.portrait} src={portrait} width="640" height="640" alt="Illustrated portrait of Hoang Ca" />
    </div>
  );
}

export default Monogram;
