// @flow strict
import React, { useEffect, useRef, useState, useCallback } from 'react';
import cx from 'classnames';
import factlets from '../../data/factlets';
import copy from '../../data/copy';
import styles from './Factlet.module.scss';

type Props = {
  className?: string,
};

const FADE_MS = 450;
// Long enough to read the fact comfortably: a base dwell plus time per character.
const dwellFor = (text) => Math.min(16000, 5500 + text.length * 55);

const shuffle = (count) => {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

// A random piece of knowledge in an oval mirror framed in oak bark. It moves on to the next fact by itself;
// it holds still while hovered, focused, off screen or paused.
const Factlet = ({ className }: Props) => {
  const queue = useRef([]);
  const root = useRef();
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [held, setHeld] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  const pick = useCallback(() => {
    if (queue.current.length === 0) queue.current = shuffle(factlets.length);
    return queue.current.shift();
  }, []);

  // First fact is random per visit (the server renders the first one in the list).
  useEffect(() => {
    setIndex(pick());
  }, [pick]);

  // Only rotate while the mirror is on screen and the tab is visible.
  useEffect(() => {
    const node = root.current;
    if (!node || !window.IntersectionObserver) return undefined;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
    io.observe(node);
    const onVisibility = () => setOnScreen(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const running = !held && !paused && onScreen;
  const fact = factlets[index];

  useEffect(() => {
    if (!running) return undefined;
    let swap;
    const out = setTimeout(() => {
      setLeaving(true);
      swap = setTimeout(() => {
        setIndex(pick());
        setTurn((t) => t + 1);
        setLeaving(false);
      }, FADE_MS);
    }, dwellFor(fact.text));
    return () => {
      clearTimeout(out);
      clearTimeout(swap);
    };
  }, [running, fact, turn, pick]);

  return (
    <figure
      ref={root}
      className={cx(styles.mirror, className)}
      aria-roledescription="rotating fact"
      aria-label="Something new"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <span className={styles.crest}>{copy.factlet.label}</span>

      <div className={styles.glass}>
        <span key={turn} className={styles.sheen} aria-hidden="true" />
        <div className={cx(styles.content, { [styles.leaving]: leaving })} key={`c-${turn}`}>
          <blockquote className={styles.text}>
            <span className={styles.pilcrow} aria-hidden="true">
              ¶
            </span>
            {fact.text}
          </blockquote>
          <figcaption className={styles.caption}>
            <a className={styles.source} href={fact.source} target="_blank" rel="noopener noreferrer">
              {fact.sourceLabel}
              <span aria-hidden="true"> ↗</span>
            </a>
            <span className={styles.tag}>{fact.tag}</span>
          </figcaption>
        </div>
      </div>

      <button
        type="button"
        className={styles.pause}
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume rotating facts' : 'Pause rotating facts'}
      >
        {paused ? '▸' : '❙❙'}
      </button>
    </figure>
  );
};

export default Factlet;
