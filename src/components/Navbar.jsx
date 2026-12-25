import { useEffect, useState } from 'react';
import { navLinks, site } from '../data/siteConfig';
import logoPng from '../assets/deva-mahal-logo.png';
import logoWebp from '../assets/deva-mahal-logo.webp';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };

    document.body.style.overflow = open ? 'hidden' : '';
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="nav__logo" href="#top" onClick={closeMenu}>
          <picture className="nav__logo-mark">
            <source type="image/webp" srcSet={logoWebp} />
            <img
              src={logoPng}
              alt={`${site.name} emblem`}
              width="52"
              height="52"
              decoding="async"
            />
          </picture>
          <span className="nav__logo-text">
            {site.name}
            <small lang="ta">{site.tamilName}</small>
          </span>
        </a>

        <nav id="menu" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="nav__cta" href="#contact" onClick={closeMenu}>
            Book a Visit
          </a>
        </nav>

        <button
          type="button"
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((prev) => !prev)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
