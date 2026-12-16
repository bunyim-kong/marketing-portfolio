import React from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import Tile from './Tile.jsx';
import '../styles/Work.css';

const { work, ids } = content;

const platformIcons = {
  Facebook: 'M14 21v-8h3l.5-3H14V8c0-.8.3-1 1-1h2V4h-2c-3 0-4 1.5-4 4v2H8v3h3v8Z',
  TikTok: 'M14 3h3a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.3V16a5 5 0 1 1-5-5v3a2 2 0 1 0 2 2Z',
  LinkedIn: 'M4 4h16v16H4zM8 10v6m0-8v.1m4 8v-6m0 2a2 2 0 0 1 4 0v4',
  'Instagram Reels': 'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm9 3h.1M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
};

export default function Work() {
  return (
    <Section id={ids.work} title={work.title} className="work">
      <div className="work__screenshots">
        {work.screenshots.map(({ badge, ...item }) => (
          <Tile
            key={item.title}
            {...item}
            label={work.screenshotLabel}
            variant="screenshot"
            badge={
              <>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={platformIcons[item.title]} />
                </svg>
                {badge}
              </>
            }
          />
        ))}
      </div>
      <section className="work__film-list" aria-labelledby="promotional-videos-heading">
        <h3 id="promotional-videos-heading">{work.videoTitle}</h3>
        <ul role="list">
          {work.videos.map(({ title, platform, href, src }) => (
            <li key={href}>
              <a className="work__video-link" href={href} target="_blank" rel="noopener noreferrer">
                <span className="work__video-thumbnail">
                  <img src={src} alt="" width="120" height="80" loading="lazy" decoding="async" />
                  <span className="work__video-play" aria-hidden="true" />
                </span>
                <span>
                  <span className="work__video-title">{title}</span>
                  <span className="work__video-platform">Watch on {platform}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}
