"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setError(null);

    const formData = new FormData(event.target);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: formData.get("to"),
          subject: formData.get("subject"),
          html: `<p>${formData.get("message")}</p>`,
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error);

      setStatus("sent");
    } catch (err) {
      setError(err.message);
      setStatus("idle");
    }
  }

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600&family=Source+Serif+4:wght@600;700&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
        }

        :root {
          --bg: #f6f4f0;
          --card: #ffffff;
          --text: #1a1a1a;
          --muted: #6b6b6b;
          --border: #e2dfd9;
          --accent: #1a73e8;
          --success-bg: #ecfaf1;
          --error: #c53030;
          --error-bg: #fef2f2;
          --input-bg: #fafaf8;
          --input-focus: #f0f0ec;
          --radius: 10px;
        }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          -webkit-font-smoothing: antialiased;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        input:focus, textarea:focus {
          outline: none;
          background: var(--input-focus);
          border-color: var(--accent);
        }

        button:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        button:active:not(:disabled) {
          transform: translateY(0);
        }
      `}</style>

      <main style={{ width: "100%", maxWidth: 460 }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 20,
            fontSize: 13,
            color: "var(--muted)",
            marginBottom: 16,
          }}>
            <span style={{
              width: 7, height: 7,
              borderRadius: "50%",
              background: "var(--accent)",
              display: "inline-block",
            }} />
            sendgrid-nextjs
          </div>

          <h1 style={{
            fontFamily: "'Source Serif 4', serif",
            fontSize: 30,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}>
            Send an email
          </h1>
          <p style={{
            color: "var(--muted)",
            fontSize: 15,
            marginTop: 6,
            lineHeight: 1.5,
          }}>
            Compose and send a transactional email through your API route.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 28,
          boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.02)",
        }}>
          {status === "sent" ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{
                width: 48, height: 48,
                borderRadius: "50%",
                background: "var(--success-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: 22,
                color: "#1e7e45",
                fontWeight: 600,
              }}>
                ✓
              </div>
              <p style={{
                fontFamily: "'Source Serif 4', serif",
                fontSize: 20,
                fontWeight: 600,
                marginBottom: 6,
              }}>
                Email sent
              </p>
              <p style={{
                color: "var(--muted)",
                fontSize: 14,
                marginBottom: 24,
              }}>
                Your message was delivered to SendGrid successfully.
              </p>
              <button
                onClick={() => setStatus("idle")}
                style={{
                  ...btnBase,
                  background: "var(--input-bg)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <fieldset disabled={status === "sending"} style={{
                border: "none",
                padding: 0,
                margin: 0,
                opacity: status === "sending" ? 0.6 : 1,
                transition: "opacity 0.2s",
              }}>
                <div style={{ marginBottom: 18 }}>
                  <label htmlFor="to" style={labelStyle}>Recipient</label>
                  <input
                    id="to"
                    name="to"
                    type="email"
                    required
                    placeholder="user@example.com"
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: 18 }}>
                  <label htmlFor="subject" style={labelStyle}>Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    required
                    placeholder="Welcome to our platform"
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: 22 }}>
                  <label htmlFor="message" style={labelStyle}>Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your email content here…"
                    style={{ ...inputStyle, resize: "vertical", minHeight: 100 }}
                  />
                </div>

                {error && (
                  <div style={{
                    background: "var(--error-bg)",
                    color: "var(--error)",
                    fontSize: 13,
                    padding: "10px 14px",
                    borderRadius: 8,
                    marginBottom: 18,
                    lineHeight: 1.4,
                  }}>
                    {error}
                  </div>
                )}

                <button type="submit" style={btnBase}>
                  {status === "sending" ? (
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        width: 14, height: 14,
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#fff",
                        borderRadius: "50%",
                        display: "inline-block",
                        animation: "spin 0.6s linear infinite",
                      }} />
                      Sending…
                    </span>
                  ) : "Send email"}
                </button>
              </fieldset>
            </form>
          )}
        </div>

        {/* Footer */}
        <p style={{
          textAlign: "center",
          fontSize: 12,
          color: "var(--muted)",
          marginTop: 20,
          opacity: 0.7,
        }}>
          Emails sent via{" "}
          <code style={{
            fontFamily: "monospace",
            background: "var(--card)",
            padding: "2px 6px",
            borderRadius: 4,
            border: "1px solid var(--border)",
            fontSize: 11,
          }}>
            /api/send-email
          </code>
        </p>
      </main>
    </>
  );
}

const labelStyle = {
  display: "block",
  fontSize: 13,
  fontWeight: 500,
  color: "#6b6b6b",
  marginBottom: 6,
  letterSpacing: "0.01em",
};

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  fontSize: 15,
  fontFamily: "'DM Sans', sans-serif",
  border: "1px solid #e2dfd9",
  borderRadius: 8,
  background: "#fafaf8",
  color: "#1a1a1a",
  transition: "border-color 0.15s, background 0.15s",
};

const btnBase = {
  width: "100%",
  padding: "12px 20px",
  fontSize: 15,
  fontWeight: 500,
  fontFamily: "'DM Sans', sans-serif",
  borderRadius: 8,
  border: "none",
  background: "#1a73e8",
  color: "#fff",
  cursor: "pointer",
  transition: "all 0.15s ease",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
