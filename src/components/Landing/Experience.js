// @flow strict
import React from 'react';
import { useSiteMetadata } from '../../hooks';
import Reveal from '../Site/Reveal';
import styles from './Landing.module.scss';

// A chronicle: dates in the margin, employer in small capitals, role in rubric italic,
// achievements marked with small red pilcrows.
const Experience = () => {
  const { stints } = useSiteMetadata();

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="container">
        <Reveal as="header" className={styles.sectionHead}>
          <span className="section-mark">§ III · Experience</span>
          <h2 id="experience-title" className={styles.sectionTitle}>
            Where I’ve worked.
          </h2>
        </Reveal>
        <ol className={styles.chronicle}>
          {stints.map(({ label, slug, designation, epoch, highlights }) => (
            <Reveal as="li" key={slug} className={styles.role}>
              <p className={styles.roleWhen}>{epoch}</p>
              <div className={styles.roleBody}>
                <h3 className={styles.roleCompany}>{label}</h3>
                <p className={styles.roleTitle}>{designation}</p>
                {highlights.length > 0 && (
                  <ul className={styles.roleHighlights}>
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
