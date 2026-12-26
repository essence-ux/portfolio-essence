import { useRef, useState } from 'react';

export default function HeroReveal() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 52, y: 58, active: false });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setPos({ x, y, active: true });
  };

  const onLeave = () => setPos((p) => ({ ...p, x: 52, y: 58, active: false }));

  const radius = pos.active ? 115 : 0;

  return (
    <div
      ref={ref}
      className={`hero-reveal ${pos.active ? 'is-active' : ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ '--rx': `${pos.x}%`, '--ry': `${pos.y}%`, '--rr': `${radius}px` }}
    >
      <img
        src="/images/silver-surfer-silhouette.png"
        alt="Silver Surfer silhouette"
        className="hero-reveal-base"
        draggable="false"
      />
      <div className="hero-reveal-layer" aria-hidden="true">
        <div className="hero-reveal-circle" />
        <img
          src="/images/silver-surfer-chrome.png"
          alt=""
          className="hero-reveal-chrome"
          draggable="false"
        />
      </div>
      <div className="hero-reveal-ring" aria-hidden="true" />
    </div>
  );
}
