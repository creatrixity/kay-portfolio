// @flow strict
import React from 'react';
import { Link } from 'gatsby';
import cx from 'classnames';
import { useSiteMetadata } from '../../hooks';
import { getIcon } from '../../utils';
import Icon from '../Icon/Icon';
import styles from './Header.module.scss';

type Props = {
  variant?: 'paper' | 'overlay',
};

const NavLink = ({ path, label, className }) =>
  path.startsWith('/#') ? (
    <a className={className} href={path}>
      {label}
    </a>
  ) : (
    <Link className={className} to={path} activeClassName={styles.active} partiallyActive>
      {label}
    </Link>
  );

const Header = ({ variant = 'paper' }: Props) => {
  const {
    menu,
    author: { contacts },
  } = useSiteMetadata();
  const linkedinUrl = `https://www.linkedin.com/in/${contacts.linkedin}`;

  return (
    <header className={cx(styles.header, styles[`header--${variant}`])} {...(variant === 'overlay' ? { 'data-intro-fade': '1' } : {})}>
      <div className={cx('container', styles.inner)}>
        <Link to="/" className={styles.logo} aria-label="Caleb Mathew, home">
          <Icon name="Caleb Mathew" icon={getIcon('logo')} className={styles.logoSvg} width="46" height="24" />
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {menu.map(({ label, path }) => (
              <li key={path}>
                <NavLink path={path} label={label} className={styles.link} />
              </li>
            ))}
          </ul>
          <a className={styles.cta} href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn<span aria-hidden="true"> ↗</span>
          </a>
        </nav>

        <details className={styles.mobile}>
          <summary className={styles.menuButton}>
            <span>Menu</span>
          </summary>
          <div className={styles.sheet}>
            <ul>
              {menu.map(({ label, path }) => (
                <li key={path}>
                  <NavLink path={path} label={label} className={styles.sheetLink} />
                </li>
              ))}
              <li>
                <a className={styles.sheetLink} href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
};

export default Header;
