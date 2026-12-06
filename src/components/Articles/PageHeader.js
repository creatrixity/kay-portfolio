// @flow strict
import React from 'react';
import styles from './PageHeader.module.scss';

type Props = {
  mark?: string,
  title: string,
  intro?: string,
};

const PageHeader = ({ mark, title, intro }: Props) => (
  <header className={styles.header}>
    {mark && <span className="section-mark">{mark}</span>}
    <h1 className={styles.title}>{title}</h1>
    {intro && <p className={styles.intro}>{intro}</p>}
  </header>
);

export default PageHeader;
