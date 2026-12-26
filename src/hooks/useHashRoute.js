import { useSyncExternalStore } from 'react';

// Routes: #/            home
//         #/<section>   home, scrolled to a section
//         #/projects/x  case study
const subscribe = (cb) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};

export function useHashRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  const [first = '', second] = hash.replace(/^#\/?/, '').split('/');
  if (first === 'projects' && second) return { slug: second, section: null };
  return { slug: null, section: first || null };
}

export const scrollToSection = (id) => {
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = document.getElementById(id);
  const behavior = smooth ? 'smooth' : 'auto';
  if (id === 'home' || !el) window.scrollTo({ top: 0, behavior });
  else el.scrollIntoView({ behavior });
};
