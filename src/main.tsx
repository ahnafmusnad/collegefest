import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ContentProvider } from "./content/ContentContext";
import { ErrorBoundary } from "./components/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <ContentProvider>
        <App />
      </ContentProvider>
    </ErrorBoundary>
  </StrictMode>
);

/* The static browser-support fallback in index.html lives OUTSIDE #root (so
   React can't wipe it) and is shown immediately for visitors inside in-app
   browsers. Now that the app bundle is executing, retire it — the React
   <InAppBrowserGate> takes over that message from here. If the bundle had
   failed to load or parse, this line would never run and the static notice
   stays on screen as the fallback. */
document.getElementById("browser-support-shell")?.remove();
