import React from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import Tile from './Tile.jsx';
import '../styles/Work.css';

const { work, ids } = content;

export default function Work() {
  return (
    <Section id={ids.work} title={work.title}>
      <div className="work__screenshots">
        {work.screenshots.map((item) => (
          <Tile key={item.title} {...item} label={work.screenshotLabel} variant="screenshot" />
        ))}
      </div>
      <div className="work__film-list">
        <h3>{work.videoTitle}</h3>
        <ul>
          {work.videos.map(({ title, platform, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <span className="work__play" aria-hidden="true">▶</span>
                <span>{title}</span>
                <small>{platform}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
