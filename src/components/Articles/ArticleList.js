// @flow strict
import React from 'react';
import moment from 'moment';
import { Link } from 'gatsby';
import Reveal from '../Site/Reveal';
import copy from '../../data/copy';
import { groupSeries } from '../../utils/group-series';
import type { Edges } from '../../types';
import styles from './ArticleList.module.scss';

type Props = {
  edges: Edges,
  groupSeries?: boolean,
};

const monthYear = (date) => moment(date).format('MMM YYYY');

const toPost = ({ node }) => ({
  slug: node.fields.slug,
  categorySlug: node.fields.categorySlug,
  title: node.frontmatter.title,
  date: node.frontmatter.date,
  description: node.frontmatter.description,
  category: node.frontmatter.category,
  timeToRead: node.timeToRead,
});

const range = (start, end) => {
  const a = moment(start);
  const b = moment(end);
  if (a.isSame(b, 'month')) return a.format('MMM YYYY');
  return a.isSame(b, 'year') ? `${a.format('MMM')} – ${b.format('MMM YYYY')}` : `${a.format('MMM YYYY')} – ${b.format('MMM YYYY')}`;
};

const ArticleList = ({ edges, groupSeries: shouldGroup = false }: Props) => {
  const posts = edges.map(toPost);
  const units = shouldGroup ? groupSeries(posts) : posts.map((post) => ({ type: 'post', post }));

  return (
    <ol className={styles.list}>
      {units.map((unit) =>
        unit.type === 'series' ? (
          <Reveal as="li" key={unit.key} className={styles.item}>
            <p className={styles.meta}>
              <span className={styles.series}>
                {copy.articles.seriesLabel} · {unit.parts.length} parts
              </span>
              <span>{range(unit.startDate, unit.endDate)}</span>
              {unit.timeToRead > 0 && <span>{unit.timeToRead} min total</span>}
            </p>
            <h2 className={styles.title}>
              <Link to={unit.first.slug}>{unit.title}</Link>
            </h2>
            {unit.first.description && <p className={styles.desc}>{unit.first.description}</p>}
            <details className={styles.parts}>
              <summary>All {unit.parts.length} parts</summary>
              <ol>
                {unit.parts.map((part) => (
                  <li key={part.slug}>
                    <Link to={part.slug}>
                      <span className={styles.partNo}>Part {part.part}</span>
                      {part.description ? ` · ${part.description.split('. ')[0].replace(/\.$/, '')}` : ''}
                    </Link>
                  </li>
                ))}
              </ol>
            </details>
          </Reveal>
        ) : (
          <Reveal as="li" key={unit.post.slug} className={styles.item}>
            <p className={styles.meta}>
              <time dateTime={moment(unit.post.date).format('YYYY-MM-DD')}>{monthYear(unit.post.date)}</time>
              {unit.post.timeToRead > 0 && <span>{unit.post.timeToRead} min read</span>}
              {unit.post.category && unit.post.categorySlug && (
                <Link className={styles.category} to={unit.post.categorySlug}>
                  {unit.post.category}
                </Link>
              )}
            </p>
            <h2 className={styles.title}>
              <Link to={unit.post.slug}>{unit.post.title}</Link>
            </h2>
            {unit.post.description && <p className={styles.desc}>{unit.post.description}</p>}
          </Reveal>
        )
      )}
    </ol>
  );
};

export default ArticleList;
