import { Download } from 'lucide-react';
import { site } from '../data/site.js';

export default function ResumeButton({ variant = 'secondary', label = 'Download Resume', className = '' }) {
  return (
    <a className={`btn btn-${variant} ${className}`} href={site.resume} download={site.resumeFileName}>
      <Download size={17} aria-hidden="true" />{label}
    </a>
  );
}
