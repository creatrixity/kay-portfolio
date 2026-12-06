// @flow strict
import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/Layout';
import Post from '../components/Post';
import { useSiteMetadata } from '../hooks';
import type { MarkdownRemark } from '../types';
import { articleGraph } from '../components/Layout/seo';

type Props = {
  data: {
    markdownRemark: MarkdownRemark
  },
  pageContext: { nav?: Object }
};

const PostTemplate = ({ data, pageContext = {} }: Props) => {
  const { title: siteTitle, subtitle: siteSubtitle } = useSiteMetadata();
  const { frontmatter } = data.markdownRemark;
  const { title: postTitle, description: postDescription, socialImage, date, tags } = frontmatter;
  const metaDescription = postDescription !== null ? postDescription : siteSubtitle;

  return (
    <Layout
      title={`${postTitle} - ${siteTitle}`}
      description={metaDescription}
      socialImage={socialImage}
      type="article"
      publishedTime={date}
      jsonLd={articleGraph({
        title: postTitle,
        description: postDescription,
        path: data.markdownRemark.fields.slug,
        date,
        image: socialImage || '/og-image.png',
        tags,
      })}
    >
      <Post post={data.markdownRemark} nav={pageContext.nav} />
    </Layout>
  );
};

export const query = graphql`
  query PostBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      id
      html
      timeToRead
      tableOfContents(maxDepth: 3)
      headings {
        depth
      }
      fields {
        slug
        tagSlugs
        categorySlug
      }
      frontmatter {
        category
        date
        description
        tags
        title
        socialImage
      }
    }
  }
`;

export default PostTemplate;
