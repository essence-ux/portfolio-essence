import Reveal from './Reveal.jsx';
import SplitText from './SplitText.jsx';

export default function Section({ id, eyebrow, title, intro, alt, children }) {
  return (
    <section id={id} className={`section ${alt ? 'section-alt' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <SplitText id={`${id}-title`} text={title} />
          {intro && <p>{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
