import { Component, type ErrorInfo, type ReactNode } from 'react';
import {
  browserLabel,
  chromeIntentUrl,
  isAndroid,
  isInAppBrowser,
} from '../utils/inAppBrowser';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  copied: boolean;
}

/**
 * Generic crash screen. Appears only when something actually breaks while
 * rendering, and offers a reload plus a copy-link affordance.
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null, copied: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null, copied: false };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    console.error('[ErrorBoundary] caught an error:', error, errorInfo);
  }

  /** Android in-app browsers can hand the page to Chrome with an intent URL. */
  private readonly canOpenInChrome = isAndroid() && isInAppBrowser();

  handleOpenInChrome = () => {
    window.location.href = chromeIntentUrl();
  };

  handleCopy = () => {
    const markCopied = () => {
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2400);
    };
    // The async Clipboard API is missing in older WebViews and is rejected in
    // many in-app browsers (Facebook's in-app browser among them), so fall
    // back to a hidden textarea + execCommand before giving up.
    const legacyCopy = (): boolean => {
      try {
        const field = document.createElement('textarea');
        field.value = window.location.href;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(field);
        return ok;
      } catch {
        return false;
      }
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).then(markCopied, () => {
        if (legacyCopy()) markCopied();
      });
    } else if (legacyCopy()) {
      markCopied();
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-screen bg-[#020a0b] text-bone flex items-center justify-center p-4">
          <div className="w-full max-w-md border border-iron/80 bg-ink-2/95 p-6 sm:p-8 rounded-xl text-center shadow-2xl">
            <img
              src="/images/college-crest.webp"
              alt="Chittagong College"
              className="mx-auto h-16 w-16 mb-4 drop-shadow-[0_0_15px_rgba(91,201,214,0.35)]"
            />
            <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-[#5bc9d6] font-semibold">
              Carnaval da Chittagong College
            </p>
            <h2 className="font-got text-xl sm:text-2xl text-white mt-2">
              A Mishap in the Realm
            </h2>
            <p className="font-garamond text-sm text-bone/80 mt-3 leading-relaxed">
              Something went wrong while rendering this part of the realm. A quick reload usually sets things right.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn w-full text-center"
              >
                <span className="btn__label">
                  <span>Reload the Realm</span>
                </span>
              </button>

              <button
                type="button"
                onClick={this.handleCopy}
                className="btn btn--secondary w-full text-center"
              >
                <span className="btn__label">
                  <span>{this.state.copied ? 'Link Copied' : 'Copy Festival Link'}</span>
                </span>
              </button>

              {this.canOpenInChrome && (
                <button
                  type="button"
                  onClick={this.handleOpenInChrome}
                  className="btn btn--secondary w-full text-center"
                >
                  <span className="btn__label">
                    <span>Open in Chrome</span>
                  </span>
                </button>
              )}
            </div>

            <p className="mt-4 font-sans text-[11px] text-bone/40">{browserLabel()}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}