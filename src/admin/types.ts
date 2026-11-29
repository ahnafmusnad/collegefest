import type { SiteContent } from '../content/defaultContent';

export interface SectionProps {
  draft: SiteContent;
  /** Deep-clones the draft, applies `fn`, and marks the console dirty. */
  patch: (fn: (d: SiteContent) => void) => void;
}
