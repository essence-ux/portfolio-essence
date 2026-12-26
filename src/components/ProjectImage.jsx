import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

export default function ProjectImage({ shot, project, eager }) {
  const [failed, setFailed] = useState(false);
  const cls = `shot ${shot.portrait ? 'shot-portrait' : ''}`;
  if (!shot.src || failed) {
    return (
      <div className={`${cls} shot-empty`} role="img" aria-label={`Screenshot placeholder: ${project}, ${shot.caption}`}>
        <ImageIcon size={26} aria-hidden="true" />
        <strong>Screenshot placeholder</strong>
        <span>{shot.caption}</span>
      </div>
    );
  }
  return <img className={cls} src={shot.src} alt={`${project}: ${shot.caption}`} width="1600" height="1000" loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />;
}
