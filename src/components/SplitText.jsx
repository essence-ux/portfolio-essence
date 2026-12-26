import Reveal from './Reveal.jsx';

// Heading whose letters rise in one by one. Screen readers get the plain string.
export default function SplitText({ as = 'h2', text, accent = [], className = '', ...rest }) {
  let n = 0;
  return (
    <Reveal as={as} className={`split ${className}`} aria-label={text} {...rest}>
      {text.split(' ').map((word, w) => {
        const clean = word.replace(/[.,!?]/g, '').toLowerCase();
        const isAccent = accent.some((a) => a.toLowerCase() === clean);
        return (
          <span key={w} aria-hidden="true">
            {isAccent ? (
              <span className="word is-accent char" style={{ '--i': n++ }}>{word}</span>
            ) : (
              <span className="word">
                {[...word].map((c, i) => <span className="char" key={i} style={{ '--i': n++ }}>{c}</span>)}
              </span>
            )}{' '}
          </span>
        );
      })}
    </Reveal>
  );
}
