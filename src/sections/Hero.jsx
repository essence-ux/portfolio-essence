import { ArrowRight } from 'lucide-react';
import NavLink from '../components/NavLink.jsx';
import ResumeButton from '../components/ResumeButton.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import SplitText from '../components/SplitText.jsx';
import HeroReveal from '../components/HeroReveal.jsx';
import { hero } from '../data/site.js';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow fade-in">{hero.label}</p>
          <SplitText as="h1" text={hero.heading} accent={['essence']} />
          <div className="fade-in fade-in-late">
            <p className="lead">{hero.text}</p>
            <div className="actions">
              <NavLink to="projects" className="btn btn-primary">Explore My Work <ArrowRight size={17} aria-hidden="true" /></NavLink>
              <ResumeButton />
            </div>
            <SocialLinks />
          </div>
        </div>
        <div className="hero-media">
          <HeroReveal />
        </div>
      </div>
    </section>
  );
}
