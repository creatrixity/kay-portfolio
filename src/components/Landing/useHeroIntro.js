// @flow strict
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const SEEN_KEY = 'kay-hero-intro-seen';
const SKIP_EVENTS = ['keydown', 'pointerdown', 'wheel', 'touchstart'];

export type IntroState = {
  active: boolean, // the sequence is running (otherwise everything is shown)
  versal: boolean,
  words: number, // line 1: words impressed so far
  chars2: number, // line 2: characters typed by the teleprinter
  chars3: number, // line 3: characters typed with the web cursor
  note1: boolean,
  note2: boolean,
};

const SHOWN: IntroState = { active: false, versal: true, words: Infinity, chars2: Infinity, chars3: Infinity, note1: true, note2: true };

/**
 * The hero's opening, a story of transition told in about eight seconds:
 * light rises → the initial inks in → line 1 is pressed word by word (letterpress) → note 1 →
 * line 2 runs out letter by letter at an even pace (teleprinter) → note 2 →
 * line 3 types with a blinking web cursor → navigation, intro and link fade in.
 * Plays once per browser session; any key, click, tap or scroll skips to the end.
 */
const useHeroIntro = (wordCount: number, line2Length: number, line3Length: number): IntroState => {
  const [state, setState] = useState(SHOWN);
  const timers = useRef([]);

  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('hero-intro')) return undefined;

    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    const finish = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      SKIP_EVENTS.forEach((ev) => window.removeEventListener(ev, finish));
      try {
        window.sessionStorage.setItem(SEEN_KEY, '1');
      } catch (e) {
        // storage can be unavailable; the sequence simply plays again next time
      }
      root.classList.remove('hero-intro', 'hero-intro-live');
      setState(SHOWN);
    };

    // Take over from the pre-paint CSS: render the hidden starting state, then mark the page live.
    setState({ active: true, versal: false, words: 0, chars2: 0, chars3: 0, note1: false, note2: false });
    root.classList.add('hero-intro-live');
    SKIP_EVENTS.forEach((ev) => window.addEventListener(ev, finish, { passive: true }));

    const set = (patch) => setState((prev) => (prev.active ? { ...prev, ...patch } : prev));

    // Let the light rise first (the CSS dawn runs from first paint).
    let t = Math.max(250, 1150 - Math.round(performance.now()));
    at(t, () => set({ versal: true }));

    t += 950;
    for (let w = 1; w <= wordCount; w += 1) at(t + (w - 1) * 240, () => set({ words: w }));
    t += (wordCount - 1) * 240 + 600;
    at(t, () => set({ note1: true }));

    t += 380;
    for (let c = 1; c <= line2Length; c += 1) at(t + c * 40, () => set({ chars2: c }));
    t += line2Length * 40 + 320;
    at(t, () => set({ note2: true }));

    t += 420;
    let typed = t;
    for (let c = 1; c <= line3Length; c += 1) {
      typed += 48 + Math.round(Math.random() * 34); // a person typing, not a machine
      at(typed, () => set({ chars3: c }));
    }
    at(typed + 550, finish);

    return () => {
      timers.current.forEach(clearTimeout);
      SKIP_EVENTS.forEach((ev) => window.removeEventListener(ev, finish));
    };
  }, [wordCount, line2Length, line3Length]);

  return state;
};

export default useHeroIntro;
