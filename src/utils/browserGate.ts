/* ============================================================
   IN-APP BROWSER DETECTION & ESCAPE LINKS
   ------------------------------------------------------------
   When the fest link is shared on Instagram, Facebook, Messenger,
   TikTok, etc., mobile platforms open the link inside their
   sandboxed WebView. Those WebViews often break animated gradient
   text, canvas compositing, WebGL shaders, and audio.

   This utility:
     1. Detects in-app browsers (Instagram, Facebook, Messenger,
        Threads, TikTok, WhatsApp, generic WebViews, …) on Android
        and iOS — while NEVER gating real standalone browsers.
        (UC Browser, Mi Browser, Opera/Opera Mini and QQ Browser
        all put "Version/4.0" in their Android UA like a WebView
        does, so the generic heuristic is guarded by an explicit
        standalone-browser exclusion list.)
     2. Generates escape URLs for the one-tap buttons:
        • Android: intent:// URLs targeting Chrome, Firefox,
          or the device's system default browser, complete with
          S.browser_fallback_url so devices without Chrome still
          open smoothly.
        • iOS: there is no fully reliable external-browser scheme
          on modern iOS — the gate leads with the "••• → Open in
          Safari/external browser" tip and the copy-link button,
          and keeps legacy scheme attempts (instagram://extbrowser,
          x-safari-https, googlechromes) as secondary buttons.

   IMPORTANT: the inline fallback script in index.html mirrors the
   detection rules below (it must stay ES5-compatible). If you tweak
   the rules here, tweak them there too.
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
  [/FB_IAB\/MESSENGER|FBAN\/Messenger|FBAV\/Messenger|Orca-Android|Orca-iOS/i, 'Messenger'],
  [/\b(?:FBAN|FBAV|FB_IAB|FB4A|FBIOS|Facebook|IABMV)\b/i, 'Facebook'],
  [/TikTok|BytedanceWebview|musical_ly|trill/i, 'TikTok'],
  [/WhatsApp|WAiOS|WA4A/i, 'WhatsApp'],
  [/Twitter/i, 'X (Twitter)'],
  [/LinkedInApp/i, 'LinkedIn'],
  [/Snapchat/i, 'Snapchat'],
  [/Pinterest/i, 'Pinterest'],
  [/MicroMessenger|WeChat/i, 'WeChat'],
  [/Telegram/i, 'Telegram'],
  [/KAKAOTALK/i, 'KakaoTalk'],
  [/\bLine\//i, 'LINE'],
];

/**
 * Real standalone browsers whose UA mimics WebView patterns (most of
 * them carry "Version/4.0" + "Chrome/x.y" exactly like an Android
 * WebView). They render the site properly and must NEVER be gated —
 * gating them is what locked out visitors whose browsers used to
 * work fine. Keep this list in sync with the inline script in
 * index.html.
 */
const STANDALONE_BROWSER_TOKENS =
  /\b(?:UCBrowser|UCMini|MiuiBrowser|MQQBrowser|QQBrowser|OPR|OPiOS|Opera Mini|Opera Mobi|Presto|SamsungBrowser|YaBrowser|Silk|HuaweiBrowser|Maxthon|Puffin|Dolfin|JioBrowser|JioPages|VivoBrowser|HeyBrowser|OxygenBrowser|HonorBrowser|Baidubrowser)\b/i;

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
  const isKnownStandaloneBrowser = STANDALONE_BROWSER_TOKENS.test(ua);

  // Android WebView markers — conservative on purpose:
  //   • "; wv)" is appended by the Android WebView framework itself
  //   • "Version/x.y" together with "Chrome/x.y" is the classic
  //     WebView UA shape, but it is ignored when the UA identifies
  //     a real standalone browser (UC, Mi, QQ, Opera, …)
  const isAndroidWebView =
    isAndroid &&
    !isKnownStandaloneBrowser &&
    !appMatch &&
    (/;\s?wv\)/i.test(ua) ||
      (/Version\/[\d.]+/i.test(ua) && /Chrome\/[\d.]+/i.test(ua)));

  // iOS WebViews: AppleWebKit present, "Safari" absent (e.g. WKWebView inside apps)
  const isIosWebView =
    isIos &&
    !isStandalonePwa &&
    !isKnownStandaloneBrowser &&
    !appMatch &&
    /AppleWebKit/i.test(ua) &&
    !/Safari/i.test(ua);

  // Telegram on Android sometimes injects window.TelegramWebview
  const isTelegramRuntime =
    typeof window !== 'undefined' &&
    ('TelegramWebview' in window || 'TelegramWebviewProxy' in window);

  const isInApp = Boolean(appMatch) || isAndroidWebView || isIosWebView || isTelegramRuntime;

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
  /** iOS Safari scheme (x-safari-https or native Instagram/Threads extbrowser) — legacy, may be ignored by modern iOS */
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

      // Legacy scheme attempts — these work on some iOS/app versions and
      // silently do nothing on others, which is why the gate presents the
      // ••• menu tip and the copy-link button as the primary escape routes.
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