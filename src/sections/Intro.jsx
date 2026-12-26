import { useEffect, useRef, useState } from 'react';
import {
  Atom, Braces, Code2, Coffee, Cpu, Database, FileCode2,
  Globe, Layers, LayoutTemplate, Microchip, Palette, PenTool, Smartphone, Terminal, Zap,
} from 'lucide-react';
import NavLink from '../components/NavLink.jsx';
import ScrollText from '../components/ScrollText.jsx';
import Marquee from '../components/Marquee.jsx';
import { skills, experience, certifications } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { reducedMotion } from '../hooks/useMotion.js';

const toolIcons = {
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

function Count({ to, decimals = 0 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (reducedMotion()) return;
    let frame;
    setValue(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setValue(to * (1 - (1 - p) ** 3));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

export default function Intro() {
  const tools = skills.flatMap((s) => s.items);
  const iconItems = tools.map((name) => {
    const Icon = toolIcons[name] || Code2;
    return <span className="tool-badge" title={name}><Icon size={34} strokeWidth={1.6} /></span>;
  });
  const half = Math.ceil(iconItems.length / 2);
  const stats = [
    [projects.length, 0, 'selected projects', 'web, design and embedded', ''],
    [experience.length, 0, 'internships', 'UI/UX and embedded systems', ''],
    [certifications.length, 0, 'certifications', 'and training programmes', ''],
    [500, 0, 'connections', 'on LinkedIn', '+'],
  ];
  return (
    <div className="intro">
      <div className="arc" aria-hidden="true" />
      <div className="container">
        <ScrollText
          text="I'm Hari. I turn ideas into websites, app interfaces and working prototypes, with code, design and a curiosity for how things fit together."
          accent={['websites', 'interfaces', 'prototypes', 'code', 'design']}
        />
        <NavLink to="about" className="text-link">More about me →</NavLink>
      </div>
      <Marquee className="outline" items={['Works ©']} />
      <Marquee className="chips chip-icons" items={iconItems.slice(0, half)} />
      <Marquee className="chips chip-icons" items={iconItems.slice(half)} reverse />
      <dl className="container numbers">
        {stats.map(([n, d, label, note, suffix]) => (
          <div key={label}><dd><Count to={n} decimals={d} />{suffix}</dd><dt>{label}<small>{note}</small></dt></div>
        ))}
      </dl>
    </div>
  );
}
