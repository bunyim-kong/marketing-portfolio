import React, { useId, useState } from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import '../styles/Experience.css';

const { experience, ids } = content;

export default function Experience() {
  const [isExpanded, setIsExpanded] = useState(false);
  const internshipDetailsId = useId();

  return (
    <Section id={ids.experience} title={experience.title} className="experience">
      <ul className="experience__timeline" role="list">
        {experience.roles.map(({ title, place, duration, photo, detail, collapseOnMobile, bullets, link, cards }) => (
          <li key={title} className={photo ? 'experience__row experience__row--featured' : 'experience__row'}>
            <div className="experience__heading">
              <p className="experience__meta">{place}{duration && <span>{duration}</span>}</p>
              <h3>{title}</h3>
            </div>
            <div className="experience__details">
              {detail && <p>{detail}</p>}
              {(bullets || link) && (
                <div
                  id={collapseOnMobile ? internshipDetailsId : undefined}
                  className="experience__full-details"
                  data-collapsed={collapseOnMobile && !isExpanded ? '' : undefined}
                >
                  {bullets && (
                    <ul className="experience__bullets">
                      {bullets.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  )}
                  {link && (
                    <a className="experience__link" href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
              {collapseOnMobile && (
                <button
                  type="button"
                  className="experience__toggle"
                  aria-expanded={isExpanded}
                  aria-controls={internshipDetailsId}
                  onClick={() => setIsExpanded((expanded) => !expanded)}
                >
                  {isExpanded ? 'See less' : 'See more'}
                  <span className="experience__chevron" aria-hidden="true" />
                </button>
              )}
              {cards && (
                <dl className="experience__outcomes">
                  {cards.map(({ title, detail }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {photo && <img className="experience__photo" {...photo} loading="lazy" />}
          </li>
        ))}
      </ul>
    </Section>
  );
}
