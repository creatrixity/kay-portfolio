// @flow strict
// Site microcopy in one place, so it can be reviewed and edited without touching components.
// Status: DRAFT, pending Caleb's approval (copy sheet, Dec 2026).

const copy = {
  hero: {
    thesis: ['The printing press made knowledge copyable.', 'The web made it reachable.', 'I build for the web.'],
    lead: 'I’m Caleb,',
    positioning: 'a senior full-stack engineer in Berlin, building AI product features with React, TypeScript, Node.js and Go.',
    cta: 'See my work',
    // Margin notes, keyed to the first two thesis lines.
    notes: [
      { title: 'The press', detail: 'Mainz, c. 1450' },
      { title: 'The web', detail: 'CERN, 1989' },
    ],
  },
  factlet: {
    label: 'Something new',
  },
  articles: {
    title: 'Articles',
    intro: 'Notes on React, Node.js and building for the web.',
    seriesLabel: 'Series',
    back: 'Back to articles',
    toc: 'On this page',
  },
  contact: {
    title: 'Let’s talk.',
    body: 'Got a question, a role or an idea? Send me a note. I usually reply within a day.',
    cta: 'Write to me',
  },
  footer: {
    colophon: 'Set in EB Garamond & Gill Sans · Made in Berlin',
  },
  notFound: {
    label: 'Erratum',
    title: 'This page was never set in type.',
    body: 'The leaf you were looking for is missing from this edition. Perhaps it was never printed, or it was bound into another volume.',
    note: 'Compositor’s note:',
  },
  konami: {
    on: 'Cheat unlocked: 65k colours.',
    off: 'Back to full colour.',
  },
};

export default copy;
