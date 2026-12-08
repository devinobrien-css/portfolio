import { enterStep } from './motion';

interface RuleProps {
  /** Draw in from the left at this entrance step; omit for a static rule. */
  step?: number;
  position: 'top' | 'bottom';
  /** Section divider: a step darker than the rules between rows. */
  strong?: boolean;
}

/**
 * The site's hairline, as an element so it can draw in on load. The parent
 * needs `relative`.
 */
export const Rule = ({ step, position, strong }: RuleProps) => (
  <span
    aria-hidden
    style={step === undefined ? undefined : enterStep(step)}
    className={`absolute inset-x-0 h-px ${strong ? 'bg-hair' : 'bg-rule'} ${
      position === 'top' ? 'top-0' : 'bottom-0'
    } ${step === undefined ? '' : 'rule-draw'}`}
  />
);
