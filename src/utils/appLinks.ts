/**
 * Utility to open social links (Instagram, Facebook) directly in their native
 * mobile applications on iOS and Android, with automatic fallback to web.
 */

export interface SocialAppLinkInfo {
  type: 'instagram' | 'facebook';
  webUrl: string;
  androidIntent: string;
  iosScheme: string;
}

export function getSocialAppLinks(webUrl: string): SocialAppLinkInfo | null {
  if (!webUrl) return null;

  try {
    const parsed = new URL(webUrl);
    const host = parsed.hostname.toLowerCase();
    const encodedWebUrl = encodeURIComponent(webUrl);

    // Instagram
    if (host.includes('instagram.com')) {
      const match = parsed.pathname.match(/^\/([A-Za-z0-9._]+)\/?$/);
      const reserved = ['p', 'reel', 'reels', 'stories', 'explore', 'direct', 'accounts'];
      const username = match && !reserved.includes(match[1]) ? match[1] : '';

      return {
        type: 'instagram',
        webUrl,
        androidIntent: username
          ? `intent://instagram.com/_u/${username}/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodedWebUrl};end`
          : `intent://${parsed.host}${parsed.pathname}${parsed.search}#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodedWebUrl};end`,
        iosScheme: username
          ? `instagram://user?username=${username}`
          : `instagram://app`,
      };
    }

    // Facebook
    if (host.includes('facebook.com') || host.includes('fb.com') || host.includes('fb.me')) {
      return {
        type: 'facebook',
        webUrl,
        androidIntent: `intent://facewebmodal/f?href=${encodedWebUrl}#Intent;package=com.facebook.katana;scheme=fb;S.browser_fallback_url=${encodedWebUrl};end`,
        iosScheme: `fb://facewebmodal/f?href=${encodedWebUrl}`,
      };
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Click handler for social links that opens the native mobile app if on mobile,
 * or allows normal browser tab navigation on desktop.
 */
export function openSocialAppOrWeb(
  e: React.MouseEvent<HTMLElement>,
  webUrl?: string
): void {
  if (!webUrl || typeof navigator === 'undefined' || typeof window === 'undefined') return;

  // Allow modifier keys (cmd/ctrl click, middle click) to open standard web tab
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }

  const appLinks = getSocialAppLinks(webUrl);
  if (!appLinks) return;

  const ua = navigator.userAgent || '';
  const isAndroid = /android/i.test(ua);
  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (!isAndroid && !isIos) {
    // Desktop: standard browser behavior opens web tab
    return;
  }

  // Prevent opening generic web tab immediately on mobile
  e.preventDefault();

  if (isAndroid) {
    window.location.href = appLinks.androidIntent;
    return;
  }

  if (isIos) {
    let appOpened = false;
    const onBlurOrHide = () => {
      appOpened = true;
    };
    window.addEventListener('pagehide', onBlurOrHide, { once: true });
    window.addEventListener('blur', onBlurOrHide, { once: true });

    // Trigger app scheme
    window.location.href = appLinks.iosScheme;

    // If app didn't take over within timeout, fall back to web
    window.setTimeout(() => {
      window.removeEventListener('pagehide', onBlurOrHide);
      window.removeEventListener('blur', onBlurOrHide);
      if (!appOpened) {
        window.location.href = webUrl;
      }
    }, 1500);
  }
}
