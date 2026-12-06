// @flow strict
import React from 'react';
import { useSiteMetadata } from '../../hooks';
import Reveal from '../Site/Reveal';
import styles from './Landing.module.scss';

// A typeset contents list: each skill in small capitals, then one sentence.
const Skills = () => {
  const { skills } = useSiteMetadata();

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className="container">
        <Reveal as="header" className={styles.sectionHead}>
          <span className="section-mark">§ II · Skills</span>
          <h2 id="skills-title" className={styles.sectionTitle}>
            What I work with.
          </h2>
        </Reveal>
        <dl className={styles.contents}>
          {skills.map(({ label, slug, description }) => (
            <Reveal key={slug} className={styles.entry}>
              <dt className={styles.entryName}>{label}</dt>
              <dd className={styles.entryText}>{description}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
