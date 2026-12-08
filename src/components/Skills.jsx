import React from 'react';
import { content } from '../data/content.js';
import Card from './Card.jsx';
import Section from './Section.jsx';
import '../styles/Skills.css';

const { skills, ids } = content;

export default function Skills() {
  return (
    <Section id={ids.skills} title={skills.title}>
      <div className="skills__grid">
        {skills.groups.map(({ title, chips }) => (
          <Card key={title} title={title}>
            <ul className="skills__chips">
              {chips.map((chip) => <li key={chip}>{chip}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
