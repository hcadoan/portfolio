import { FaFacebookF, FaGithub, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import styles from './SocialLinks.module.scss';

const links = [
  { label: 'GitHub', href: 'https://github.com/hcadoan', Icon: FaGithub },
  { label: 'Facebook', href: 'https://www.facebook.com/hoangca09/', Icon: FaFacebookF },
  { label: 'X (Twitter)', href: 'https://twitter.com/Hongca05036047', Icon: FaXTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/hoangca09/', Icon: FaInstagram },
  { label: 'YouTube', href: 'https://www.youtube.com/@hoangca309', Icon: FaYoutube },
];

function SocialLinks() {
  return (
    <ul className={styles.list}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
