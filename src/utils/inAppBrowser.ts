/**
 * In-app WebView detection and escape hatches.
 *
 * Links opened inside Instagram, Facebook, Messenger, Threads, TikTok, Line
 * etc. render in the app's own WebView. On Android that is the Android System
 * WebView, which on an un-updated phone can be years behind Chrome — and it is
 * the only browser those users have inside the app. When the page cannot be
 * made to work there, the honest fix is to hand the URL to the real browser.
 */

const userAgent = (): string =>
  (typeof navigator !== 'undefined' && navigator.userAgent) || '';

export const isAndroid = (): boolean => /android/i.test(userAgent());

export const isIOS = (): boolean =>
  /iphone|ipad|ipod/i.test(userAgent()) ||
  (typeof navigator !== 'undefined' &&
    navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints > 1);

/** Instagram / Facebook / Messenger / Threads and other embedded WebViews. */
export const isInAppBrowser = (): boolean =>
  /FBAN|FBAV|FB_IAB|FB4A|Instagram|Threads|Messenger|Line\/|Twitter|LinkedInApp|Snapchat|TikTok|BytedanceWebview|musical_ly|WhatsApp|MicroMessenger/i.test(
    userAgent()
  );

/**
 * `intent://` URL that hands the current page to Chrome on Android. If Chrome
 * is not installed, Android falls back to `S.browser_fallback_url`.
 */
export const chromeIntentUrl = (href?: string): string => {
  const target = href ?? (typeof window !== 'undefined' ? window.location.href : '');
  const scheme =
    typeof window !== 'undefined' && window.location.protocol === 'http:' ? 'http' : 'https';
  const path =
    typeof window !== 'undefined'
      ? `${window.location.host}${window.location.pathname}${window.location.search}`
      : '';
  return (
    `intent://${path}` +
    `#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(target)};end`
  );
};

/** Short "Chrome 83 · Android 9 · Instagram" style label for diagnostics. */
export const browserLabel = (): string => {
  const ua = userAgent();
  const parts: string[] = [];
  const chrome = /(?:Chrome|CriOS)\/(\d+)/.exec(ua);
  const safari = /Version\/(\d+)/.exec(ua);
  const android = /Android (\d+(?:\.\d+)?)/.exec(ua);
  const ios = /OS (\d+)[_.](\d+)/.exec(ua);

  if (chrome) parts.push(`Chrome ${chrome[1]}`);
  else if (safari) parts.push(`Safari ${safari[1]}`);
  if (android) parts.push(`Android ${android[1]}`);
  if (ios) parts.push(`iOS ${ios[1]}.${ios[2]}`);
  if (/Instagram/.test(ua)) parts.push('Instagram');
  else if (/FBAN|FBAV|FB_IAB|FB4A/.test(ua)) parts.push('Facebook');
  else if (/Messenger/.test(ua)) parts.push('Messenger');

  return parts.join(' · ') || 'Unknown browser';
};
