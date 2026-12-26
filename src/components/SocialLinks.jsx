import { Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons.jsx';
import { site } from '../data/site.js';

export const socials = [
  { label: 'GitHub', Icon: Github, value: site.github, href: site.github, external: true },
  { label: 'LinkedIn', Icon: Linkedin, value: site.linkedin, href: site.linkedin, external: true },
  { label: 'Email', Icon: Mail, value: site.email, href: site.email && `mailto:${site.email}` },
];

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {socials.map(({ label, Icon, href, external }) => (
        <li key={label}>
          {href ? (
            <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}><Icon size={18} />{label}</a>
          ) : (
            <span className="pending" title={`${label} link not added yet`}><Icon size={18} />{label}<small>(to be added)</small></span>
          )}
        </li>
      ))}
    </ul>
  );
}
