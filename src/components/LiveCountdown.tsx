import { useEffect, useState } from 'react';
import { useContent } from '../content/ContentContext';
import CountdownTablets, { CountdownHeading } from './CountdownTablets';
import Button from './ui/Button';


interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** before = counting down · live = the festival days · after = concluded */
type Phase = 'before' | 'live' | 'after';

interface Snapshot {
  phase: Phase;
  time: TimeLeft;
  /** 1-based festival day while live. */
  day: number;
}

const DAY_MS = 1000 * 60 * 60 * 24;
const ZERO: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const roman = (n: number) => ROMAN[n - 1] ?? String(n);


/**
 * Where the realm stands relative to the festival.
 * The festival is "live" from the countdown target until midnight closes
 * its last day (`totalDays` comes from the published schedule), so the hero
 * never sits on a dead row of zeros while the fest is actually running.
 * Returns null when the admin's countdown target is not a valid date.
 */
function computeSnapshot(target: string, totalDays: number): Snapshot | null {
  const start = new Date(target).getTime();
  if (Number.isNaN(start)) return null;
  const now = Date.now();
  const difference = start - now;

  if (difference > 0) {
    return {
      phase: 'before',
      day: 0,
      time: {
        days: Math.floor(difference / DAY_MS),
        hours: Math.floor((difference % DAY_MS) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      },
    };
  }

  const firstMidnight = new Date(start);
  firstMidnight.setHours(0, 0, 0, 0);
  const end = firstMidnight.getTime() + totalDays * DAY_MS;
  if (now >= end) return { phase: 'after', day: totalDays, time: ZERO };

  const day = Math.min(totalDays, Math.floor((now - firstMidnight.getTime()) / DAY_MS) + 1);
  return { phase: 'live', day, time: ZERO };
}


interface LiveCountdownProps {
  /** Opens the festival itinerary — offered while the fest is live. */
  onViewSchedule?: () => void;
}


/* PERF FIX: the 1-second countdown timer used to live directly inside the
   469-line <Home> component, right next to the house-cheer state.


   In React, when state changes, that component and EVERYTHING inside it
   re-renders. So every single second React was tearing down and rebuilding the
   entire homepage - hero, stats, all four house cards, every scroll panel,
   every button - just to change the number "42" to "41".


   Moving the timer into this tiny leaf component means the once-per-second
   tick now re-renders four numbers instead of the whole page. Same visual
   result, a fraction of the work. */
export default function LiveCountdown({ onViewSchedule }: LiveCountdownProps) {
  const { content } = useContent();
  const target = content.meta.countdownTarget;
  const totalDays = Math.max(1, content.schedule.length);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(() => computeSnapshot(target, totalDays));


  // Re-arm whenever the published target changes — the live document usually
  // arrives from the database AFTER first paint, and the old `[]` dependency
  // list kept counting down to the stale built-in date until a reload.
  useEffect(() => {
    setSnapshot(computeSnapshot(target, totalDays));
    const interval = setInterval(() => {
      setSnapshot(computeSnapshot(target, totalDays));
    }, 1000);


    return () => clearInterval(interval);
  }, [target, totalDays]);


  if (!snapshot) return null;

  if (snapshot.phase === 'before') return <CountdownTablets time={snapshot.time} />;

  const live = snapshot.phase === 'live';
  return (
    <div className="mx-auto max-w-[620px] pt-6" role="status">
      <CountdownHeading>{live ? 'Winter Has Come' : 'The Watch Is Ended'}</CountdownHeading>

      <div className={`tab-tablet torn-a fest-plaque ${live ? 'fest-plaque--live' : ''}`}>
        <div className="tab-inner fest-plaque__inner">
          {live ? (
            <>
              <p className="fest-plaque__status">
                <span className="fest-plaque__beacon" aria-hidden="true" />
                The Gates Are Open
              </p>
              <p className="fest-plaque__day">
                Day <span className="fest-plaque__numeral">{roman(snapshot.day)}</span>
                {totalDays > 1 && (
                  <>
                    <span className="fest-plaque__of"> of </span>
                    <span className="fest-plaque__numeral">{roman(totalDays)}</span>
                  </>
                )}
              </p>
              <p className="fest-plaque__line">
                &ldquo;The realm has gathered, and the trials are under way.&rdquo;
              </p>
              {onViewSchedule && (
                <Button variant="glass" size="sm" onClick={onViewSchedule}>
                  See the Itinerary
                </Button>
              )}
            </>
          ) : (
            <>
              <p className="fest-plaque__status">The Banners Are Lowered</p>
              <p className="fest-plaque__line fest-plaque__line--closing">
                &ldquo;The victors are crowned and the halls fall quiet &mdash; until winter returns.&rdquo;
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
