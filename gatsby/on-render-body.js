'use strict';

const React = require('react');
const siteConfig = require('../config.js');

// eslint-disable-next-line import/no-webpack-loader-syntax, import/no-unresolved
const katexStylesheet = require('!css-loader!../static/css/katex/katex.min.css');

const onRenderBody = ({ setHeadComponents, setPreBodyComponents }) => {
  const { useKatex } = siteConfig;

  // Before first paint: start the hero's opening sequence (dim, then reveal in order) on the
  // home page, once per browser session, unless the visitor prefers reduced motion.
  // CSS reveals everything by itself after ~9.5s if JavaScript never runs.
  setPreBodyComponents([
    React.createElement('script', {
      key: 'hero-intro',
      dangerouslySetInnerHTML: {
        __html:
          "try{var m=window.matchMedia('(prefers-reduced-motion: reduce)').matches,s=false;try{s=sessionStorage.getItem('kay-hero-intro-seen')==='1'}catch(e){}if(!m&&!s&&location.pathname==='/'){document.documentElement.classList.add('hero-intro')}}catch(e){}",
      },
    }),
  ]);

  if (useKatex) {
    setHeadComponents([
      React.createElement('style', {
        key: 'katex-inline-stylesheet',
        dangerouslySetInnerHTML: { __html: katexStylesheet.toString() }
      })
    ]);
  }
};

module.exports = onRenderBody;
