import Reveal from '../Reveal';
import SocialLinks from '../SocialLinks';
import styles from './About.module.scss';

const strengths = [
  {
    title: 'Front-end first',
    text: 'Confident with HTML, CSS and JavaScript, and with how React works under the hood.',
  },
  {
    title: 'Connected to real data',
    text: 'Used to working with RESTful APIs, from sign-in to live sensor readings.',
  },
  {
    title: 'Comfortable beyond the browser',
    text: 'Android apps in Java, desktop apps with Electron, on Linux (Ubuntu) or Windows.',
  },
];

function About() {
  return (
    <section id="about-me" className={styles.about}>
      <div className={`${styles.inner} shell`}>
        <Reveal className={styles.intro}>
          <h2>About me</h2>
          <SocialLinks />
        </Reveal>
        <div>
          <Reveal as="p" className={styles.lead} delay={80}>
            I’m Doan Hoang Ca, a final-year student building web, desktop and Android apps. I learn quickly, and I enjoy
            picking up new technology and putting it to work.
          </Reveal>
          <Reveal as="dl" className={styles.strengths} delay={120}>
            {strengths.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
