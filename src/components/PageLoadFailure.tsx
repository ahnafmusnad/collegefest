import React from 'react';
import Button from './ui/Button';
import {
  browserLabel,
  chromeIntentUrl,
  isAndroid,
  isInAppBrowser,
  isIOS,
} from '../utils/inAppBrowser';

/**
 * Shown when a lazily loaded page (or the page's own data) fails. This is the
 * screen people land on when a code-split chunk never arrives — typically an
 * Instagram/Facebook in-app browser on a dropped connection, or a tab that
 * was opened before the last deploy. The old copy pointed at the browser
 * console, which nobody can open on a phone.
 */
export const PageLoadFailure: React.FC = () => {
  const inApp = isInAppBrowser();
  const android = isAndroid();
  const ios = isIOS();

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 pt-28 pb-16 text-center">
      <p className="font-cinzel text-xl sm:text-2xl text-gold-2">
        This part of the realm didn&rsquo;t load
      </p>
      <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-bone-dim">
        The connection may have dropped, or this page was opened before the site was last
        updated. A reload usually brings it back.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button onClick={() => window.location.reload()}>Reload</Button>
        {android && inApp && (
          <Button
            variant="secondary"
            onClick={() => {
              window.location.href = chromeIntentUrl();
            }}
          >
            Open in Chrome
          </Button>
        )}
      </div>

      {ios && inApp && (
        <p className="mt-4 max-w-sm font-sans text-xs leading-relaxed text-ash">
          Still stuck? Tap the &hellip; menu and choose &ldquo;Open in Safari&rdquo;.
        </p>
      )}

      <p className="mt-6 font-sans text-[11px] text-ash/70">{browserLabel()}</p>
    </div>
  );
};

export default PageLoadFailure;
