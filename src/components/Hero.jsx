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
        <div>
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 id={`${ids.hero}-heading`}>{hero.title}{' '}<em>{hero.accent}</em></h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <a className="button button--solid" href={`#${ids.work}`}>{hero.workLink}</a>
            <a className="button" href={`#${ids.contact}`}>{hero.contactLink}</a>
          </div>
          <dl className="hero__facts">
            {hero.facts.map(({ place, detail }) => (
              <div key={place}>
                <dt>{place}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="hero__portrait">
          <ImagePlaceholder {...hero.portrait} mark={brand.initials} variant="portrait" eager />
          <figcaption>Somnang Pan</figcaption>
        </figure>
      </div>
    </Section>
  );
}
