import { CSSProperties } from 'react';

/**
 * Position in the on-load entrance sequence. Pair with the `enter` class (or
 * a <Rule step>) and see `.enter` in index.css: each step starts 80ms after
 * the one before. Use it above the fold only; nothing animates on scroll.
 */
export const enterStep = (step: number): CSSProperties =>
  ({ '--enter': step }) as CSSProperties;
