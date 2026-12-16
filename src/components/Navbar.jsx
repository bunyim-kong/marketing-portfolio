import React, { useEffect, useRef, useState } from 'react';
import { content } from '../data/content.js';
import '../styles/Navbar.css';

const { ids, nav } = content;

export default function Navbar() {
  const [activeId, setActiveId] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);
  const mobileMenu = useRef(null);
  const mobileLinksId = 'mobile-navigation';

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    // Include the hero so the section indicator clears at the top of the page.
    const sectionIds = [ids.hero, ...nav.links.map((link) => link.id)];
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      const current = sectionIds.findLast((id) => visible.has(id));
      setActiveId(current === ids.hero ? '' : (current ?? ''));
    }, { rootMargin: '-40% 0px -55% 0px' });

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia('(min-width: 760px)');
    const closeOnDesktop = (event) => {
      if (event.matches) mobileMenu.current?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [isOpen]);

  function renderLinks(isMobile = false) {
    return nav.links.map(({ id, label }) => (
      <li key={id}>
        <a
          className={id === ids.contact ? 'navbar__contact' : undefined}
          href={`#${id}`}
          aria-current={activeId === id ? 'location' : undefined}
          onClick={isMobile ? () => mobileMenu.current.close() : undefined}
        >
          {label}
        </a>
      </li>
    ));
  }

  return (
    <header className="site-header">
      <div className="container">
        <nav className="navbar" aria-label={nav.label}>
          <a className="navbar__logo" href={content.contact.links[0].href}>{content.contact.links[0].value}</a>
          <ul className="navbar__links">{renderLinks()}</ul>
          <button
            type="button"
            className="navbar__menu"
            ref={menuButton}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-controls={mobileLinksId}
            onClick={() => {
              mobileMenu.current.showModal();
              setIsOpen(true);
            }}
          >
            {nav.menu}
            <span className="navbar__menu-icon" aria-hidden="true" />
          </button>
          <dialog
            id={mobileLinksId}
            className="navbar__sheet"
            ref={mobileMenu}
            aria-labelledby="mobile-navigation-heading"
            onClose={() => {
              setIsOpen(false);
              if (menuButton.current?.getClientRects().length) {
                menuButton.current.focus({ preventScroll: true });
              }
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
          >
            <div className="navbar__sheet-content">
              <div className="navbar__sheet-header">
                <h2 id="mobile-navigation-heading" aria-label={nav.label}>{content.brand.name}</h2>
                <button type="button" className="navbar__close" aria-label="Close menu" onClick={() => mobileMenu.current.close()}>
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <ul className="navbar__sheet-links" role="list">{renderLinks(true)}</ul>
            </div>
          </dialog>
        </nav>
      </div>
    </header>
  );
}
