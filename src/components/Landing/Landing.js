// @flow strict
import React from 'react';
import Hero from './Hero';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Contact from './Contact';
import styles from './Landing.module.scss';

const Divider = () => <hr className="dinkus" aria-hidden="true" />;

const Landing = () => (
  <div className={styles.landing}>
    <Hero />
    <About />
    <Divider />
    <Skills />
    <Divider />
    <Experience />
    <Divider />
    <Contact />
  </div>
);

export default Landing;
