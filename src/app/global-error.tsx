"use client";

/**
 * Last-resort error boundary. Replaces the root layout when it fails, so it
 * renders its own <html>/<body> and uses inline styles only.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0b0f1a",
          color: "#f4f6fb",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: 16,
        }}
      >
        <main>
          <h1 style={{ fontSize: 32, margin: 0 }}>Something went wrong</h1>
          <p style={{ color: "#b9c0d4", marginTop: 12 }}>Please try again. If the problem continues, come back later.</p>
          <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                background: "#f5b301",
                color: "#0b0f1a",
                border: 0,
                borderRadius: 10,
                padding: "12px 20px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            {/* Plain <a>: full reload is the safest recovery from a root-level error. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- intentional hard navigation */}
            <a href="/" style={{ color: "#f5b301", padding: "12px 20px" }}>
              Go to homepage
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
