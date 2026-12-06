'use strict';

// Posts whose slug looks like "/articles/pt-3-some-series-name/" belong to a series.
const SERIES_SLUG = /\/pt-(\d+)-([^/]+?)\/?$/;
const SERIES_TITLE_PREFIX = /^pt\.?\s*\d+\s*[:.-]\s*/i;

const seriesInfo = (slug) => {
  const match = SERIES_SLUG.exec(slug || '');
  return match ? { part: Number(match[1]), key: match[2] } : null;
};

const seriesTitle = (title) => title.replace(SERIES_TITLE_PREFIX, '');

/**
 * Group posts (newest first) into "units": standalone posts, and one unit per series.
 * Each post: { slug, title, date, description, timeToRead, category, categorySlug }.
 */
const groupSeries = (posts) => {
  const units = [];
  const byKey = {};

  posts.forEach((post) => {
    const info = seriesInfo(post.slug);
    if (!info) {
      units.push({ type: 'post', post, date: post.date });
      return;
    }
    if (!byKey[info.key]) {
      byKey[info.key] = { type: 'series', key: info.key, title: seriesTitle(post.title), parts: [], date: post.date };
      units.push(byKey[info.key]);
    }
    byKey[info.key].parts.push({ ...post, part: info.part });
  });

  units.forEach((unit) => {
    if (unit.type === 'series') {
      unit.parts.sort((a, b) => a.part - b.part);
      unit.first = unit.parts[0];
      unit.startDate = unit.parts[0].date;
      unit.endDate = unit.parts[unit.parts.length - 1].date;
      unit.timeToRead = unit.parts.reduce((sum, p) => sum + (p.timeToRead || 0), 0);
    }
  });

  units.sort((a, b) => new Date(b.date) - new Date(a.date));
  return units;
};

const unitLink = (unit) =>
  unit.type === 'series'
    ? { slug: unit.first.slug, title: unit.title, label: 'Series' }
    : { slug: unit.post.slug, title: unit.post.title, label: null };

module.exports = { groupSeries, seriesInfo, seriesTitle, unitLink };
