import { skillGroups } from '../../data/skills';
import Reveal from '../Reveal';
import styles from './Skills.module.scss';

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="shell">
        <Reveal as="h2">What I work with</Reveal>
        <div className={styles.groups}>
          {skillGroups.map(({ title, items }) => (
            <Reveal key={title} className={styles.group}>
              <h3>{title}</h3>
              <ul>
                {items.map(({ name, icon }) => (
                  <li key={name}>
                    <img src={icon} alt="" width="40" height="40" />
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
