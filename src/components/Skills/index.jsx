import { skillGroups } from '../../data/skills';
import styles from './Skills.module.scss';

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className="shell">
        <h2>What I work with</h2>
        <div className={styles.groups}>
          {skillGroups.map(({ title, items }) => (
            <div key={title} className={styles.group}>
              <h3>{title}</h3>
              <ul>
                {items.map(({ name, icon }) => (
                  <li key={name}>
                    <img src={icon} alt="" width="40" height="40" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
