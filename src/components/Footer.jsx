import { ArrowRight } from 'lucide-react';
import NavLink from './NavLink.jsx';
import SplitText from './SplitText.jsx';
import { socials } from './SocialLinks.jsx';
import { site, nav } from '../data/site.js';
import { scrollToSection } from '../hooks/useHashRoute.js';

const link = ({ label, href, external }) => href
  ? <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>{label}</a>
  : <span className="pending">{label} (to be added)</span>;

export default function Footer() {
  const email = socials.find((s) => s.label === 'Email');
  return (
    <footer id="contact" className="footer">
      <div className="arc" />
      <div className="container">
        <p className="footer-ask">Have an interesting project in mind? Let's connect.</p>
        <div className="footer-head">
          <SplitText text="Let's talk" className="huge" />
          <NavLink to="projects" className="roll-link">
            <small>See more</small>
            <span className="roll" data-text="Work"><span>Work</span></span><ArrowRight aria-hidden="true" />
          </NavLink>
        </div>
        <div className="footer-cols">
          <div><h3>Email</h3>{email.href ? <a className="mail" href={email.href}>{site.email}</a> : <span className="mail pending">[Add your email]</span>}<p>{site.location}</p></div>
          <div><h3>Socials</h3><ul>{socials.map((s) => <li key={s.label}>{link(s)}</li>)}</ul></div>
          <div><h3>Menu</h3><ul>{nav.map((n) => <li key={n.id}><NavLink to={n.id}>{n.label}</NavLink></li>)}</ul></div>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <button type="button" onClick={() => scrollToSection('home')}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
