import React from 'react';
import { content } from '../data/content.js';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>{content.footer}</p>
        <a href={`#${content.ids.top}`}>Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
