import React, { useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

/* Same hero shell + blobs + CTA as Hospital.jsx; banner + image size from subpagesHomeAlign on .hp-hero / .hp-hero-img-wrap. */
const blogHpHeroShell = `
  .hp-hero {
    padding: 0;
    background: #fff;
    overflow: hidden;
  }
  .hp-hero .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    align-items: center;
    gap: 48px;
  }
  .hp-hero-text { flex: 1 1 50%; }
  .hp-hero-text h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 4vw, 46px);
    line-height: 1.2;
    color: #222;
    margin: 0 0 20px;
  }
  .hp-hero-text h1 span { color: #00b4d8; }
  .hp-hero-text p {
    font-family: 'Nunito', sans-serif;
    font-size: 15px;
    color: #666;
    line-height: 1.7;
    max-width: 440px;
    margin: 0 0 20px;
  }
  .hp-blob {
    position: absolute;
    border-radius: 50%;
    background: rgba(0,180,216,0.12);
    animation: blog-hp-pulse 3s ease-in-out infinite;
    pointer-events: none;
  }
  .hp-blob-1 { width: 90px; height: 90px; top: -20px; left: -30px; animation-delay: 0s; }
  .hp-blob-2 { width: 55px; height: 55px; bottom: 20px; right: -15px; animation-delay: 1s; }
  .hp-blob-3 { width: 35px; height: 35px; bottom: -10px; left: 40px; animation-delay: 2s; }
  @keyframes blog-hp-pulse {
    0%, 100% { transform: scale(1); opacity: 0.7; }
    50%       { transform: scale(1.15); opacity: 1; }
  }
  .hp-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 4px;
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    color: #fff;
    padding: 13px 32px;
    border-radius: 30px;
    font-family: 'Nunito', sans-serif;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    border: none;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(0,119,182,0.25);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hp-cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(0,119,182,0.35);
  }
  @media (max-width: 900px) {
    .hp-hero .hp-container { flex-direction: column; }
  }
`;

/* ─── Inline styles (no external CSS file needed) ─── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

  .lt-blog-page * { box-sizing: border-box; margin: 0; padding: 0; }
  .lt-blog-page { font-family: 'Nunito Sans', sans-serif; color: #333; position: relative; z-index: 0; }

  /* ── Layout (same horizontal padding as Hospital .hp-container: 20px) ── */
  .blog-layout {
    max-width: 1140px; margin: 0 auto;
    padding: 60px 20px 80px;
    display: grid; grid-template-columns: 1fr 320px; gap: 40px;
  }
  @media(max-width:900px){ .blog-layout{ grid-template-columns:1fr; } }

  /* ── Main Content ── */
  .blog-main {}

  /* Article card */
  .blog-article {
    background: #fff; border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.07);
    overflow: hidden;
    animation: fadeUp 0.6s ease both;
  }
  .article-img-wrap { position: relative; overflow: hidden; }
  .article-img-wrap img {
    width: 100%; height: 340px; object-fit: cover;
    transition: transform 0.6s ease;
    display: block;
  }
  .blog-article:hover .article-img-wrap img { transform: scale(1.04); }
  .article-date-badge {
    position: absolute; top: 16px; right: 16px;
    background: #2a5298; color: #fff;
    padding: 8px 12px; border-radius: 8px;
    font-size: 0.75rem; font-weight: 700; text-align: center; line-height: 1.3;
  }

  .article-body { padding: 30px 32px; }
  .article-meta {
    display: flex; align-items: center; gap: 20px;
    font-size: 0.82rem; color: #888; margin-bottom: 16px;
  }
  .article-meta span { display: flex; align-items: center; gap: 5px; }
  .article-meta svg { width: 14px; height: 14px; }

  .article-body h2 {
    font-family: 'Playfair Display', serif;
    font-size: 1.75rem; font-weight: 700; color: #1a1a2e;
    margin-bottom: 14px; line-height: 1.35;
  }
  .article-body p {
    font-size: 0.96rem; color: #666; line-height: 1.75; margin-bottom: 14px;
  }

  /* Blockquote */
  .blog-quote {
    border-left: 4px solid #2a5298;
    background: #f0f5ff;
    border-radius: 0 8px 8px 0;
    padding: 22px 24px; margin: 28px 0;
    animation: fadeUp 0.7s 0.2s ease both;
  }
  .blog-quote p {
    font-style: italic; font-size: 1rem; color: #333;
    line-height: 1.7; margin-bottom: 10px;
  }
  .blog-quote cite { font-size: 0.85rem; color: #2a5298; font-weight: 700; }

  /* Sub heading */
  .article-body h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.35rem; color: #1a1a2e;
    margin: 28px 0 12px;
  }

  /* Two-col images */
  .article-img-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 20px 0 28px;
  }
  .article-img-grid img {
    width: 100%; height: 200px; object-fit: cover;
    border-radius: 10px;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
  }
  .article-img-grid img:hover {
    transform: scale(1.03);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  }

  /* Tags & Share */
  .article-footer {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 12px;
    padding: 20px 32px; border-top: 1px solid #eee;
  }
  .tag-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .tag-group strong { font-size: 0.9rem; color: #333; }
  .tag-pill {
    background: #f0f5ff; color: #2a5298;
    border: 1px solid #cdd8f6;
    padding: 4px 14px; border-radius: 20px; font-size: 0.8rem;
    cursor: pointer; transition: all 0.25s;
  }
  .tag-pill:hover { background: #2a5298; color: #fff; }

  .share-group { display: flex; align-items: center; gap: 10px; }
  .share-group strong { font-size: 0.9rem; color: #333; }
  .share-btn {
    width: 34px; height: 34px; border-radius: 50%;
    background: #f4f4f4; border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.25s; color: #555;
  }
  .share-btn:hover { background: #2a5298; color: #fff; transform: translateY(-2px); }

  /* ── Comments ── */
  .comments-section { margin-top: 36px; animation: fadeUp 0.6s 0.1s ease both; }
  .comments-section h4 {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem; color: #1a1a2e; margin-bottom: 20px;
  }
  .comment-card {
    background: #fff; border-radius: 10px;
    box-shadow: 0 2px 14px rgba(0,0,0,0.06);
    padding: 20px 22px; margin-bottom: 16px;
    display: flex; gap: 16px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .comment-card:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,0.1); }
  .comment-avatar {
    width: 48px; height: 48px; border-radius: 50%;
    object-fit: cover; flex-shrink: 0;
  }
  .comment-body { flex: 1; }
  .comment-header {
    display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;
  }
  .comment-author { font-weight: 700; color: #2a5298; font-size: 0.95rem; }
  .comment-date { font-size: 0.78rem; color: #aaa; }
  .comment-text { font-size: 0.88rem; color: #666; line-height: 1.65; margin-top: 6px; }
  .reply-btn {
    background: #2a5298; color: #fff;
    border: none; padding: 6px 16px; border-radius: 5px;
    font-size: 0.78rem; cursor: pointer; font-weight: 600;
    display: flex; align-items: center; gap: 5px;
    transition: background 0.25s, transform 0.2s;
  }
  .reply-btn:hover { background: #1a3c6e; transform: translateX(3px); }

  /* ── Leave a Reply ── */
  .reply-form-section {
    background: #fff; border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.07);
    padding: 32px; margin-top: 36px;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .reply-form-section h4 {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem; color: #1a1a2e; margin-bottom: 6px;
  }
  .reply-form-section p { font-size: 0.85rem; color: #999; margin-bottom: 20px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .form-input, .form-textarea {
    width: 100%; padding: 12px 16px;
    border: 1px solid #dde3f0; border-radius: 8px;
    font-family: inherit; font-size: 0.9rem; color: #333;
    outline: none; transition: border-color 0.25s, box-shadow 0.25s;
    background: #fafbff;
  }
  .form-input:focus, .form-textarea:focus {
    border-color: #2a5298;
    box-shadow: 0 0 0 3px rgba(42,82,152,0.1);
  }
  .form-textarea { min-height: 120px; resize: vertical; margin-bottom: 20px; }
  .submit-btn {
    background: #2a5298; color: #fff;
    border: none; padding: 13px 32px; border-radius: 8px;
    font-family: inherit; font-size: 0.95rem; font-weight: 700;
    cursor: pointer; display: flex; align-items: center; gap: 8px;
    transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
  }
  .submit-btn:hover {
    background: #1a3c6e; transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(42,82,152,0.35);
  }

  /* ── Sidebar ── */
  .blog-sidebar { display: flex; flex-direction: column; gap: 28px; }

  .sidebar-card {
    background: #fff; border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.07);
    overflow: hidden;
    animation: fadeUp 0.7s 0.15s ease both;
  }
  .sidebar-card-body { padding: 22px; }

  /* Search */
  .search-wrap { display: flex; }
  .search-wrap input {
    flex: 1; padding: 11px 16px;
    border: 1px solid #dde3f0; border-right: none;
    border-radius: 8px 0 0 8px; font-family: inherit;
    font-size: 0.9rem; outline: none;
    transition: border-color 0.25s;
  }
  .search-wrap input:focus { border-color: #2a5298; }
  .search-wrap button {
    background: #2a5298; color: #fff;
    border: none; padding: 0 18px;
    border-radius: 0 8px 8px 0; cursor: pointer;
    font-size: 1rem; transition: background 0.25s;
  }
  .search-wrap button:hover { background: #1a3c6e; }

  /* Section title */
  .sidebar-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.1rem; font-weight: 700; color: #1a1a2e;
    margin-bottom: 18px; padding-bottom: 10px;
    border-bottom: 2px solid #eef2fb;
    display: flex; align-items: center; gap: 8px;
  }
  .sidebar-title::before {
    content: '';
    width: 4px; height: 18px;
    background: #2a5298; border-radius: 2px; display: inline-block;
  }

  /* Categories */
  .category-item {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 14px; border-radius: 8px; cursor: pointer;
    margin-bottom: 6px; font-size: 0.9rem; font-weight: 600;
    transition: all 0.25s;
    color: #444;
  }
  .category-item:hover, .category-item.active {
    background: #2a5298; color: #fff;
  }
  .category-count {
    background: rgba(255,255,255,0.25);
    padding: 2px 9px; border-radius: 12px; font-size: 0.78rem;
  }
  .category-item:not(.active) .category-count {
    background: #eef2fb; color: #2a5298;
  }

  /* Recent Posts */
  .recent-post {
    display: flex; gap: 12px; margin-bottom: 16px;
    cursor: pointer; padding: 8px; border-radius: 8px;
    transition: background 0.25s;
  }
  .recent-post:hover { background: #f4f7ff; }
  .recent-post img {
    width: 70px; height: 60px; object-fit: cover; border-radius: 8px; flex-shrink: 0;
  }
  .recent-post-info { flex: 1; }
  .recent-post-date { font-size: 0.75rem; color: #2a5298; margin-bottom: 4px; }
  .recent-post-title { font-size: 0.88rem; font-weight: 700; color: #1a1a2e; line-height: 1.35; }

  /* Tags Cloud */
  .tags-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
  .cloud-tag {
    background: #f0f5ff; border: 1px solid #cdd8f6;
    color: #2a5298; padding: 5px 14px; border-radius: 20px;
    font-size: 0.82rem; cursor: pointer; font-weight: 600;
    transition: all 0.25s;
  }
  .cloud-tag:hover { background: #2a5298; color: #fff; transform: translateY(-2px); }

  /* ── Keyframes ── */
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

/* Blog-specific CSS only; subpagesHomeAlignCss is injected separately (same as Doctor_joinUs.jsx). */
const blogPageStyles = `${blogHpHeroShell}\n${styles}`;

/* Same hero DOM + classes as Hospital.jsx (hp-hero, hp-container, hp-hero-img-wrap, blobs). */
function BlogHeroSection() {
  return (
    <section className="hp-hero">
      <div className="hp-container">
        <div className="hp-hero-text">
          <h1>
            Blog &amp; <span>Wellness</span>,<br />
            Stories for you
          </h1>
          <p>
            Expert articles, tips, and updates from L.T Way to Healthcare—so you can make informed choices for you and your family.
          </p>
          <a href="#blog-article" className="hp-cta-btn">
            <i className="fas fa-book-open" aria-hidden />
            Read article
          </a>
        </div>
        <div className="hp-hero-img-wrap" style={{ position: "relative" }}>
          <div className="hp-blob hp-blob-1" />
          <div className="hp-blob hp-blob-2" />
          <div className="hp-blob hp-blob-3" />
          <img
            src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=700&q=80"
            alt="Reading and writing health blog content"
            onError={e => {
              e.target.src = "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700&q=80";
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ── Data ── */
const categories = [
  { label: "Eye treatment", count: 12 },
  { label: "Ophthalmology", count: 15, active: true },
  { label: "Paediatric", count: "06" },
  { label: "Medical Health", count: 20 },
  { label: "Dental Clinic", count: 14 },
  { label: "Oral Health", count: "05" },
];

const recentPosts = [
  {
    date: "March 19, 2026",
    title: "Top Reasons to Visit a Professional Dental Clinic",
    img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=140&q=70",
  },
  {
    date: "April 19, 2026",
    title: "The Importance of Regular Visits to a Dental Clinic",
    img: "https://images.unsplash.com/photo-1588776814546-1ffbb3e6d72c?w=140&q=70",
  },
  {
    date: "June 18, 2026",
    title: "Your Guide to a Modern Dental Clinic",
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=140&q=70",
  },
];

const cloudTags = ["Dental Service", "Health Care", "Oral Health", "Eye Care", "Eye Checkup", "Protect Eyes", "Vision Care", "Geometrical"];

const comments = [
  {
    name: "Theresa Webb",
    date: "02 June 2026 at 03:30 pm",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "The wise man therefore always holds in these matters to this principle of selection. He rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains to the selection point. But in certain to all this circumstances.",
  },
  {
    name: "Cameron Williamson",
    date: "02 June 2026 at 03:30 pm",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "The wise man therefore always holds in these matters to this principle of selection. He rejects pleasures to secure other greater pleasures, or else he endures pains to avoid worse pains to the selection point. But in certain to all this circumstances.",
  },
];

/* ── SVG Icons ── */
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const CommentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

/* ── Main Component ── */
export const Blog = () => {
  const [activeCategory, setActiveCategory] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  return (
    <>
      <CustomCursor />
      <style>{blogPageStyles}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="hh-page lt-home-type lt-blog-page">
        <BlogHeroSection />

        {/* Main Layout */}
        <div className="blog-layout">

          {/* ── LEFT: Article + Comments + Form ── */}
          <main className="blog-main">

            {/* Article Card */}
            <article className="blog-article" id="blog-article">
              <div className="article-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80"
                  alt="Dental team"
                />
                <div className="article-date-badge">12<br/>Nov</div>
              </div>

              <div className="article-body">
                <div className="article-meta">
                  <span><UserIcon /> BY ADMIN</span>
                  <span><CommentIcon /> Comments (25)</span>
                  <span><ClockIcon /> 4 Min Read</span>
                </div>

                <h2>Why Choosing the Right Dental Clinic Matters for Your Smile</h2>

                <p>
                  Dut engine ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  Duis aute irure dolor in the reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p>
                  The wise man therefore always holds in these matters to this principle of selection. He rejects pleasures to secure
                  other greater pleasures, or else he endures pains to avoid worse pains to the selection point.
                </p>

                {/* Blockquote */}
                <blockquote className="blog-quote">
                  <p>
                    "Globally cultivate ubiquitous growth strategies before team building users. Dramatically transform effective
                    internal or "organic" sources for sound e-services. Authoritatively harness performance based customer service
                    via intermandated"
                  </p>
                  <cite>Kane Williamson / CEO</cite>
                </blockquote>

                <h3>The Importance of Regular Visits to a Dental Clinic</h3>
                <p>
                  Dut engine ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  Duis aute irure dolor in the reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>

                {/* Two-col images */}
                <div className="article-img-grid">
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffbb3e6d72c?w=500&q=75"
                    alt="Dental procedure"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=500&q=75"
                    alt="Dental check"
                  />
                </div>
              </div>

              {/* Tags & Share */}
              <div className="article-footer">
                <div className="tag-group">
                  <strong>Tags :</strong>
                  {["Eye Care", "Health", "Management"].map(t => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
                <div className="share-group">
                  <strong>Share :</strong>
                  {[
                    { label: "Facebook", icon: "fab fa-facebook-f" },
                    { label: "Twitter", icon: "fab fa-twitter" },
                    { label: "LinkedIn", icon: "fab fa-linkedin-in" },
                    { label: "Instagram", icon: "fab fa-instagram" },
                  ].map((s, i) => (
                    <button key={i} type="button" className="share-btn" aria-label={s.label} title={s.label}>
                      <i className={s.icon} aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
            </article>

            {/* Comments */}
            <section className="comments-section">
              {comments.map((c, i) => (
                <div className="comment-card" key={i}>
                  <img className="comment-avatar" src={c.avatar} alt={c.name} />
                  <div className="comment-body">
                    <div className="comment-header">
                      <div>
                        <div className="comment-author">{c.name}</div>
                        <div className="comment-date">{c.date}</div>
                      </div>
                      <button className="reply-btn">REPLY <ArrowIcon /></button>
                    </div>
                    <p className="comment-text">{c.text}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Leave a Reply */}
            <div className="reply-form-section">
              <h4>Leave A Reply</h4>
              <p>By using form u agree with the message sorage, you can contact us directly now</p>
              <div className="form-row">
                <input
                  className="form-input"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  className="form-input"
                  placeholder="Your Email"
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <textarea
                className="form-textarea"
                placeholder="Write your message..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
              />
              <button className="submit-btn">
                <ArrowIcon /> SUBMIT NOW
              </button>
            </div>
          </main>

          {/* ── RIGHT: Sidebar ── */}
          <aside className="blog-sidebar">

            {/* Search */}
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <div className="search-wrap">
                  <input placeholder="Search..." />
                  <button type="button" aria-label="Search"><i className="fas fa-search" aria-hidden /></button>
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <div className="sidebar-title">Categories</div>
                {categories.map((cat, i) => (
                  <div
                    key={i}
                    className={`category-item${activeCategory === i ? " active" : ""}`}
                    onClick={() => setActiveCategory(i)}
                  >
                    {cat.label}
                    <span className="category-count">({cat.count})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <div className="sidebar-title">Recent Post</div>
                {recentPosts.map((post, i) => (
                  <div className="recent-post" key={i}>
                    <img src={post.img} alt={post.title} />
                    <div className="recent-post-info">
                      <div className="recent-post-date"><i className="fas fa-calendar-alt" style={{ marginRight: 6 }} aria-hidden />{post.date}</div>
                      <div className="recent-post-title">{post.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags Cloud */}
            <div className="sidebar-card">
              <div className="sidebar-card-body">
                <div className="sidebar-title">Tags Cloud</div>
                <div className="tags-cloud">
                  {cloudTags.map(tag => (
                    <span key={tag} className="cloud-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        </div>
        <NewsletterSection
          title="Ready to Begin Your Journey to Wellness?"
          text="Whether you are a patient, partner, or future team member, we are here to support your next step."
        />
        <SiteFooter />
      </div>
    </>
  );
};