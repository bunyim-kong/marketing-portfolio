import React from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import '../styles/Skills.css';

const { skills, ids } = content;

const iconPaths = {
  megaphone: 'M3 10v4h4l11 4V6L7 10H3Zm4 0v4l2 5h3l-2-4m11-5 2-1m-2 5 2 1',
  briefcase: 'M9 7V5h6v2M3 12a20 20 0 0 0 18 0M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z',
  video: 'M5 7h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm12 4 4-3v8l-4-3',
};

export default function Skills() {
  return (
    <Section id={ids.skills} title={skills.title} className="skills">
      <div className="skills__grid">
        {skills.groups.map(({ title, icon, chips }) => (
          <article className="skills__group" key={title}>
            <span className="skills__badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={iconPaths[icon]} />
              </svg>
            </span>
            <h3>{title}</h3>
            <ul className="skills__chips" role="list">
              {chips.map((chip) => <li key={chip}>{chip}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
