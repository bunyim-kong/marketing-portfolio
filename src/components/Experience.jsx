import React from 'react';
import { content } from '../data/content.js';
import Card from './Card.jsx';
import Section from './Section.jsx';
import '../styles/Experience.css';

const { experience, ids } = content;

export default function Experience() {
  return (
    <Section id={ids.experience} title={experience.title} panel>
      <ol className="experience__timeline">
        {experience.roles.map(({ title, place, duration, photo, tag, detail, bullets, link, cards }) => (
          <li key={title} className={photo ? "experience__row experience__row--featured" : "experience__row"}>
            {photo && <img className="experience__photo" {...photo} loading="lazy" />}
            <div className="experience__meta">
              <p className="experience__place">{place}</p>
              {duration && <p>{duration}</p>}
            </div>
            <div className="experience__details">
              <div className="experience__heading">
                <h3>{title}</h3>
                {tag && <span className="experience__tag">{tag}</span>}
              </div>
              {detail && <p>{detail}</p>}
              {bullets && (
                <ul className="experience__bullets">
                  {bullets.map((text) => <li key={text}>{text}</li>)}
                </ul>
              )}
              {link && (
                <a className="experience__link" href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              )}
              {cards && (
                <div className="experience__cards">
                  {cards.map((card) => (
                    <Card key={card.title} title={card.title} level="h4">
                      <p>{card.detail}</p>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
