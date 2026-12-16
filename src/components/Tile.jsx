import React from 'react';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import '../styles/Tile.css';

export default function Tile({ title, detail, src, alt, label, href, variant, badge, level: Heading = 'h3' }) {
  const media = (
    <ImagePlaceholder src={src} alt={alt} label={label} variant={variant}>
      {href && <span className="tile__play" aria-hidden="true" />}
    </ImagePlaceholder>
  );
  const caption = (
    <div className="tile__caption">
      {badge && <span className="tile__badge">{badge}</span>}
      <Heading className="tile__title">{title}</Heading>
      {detail && <p className="tile__detail">{detail}</p>}
    </div>
  );

  return href ? (
    <a className="tile tile--linked" href={href} target="_blank" rel="noopener noreferrer">
      {media}
      {caption}
    </a>
  ) : (
    <article className="tile">
      {media}
      {caption}
    </article>
  );
}
