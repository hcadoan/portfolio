import classNames from 'classnames/bind';
import { FaGithub } from 'react-icons/fa6';
import { FiExternalLink } from 'react-icons/fi';
import Reveal from '../Reveal';
import styles from './Projects.module.scss';

const cx = classNames.bind(styles);

// Tilts the panel toward the mouse. Touch input is left alone so scrolling stays calm.
const tilt = (event) => {
  if (event.pointerType !== 'mouse') return;
  const panel = event.currentTarget;
  const box = panel.getBoundingClientRect();
  panel.style.setProperty('--tilt-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
  panel.style.setProperty('--tilt-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
};

const settle = (event) => {
  event.currentTarget.style.removeProperty('--tilt-x');
  event.currentTarget.style.removeProperty('--tilt-y');
};

function ProjectItem({ project, wide }) {
  const { id, title, description, points, techs, tone, image, imageAlt, linkPreview, linkCode } = project;

  return (
    <article className={cx('item', { wide })} style={{ viewTransitionName: `project-${id}` }}>
      <Reveal className={cx('stage')}>
        <div className={cx('panel', tone)} onPointerMove={tilt} onPointerLeave={settle}>
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
      </Reveal>
      <Reveal className={cx('body')} delay={100}>
        <h3>{title}</h3>
        <p>{description}</p>
        {points && (
          <ul className={cx('points')}>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <ul className={cx('techs')} aria-label="Built with">
          {techs.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {(linkPreview || linkCode) && (
          <div className={cx('links')}>
            {linkPreview && (
              <a href={linkPreview} target="_blank" rel="noreferrer" aria-label={`Live preview of ${title}`}>
                <FiExternalLink aria-hidden="true" />
                Live preview
              </a>
            )}
            {linkCode && (
              <a href={linkCode} target="_blank" rel="noreferrer" aria-label={`View code for ${title}`}>
                <FaGithub aria-hidden="true" />
                View code
              </a>
            )}
          </div>
        )}
      </Reveal>
    </article>
  );
}

export default ProjectItem;
