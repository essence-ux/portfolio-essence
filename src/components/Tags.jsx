export default function Tags({ items, label = 'Technologies' }) {
  return <ul className="tags" aria-label={label}>{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}
