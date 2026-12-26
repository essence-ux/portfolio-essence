import { useEffect, useRef } from 'react';
import { reducedMotion } from '../hooks/useMotion.js';

// A dot and a trailing 3D tile. Mouse users only; the system cursor stays.
export default function Cursor() {
  const dot = useRef(null);
  const tail = useRef(null);
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    let x = -100, y = -100, tx = -100, ty = -100, frame;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      document.documentElement.classList.add('has-cursor');
      dot.current.classList.toggle('big', !!e.target.closest('a, button'));
    };
    const loop = () => {
      tx += (x - tx) * 0.08; ty += (y - ty) * 0.08;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      tail.current.style.transform = `translate(${tx + 18}px, ${ty + 18}px)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    loop();
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  return (
    <div className="cursor" aria-hidden="true">
      <div ref={dot} className="cursor-dot" />
      <div ref={tail} className="cursor-tail"><i /></div>
    </div>
  );
}
