import { useEffect, useRef, useState } from 'react';
import styles from './Projects.module.scss';

// Segmented control whose highlight slides to the selected option.
function ProjectFilter({ options, value, onChange }) {
  const ref = useRef(null);
  const [thumb, setThumb] = useState(null);

  useEffect(() => {
    const measure = () => {
      const button = ref.current.querySelector('[aria-pressed="true"]');
      setThumb({ width: button.offsetWidth, transform: `translateX(${button.offsetLeft}px)` });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className={styles.filters} role="group" aria-label="Filter projects by platform">
      {thumb && <span className={styles.thumb} style={thumb} aria-hidden="true" />}
      {options.map((name) => (
        <button
          key={name}
          type="button"
          className={styles.filter}
          aria-pressed={value === name}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default ProjectFilter;
