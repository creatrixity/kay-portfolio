// @flow strict
import React from 'react';
import { Link } from 'gatsby';
import { useSiteMetadata } from '../../hooks';
import { getIcon, getContactHref } from '../../utils';
import Icon from '../Icon/Icon';
import copy from '../../data/copy';
import styles from './Footer.module.scss';

const LINKS = [
  ['linkedin', 'LinkedIn'],
  ['github', 'GitHub'],
  ['twitter', 'Twitter'],
  ['email', 'Email'],
];

// A colophon, like the last page of a book: the logo as printer's mark, an imprint line, and the links.
const Footer = () => {
  const { author, copyright } = useSiteMetadata();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.mark} aria-label="Caleb Mathew, home">
          <Icon name="Caleb Mathew" icon={getIcon('logo')} className={styles.markSvg} />
        </Link>
        <p className={styles.imprint}>
          {copy.footer.colophon} <span aria-hidden="true">·</span> {copyright}
        </p>
        <ul className={styles.links}>
          {LINKS.filter(([key]) => author.contacts[key]).map(([key, label]) => (
            <li key={key}>
              <a
                href={getContactHref(key, author.contacts[key])}
                {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
