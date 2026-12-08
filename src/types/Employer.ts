import { Skill } from './Skill';

export interface Employer {
  name: string;
  shortName?: string;
  title: string;
  timeline: string;
  description: string;
  bulletPoints?: string[];
  link?: string;
  location?: string;
  icon: string;
  /**
   * Set when this was a client engagement through another employer in the
   * list (the employer's `name`). It is shown inside that employer's entry.
   */
  via?: string;
  /** Screenshot shown beside the cursor when hovering the role. */
  preview?: string;
  skills?: Skill[];
}
