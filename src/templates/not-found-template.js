// @flow strict
import React from 'react';
import { Link } from 'gatsby';
import Layout from '../components/Layout';
import Factlet from '../components/Site/Factlet';
import CheatKeys from '../components/Site/CheatKeys';
import { useSiteMetadata } from '../hooks';
import copy from '../data/copy';
import styles from './not-found-template.module.scss';

// An erratum leaf: the page is missing from this edition.
const NotFoundTemplate = () => {
  const { title, subtitle } = useSiteMetadata();
  const { label, title: heading, body, note } = copy.notFound;

  return (
    <Layout title={`Not Found - ${title}`} description={subtitle} noindex>
      <section className={`container ${styles.leaf}`}>
        <span className="section-mark">{label}</span>
        <h1 className={styles.title}>{heading}</h1>
        <p className={styles.body}>{body}</p>
        <p className={styles.links}>
          <Link className="manicule" to="/">
            <span>Return to the beginning</span>
          </Link>
          <Link className="manicule" to="/articles">
            <span>Browse the articles</span>
          </Link>
        </p>
        <CheatKeys className={styles.note} label={note} />
      </section>
      <div className={`container ${styles.mirror}`}>
        <Factlet />
      </div>
    </Layout>
  );
};

export default NotFoundTemplate;
