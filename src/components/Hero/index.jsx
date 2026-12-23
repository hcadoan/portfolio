import Monogram from './Monogram';
import { profile } from '../../data/profile';
import styles from './Hero.module.scss';

function Hero() {
  return (
    <section id="home" className={`${styles.hero} on-blue-area`}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <h1>
            Hi, I’m <span>{profile.name}</span>
          </h1>
          <p>
            I’m a front-end developer. I build websites with React, and take the same care with desktop and mobile apps.
          </p>
          <div className={styles.actions}>
            <a className="button on-blue" href="#project">
              See my projects
            </a>
            <a className={styles.outline} href={profile.cv} target="_blank" rel="noreferrer">
              My CV
            </a>
            <a className={styles.outline} href={profile.phoneHref}>
              Book a call
            </a>
          </div>
        </div>
        <Monogram />
      </div>
    </section>
  );
}

export default Hero;
