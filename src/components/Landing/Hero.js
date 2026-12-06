// @flow strict
import React from 'react';
import cx from 'classnames';
import copy from '../../data/copy';
import useHeroIntro from './useHeroIntro';
import styles from './Hero.module.scss';

const THESIS = copy.hero.thesis;
const INITIAL = THESIS[0].charAt(0);
const LINE1_WORDS = THESIS[0].slice(1).split(' ');
const LINE2 = THESIS[1];
const LINE3 = THESIS[2];

// Typed text keeps the untyped remainder invisible, so the layout never shifts.
const Typed = ({ text, count, cursor }) => {
  const typed = Math.min(text.length, count);
  return (
    <>
      {text.slice(0, typed)}
      {typed < text.length && cursor}
      {typed < text.length && <span className={styles.ghost}>{text.slice(typed)}</span>}
    </>
  );
};

// A rubricated folio whose headline tells a story of transition: pressed, then teleprinted,
// then typed on the web. See useHeroIntro for the sequence.
const Hero = () => {
  const { lead, positioning, cta, notes } = copy.hero;
  const intro = useHeroIntro(LINE1_WORDS.length, LINE2.length, LINE3.length);
  const { active } = intro;
  const line1Done = intro.words >= LINE1_WORDS.length;
  const line2Done = intro.chars2 >= LINE2.length;
  const line3Done = intro.chars3 >= LINE3.length;
  const noteShown = [intro.note1, intro.note2];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <span
          className={cx(styles.versal, { [styles.pending]: !intro.versal, [styles.inked]: active && intro.versal })}
          aria-hidden="true"
          data-intro=""
        >
          {INITIAL}
        </span>

        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.thesis}>
            <span className="visually-hidden">{THESIS.join(' ')}</span>
            <span aria-hidden="true" data-intro="">
              <span className={styles.line}>
                {LINE1_WORDS.map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    {idx > 0 && ' '}
                    <span
                      className={cx(styles.word, {
                        [styles.pending]: idx >= intro.words,
                        [styles.impressed]: active && idx < intro.words,
                      })}
                    >
                      {word}
                    </span>
                  </React.Fragment>
                ))}
                <a className={cx(styles.ref, { [styles.pending]: !intro.note1 })} href="#note-1" tabIndex={-1}>
                  1
                </a>
              </span>
              <span className={styles.line}>
                <span className={cx({ [styles.pending]: active && intro.chars2 === 0 && line1Done === false })}>
                  <Typed
                    text={LINE2}
                    count={intro.chars2}
                    cursor={intro.chars2 > 0 || line1Done ? <span className={styles.blockCursor} /> : null}
                  />
                </span>
                <a className={cx(styles.ref, { [styles.pending]: !intro.note2 })} href="#note-2" tabIndex={-1}>
                  2
                </a>
              </span>
              <span className={cx(styles.line, styles.punch, { [styles.punchDone]: line3Done })}>
                <Typed
                  text={LINE3}
                  count={intro.chars3}
                  cursor={line2Done && intro.note2 ? <span className={styles.webCursor} /> : null}
                />
              </span>
            </span>
          </h1>
        </div>

        <ol className={styles.notes} aria-label="Notes" data-intro="">
          {notes.map((note, idx) => (
            <li
              key={note.title}
              id={`note-${idx + 1}`}
              className={cx({ [styles.pending]: !noteShown[idx], [styles.appear]: active && noteShown[idx] })}
            >
              <span className={styles.noteNo}>{idx + 1}</span>
              {note.title}
              <span className={styles.noteDetail}>{note.detail}</span>
            </li>
          ))}
        </ol>

        <p className={styles.lead} data-intro-fade="2">
          <span className={styles.smallCaps}>{lead}</span> {positioning}
        </p>

        <a className={styles.cta} href="#experience" data-intro-fade="3">
          <span className={styles.fist} aria-hidden="true">
            ☞
          </span>
          <span className={styles.ctaText}>{cta}</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
