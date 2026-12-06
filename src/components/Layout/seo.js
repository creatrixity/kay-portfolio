// @flow strict
// Structured data (schema.org JSON-LD) helpers. Facts here must match the achievement bank.
import siteConfig from '../../../config';

const { url, author, seo } = siteConfig;

export const absoluteUrl = (path: ?string) => {
  const p = path || '/';
  return p.startsWith('http') ? p : `${url}${p}`;
};

export const canonicalPath = (pathname: string) => {
  const clean = (pathname || '/').split(/[?#]/)[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
};

const sameAs = [
  `https://www.linkedin.com/in/${author.contacts.linkedin}`,
  `https://github.com/${author.contacts.github}`,
  `https://twitter.com/${author.contacts.twitter.replace('@', '')}`,
];

export const PERSON_ID = `${url}/#person`;

export const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Caleb Mathew',
  alternateName: seo.alternateNames,
  url: `${url}/`,
  image: absoluteUrl(seo.image),
  email: `mailto:${author.contacts.email}`,
  jobTitle: seo.jobTitle,
  description: siteConfig.subtitle,
  worksFor: { '@type': 'Organization', name: seo.worksFor.name, url: seo.worksFor.url },
  address: { '@type': 'PostalAddress', addressLocality: seo.locality, addressCountry: seo.country },
  knowsAbout: seo.knowsAbout,
  sameAs,
});

export const homeGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      url: `${url}/`,
      name: 'Caleb Mathew',
      alternateName: seo.alternateNames,
      author: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${url}/#profile`,
      url: `${url}/`,
      name: seo.homeTitle,
      mainEntity: { '@id': PERSON_ID },
    },
    person(),
  ],
});

type ArticleInput = { title: string, description: ?string, path: string, date: string, image: string, tags?: ?Array<string> };

export const articleGraph = ({ title, description, path, date, image, tags }: ArticleInput) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description: description || undefined,
  url: absoluteUrl(path),
  mainEntityOfPage: absoluteUrl(path),
  datePublished: date,
  image: absoluteUrl(image),
  keywords: tags && tags.length ? tags.join(', ') : undefined,
  author: { '@type': 'Person', '@id': PERSON_ID, name: 'Caleb Mathew', url: `${url}/` },
  publisher: { '@type': 'Person', '@id': PERSON_ID, name: 'Caleb Mathew' },
});
