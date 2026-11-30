import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface PreRegisterButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  /** "md" for the Home hero / modal banner; "sm" for Group Segment roster rows. */
  size?: 'md' | 'sm';
  /** True when the admin has not pasted the segment's URL yet. */
  pending?: boolean;
  title?: string;
  ariaLabel?: string;
  className?: string;
}

/**
 * Crimson & Burnished Gold chamfered octagonal seal button — intentionally
 * distinct from the Valyrian-steel hex-cut `.btn` used for Tickify and
 * general navigation, tying the Home CTA directly to the crimson Group
 * Segments banner.
 */
export const PreRegisterButton: React.FC<PreRegisterButtonProps> = ({
  children,
  href,
  external = false,
  onClick,
  size = 'md',
  pending = false,
  title,
  ariaLabel,
  className = '',
}) => {
  const isCompact = size === 'sm';

  const outerClasses = [
    isCompact ? 'seg-prereg-seal' : 'royal-prereg-btn',
    pending && (isCompact ? 'seg-prereg-seal--pending' : 'royal-prereg-btn--pending'),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = isCompact ? (
    <span className="seg-prereg-seal__inner">
      <span className="seg-prereg-seal__gem" aria-hidden="true" />
      <span className="seg-prereg-seal__text">{children}</span>
      {external && <ArrowUpRight className="seg-prereg-seal__icon" aria-hidden="true" />}
    </span>
  ) : (
    <span className="royal-prereg-btn__inner">
      <span className="royal-prereg-btn__gem" aria-hidden="true" />
      <span className="royal-prereg-btn__text">{children}</span>
      {external ? (
        <ArrowUpRight className="royal-prereg-btn__icon" aria-hidden="true" />
      ) : (
        <ArrowRight className="royal-prereg-btn__icon" aria-hidden="true" />
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        className={outerClasses}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      aria-disabled={pending || undefined}
      className={outerClasses}
    >
      {inner}
    </button>
  );
};

export default PreRegisterButton;
