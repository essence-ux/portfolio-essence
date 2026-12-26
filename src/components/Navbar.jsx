import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import NavLink from './NavLink.jsx';
import ResumeButton from './ResumeButton.jsx';
import Mark from './Mark.jsx';
import { nav, site } from '../data/site.js';

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let current = 'home';
      nav.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'contact';
      setVisible(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 1025px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { window.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);

  const onProjectPage = document.getElementById('home') === null && active === 'projects';
  const current = onProjectPage ? 'projects' : visible;

  return (
    <header className={`navbar ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <NavLink to="home" className="logo" aria-label={site.name} onClick={() => setOpen(false)}>
          <Mark className="logo-mark" />
        </NavLink>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="nav-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav-menu" className={`nav-menu ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {nav.map(({ id, label }) => (
              <li key={id}>
                <NavLink to={id} onClick={() => setOpen(false)} aria-current={current === id ? 'true' : undefined}>{label}</NavLink>
              </li>
            ))}
          </ul>
          <ResumeButton variant="primary" label="Resume" className="btn-small" />
        </nav>
      </div>
    </header>
  );
}
