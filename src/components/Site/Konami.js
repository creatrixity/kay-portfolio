// @flow strict
import React, { useEffect, useRef, useState } from 'react';
import copy from '../../data/copy';
import styles from './Konami.module.scss';

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];
const STORAGE_KEY = 'kay-pixel-mode';

const setMode = (on) => {
  const root = document.documentElement;
  if (on) root.setAttribute('data-mode', 'pixel');
  else root.removeAttribute('data-mode');
  try {
    if (on) window.sessionStorage.setItem(STORAGE_KEY, '1');
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // storage can be unavailable; the mode still works for this page
  }
};

// ↑↑↓↓←→←→BA toggles a "65k colour" palette across the site.
const Konami = () => {
  const position = useRef(0);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === '1') setMode(true);
    } catch (e) {
      // ignore
    }

    // eslint-disable-next-line no-console
    console.log(
      '%c¶ Psst. %c↑ ↑ ↓ ↓ ← → ← → B A',
      'color:#d2452b;font-weight:bold;font-size:14px',
      'font-family:monospace;font-size:14px'
    );

    const onKey = (event) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      // Enter/Space activate the on-screen cheat keys; don't let them break the sequence.
      if (key === 'Enter' || key === ' ') return;
      if (key === SEQUENCE[position.current]) {
        position.current += 1;
        if (position.current === SEQUENCE.length) {
          position.current = 0;
          const on = document.documentElement.getAttribute('data-mode') !== 'pixel';
          setMode(on);
          setToast(on ? copy.konami.on : copy.konami.off);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setToast(null), 3200);
        }
      } else {
        position.current = key === SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
};

export default Konami;
