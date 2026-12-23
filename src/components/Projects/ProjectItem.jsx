import classNames from 'classnames/bind';
import { FaGithub } from 'react-icons/fa6';
import { FiExternalLink } from 'react-icons/fi';
import styles from './Projects.module.scss';

const cx = classNames.bind(styles);

function ProjectItem({ project, wide }) {
  const { id, title, description, points, techs, tone, image, imageAlt, linkPreview, linkCode } = project;

  return (
    <article className={cx('item', { wide })} style={{ viewTransitionName: `project-${id}` }}>
      <div className={cx('panel', tone)}>
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>
      <div className={cx('body')}>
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
        <div className={cx('links')}>
          {linkPreview && (
            <a href={linkPreview} target="_blank" rel="noreferrer" aria-label={`Live preview of ${title}`}>
              <FiExternalLink aria-hidden="true" />
              Live preview
            </a>
          )}
          <a href={linkCode} target="_blank" rel="noreferrer" aria-label={`View code for ${title}`}>
            <FaGithub aria-hidden="true" />
            View code
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectItem;
