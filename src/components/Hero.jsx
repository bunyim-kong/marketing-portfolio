import React from 'react';
import { content } from '../data/content.js';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import Section from './Section.jsx';
import '../styles/Hero.css';

const { hero, ids, brand } = content;

export default function Hero() {
  return (
    <Section id={ids.hero} className="hero">
      <div className="hero__grid">
        <div className="hero__portrait">
          <ImagePlaceholder {...hero.portrait} mark={brand.initials} variant="portrait" eager />
          <span>{brand.name}</span>
        </div>
        <h1 id={`${ids.hero}-heading`}>{hero.title}</h1>
        <a className="hero__primary" href={`#${ids.work}`}>{hero.workLink}<span aria-hidden="true">↗</span></a>
      </div>
      <dl className="hero__facts">
        {hero.facts.map(({ place, detail }) => (
          <div key={place}>
            <dt>{place}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
