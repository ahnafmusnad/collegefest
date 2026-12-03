import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ContentProvider } from "./content/ContentContext";
import { ErrorBoundary } from "./components/ErrorBoundary";

declare global {
  interface Window {
    /** Set by the inline boot watchdog in index.html. */
    __cdccBootReady?: () => void;
  }
}

/**
 * Tells the inline boot watchdog (index.html) that React has taken over, so
 * the plain-HTML splash can hand over to the app's own loader. Runs after the
 * first commit — i.e. once the loading screen is actually in the DOM.
 */
function BootSignal() {
  useEffect(() => {
    window.__cdccBootReady?.();
  }, []);
  return null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <ContentProvider>
        <BootSignal />
        <App />
      </ContentProvider>
    </ErrorBoundary>
  </StrictMode>
);
