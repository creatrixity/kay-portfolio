// @flow strict
import React, { useEffect } from 'react';
import Helmet from 'react-helmet';
import { useLocation } from '@reach/router';
import type { Node as ReactNode } from 'react';
import siteConfig from '../../../config';
import Header from '../Site/Header';
import Footer from '../Site/Footer';
import Konami from '../Site/Konami';
import { absoluteUrl, canonicalPath } from './seo';
import styles from './Layout.module.scss';

type Props = {
  children: ReactNode,
  title: string,
  description?: string,
  socialImage?: string,
  headerVariant?: 'paper' | 'overlay',
  type?: 'website' | 'article' | 'profile',
  noindex?: boolean,
  publishedTime?: string,
  jsonLd?: Object,
};

const Layout = ({
  children,
  title,
  description,
  socialImage,
  headerVariant = 'paper',
  type = 'website',
  noindex = false,
  publishedTime,
  jsonLd,
}: Props) => {
  const { seo } = siteConfig;
  let pathname = '/';
  try {
    pathname = useLocation().pathname; // eslint-disable-line react-hooks/rules-of-hooks
  } catch (e) {
    // rendered outside a router (unit tests)
  }
  const canonical = absoluteUrl(canonicalPath(pathname));
  const image = absoluteUrl(socialImage || seo.image);
  const isBrandImage = !socialImage || socialImage === seo.image;
  const metaDescription = description || siteConfig.subtitle;

  // Enable scroll reveals only after hydration, so server-rendered content is never hidden.
  useEffect(() => {
    document.documentElement.classList.add('reveal-ready');
  }, []);

  return (
    <div className={styles.layout}>
      <Helmet>
        <html lang="en" />
        <title>{title}</title>
        <meta name="description" content={metaDescription} />
        <meta name="author" content="Caleb Mathew" />
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#1b140e" />
        {noindex && <meta name="robots" content="noindex, follow" />}
        <link rel="canonical" href={canonical} />
        <link rel="alternate" type="application/rss+xml" title="Caleb Mathew · Articles" href="/rss.xml" />

        <meta property="og:site_name" content="Caleb Mathew" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content={type} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={image} />
        {isBrandImage && <meta property="og:image:width" content="1200" />}
        {isBrandImage && <meta property="og:image:height" content="630" />}
        <meta property="og:image:alt" content={isBrandImage ? 'Caleb Mathew, senior full-stack engineer in Berlin' : title} />
        {type === 'profile' && <meta property="profile:first_name" content="Caleb" />}
        {type === 'profile' && <meta property="profile:last_name" content="Mathew" />}
        {type === 'article' && publishedTime && <meta property="article:published_time" content={publishedTime} />}
        {type === 'article' && <meta property="article:author" content={absoluteUrl('/')} />}

        <meta name="twitter:card" content={isBrandImage ? 'summary_large_image' : 'summary'} />
        <meta name="twitter:site" content={seo.twitter} />
        <meta name="twitter:creator" content={seo.twitter} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={image} />

        {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
      </Helmet>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <Header variant={headerVariant} />
      <main id="main" className={styles.main}>
        {children}
      </main>
      <Footer />
      <Konami />
    </div>
  );
};

export default Layout;
