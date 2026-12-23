import Logo from '../Logo';
import SocialLinks from '../SocialLinks';
import { profile } from '../../data/profile';
import styles from './Footer.module.scss';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} shell`}>
        <a href="#home" className={styles.brand} aria-label="Back to top">
          <Logo size={40} />
          <span>{profile.fullName}</span>
        </a>
        <SocialLinks />
      </div>
    </footer>
  );
}

export default Footer;
