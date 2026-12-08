import { ReactNode } from 'react';
import { Rule } from './Rule';
import { enterStep } from './motion';

interface SectionProps {
  id?: string;
  label: string;
  children: ReactNode;
  /** Entrance step if the section is above the fold on load; else omit. */
  enter?: number;
}

/**
 * Two-column row used down the whole site: a quiet label on the left, the
 * content on the right. Stacks on small screens.
 */
export const Section = ({ id, label, children, enter }: SectionProps) => {
  const animated = enter !== undefined;

  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-label` : undefined}
      className='relative grid scroll-mt-16 grid-cols-1 gap-y-5 pt-6 md:grid-cols-12 md:gap-x-8'
    >
      <Rule position='top' step={enter} strong />
      <h2
        id={id ? `${id}-label` : undefined}
        style={animated ? enterStep(enter + 1) : undefined}
        className={`text-meta uppercase tracking-[0.08em] text-muted md:sticky md:top-20 md:col-span-3 md:self-start md:pt-0.5 print:text-ink ${
          animated ? 'enter' : ''
        }`}
      >
        {label}
      </h2>
      <div
        style={animated ? enterStep(enter + 1) : undefined}
        className={`md:col-span-9 ${animated ? 'enter' : ''}`}
      >
        {children}
      </div>
    </section>
  );
};
