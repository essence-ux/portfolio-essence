import { useEffect, useRef, useState } from 'react';
import SplitText from '../components/SplitText.jsx';
import ProjectImage from '../components/ProjectImage.jsx';
import Tags from '../components/Tags.jsx';
import { projects } from '../data/projects.js';

function Info({ project }) {
  return (
    <div className="showcase-info">
      <p className="eyebrow">{project.featured ? 'Featured work' : 'Selected work'}</p>
      <SplitText as="h3" text={project.title} />
      <p className="kind">{project.type}</p>
      <p className="desc">{project.summary}</p>
      <Tags items={project.tags} />
      <a className="text-link" href={`#/projects/${project.slug}`}>View case study →</a>
    </div>
  );
}

// Desktop: details stay pinned while the pictures scroll; the centred one grows.
export default function Projects() {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight / 2;
      const dist = items.current.map((el) => { const r = el.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - mid); });
      setActive(dist.indexOf(Math.min(...dist)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <section id="projects" className="section" aria-label="Selected projects">
      <div className="container">
        <SplitText text="Selected projects" />
        <div className="showcase">
          <div className="showcase-pin"><Info key={active} project={projects[active]} /></div>
          <ol className="showcase-list">
            {projects.map((p, i) => (
              <li key={p.slug} ref={(el) => { items.current[i] = el; }} className={`${active === i ? 'is-active' : ''} ${p.featured ? 'is-featured' : ''}`}>
                <a className="showcase-shot" href={`#/projects/${p.slug}`} aria-label={`${p.title} case study`}>
                  <ProjectImage shot={{ ...p.screenshots[0], portrait: false }} project={p.title} />
                </a>
                <div className="showcase-inline"><Info project={p} /></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
