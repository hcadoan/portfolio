import { useState } from 'react';
import { flushSync } from 'react-dom';
import classNames from 'classnames/bind';
import ProjectItem from './ProjectItem';
import { projects } from '../../data/projects';
import styles from './Projects.module.scss';

const cx = classNames.bind(styles);

const filters = ['All', 'Web', 'Android', 'Desktop'];

function Projects() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter(({ platforms }) => filter === 'All' || platforms.includes(filter));

  const changeFilter = (next) => {
    if (next === filter) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      setFilter(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  };

  return (
    <section id="project" className={cx('projects')}>
      <div className="shell">
        <div className={cx('head')}>
          <h2>Projects</h2>
          <div className={cx('filters')} role="group" aria-label="Filter projects by platform">
            {filters.map((name) => (
              <button
                key={name}
                type="button"
                className={cx('filter')}
                aria-pressed={filter === name}
                onClick={() => changeFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className={cx('grid')}>
          {visible.map((project, index) => (
            // An odd count leaves a gap in two columns, so the first project takes the full row.
            <ProjectItem key={project.id} project={project} wide={index === 0 && visible.length % 2 === 1} />
          ))}
        </div>
        <p className={cx('status')} role="status">
          {`Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'}`}
        </p>
      </div>
    </section>
  );
}

export default Projects;
