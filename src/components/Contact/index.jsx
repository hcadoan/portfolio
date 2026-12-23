import { profile } from '../../data/profile';
import Reveal from '../Reveal';
import ContactForm from './ContactForm';
import styles from './Contact.module.scss';

function Contact() {
  return (
    <section id="contact" className={`${styles.contact} on-blue-area`}>
      <div className={`${styles.inner} shell`}>
        <Reveal>
          <h2>Tell me what you’re building</h2>
          <p className={styles.lead}>Send a message here, or reach me directly by email or phone.</p>
          <ul className={styles.direct}>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
