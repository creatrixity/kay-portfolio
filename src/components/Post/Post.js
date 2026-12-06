// @flow strict
import React from 'react';
import moment from 'moment';
import { Link } from 'gatsby';
import cx from 'classnames';
import Comments from './Comments';
import Factlet from '../Site/Factlet';
import { useSiteMetadata } from '../../hooks';
import { getIcon, getContactHref } from '../../utils';
import Icon from '../Icon/Icon';
import copy from '../../data/copy';
import styles from './Post.module.scss';
import type { Node } from '../../types';

type NavLinkT = { slug: string, title: string, label: ?string };
type Nav = {
  newer: ?NavLinkT,
  older: ?NavLinkT,
  series: ?{ title: string, current: number, parts: Array<{ slug: string, title: string, part: number }> },
};

type Props = {
  post: Node,
  nav?: Nav,
};

const TOC_MIN_HEADINGS = 5;

const SeriesBox = ({ series }) => (
  <nav className={styles.series} aria-label="Series">
    <p className={styles.seriesLabel}>
      {copy.articles.seriesLabel} · Part {series.current} of {series.parts.length}
    </p>
    <p className={styles.seriesTitle}>{series.title}</p>
    <ol className={styles.seriesParts}>
      {series.parts.map((part) => (
        <li key={part.slug} className={cx({ [styles.seriesCurrent]: part.part === series.current })}>
          {part.part === series.current ? (
            <span aria-current="page">Part {part.part}</span>
          ) : (
            <Link to={part.slug}>Part {part.part}</Link>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

const SeriesSteps = ({ series }) => {
  const idx = series.parts.findIndex((p) => p.part === series.current);
  const prev = series.parts[idx - 1];
  const next = series.parts[idx + 1];
  if (!prev && !next) return null;
  return (
    <nav className={styles.steps} aria-label="Series parts">
      {prev ? (
        <Link className={styles.step} to={prev.slug} rel="prev">
          <span className={styles.stepLabel}>← Part {prev.part}</span>
          <span className={styles.stepTitle}>Previous part</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link className={cx(styles.step, styles.stepNext)} to={next.slug} rel="next">
          <span className={styles.stepLabel}>Part {next.part} →</span>
          <span className={styles.stepTitle}>Next part</span>
        </Link>
      )}
    </nav>
  );
};

const Toc = ({ html, inline }) => (
  <nav className={cx(styles.toc, inline ? styles.tocInline : styles.tocRail)} aria-label={copy.articles.toc}>
    {inline ? (
      <details>
        <summary>{copy.articles.toc}</summary>
        <div className={styles.tocBody} dangerouslySetInnerHTML={{ __html: html }} />
      </details>
    ) : (
      <>
        <p className={styles.tocTitle}>{copy.articles.toc}</p>
        <div className={styles.tocBody} dangerouslySetInnerHTML={{ __html: html }} />
      </>
    )}
  </nav>
);

const AuthorBox = () => {
  const { author } = useSiteMetadata();
  return (
    <aside className={styles.author} aria-label="About the author">
      <span className={styles.authorMark} aria-hidden="true">
        <Icon name="" icon={getIcon('logo')} className={styles.authorSvg} width="40" height="22" />
      </span>
      <div>
        <p className={styles.authorName}>Written by Caleb Mathew</p>
        <p className={styles.authorBio}>{author.bio}</p>
        <p className={styles.authorLinks}>
          <Link to="/#about">More about me</Link>
          <a href={getContactHref('linkedin', author.contacts.linkedin)} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a href={getContactHref('github', author.contacts.github)} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </p>
      </div>
    </aside>
  );
};

const ArticleNav = ({ newer, older }) =>
  newer || older ? (
    <nav className={styles.articleNav} aria-label="More articles">
      {older ? (
        <Link className={styles.articleNavLink} to={older.slug}>
          <span className={styles.stepLabel}>← Older{older.label ? ` · ${older.label}` : ''}</span>
          <span className={styles.articleNavTitle}>{older.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {newer && (
        <Link className={cx(styles.articleNavLink, styles.stepNext)} to={newer.slug}>
          <span className={styles.stepLabel}>Newer{newer.label ? ` · ${newer.label}` : ''} →</span>
          <span className={styles.articleNavTitle}>{newer.title}</span>
        </Link>
      )}
    </nav>
  ) : null;

const Post = ({ post, nav }: Props) => {
  const { html, timeToRead, tableOfContents, headings = [] } = post;
  const { tagSlugs, slug, categorySlug } = post.fields;
  const { tags, title, date, category } = post.frontmatter;
  const showToc = !!tableOfContents && headings.filter((h) => h.depth <= 3).length >= TOC_MIN_HEADINGS;
  const series = nav && nav.series;

  return (
    <article className={cx('container', styles.post, { [styles.withRail]: showToc })}>
      <div className={styles.main}>
        <Link className={styles.back} to="/articles">
          ← {copy.articles.back}
        </Link>

        <header className={styles.header}>
          <p className={styles.meta}>
            {category && categorySlug && <Link to={categorySlug}>{category}</Link>}
            <time dateTime={moment(date).format('YYYY-MM-DD')}>{moment(date).format('MMM YYYY')}</time>
            {timeToRead > 0 && <span>{timeToRead} min read</span>}
          </p>
          <h1 className={styles.title}>{title}</h1>
        </header>

        {series && <SeriesBox series={series} />}
        {showToc && <Toc html={tableOfContents} inline />}

        <div className={styles.content} dangerouslySetInnerHTML={{ __html: html }} />

        {series && <SeriesSteps series={series} />}

        {tags && tagSlugs && (
          <ul className={styles.tags} aria-label="Tags">
            {tags.map((tag, i) => (
              <li key={tag}>
                <Link to={tagSlugs[i]}>#{tag}</Link>
              </li>
            ))}
          </ul>
        )}

        <hr className="dinkus" aria-hidden="true" />
        <Factlet />
        <AuthorBox />
        {nav && <ArticleNav newer={nav.newer} older={nav.older} />}

        <div className={styles.comments}>
          <Comments postSlug={slug} postTitle={title} />
        </div>
      </div>

      {showToc && (
        <div className={styles.rail}>
          <Toc html={tableOfContents} />
        </div>
      )}
    </article>
  );
};

export default Post;
