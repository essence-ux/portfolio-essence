import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Professional experience">
      <ol className="timeline">
        {experience.map((job) => (
          <Reveal as="li" key={job.company}>
            <p className="period">{job.period}</p>
            <article className="card pad">
              <h3>{job.role}</h3>
              <p className="company">{job.company}</p>
              {job.points.length > 0 && <ul className="bullets">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
