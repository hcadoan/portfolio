import { useEffect, useRef } from 'react';
import portrait from '../../assets/portrait.webp';
import styles from './Hero.module.scss';

// The HC logo on its 320-unit grid. The portrait takes the place of the small "A".
// `from` is where a block starts on load. The portrait follows the pointer inside its slot.
const blocks = [
  { x: 0, y: 0, w: 80, h: 320, from: [0, -130] },
  { x: 79, y: 120, w: 32, h: 80, from: [-110, 0] },
  { x: 110, y: 0, w: 80, h: 320, from: [0, 130] },
  { x: 189, y: 0, w: 131, h: 80, from: [130, 0] },
  { x: 189, y: 240, w: 131, h: 80, from: [130, 0] },
];

const percent = (value) => `${(value / 320) * 100}%`;

function Monogram() {
  const ref = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
    if (!canHover) return undefined;

    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--px', (event.clientX / window.innerWidth - 0.5).toFixed(3));
        ref.current?.style.setProperty('--py', (event.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className={styles.mark}>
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
      <img className={styles.portrait} src={portrait} width="640" height="640" alt="Illustrated portrait of Hoang Ca" />
    </div>
  );
}

export default Monogram;
