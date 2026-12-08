import React from 'react';
import '../styles/Section.css';

export default function Section({ id, title, panel = false, className = '', children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`section ${panel ? 'section--panel' : ''} ${className}`}
    >
      <div className="container">
        {title && <h2 id={headingId} className="section__title">{title}</h2>}
        {children}
      </div>
    </section>
  );
}
