"use client"

/**
 * Global Error — last-resort fallback when the root layout fails.
 * Cannot import anything from the theme; renders self-contained HTML/CSS.
 */
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          color: "#fafafa",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "1.5rem",
        }}
      >
        <div style={{ maxWidth: 420, textAlign: "center" }}>
          <div
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#888",
              marginBottom: 8,
            }}
          >
            Critical failure
          </div>
          <h1
            style={{
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 28,
              margin: "0 0 12px",
            }}
          >
            Service unavailable
          </h1>
          <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.6, margin: "0 0 24px" }}>
            A critical problem occurred while loading the application. Try reloading
            the page or come back later.
          </p>
          <button
            onClick={reset}
            style={{
              padding: "8px 16px",
              borderRadius: 6,
              border: "1px solid #333",
              background: "#fafafa",
              color: "#050505",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  )
}
