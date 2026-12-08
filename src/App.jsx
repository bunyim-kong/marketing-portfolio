import React from 'react';
import { content } from './data/content.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div id={content.ids.top}>
      <a className="skip-link" href={`#${content.ids.main}`}>{content.skip}</a>
      <Navbar />
      <main id={content.ids.main} tabIndex={-1}>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
