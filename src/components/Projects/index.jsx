import { useState } from 'react';
import { flushSync } from 'react-dom';
import classNames from 'classnames/bind';
import Reveal from '../Reveal';
import ProjectFilter from './ProjectFilter';
import ProjectItem from './ProjectItem';
import { projects } from '../../data/projects';
import styles from './Projects.module.scss';

const cx = classNames.bind(styles);

const filters = ['All', 'Web', 'Mobile', 'Desktop'];

// Full-width rows keep the two-column grid free of gaps: the first project for an odd
// count, the first and last for an even one. Two projects simply sit side by side.
const isWide = (index, count) => {
  if (count % 2 === 1) return index === 0;
  return count > 2 && (index === 0 || index === count - 1);
};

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
        <Reveal className={cx('head')}>
          <h2>Projects</h2>
          <ProjectFilter options={filters} value={filter} onChange={changeFilter} />
        </Reveal>
        <div className={cx('grid')}>
          {visible.map((project, index) => (
            <ProjectItem key={project.id} project={project} wide={isWide(index, visible.length)} />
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
