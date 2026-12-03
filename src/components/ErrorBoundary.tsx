import React, { Component, ErrorInfo, ReactNode } from 'react';
import { buildEscapeLinks, detectInAppBrowser } from '../utils/browserGate';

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

  handleCopy = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2400);
    } catch {
      // fallback
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      const info = typeof window !== 'undefined' ? detectInAppBrowser() : { platform: 'other' as const, appName: null };
      const links = typeof window !== 'undefined' ? buildEscapeLinks(info.platform, info.appName) : null;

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
              Browser Notice
            </h2>
            <p className="font-garamond text-sm text-bone/80 mt-3 leading-relaxed">
              This browser had trouble rendering some visual components or scripts of the realm. For the full experience, open in your official browser.
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              {links && (
                <a
                  href={info.platform === 'ios' ? (links.safari || links.pageUrl) : links.chrome}
                  className="btn w-full text-center"
                >
                  <span className="btn__label">
                    <span>{info.platform === 'ios' ? 'Open in Safari' : 'Open in Chrome'}</span>
                  </span>
                </a>
              )}

              <button
                type="button"
                onClick={this.handleCopy}
                className="gate-ghost w-full"
              >
                {this.state.copied ? 'Link Copied — Paste in Browser' : 'Copy Festival Link'}
              </button>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-2 text-xs text-ash/80 hover:text-mint underline cursor-pointer py-1"
              >
                Reload Realm &rarr;
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
