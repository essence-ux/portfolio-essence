import { useEffect, useRef, useState } from 'react';
import {
  Atom, Braces, Code, Code2, Coffee, Cpu, Database, FileCode2,
  Globe, Layers, LayoutTemplate, Microchip, Palette, PenTool, Smartphone, Terminal, Zap,
} from 'lucide-react';
import { skills } from '../data/profile.js';

const icons = { Code, Globe, Layers, Database, PenTool, Cpu };

const itemIcons = {
  'Java (Basic)': Coffee,
  Python: Terminal,
  C: Code2,
  'C++': Braces,
  HTML5: FileCode2,
  CSS3: Palette,
  JavaScript: Zap,
  'React.js': Atom,
  'React Native': Smartphone,
  WordPress: Globe,
  Strapi: Database,
  Figma: PenTool,
  Framer: Layers,
  'Wix Studio': LayoutTemplate,
  'Embedded C': Microchip,
  Verilog: Cpu,
  SystemVerilog: Cpu,
  VHDL: Cpu,
};

export default function Skills() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = skills.length;

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      setActive(Math.min(count - 1, Math.round(progress * (count - 1))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  return (
    <section id="skills" ref={sectionRef} className="section skills-scroll" style={{ '--count': count }}>
      <div className="skills-sticky">
        <div className="container section-head">
          <p className="eyebrow">Toolkit</p>
          <h2 className="section-title">Technical skills</h2>
        </div>
        <div className="barrel-stage">
          <div className="barrel-ring" style={{ '--count': count, '--active': active }}>
            {skills.map(({ title, icon, desc, items }, i) => {
              const Icon = icons[icon];
              const isActive = i === active;
              return (
                <div
                  key={title}
                  className={`card pad skill-card barrel-card ${isActive ? 'is-active' : ''}`}
                  style={{ '--i': i }}
                >
                  <div className="skill-card-head">
                    <span className="skill-orbit" aria-hidden="true">
                      <span className="skill-orbit-ring" />
                      <Icon size={20} />
                    </span>
                    <h3>{title}</h3>
                  </div>
                  <p className="skill-desc">{desc}</p>
                  <ul className="tags skill-tags" aria-label={title}>
                    {items.map((name) => {
                      const ItemIcon = itemIcons[name] || Code2;
                      return (
                        <li key={name}>
                          <ItemIcon size={13} strokeWidth={1.8} aria-hidden="true" />
                          <span>{name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        <p className="container barrel-counter" aria-live="polite">
          <span>{String(active + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
}
