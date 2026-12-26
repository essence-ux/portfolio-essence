export default function Marquee({ items, reverse, className = '' }) {
  const run = [...items, ...items, ...items];
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {[0, 1].map((copy) => <div key={copy}>{run.map((t, i) => <span key={i}>{t}</span>)}</div>)}
      </div>
    </div>
  );
}
