import { useEffect, useRef, useState } from 'react';

export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    if (shown) return;
    const io = new IntersectionObserver(([entry]) => {
      // Also reveal anything already scrolled past (e.g. after a jump link).
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) { setShown(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -40px 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [shown]);

  return <Tag ref={ref} className={`reveal ${shown ? 'is-visible' : ''} ${className}`} {...rest}>{children}</Tag>;
}
