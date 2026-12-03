import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { ContentProvider } from "./content/ContentContext";
import { ErrorBoundary } from "./components/ErrorBoundary";

// The inline old-browser notice in index.html sets this flag on engines that
// cannot render the site properly (pre-2023, no modern CSS support), so React
// must not mount over the notice. "Continue anyway" stores an override and
// reloads, so by the time the app mounts on such an engine the flag is gone.
const blockedByNotice = !!(window as unknown as { __cdcc_block_app?: boolean }).__cdcc_block_app;

if (!blockedByNotice) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ErrorBoundary>
        <ContentProvider>
          <App />
        </ContentProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}
