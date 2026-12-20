import React, { useEffect, useRef, useState } from 'react';
import { Armchair, CalendarDays, Check, Copy, Hourglass, MapPin, Ticket } from 'lucide-react';
import { Reveal } from './Reveal';
import Button from './ui/Button';


/* ------------------------------------------------------------------
   EDIT THESE: the Mehfil's facts live here, in one place.
   (They are not part of the Admin Console document.)
   ------------------------------------------------------------------ */
const EVENT_DATE = { iso: '2026-12-26', label: '26 December 2026' };
const DEADLINE = { iso: '2026-12-25', label: '25 December 2026' };
const VENUE = 'Chittagong College Auditorium';
const SEATS = 250;
const BKASH_NUMBER = '01960833833';
const TICKETS = [
  { audience: 'Offline segment participants', price: '149' },
  { audience: 'Non-participants', price: '299' },
];

const DAY_MS = 1000 * 60 * 60 * 24;

/** Whole days until the deadline day ends; null once it has passed. */
const daysUntilDeadline = (): number | null => {
  const [y, m, d] = DEADLINE.iso.split('-').map(Number);
  const remaining = new Date(y, m - 1, d, 23, 59, 59).getTime() - Date.now();
  return remaining < 0 ? null : Math.floor(remaining / DAY_MS);
};


interface MehfilInvitationProps {
  /** The Mehfil's own registration form. */
  registrationUrl: string;
  /** The festival's registration portal. */
  carnavalUrl: string;
}


/* One hairline + lantern-gem rule, in the Mehfil's amber */
const LanternRule: React.FC = () => (
  <div className="mehfil-rule" aria-hidden="true">
    <span />
    <i />
    <span />
  </div>
);


/**
 * MEHFIL-E-SUROOR — the royal invitation.
 *
 * The cultural night is the one part of the festival lit by lanterns, not
 * frost, so it takes the warm amber already used by the partner banner
 * below it. The facts are unchanged from the plain boxes this replaces:
 * the date, hall, seat count, both ticket prices, the bKash number and
 * the deadline — now set as an invitation with torn-off ticket stubs,
 * and the bKash number can be copied with one tap.
 */
export const MehfilInvitation: React.FC<MehfilInvitationProps> = ({ registrationUrl, carnavalUrl }) => {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const daysLeft = daysUntilDeadline();

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    []
  );

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BKASH_NUMBER);
    } catch {
      // Older / in-app browsers without the async clipboard API.
      const field = document.createElement('textarea');
      field.value = BKASH_NUMBER;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand('copy');
      } catch {
        /* the number stays visible and selectable on the page */
      }
      document.body.removeChild(field);
    }
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="mehfil-e-suroor"
      aria-labelledby="mehfil-title"
      className="mehfil scroll-mt-36 px-4 py-20 sm:py-28"
    >
      {/* ---------- the summons ---------- */}
      <Reveal direction="up" className="relative mx-auto max-w-3xl text-center">
        <span className="mehfil__glow" aria-hidden="true" />
        <LanternRule />
        <p className="mehfil__eyebrow">Cultural Program · Registration Open</p>
        <h2 id="mehfil-title" className="mehfil__title">
          Mehfil-E-Suroor
        </h2>
        <p className="mehfil__tagline">Join us for an evening of Qawwali</p>
      </Reveal>

      {/* ---------- the invitation card ---------- */}
      <Reveal direction="up" delay={140} className="relative mx-auto mt-8 max-w-3xl">
        <div className="mehfil-card">
          <span className="mehfil-card__corner mehfil-card__corner--tl" aria-hidden="true" />
          <span className="mehfil-card__corner mehfil-card__corner--tr" aria-hidden="true" />
          <span className="mehfil-card__corner mehfil-card__corner--bl" aria-hidden="true" />
          <span className="mehfil-card__corner mehfil-card__corner--br" aria-hidden="true" />

          {/* when · where · how many */}
          <dl className="mehfil-facts">
            <div className="mehfil-facts__cell">
              <dt>
                <CalendarDays aria-hidden="true" /> When
              </dt>
              <dd>
                <time dateTime={EVENT_DATE.iso}>{EVENT_DATE.label}</time>
              </dd>
            </div>
            <div className="mehfil-facts__cell">
              <dt>
                <MapPin aria-hidden="true" /> Where
              </dt>
              <dd>{VENUE}</dd>
            </div>
            <div className="mehfil-facts__cell">
              <dt>
                <Armchair aria-hidden="true" /> Seats
              </dt>
              <dd>Only {SEATS}</dd>
            </div>
          </dl>

          {/* ticket stubs */}
          <h3 className="mehfil-card__heading">
            <Ticket aria-hidden="true" /> Ticket Prices
          </h3>
          <dl className="mehfil-tickets">
            {TICKETS.map((ticket) => (
              <div key={ticket.audience} className="mehfil-ticket">
                <dt className="mehfil-ticket__audience">{ticket.audience}</dt>
                <dd className="mehfil-ticket__price">
                  <span className="mehfil-ticket__currency">Tk.</span> {ticket.price}
                </dd>
              </div>
            ))}
          </dl>

          {/* payment */}
          <div className="mehfil-bkash">
            <div className="min-w-0">
              <p className="mehfil-bkash__label">bKash Payment</p>
              <p className="mehfil-bkash__detail">
                Personal account (Send Money):{' '}
                <span className="mehfil-bkash__number">{BKASH_NUMBER}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={copyNumber}
              className={`mehfil-bkash__copy ${copied ? 'mehfil-bkash__copy--done' : ''}`}
              aria-label={`Copy the bKash number ${BKASH_NUMBER}`}
            >
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* scarcity + deadline */}
          <p className="mehfil-card__deadline">
            Only {SEATS} seats are available. Register by{' '}
            <time dateTime={DEADLINE.iso}>{DEADLINE.label}</time>.
          </p>
          {daysLeft !== null && (
            <p className="mehfil-card__countdown">
              <Hourglass aria-hidden="true" />
              {daysLeft === 0
                ? 'Registration closes today'
                : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left to register`}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href={registrationUrl} external mobileLabel="Register for Mehfil">
              Register for Mehfil-E-Suroor
            </Button>
            <Button href={carnavalUrl} external variant="secondary">
              Register for Carnaval
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
};


export default MehfilInvitation;
