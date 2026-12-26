import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectImage from '../components/ProjectImage.jsx';
import Tags from '../components/Tags.jsx';
import { projects } from '../data/projects.js';

const Block = ({ title, children }) => (
  <section className="case-block"><h2>{title}</h2><div>{children}</div></section>
);

export default function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="case fade-in">
      <div className="container container-narrow">
        <a className="back" href="#/projects"><ArrowLeft size={17} aria-hidden="true" />All projects</a>
        <header className="case-header">
          <div>
            <p className="eyebrow">{project.type}</p>
            <h1>{project.title}</h1>
            <p className="lead">{project.summary}</p>
          </div>
          {project.slug === 'college-website' && (
            <img src="/images/cit-logo.png" alt="Chennai Institute of Technology" className="case-logo" />
          )}
        </header>
        <ProjectImage shot={{ ...project.screenshots[0], portrait: false }} project={project.title} eager />
        <Block title="Project overview"><p>{project.overview}</p></Block>
        <Block title="My role"><p>{project.role}</p></Block>
        <Block title="Problem statement">
          {project.problem ? <p>{project.problem}</p> : <p className="placeholder">[Add the problem statement: who needed this, and what was missing or difficult?]</p>}
        </Block>
        <Block title={project.implementationTitle ?? 'Technical implementation'}>
          <ul className="bullets">{project.implementation.map((i) => <li key={i}>{i}</li>)}</ul>
        </Block>
        <Block title="Technologies used"><Tags items={project.tags} /></Block>
        <Block title="Screenshots">
          <div className={`gallery ${project.screenshots[0].portrait ? 'gallery-portrait' : ''}`}>
            {project.screenshots.map((s) => (
              <figure key={s.caption}><ProjectImage shot={s} project={project.title} /><figcaption>{s.caption}</figcaption></figure>
            ))}
          </div>
        </Block>
        <a className="card next" href={`#/projects/${next.slug}`}>
          <span><small>Next project</small>{next.title}</span><ArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
