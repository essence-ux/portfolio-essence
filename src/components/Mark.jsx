// Extruded, spinning "essence" logo built from stacked layers.
export default function Mark({ className = '' }) {
  return (
    <div className={`mark ${className}`} aria-hidden="true">
      <div className="mark-spin">
        {Array.from({ length: 14 }, (_, i) => {
          const isFace = i === 13 || i === 0;
          return (
            <img
              key={i}
              src={isFace ? '/images/essence-face.png' : '/images/essence-side.png'}
              alt=""
              style={{ '--z': i - 7 }}
              className={isFace ? 'face' : ''}
              draggable="false"
            />
          );
        })}
      </div>
    </div>
  );
}
