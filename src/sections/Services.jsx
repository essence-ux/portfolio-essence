import { useState } from 'react';
import { Plus, Code, PenTool, Cpu } from 'lucide-react';
import Section from '../components/Section.jsx';
import Tags from '../components/Tags.jsx';

const services = [
  { title: 'Web development', Icon: Code, text: 'Multi-page, responsive websites with interactive front-end behaviour.', tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { title: 'UI/UX design', Icon: PenTool, text: 'Mobile and web interfaces and navigation flows with a consistent user experience.', tags: ['Figma', 'Framer', 'Wix Studio'] },
  { title: 'Embedded systems', Icon: Cpu, text: 'Microcontroller prototypes that connect code to real appliances.', tags: ['ESP32', 'Embedded C', 'Verilog'] },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="services" eyebrow="What I do" title="Services">
      <ul className="accordion">
        {services.map(({ title, Icon, text, tags }, i) => (
          <li key={title} className={open === i ? 'is-open' : ''}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`service-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <small>0{i + 1}</small><span>{title}</span>
                <span className="preview" aria-hidden="true"><Icon size={40} /></span>
                <Plus aria-hidden="true" />
              </button>
            </h3>
            <div className="panel" id={`service-${i}`} inert={open !== i}><div><p>{text}</p><Tags items={tags} /></div></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
