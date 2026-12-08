import React from 'react';
import { content } from '../data/content.js';
import Section from './Section.jsx';
import '../styles/About.css';

const { about, hero, ids } = content;

const storyWidth = 1000;
const storyHeight = 800;
const storyStops = [
  { x: 76, y: 352, captionX: 55 },
  { x: 349, y: 81, captionX: 135 },
  { x: 583, y: 224, captionX: 602 },
  { x: 489, y: 556, captionX: 320 },
  { x: 826, y: 615, captionX: 800 },
];

// The upper loop and lower sweep share tangents with their adjoining segments.
const storyPath = [
  'M 76 352',
  'C 155 321 218 350 278 411',
  'C 338 472 418 458 419 391',
  'C 420 324 383 289 357 229',
  'C 331 169 318 115 349 81',
  'C 380 47 447 27 499 49',
  'C 566.6 77.6 601 159 583 224',
  'C 568.6 276 545 303 518 354',
  'C 485.6 415.2 459 492 489 556',
  'C 525 632.8 622 684 732 658',
  'C 776 647.6 795 635 826 615',
  'C 863.2 591 915 592 978 563',
].join(' ');

const mobileWidth = 400;
const mobileHeight = 1008;
const mobileStops = [
  { x: 26, y: 35, captionX: 79, captionY: 23 },
  { x: 230, y: 160, captionX: 200, captionY: 207 },
  { x: 171, y: 446, captionX: 174, captionY: 480 },
  { x: 28, y: 626, captionX: 100, captionY: 620 },
  { x: 152, y: 816, captionX: 8, captionY: 850 },
];

const mobilePath = [
  'M 26 35',
  'C 62 62 72 118 48 180',
  'C 24 242 60 315 123 287',
  'C 173.4 264.6 182 184 230 160',
  'C 278 136 354 176 376 221',
  'C 398 266 393 391 328 444',
  'C 282.5 481.1 220 437 171 446',
  'C 112.2 456.8 46 556 28 626',
  'C 10 696 65 752 152 816',
  'C 195.5 848 217 890 249 919',
].join(' ');

export default function About() {
  return (
    <Section id={ids.about} title={about.title} className="about" panel>
      <p className="section__intro">{about.intro}</p>
      <h3 className="about__highlights-title" id="career-highlights">{about.highlights.title}</h3>
      <div className="about__story">
        <svg
          className="about__track about__track--desktop"
          viewBox={`0 0 ${storyWidth} ${storyHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d={storyPath} />
          <path d="M 948 557 L 978 563 L 962 589" />
        </svg>
        <svg
          className="about__track about__track--mobile"
          viewBox={`0 0 ${mobileWidth} ${mobileHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d={mobilePath} />
          <path d="M 224 911 L 249 919 L 240 895" />
        </svg>
        <ol className="about__timeline" role="list" aria-labelledby="career-highlights">
          {about.highlights.cards.map(({ title, detail }, index) => {
            const { x, y, captionX } = storyStops[index];
            const mobile = mobileStops[index];
            const position = {
              '--marker-x': `${x / storyWidth * 100}%`,
              '--marker-y': `${y / storyHeight * 100}%`,
              '--caption-x': `${captionX / storyWidth * 100}%`,
              '--mobile-marker-x': `${mobile.x / mobileWidth * 100}%`,
              '--mobile-marker-y': `${mobile.y / mobileHeight * 100}%`,
              '--mobile-caption-x': `${mobile.captionX / mobileWidth * 100}%`,
              '--mobile-caption-y': `${mobile.captionY / mobileHeight * 100}%`,
            };

            return (
              <li className="about__step" key={title} style={position}>
                <span className="about__marker" aria-hidden="true">{index + 1}</span>
                <article className="about__caption">
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="about__next">
        <a href={`#${ids.work}`}>{hero.workLink}</a>
      </p>
    </Section>
  );
}
