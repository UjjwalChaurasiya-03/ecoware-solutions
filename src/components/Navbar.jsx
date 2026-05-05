import { useState, useEffect } from 'react';
import './Navbar.css';

const links = ['home','features','about','products','process','reviews'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => { setOpen(false); document.body.style.overflow = ''; };
  const toggle = () => {
    setOpen(o => { document.body.style.overflow = !o ? 'hidden' : ''; return !o; });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={close}>
          <span className="logo-leaf">🌿</span>
          <span>EcoWare <strong>Solutions</strong></span>
        </a>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          {links.map(l => (
            <li key={l}>
              <a href={`#${l}`} onClick={close}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </a>
            </li>
          ))}
          <li><a href="#contact" className="nav-cta" onClick={close}>Get Quote</a></li>
        </ul>

        <button className={`hamburger${open ? ' active' : ''}`} onClick={toggle} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
