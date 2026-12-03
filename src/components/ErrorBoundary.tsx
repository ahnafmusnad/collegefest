import { Component, type ErrorInfo, type ReactNode } from 'react';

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
 * Generic crash screen. Deliberately browser-agnostic: the site no longer
 * gates or lectures visitors about in-app browsers (Instagram / Facebook
 * WebViews get the normal experience), so this fallback only appears when
 * something actually breaks while rendering — and offers reload + copy-link
 * instead of "open in a real browser" escape buttons.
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

  handleCopy = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2400);
    } catch {
      // clipboard unavailable — no-op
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
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}