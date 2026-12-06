'use strict';

module.exports = {
  url: 'https://kaymathew.com',
  pathPrefix: '/',
  title: 'Caleb Mathew',
  subtitle:
    'Caleb (Kay) Mathew is a senior full-stack engineer in Berlin building AI product features with React, TypeScript, Node.js and Go.',
  seo: {
    homeTitle: 'Caleb Mathew · Senior Full-Stack Engineer in Berlin',
    alternateNames: ['Kay Mathew', 'Caleb Kay Mathew'],
    jobTitle: 'Software Engineer',
    worksFor: { name: 'Delivery Hero', url: 'https://www.deliveryhero.com' },
    locality: 'Berlin',
    country: 'DE',
    knowsAbout: ['React', 'TypeScript', 'Node.js', 'Go', 'AI product features', 'Kubernetes', 'Terraform', 'CI/CD', 'Micro-frontends'],
    twitter: '@creatrixity',
    image: '/og-image.png',
  },
  copyright: `© ${new Date().getFullYear()} Caleb Mathew. All rights reserved.`,
  disqusShortname: '',
  postsPerPage: 4,
  googleAnalyticsId: 'UA-73379983-2',
  useKatex: false,
  skills: [
    {
      label: 'TypeScript',
      slug: 'typescript',
      title: "What's life without safety?",
      description:
        'If JavaScript is a raging bull then TypeScript is its Matador. I use it across React frontends and Node.js services, and I lean on types as contracts between teams, like the Redux slices I defined as the shared-state contracts of micro-frontend plugins.',
    },
    {
      label: 'React',
      slug: 'react',
      title: 'The Super Renderer.',
      description:
        'My home turf. I build vendor-facing product features as React micro-frontends on Webpack Module Federation, and I have moved onboarding flows off legacy Angular and AngularJS clients onto React while production kept running.',
    },
    {
      label: 'AI features',
      slug: 'ai',
      title: 'Putting models to work for users.',
      description:
        "I build the product side of AI: the frontend of a vendor-facing AI business assistant that renders streamed responses, an embeddable AI summary component, and a Claude skill that migrated and translated product copy. I also use agentic coding workflows to ship.",
    },
    {
      label: 'Node.js',
      slug: 'nodejs',
      title: 'The V6 engine.',
      description:
        'I have built Node.js backends with Express and AdonisJS, from backend-for-frontend endpoints for a reconciliation tool to a distributed notification system with at-least-once delivery.',
    },
    {
      label: 'Go',
      slug: 'go',
      title: 'Small, fast, boring in the best way.',
      description:
        'When a feature needs a backend, I cross over. I built the Go endpoint that streams an AI assistant’s conversation history from Redis over Server-Sent Events.',
    },
    {
      label: 'Kubernetes',
      slug: 'kubernetes',
      title: 'Containers, tamed.',
      description:
        'CKAD, The Linux Foundation, 2022. I have monitored pods, services and deployments on a managed Kubernetes cluster in ArgoCD, provisioned resources with Helm charts, and automated infrastructure setup with AWS CDK.',
    },
    {
      label: 'Terraform & CI/CD',
      slug: 'terraform',
      title: 'Infrastructure you can review.',
      description:
        'I define delivery pipelines as code: CI/CD in Terraform with Drone CI and Spinnaker, and a migration of CI/CD from GitLab to GitHub Actions.',
    },
  ],
  stints: [
    {
      label: 'Delivery Hero',
      slug: 'deliveryhero',
      designation: 'Software Engineer',
      epoch: 'Feb 2023 – Present',
      highlights: [
        'Built the frontend of a vendor-facing AI business assistant (multi-brand theming, conversation history, feedback and regeneration, right-to-left layouts) and the Go endpoint that streams its conversation history from Redis over Server-Sent Events.',
        'Wrote the RFC for, and built, an embeddable AI summary component, now live in the order-history and payments plugins.',
        'Drove the move of the vendor portal’s Webpack Module Federation shell to a headless model so plugins render independently, and wrote its ADR.',
        'Led the frontend migration of plugins from Hive to Apollo GraphOS, advancing an org-wide goal of federating all endpoints through one supergraph.',
        'Rebuilt the self-activation and test-order flows as the squad’s sole frontend engineer, moving them from a legacy Angular client to a React micro-frontend; they are now live in new-vendor onboarding.',
        'Defined a settings plugin’s CI/CD in Terraform (Drone CI, Spinnaker) while moving it to Module Federation, and built a Claude skill that migrated and translated recommendation copy.',
      ],
    },
    {
      label: 'DotPay Africa',
      slug: 'dotpay',
      designation: 'DevOps Engineer (Contract)',
      epoch: 'Nov 2022 – Feb 2023',
      highlights: [
        'Monitored the health of pods, services and deployments on a managed Kubernetes cluster in ArgoCD, provisioned resources with Helm charts, and automated infrastructure setup with AWS CDK.',
        'Migrated CI/CD from GitLab to GitHub Actions.',
      ],
    },
    {
      label: 'Decagon',
      slug: 'decagon',
      designation: 'Student Mentor (Contract)',
      epoch: 'Jun 2022 – Aug 2022',
      highlights: ['Mentored early-career software engineers in cloud-native application practices.'],
    },
    {
      label: 'Paystack',
      slug: 'paystack',
      designation: 'Senior Software Engineer',
      epoch: 'Jan 2022 – Jun 2022',
      highlights: [
        'Migrated the business onboarding experience from a legacy AngularJS (1.x) app to React using the strangler pattern, so production kept running on AngularJS while new parts shipped incrementally on React.',
        'Split time between production maintenance of the legacy app and the migration work.',
      ],
    },
    {
      label: 'LogRocket',
      slug: 'logrocket',
      designation: 'Technical Author (Freelance)',
      epoch: 'Jul 2021 – Sep 2022',
      highlights: [
        'Wrote technical articles for the LogRocket Blog, including a guide to building multi-step wizards with Formik and React Query.',
      ],
    },
    {
      label: 'Kudi (now Nomba)',
      slug: 'kudi',
      designation: 'Senior Software Engineer',
      epoch: 'Jul 2020 – Dec 2021',
      highlights: [
        'Built a distributed notification system for SMS, email, mobile and point-of-sale clients with at-least-once delivery.',
        'Extended an end-of-day reconciliation tool for settling partner financial institutions, adding Node.js BFF endpoints and React (Chakra UI) views to filter transactions and settle individual institutions.',
        'Moved the main control dashboard from password login to Keycloak multi-factor SAML/OIDC authentication for PCI DSS compliance.',
        'Ran code reviews, wrote design documents and mentored junior engineers.',
      ],
    },
    {
      label: 'Crenet TechLabs',
      slug: 'crenettechlabs',
      designation: 'Senior Software Engineer',
      epoch: 'Sep 2019 – Jul 2020',
      highlights: [
        'Led a team of three engineers to build and ship a payments app.',
        'Led the on-premise deployment of a Node.js gamification app for a major bank’s internal staff and set up its LDAP Active Directory authentication.',
      ],
    },
    {
      label: 'Amplafy Media',
      slug: 'amplafymedia',
      designation: 'Full Stack Developer',
      epoch: 'Feb 2019 – Oct 2019',
      highlights: [
        'Built and deployed a concierge service with IVR, SMS and chatbot clients.',
        'Worked in a small team to build a marketing website and web platform for One Life Fully Lived, a US non-profit.',
      ],
    },
    {
      label: 'Rillysoft',
      slug: 'rillysoft',
      designation: 'Frontend Web Developer',
      epoch: 'Feb 2011 – Jan 2012',
      highlights: [
        'Built custom jQuery plugins for a cloud-based data-capture portal that processed 75K+ applications to Nigeria’s foremost military institution.',
        'Built a real-time data-capture app using AJAX long polling.',
      ],
    },
  ],
  menu: [
    { label: 'About', path: '/#about' },
    { label: 'Work', path: '/#experience' },
    { label: 'Articles', path: '/articles' },
    { label: 'Contact', path: '/#contact' },
  ],
  author: {
    name: 'Caleb "Kay" Mathew',
    photo: '/photo.jpg',
    resumeUrl: 'https://docs.google.com/document/d/1T861s71C4eXj0rjKwumr2G84uAog7m9f5CaQ1spF3EY/edit?usp=sharing',
    bio:
      // eslint-disable-next-line quotes
      `Hi there! I'm a senior full-stack engineer based in Berlin, Germany, obsessed with building better experiences for users one keystroke at a time.`,
    contacts: {
      email: 'kay@kaymathew.com',
      twitter: '@creatrixity',
      github: 'creatrixity',
      linkedin: 'kay-mathew',
    },
  },
};
