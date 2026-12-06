'use strict';

const path = require('path');
const _ = require('lodash');
const createCategoriesPages = require('./pagination/create-categories-pages.js');
const createTagsPages = require('./pagination/create-tags-pages.js');
const createPostsPages = require('./pagination/create-posts-pages.js');
const { groupSeries, seriesInfo, unitLink } = require('../src/utils/group-series.js');

const createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;

  // 404
  createPage({
    path: '/404',
    component: path.resolve('./src/templates/not-found-template.js'),
  });

  // Tags list
  createPage({
    path: '/tags',
    component: path.resolve('./src/templates/tags-list-template.js'),
  });

  // Categories list
  createPage({
    path: '/categories',
    component: path.resolve('./src/templates/categories-list-template.js'),
  });

  // Articles list
  createPage({
    path: '/articles',
    component: path.resolve('./src/templates/articles-list-template.js'),
  });

  // Posts and pages from markdown
  const result = await graphql(`
    {
      allMarkdownRemark(filter: { frontmatter: { draft: { ne: true } } }) {
        edges {
          node {
            frontmatter {
              template
              title
              date
            }
            fields {
              slug
            }
          }
        }
      }
    }
  `);

  const { edges } = result.data.allMarkdownRemark;

  // Series and previous/next navigation for posts. Series count as one unit in the article order.
  const posts = edges
    .filter((edge) => _.get(edge, 'node.frontmatter.template') === 'post')
    .map((edge) => ({
      slug: edge.node.fields.slug,
      title: edge.node.frontmatter.title,
      date: edge.node.frontmatter.date,
    }))
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  const units = groupSeries(posts);
  const postNav = {};
  units.forEach((unit, idx) => {
    const newer = idx > 0 ? unitLink(units[idx - 1]) : null;
    const older = idx < units.length - 1 ? unitLink(units[idx + 1]) : null;
    const members = unit.type === 'series' ? unit.parts : [unit.post];
    members.forEach((post) => {
      postNav[post.slug] = {
        newer,
        older,
        series:
          unit.type === 'series'
            ? {
              title: unit.title,
              current: seriesInfo(post.slug).part,
              parts: unit.parts.map((p) => ({ slug: p.slug, title: p.title, part: p.part })),
            }
            : null,
      };
    });
  });

  _.each(edges, (edge) => {
    if (_.get(edge, 'node.frontmatter.template') === 'page') {
      createPage({
        path: edge.node.fields.slug,
        component: path.resolve('./src/templates/page-template.js'),
        context: { slug: edge.node.fields.slug },
      });
    } else if (_.get(edge, 'node.frontmatter.template') === 'post') {
      createPage({
        path: edge.node.fields.slug,
        component: path.resolve('./src/templates/post-template.js'),
        context: { slug: edge.node.fields.slug, nav: postNav[edge.node.fields.slug] },
      });
    }
  });

  // Feeds
  await createTagsPages(graphql, actions);
  await createCategoriesPages(graphql, actions);
  await createPostsPages(graphql, actions);
};

module.exports = createPages;
