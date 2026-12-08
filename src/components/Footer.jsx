import React from 'react';
import { content } from '../data/content.js';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>{content.footer}</p>
      </div>
    </footer>
  );
}
