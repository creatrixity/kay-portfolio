// @flow strict
import React from 'react';
import { useSiteMetadata } from '../../hooks';
import { getContactHref } from '../../utils';
import copy from '../../data/copy';
import Reveal from '../Site/Reveal';
import styles from './Landing.module.scss';

const Contact = () => {
  const {
    author: { contacts },
  } = useSiteMetadata();

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <Reveal className={`container ${styles.contact}`}>
        <span className="section-mark">§ IV · Contact</span>
        <h2 id="contact-title" className={styles.contactTitle}>
          {copy.contact.title}
        </h2>
        <p className={styles.contactBody}>{copy.contact.body}</p>
        <p className={styles.contactLinks}>
          <a className="manicule" href={`mailto:${contacts.email}`}>
            <span>{copy.contact.cta}</span>
          </a>
          <a
            className="manicule"
            href={getContactHref('linkedin', contacts.linkedin)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
          </a>
          <a
            className="manicule"
            href={getContactHref('github', contacts.github)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
          </a>
        </p>
        <p className={styles.contactEmail}>{contacts.email}</p>
      </Reveal>
    </section>
  );
};

export default Contact;
