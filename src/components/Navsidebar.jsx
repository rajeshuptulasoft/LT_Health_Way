import React, { useState, useEffect } from "react";

export const NavSidebar = ({ open: openProp, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const controlled = openProp !== undefined && typeof onOpenChange === "function";
  const open = controlled ? openProp : internalOpen;
  const setOpen = (next) => {
    if (controlled) onOpenChange(next);
    else setInternalOpen(next);
  };
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  /* close on ESC */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* prevent body scroll when open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3500);
  };

  const S = {
    teal: "#00b5c8",
    blue: "#1a3c6e",
    white: "#fff",
  };

  /* ── sidebar panel ── */
  const overlayStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(10,30,60,0.55)",
    zIndex: 9998,
    opacity: open ? 1 : 0,
    pointerEvents: open ? "auto" : "none",
    transition: "opacity 0.3s",
  };

  const panelStyle = {
    position: "fixed",
    top: 0,
    right: 0,
    width: 340,
    maxWidth: "92vw",
    height: "100vh",
    background: S.blue,
    zIndex: 9999,
    transform: open ? "translateX(0)" : "translateX(110%)",
    transition: "transform 0.35s cubic-bezier(.4,0,.2,1)",
    overflowY: "auto",
    padding: "32px 28px 40px",
    boxShadow: "-6px 0 40px rgba(0,0,0,0.25)",
    boxSizing: "border-box",
  };

  const closeBtn = {
    position: "absolute",
    top: 18,
    right: 20,
    background: "rgba(255,255,255,0.12)",
    border: "none",
    width: 36,
    height: 36,
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: 18,
    transition: "background 0.2s",
  };

  const sectionTitle = {
    color: "#fff",
    fontWeight: 700,
    fontSize: 18,
    marginBottom: 14,
    marginTop: 0,
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: 8,
    padding: "11px 14px",
    color: "#fff",
    fontSize: 14,
    outline: "none",
    marginBottom: 12,
    boxSizing: "border-box",
    transition: "border 0.2s",
  };

  const divider = {
    borderTop: "1px solid rgba(255,255,255,0.12)",
    margin: "22px 0",
  };

  const socialBtn = {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.12)",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background 0.2s",
    textDecoration: "none",
  };

  return (
    <>
      {/* ── Overlay ── */}
      <div style={overlayStyle} onClick={() => setOpen(false)} />

      {/* ── Sidebar Panel ── */}
      <div style={panelStyle}>

        {/* Close button */}
        <button
          style={closeBtn}
          onClick={() => setOpen(false)}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,181,200,0.5)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
          aria-label="Close sidebar"
        >
          ✕
        </button>

        {/* Logo */}
        <div style={{ marginBottom: 24, marginTop: 4 }}>
          <a href="/">
            <img
              src="/assets/images/resources/ltwaytohealth.webp"
              alt="L Way To Healthcare"
              style={{ height: 44, objectFit: "contain" }}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "block";
              }}
            />
            <span style={{ display: "none", color: "#fff", fontWeight: 800, fontSize: 18 }}>L Way Healthcare</span>
          </a>
        </div>

        {/* Auth Buttons */}
        <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
          <a
            href="/login"
            style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 7, border: `2px solid ${S.teal}`, color: S.teal, fontWeight: 700, fontSize: 14, textDecoration: "none", background: "transparent", transition: "background 0.2s, color 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
          >
            Login
          </a>
          <a
            href="/register"
            style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 7, background: S.teal, color: "#fff", fontWeight: 700, fontSize: 14, textDecoration: "none", border: `2px solid ${S.teal}`, transition: "background 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#0097aa"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = S.teal; }}
          >
            Register
          </a>
        </div>

        <div style={divider} />

        {/* About Us */}
        <div style={{ marginBottom: 4 }}>
          <h3 style={sectionTitle}>About Us</h3>
          <p style={{ color: "rgba(255,255,255,0.72)", fontSize: 14, lineHeight: 1.75, margin: 0 }}>
            L Way To Healthcare is committed to delivering comprehensive, compassionate, and personalized medical services — from home health care to advanced inpatient rehabilitation — right to your doorstep.
          </p>
        </div>

        <div style={divider} />

        {/* Get A Free Quote */}
        <div>
          <h3 style={sectionTitle}>Get A Free Quote</h3>

          {submitted && (
            <div style={{ background: "rgba(0,200,150,0.15)", border: "1px solid rgba(0,200,150,0.4)", borderRadius: 7, padding: "10px 14px", marginBottom: 14, color: "#6fffd4", fontSize: 13 }}>
              ✓ Message sent! We'll be in touch shortly.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => (e.target.style.border = `1px solid ${S.teal}`)}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(255,255,255,0.18)")}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => (e.target.style.border = `1px solid ${S.teal}`)}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(255,255,255,0.18)")}
            />
            <textarea
              name="message"
              placeholder="Message..."
              rows={4}
              value={form.message}
              onChange={handleChange}
              style={{ ...inputStyle, resize: "vertical", marginBottom: 16 }}
              onFocus={(e) => (e.target.style.border = `1px solid ${S.teal}`)}
              onBlur={(e) => (e.target.style.border = "1px solid rgba(255,255,255,0.18)")}
            />
            <button
              type="submit"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: S.teal, color: "#fff", padding: "12px 28px", borderRadius: 30, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", transition: "background 0.2s, transform 0.15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#0097aa"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>
              SUBMIT NOW
            </button>
          </form>
        </div>

        <div style={divider} />

        {/* Contact Info */}
        <div>
          <h3 style={sectionTitle}>Contact Info</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                icon: (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" fill="none" /><circle cx="12" cy="10" r="3" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" fill="none" /></svg>
                ),
                text: "L1 Way To Healthcare, Bhubaneswar, Odisha",
                href: null,
              },
              {
                icon: (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill="rgba(255,255,255,0.7)" /></svg>
                ),
                text: "+91 90900 50151",
                href: "tel:+919090050151",
              },
              {
                icon: (
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" fill="none" /><path d="M22 6l-10 7L2 6" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" /></svg>
                ),
                text: "Info@waytohealthcare.com",
                href: "mailto:Info@waytohealthcare.com",
              },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
                {item.href ? (
                  <a href={item.href} style={{ color: "rgba(255,255,255,0.72)", fontSize: 14, textDecoration: "none", lineHeight: 1.5 }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = S.teal)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.72)")}
                  >{item.text}</a>
                ) : (
                  <span style={{ color: "rgba(255,255,255,0.72)", fontSize: 14, lineHeight: 1.5 }}>{item.text}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={divider} />

        {/* Social Links */}
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", href: "#" },
            { label: "Twitter/X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z", href: "#" },
            { label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", href: "#" },
            { label: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z", href: "#" },
          ].map((n, i) => (
            <a
              key={i}
              href={n.href}
              style={socialBtn}
              aria-label={n.label}
              onMouseEnter={(e) => (e.currentTarget.style.background = S.teal)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
            >
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
                <path d={n.path} fill="rgba(255,255,255,0.85)" />
              </svg>
            </a>
          ))}
        </div>

      </div>
    </>
  );
};