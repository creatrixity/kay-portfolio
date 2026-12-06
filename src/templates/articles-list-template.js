// @flow strict
import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/Layout';
import ArticleList from '../components/Articles/ArticleList';
import copy from '../data/copy';
import Page from '../components/Page';
import { useArticlesList, useSiteMetadata } from '../hooks';
import type { PageContext, AllMarkdownRemark } from '../types';

type Props = {
  data: AllMarkdownRemark,
  pageContext: PageContext,
};

const ArticleTemplate = ({ pageContext }: Props) => {
  const { title: siteTitle, subtitle: siteSubtitle } = useSiteMetadata();
  const data = useArticlesList();

  const { currentPage } = pageContext;

  const { edges } = data;
  const pageTitle = currentPage > 0 ? `Articles - Page ${currentPage} - ${siteTitle}` : `Articles - ${siteTitle}`;

  return (
    <Layout title={pageTitle} description="Articles by Caleb Mathew on React, Node.js and building for the web.">
      <Page mark="§ Writing" title={copy.articles.title} intro={copy.articles.intro}>
        <ArticleList edges={edges} groupSeries />
      </Page>
    </Layout>
  );
};

// export const query = graphql`
//   query ArticleTemplate($postsLimit: Int!, $postsOffset: Int!) {
//     allMarkdownRemark(
//       limit: $postsLimit
//       skip: $postsOffset
//       filter: { frontmatter: { template: { eq: "post" }, draft: { ne: true } } }
//       sort: { order: DESC, fields: [frontmatter___date] }
//     ) {
//       edges {
//         node {
//           fields {
//             slug
//             categorySlug
//           }
//           frontmatter {
//             title
//             date
//             category
//             description
//           }
//         }
//       }
//     }
//   }
// `;

export default ArticleTemplate;
