import { scrollToSection } from '../hooks/useHashRoute.js';

// Also scrolls when the hash is already current, which fires no hashchange.
export default function NavLink({ to, children, onClick, ...rest }) {
  const href = `#/${to === 'home' ? '' : to}`;
  return (
    <a href={href} onClick={(e) => { onClick?.(e); if (window.location.hash === href) scrollToSection(to); }} {...rest}>
      {children}
    </a>
  );
}
