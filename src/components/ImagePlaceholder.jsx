import React from 'react';
import '../styles/ImagePlaceholder.css';

export default function ImagePlaceholder({
  src, alt, label, mark, variant, eager = false, children,
}) {
  return (
    <div className={`media media--${variant}${src ? '' : ' media--placeholder'}`}>
      {src ? (
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <div className="media__fallback">
          {mark && <span className="media__mark" aria-hidden="true">{mark}</span>}
          {children}
          <span className="media__label">{label}</span>
        </div>
      )}
      {src && children}
    </div>
  );
}
