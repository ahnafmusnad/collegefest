/* ============================================================
   IN-APP BROWSER DETECTION & ESCAPE REDIRECTION
   ------------------------------------------------------------
   When the fest link is shared on Instagram, Facebook, Messenger,
   TikTok, etc., mobile platforms open the link inside the app's
   sandboxed WebView. Those WebViews often break animated gradient
   text, canvas compositing, WebGL shaders, and audio.

   This utility:
     1. Accurately detects when the site is opened inside an
        in-app browser (Instagram, Facebook, Messenger, Threads,
        TikTok, WhatsApp, etc.) on Android and iOS.
     2. Generates verified deep-link escape URLs:
        • Android: intent:// URLs targeting Chrome, Firefox,
          or the device's system default browser, complete with
          S.browser_fallback_url so devices without Chrome still
          open smoothly.
        • iOS:
          - Instagram: native instagram://extbrowser/?url=...
          - Threads: native barcelona://extbrowser/?url=...
          - Other iOS WebViews: x-safari-https://... or googlechromes://...
     3. Attempts automatic redirect once per session without
        refresh loops, and provides fallback one-tap escape
        buttons plus a clipboard copy route.
   ============================================================ */

export type GatePlatform = 'android' | 'ios' | 'other';

export interface InAppBrowserInfo {
  isInAppBrowser: boolean;
  /** Friendly name of the host app, e.g. "Instagram", "Facebook", "Messenger" */
  appName: string | null;
  platform: GatePlatform;
  isAndroid: boolean;
  isIos: boolean;
}

/** Known in-app browser tokens ordered from most specific to general */
const APP_TOKENS: Array<[RegExp, string]> = [
  [/Instagram/i, 'Instagram'],
  [/\bBarcelona\b/i, 'Threads'],
  [/FBAN\/(?:Messenger|Orca)|FBAV\/Messenger|Orca-Android/i, 'Messenger'],
  [/\b(?:FBAN|FBAV|FB_IAB|FB4A|FBIOS|Facebook|IABMV)\b/i, 'Facebook'],
  [/TikTok|BytedanceWebview|musical_ly|trill/i, 'TikTok'],
  [/WhatsApp|WAiOS|WA4A/i, 'WhatsApp'],
  [/Twitter|TwitterAndroid|Twitter for iPhone/i, 'X (Twitter)'],
  [/LinkedInApp/i, 'LinkedIn'],
  [/Snapchat/i, 'Snapchat'],
  [/Pinterest/i, 'Pinterest'],
  [/MicroMessenger|WeChat/i, 'WeChat'],
  [/Telegram/i, 'Telegram'],
  [/KAKAOTALK/i, 'KakaoTalk'],
  [/\bLine\//i, 'LINE'],
];

export function detectInAppBrowser(
  ua: string = typeof navigator !== 'undefined' ? navigator.userAgent : ''
): InAppBrowserInfo {
  const isAndroid = /android/i.test(ua);
  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (typeof navigator !== 'undefined' &&
      navigator.platform === 'MacIntel' &&
      navigator.maxTouchPoints > 1);

  const platform: GatePlatform = isAndroid ? 'android' : isIos ? 'ios' : 'other';

  // iOS "Add to Home Screen" standalone PWAs are full-featured — never gate those.
  const isStandalonePwa =
    typeof navigator !== 'undefined' &&
    ('standalone' in navigator && (navigator as unknown as { standalone?: boolean }).standalone === true);

  const appMatch = APP_TOKENS.find(([re]) => re.test(ua));

  // iOS WebViews: AppleWebKit present, "Safari" absent (e.g. WKWebView inside apps)
  const isIosWebView =
    isIos && !isStandalonePwa && /AppleWebKit/i.test(ua) && !/Safari/i.test(ua);

  // Android WebView markers: "; wv)", or "Version/x.x" with Chrome/AppleWebKit
  const isAndroidWebView =
    isAndroid &&
    (/;\s?wv\)/i.test(ua) ||
      (/Version\/[\d.]+/i.test(ua) && /Chrome\/[\d.]+/i.test(ua)) ||
      /Android.*Version\/[\d.]+/i.test(ua));

  // Telegram on Android sometimes injects window.TelegramWebview
  const isTelegramRuntime =
    typeof window !== 'undefined' &&
    ('TelegramWebview' in window || 'TelegramWebviewProxy' in window);

  const isInApp = Boolean(appMatch) || isIosWebView || isAndroidWebView || isTelegramRuntime;

  return {
    isInAppBrowser: isInApp,
    appName: appMatch ? appMatch[1] : isInApp ? 'In-App Browser' : null,
    platform,
    isAndroid,
    isIos,
  };
}

export interface EscapeLinks {
  /** Android Chrome Intent with fallback URL */
  chrome: string;
  /** Android Firefox Intent with fallback URL / iOS Firefox */
  firefox: string;
  /** Android Default Browser Intent with fallback URL / iOS external handler */
  defaultBrowser: string | null;
  /** iOS Safari scheme (x-safari-https or native Instagram/Threads extbrowser) */
  safari: string | null;
  /** The full page URL for copy-link fallback */
  pageUrl: string;
}

export function buildEscapeLinks(
  platform: GatePlatform,
  appName?: string | null,
  currentUrl?: string
): EscapeLinks {
  const pageUrl = currentUrl || (typeof window !== 'undefined' ? window.location.href : '');

  if (!pageUrl) {
    return {
      chrome: '',
      firefox: '',
      defaultBrowser: null,
      safari: null,
      pageUrl: '',
    };
  }

  try {
    const parsed = new URL(pageUrl);
    const host = parsed.host;
    const pathname = parsed.pathname || '/';
    const search = parsed.search || '';
    const hash = parsed.hash || '';
    const cleanTarget = `${host}${pathname}${search}`;
    const encodedUrl = encodeURIComponent(pageUrl);
    const scheme = parsed.protocol.replace(':', '') || 'https';

    if (platform === 'android') {
      return {
        // Direct to Chrome with fallback to pageUrl if Chrome is not installed
        chrome: `intent://${cleanTarget}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodedUrl};end`,
        // Direct to Firefox with fallback
        firefox: `intent://${cleanTarget}#Intent;scheme=${scheme};package=org.mozilla.firefox;S.browser_fallback_url=${encodedUrl};end`,
        // Opens the device default browser (Samsung Internet, Brave, Chrome, etc.)
        defaultBrowser: `intent://${cleanTarget}#Intent;scheme=${scheme};S.browser_fallback_url=${encodedUrl};end`,
        safari: null,
        pageUrl,
      };
    }

    if (platform === 'ios') {
      const isInstagram = appName === 'Instagram';
      const isThreads = appName === 'Threads';

      // Instagram & Threads on iOS provide their own native external browser host
      let safariOrExternal = `x-safari-${scheme}://${cleanTarget}${hash}`;
      if (isInstagram) {
        safariOrExternal = `instagram://extbrowser/?url=${encodedUrl}`;
      } else if (isThreads) {
        safariOrExternal = `barcelona://extbrowser/?url=${encodedUrl}`;
      }

      return {
        chrome: `googlechromes://${cleanTarget}${hash}`,
        firefox: `firefox://open-url?url=${encodedUrl}`,
        defaultBrowser: safariOrExternal,
        safari: safariOrExternal,
        pageUrl,
      };
    }

    return {
      chrome: pageUrl,
      firefox: pageUrl,
      defaultBrowser: pageUrl,
      safari: null,
      pageUrl,
    };
  } catch {
    return {
      chrome: pageUrl,
      firefox: pageUrl,
      defaultBrowser: pageUrl,
      safari: null,
      pageUrl,
    };
  }
}

export const REDIRECT_SESSION_KEY = 'cdcc_inapp_redirect_attempted';

/**
 * Attempts an immediate redirect out of the in-app browser once per browser session.
 * Prevents loops by saving an attempt marker in sessionStorage.
 */
export function attemptAutoRedirect(info?: InAppBrowserInfo, links?: EscapeLinks): boolean {
  if (typeof window === 'undefined') return false;

  try {
    if (sessionStorage.getItem(REDIRECT_SESSION_KEY) === '1') {
      return false; // already attempted this session
    }
  } catch {
    // sessionStorage might be restricted in some sandboxed webviews
  }

  const browserInfo = info || detectInAppBrowser();
  if (!browserInfo.isInAppBrowser) return false;

  const escapeLinks = links || buildEscapeLinks(browserInfo.platform, browserInfo.appName);

  try {
    sessionStorage.setItem(REDIRECT_SESSION_KEY, '1');
  } catch {
    // continue anyway
  }

  // Prefer the device's DEFAULT browser (system-chosen, no package pinned).
  // If the switch is blocked, the gate card still appears as the fallback.
  const target =
    browserInfo.platform === 'android'
      ? escapeLinks.defaultBrowser
      : browserInfo.platform === 'ios'
        ? escapeLinks.defaultBrowser || escapeLinks.safari
        : null;

  if (!target) return false;

  try {
    window.location.href = target;
    return true;
  } catch (err) {
    console.warn('Auto escape navigation error:', err);
  }

  return false;
}
