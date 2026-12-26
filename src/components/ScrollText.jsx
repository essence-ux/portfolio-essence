import { useEffect, useRef } from 'react';
import { reducedMotion } from '../hooks/useMotion.js';

// Words light up as the paragraph moves up the screen.
export default function ScrollText({ text, accent = [] }) {
  const ref = useRef(null);
  useEffect(() => {
    const words = [...ref.current.querySelectorAll('span')];
    const update = () => {
      const { top, height } = ref.current.getBoundingClientRect();
      const h = window.innerHeight;
      const p = reducedMotion() ? 1 : (h * 0.9 - top) / (height + h * 0.3);
      words.forEach((w, i) => w.classList.toggle('lit', i < p * words.length));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return (
    <p className="scroll-text" ref={ref}>
      {text.split(' ').map((w, i) => <span key={i} className={accent.includes(w.replace(/[.,]/g, '')) ? 'hl' : ''}>{w} </span>)}
    </p>
  );
}
