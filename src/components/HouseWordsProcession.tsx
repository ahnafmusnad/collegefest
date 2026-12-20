import React from 'react';
import { useContent } from '../content/ContentContext';
import ResponsiveImg from './ui/ResponsiveImg';


interface HouseWordsProcessionProps {
  /** Opens the Clubs page on this house's chronicle — the same handler the
      footer's house links use. */
  onSelectHouse: (houseId: string) => void;
}


/**
 * THE PROCESSION OF WORDS — an endless march of the houses' sigils and
 * mottos, carried across the page between the throne room and the tapestry.
 *
 * The track holds two identical halves and slides exactly one half-width,
 * so the loop has no seam. Only the first group is real: every repeat is
 * hidden from assistive tech and taken out of the tab order, so a keyboard
 * or screen-reader visitor meets each house once.
 *
 * Names, mottos and crests all come from the published houses, so anything
 * edited in the Admin Console marches here too.
 */
export const HouseWordsProcession: React.FC<HouseWordsProcessionProps> = ({ onSelectHouse }) => {
  const { content } = useContent();
  const houses = content.houses;
  if (houses.length === 0) return null;

  // Enough repeats that one half always outruns the widest screen.
  const groupsPerHalf = Math.max(3, Math.ceil(12 / houses.length));
  const groups = Array.from({ length: groupsPerHalf * 2 }, (_, i) => i);

  return (
    <section className="house-words" aria-label="The words of the great houses">
      <div className="house-words__track">
        {groups.map((group) => {
          const real = group === 0;
          return (
            <ul
              key={group}
              className="house-words__group"
              aria-hidden={real ? undefined : true}
            >
              {houses.map((house) => (
                <li key={house.id} className="house-words__item">
                  {/* A real link (like the footer's) so open-in-new-tab works;
                      a plain click stays in the app and scrolls to the house. */}
                  <a
                    href={`/clubs#${house.id}`}
                    className="house-words__banner"
                    tabIndex={real ? undefined : -1}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onSelectHouse(house.id);
                      }
                    }}
                    title={`Visit ${house.houseName} on the Clubs page`}
                  >
                    <span className="house-words__crest">
                      <ResponsiveImg
                        src={house.logo}
                        alt=""
                        sizes="40px"
                        width={36}
                        height={36}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="house-words__name">{house.houseName}</span>
                    <span className="house-words__motto">&ldquo;{house.motto}&rdquo;</span>
                  </a>
                  <span className="house-words__gem" aria-hidden="true" />
                </li>
              ))}
            </ul>
          );
        })}
      </div>
    </section>
  );
};


export default HouseWordsProcession;
