// @flow strict
import React from 'react';
import cx from 'classnames';
import styles from './CheatKeys.module.scss';

const KEYS = [
  ['ArrowUp', '↑'],
  ['ArrowUp', '↑'],
  ['ArrowDown', '↓'],
  ['ArrowDown', '↓'],
  ['ArrowLeft', '←'],
  ['ArrowRight', '→'],
  ['ArrowLeft', '←'],
  ['ArrowRight', '→'],
  ['b', 'B'],
  ['a', 'A'],
];

type Props = {
  className?: string,
  label?: string,
};

// Each key replays a keypress, so the Konami listener works for taps as well as keyboards.
const CheatKeys = ({ className, label = 'Psst.' }: Props) => (
  <p className={cx(styles.cheat, className)}>
    <span className={styles.label}>{label}</span>
    <span className={styles.keys} role="group" aria-label="Cheat code: up up down down left right left right B A">
      {KEYS.map(([key, glyph], idx) => (
        <button
          // eslint-disable-next-line react/no-array-index-key
          key={idx}
          type="button"
          tabIndex={-1}
          className={styles.key}
          onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key }))}
        >
          {glyph}
        </button>
      ))}
    </span>
  </p>
);

export default CheatKeys;
