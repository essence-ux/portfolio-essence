import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Cursor from './components/Cursor.jsx';
import Mark from './components/Mark.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import NotFound from './pages/NotFound.jsx';
import { useHashRoute, scrollToSection } from './hooks/useHashRoute.js';
import { projects } from './data/projects.js';
import { site, nav } from './data/site.js';

export default function App() {
  const { slug, section } = useHashRoute();
  const project = slug ? projects.find((p) => p.slug === slug) : null;
  const unknown = (slug && !project) || (section && !nav.some((n) => n.id === section));
  const main = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    document.title = project ? `${project.title} | ${site.name}` : `${site.name} | Software Developer, Chennai`;
    if (slug || unknown) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (!firstRender.current) main.current?.focus({ preventScroll: true });
    } else if (section || !firstRender.current) {
      scrollToSection(section ?? 'home');
    }
    firstRender.current = false;
  }, [slug, section, project, unknown]);

  return (
    <>
      <button type="button" className="skip-link" onClick={() => main.current?.focus()}>Skip to content</button>
      <Cursor />
      {/* Page transition: replays whenever the page changes */}
      <div className="curtain" key={slug ?? (unknown ? 'missing' : 'home')} aria-hidden="true"><Mark /></div>
      <Navbar active={slug ? 'projects' : section} />
      <main id="main" ref={main} tabIndex={-1}>
        {unknown ? <NotFound /> : project ? <CaseStudy key={project.slug} project={project} /> : <Home />}
      </main>
      <Footer />
    </>
  );
}
