// Build-time only: renders the page to HTML so crawlers that don't run
// JavaScript still get the full content. Used by scripts/prerender.js.
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export function render(url = "/") {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
  );
}
