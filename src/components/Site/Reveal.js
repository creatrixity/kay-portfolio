// @flow strict
import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import cx from 'classnames';
import { useIntersectionObserver } from '../../hooks';

type Props = {
  as?: string,
  className?: string,
  children: React.Node,
};

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Fades content in once as it scrolls into view. Nothing is hidden before the page has hydrated
// (see Layout: html.reveal-ready), and anything already on screen at that point stays visible.
const Reveal = ({ as: Tag = 'div', className, children, ...rest }: Props) => {
  const ref = useRef();
  const [onScreenAtStart, setOnScreenAtStart] = useState(false);
  const entry = useIntersectionObserver(ref, { threshold: 0.1, freezeOnceVisible: true });

  useIsoLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (!window.IntersectionObserver || (rect.top < window.innerHeight && rect.bottom > 0)) {
      setOnScreenAtStart(true);
    }
  }, []);

  const visible = onScreenAtStart || !!entry?.isIntersecting;

  return (
    <Tag ref={ref} data-reveal="" className={cx(className, { 'is-visible': visible })} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
