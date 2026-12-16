import React from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import '../styles/Contact.css';

const { contact, ids } = content;

export default function Contact() {
  return (
    <Section id={ids.contact} title={contact.title} className="contact">
      <p className="section__intro">{contact.lead}</p>
      <ul className="contact__grid">
        {contact.links.map(({ label, value, href, external }) => (
          <li key={label}>
            <a
              className="contact__link"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <span className="contact__label">{label}</span>
              <span className="contact__value">{value}</span>
              <span className="contact__arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
