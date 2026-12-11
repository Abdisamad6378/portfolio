"use client";

import { contact } from "@/data/site";

// Shown instead of Next.js's plain white error screen if something unexpected breaks.
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="pad" style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 24, textAlign: "center" }}>
      <h1 className="sec-title">
        abdisamad<span className="org">.dev</span>
      </h1>
      <p style={{ margin: 0, opacity: 0.7 }}>Something went wrong loading the page.</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn" type="button" onClick={() => reset()} style={{ border: 0, cursor: "pointer" }}>
          <span>Try again</span>
        </button>
        <a className="btn ghost" href={contact.github}>
          <span>GitHub</span>
        </a>
      </div>
    </main>
  );
}
