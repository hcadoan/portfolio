import { useEffect, useState } from 'react';
import classNames from 'classnames/bind';
import Logo from '../Logo';
import { profile, sections } from '../../data/profile';
import styles from './Header.module.scss';

const cx = classNames.bind(styles);

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      // Contact has no nav link of its own, but reaching it must clear the last highlighted one.
      const current = [...sections.map((section) => section.id), 'contact']
        .filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight / 2)
        .pop();
      setActive(window.scrollY > 24 && current ? current : null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const desktop = window.matchMedia('(min-width: 761px)');
    const close = () => setMenuOpen(false);
    const onKeyDown = (event) => event.key === 'Escape' && close();
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', close);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', close);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={cx('header', { solid: scrolled || menuOpen })}>
      <div className={cx('bar')}>
        <a href="#home" className={cx('brand')} onClick={closeMenu}>
          <Logo size={34} />
          <span>{profile.name}</span>
        </a>

        <button
          type="button"
          className={cx('toggle', { open: menuOpen })}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav id="site-nav" className={cx('nav', { open: menuOpen })} aria-label="Main">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={cx('link', { active: active === id })}
              aria-current={active === id ? 'true' : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className={cx('contact')} onClick={closeMenu}>
            Contact me
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
