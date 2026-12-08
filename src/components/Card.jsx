import React from 'react';
import '../styles/Card.css';

export default function Card({ title, level: Heading = 'h3', className = '', children }) {
  return (
    <article className={`card ${className}`}>
      <Heading>{title}</Heading>
      {children}
    </article>
  );
}
