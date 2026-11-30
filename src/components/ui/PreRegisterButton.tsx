import React from 'react';

interface PreRegisterButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  /** "md" for the Home hero / modal banner; "sm" for Group Segment roster rows. */
  size?: 'md' | 'sm';
  /** True when the admin has not pasted the segment's URL yet. */
  pending?: boolean;
  /** Optional per-button pulse cadence so rows never blink in lockstep. */
  pulseDelay?: string;
  pulseDuration?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
}

/**
 * Bespoke Citadel crossed Valyrian blades & 4-point star emblem —
 * replaces the generic arrow with a medieval tournament crest.
 */
const CitadelBladesEmblem: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Left-to-right broadsword */}
    <path d="M6.5 17.5L18.5 5.5" />
    <path d="M5.6 14L10 18.4" />
    <path d="M6.5 17.5L4.3 19.7" />
    <circle cx="3.8" cy="20.2" r="1.05" fill="currentColor" stroke="none" />

    {/* Right-to-left broadsword */}
    <path d="M17.5 17.5L5.5 5.5" />
    <path d="M18.4 14L14 18.4" />
    <path d="M17.5 17.5L19.7 19.7" />
    <circle cx="20.2" cy="20.2" r="1.05" fill="currentColor" stroke="none" />

    {/* Gleaming central 4-point royal star */}
    <path
      d="M12 8.2L13.05 10.95L15.8 12L13.05 13.05L12 15.8L10.95 13.05L8.2 12L10.95 10.95Z"
      fill="currentColor"
      stroke="none"
    />
    {/* Crown spark above the crosspoint */}
    <circle cx="12" cy="5.2" r="0.95" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * Royal Crimson & Burnished Gold Pre-Register button:
 * - On the Home hero / modal ("md"): keeps the iconic pointed 6-sided hex blade
 *   shape in a distinct Crimson & Burnished Gold finish, with a rhythmic
 *   "tik-tik-tik" pulsing ember dot on the left and crossed Valyrian blades on the right.
 * - On Group Segment rows ("sm"): compact forged seal matching the crimson banner.
 */
export const PreRegisterButton: React.FC<PreRegisterButtonProps> = ({
  children,
  href,
  external = false,
  onClick,
  size = 'md',
  pending = false,
  pulseDelay,
  pulseDuration,
  title,
  ariaLabel,
  className = '',
}) => {
  const isCompact = size === 'sm';

  const pulseStyle =
    pulseDelay || pulseDuration
      ? ({
          ...(pulseDelay ? { '--pulse-delay': pulseDelay } : {}),
          ...(pulseDuration ? { '--pulse-duration': pulseDuration } : {}),
        } as React.CSSProperties)
      : undefined;

  const outerClasses = [
    isCompact ? 'seg-prereg-seal' : 'royal-prereg-btn',
    pending && (isCompact ? 'seg-prereg-seal--pending' : 'royal-prereg-btn--pending'),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = isCompact ? (
    <span className="seg-prereg-seal__inner">
      <span className="seg-prereg-seal__beacon" aria-hidden="true">
        <span className="seg-prereg-seal__dot" />
      </span>
      <span className="seg-prereg-seal__text">{children}</span>
      <CitadelBladesEmblem className="seg-prereg-seal__emblem" />
    </span>
  ) : (
    <span className="royal-prereg-btn__inner">
      <span className="royal-prereg-btn__beacon" aria-hidden="true">
        <span className="royal-prereg-btn__dot" />
      </span>
      <span className="royal-prereg-btn__text">{children}</span>
      <CitadelBladesEmblem className="royal-prereg-btn__emblem" />
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        style={pulseStyle}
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
      style={pulseStyle}
      className={outerClasses}
    >
      {inner}
    </button>
  );
};

export default PreRegisterButton;
