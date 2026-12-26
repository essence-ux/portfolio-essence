import { GraduationCap, Award, Trophy } from 'lucide-react';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { about, education, certifications, achievements } from '../data/profile.js';

function IssuerLogo({ issuer }) {
  if (issuer.startsWith('Cisco')) {
    return (
      <span className="issuer-logo issuer-cisco" aria-hidden="true">
        <svg viewBox="0 0 36 22" width="28" height="18" fill="currentColor">
          <rect x="2" y="10" width="2.6" height="6" rx="1.3" />
          <rect x="7" y="6" width="2.6" height="12" rx="1.3" />
          <rect x="12" y="2" width="2.6" height="18" rx="1.3" />
          <rect x="17" y="6" width="2.6" height="12" rx="1.3" />
          <rect x="22" y="2" width="2.6" height="18" rx="1.3" />
          <rect x="27" y="6" width="2.6" height="12" rx="1.3" />
          <rect x="32" y="10" width="2.6" height="6" rx="1.3" />
        </svg>
      </span>
    );
  }
  if (issuer.startsWith('L2M')) {
    return (
      <span className="issuer-logo issuer-img" aria-hidden="true">
        <img src="/images/l2m-logo.png" alt="L2M Labs" />
      </span>
    );
  }
  return (
    <span className="issuer-logo issuer-img" aria-hidden="true">
      <img src="/images/enarxi-logo.png" alt="Enarxi Innovations" />
    </span>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="section">
        <div className="container about-grid about-top">
          <div>
            <p className="eyebrow">Profile</p>
            <h2 className="section-title">About me</h2>
            <Reveal className="about-text">{about.map((p) => <p key={p}>{p}</p>)}</Reveal>
          </div>
          <Reveal className="card pad">
            <span className="icon-box"><GraduationCap size={20} aria-hidden="true" /></span>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <dl className="stats">
              <div><dt>Years</dt><dd>{education.period}</dd></div>
              <div><dt>CGPA</dt><dd>{education.cgpa}</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
      <Section id="certifications" eyebrow="Learning" title="Certifications & achievements">
        <div>
          <Reveal>
            <h3 className="list-title"><Award size={20} aria-hidden="true" />Certifications</h3>
            <ul className="tiles">
              {certifications.map((c) => (
                <li key={c.title}>
                  <IssuerLogo issuer={c.issuer} />
                  <strong>{c.title}</strong>
                  <span>{c.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h3 className="list-title"><Trophy size={20} aria-hidden="true" />Achievements</h3>
            <ul className="tiles">{achievements.map((a) => <li key={a.event}><strong>{a.result}, {a.event}</strong><span>{a.host}</span></li>)}</ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
