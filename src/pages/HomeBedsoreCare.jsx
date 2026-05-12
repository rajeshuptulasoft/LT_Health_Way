import React, { useState, useEffect, useRef } from "react";
import { CustomCursor } from "../components/CustomCursor";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
import {
  LineIconArrowRight,
  LineIconArrowLeft,
  LineIconChevronDown,
  LineIconCheck,
  LineIconClipboard,
  LineIconClockLine,
  LineIconHeart,
  LineIconHospital,
  LineIconPhone,
  LineIconQuote,
  LineIconPlus,
  LineIconX,
  LineIconUsers,
  LineIconTrendUp,
  LineIconStethoscope,
} from "../components/PageLineIcons";

/* ─── Design Tokens ─────────────────────────────────────────── */
const S = {
  teal: "#00b5c8",
  tealDark: "#0097aa",
  tealLight: "#e6f9fb",
  tealExtraLight: "#f0fbfd",
  blue: "#1a3c6e",
  gray: "#666",
  lightGray: "#f4f8fb",
  accent1: "#ff6b6b",
  accent2: "#f97040",
  accent3: "#22c97a",
};

const SECTION_IMG_FALLBACK =
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80&auto=format&fit=crop";

const SECTION_IMG = {
  hero: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80&auto=format&fit=crop",
  specialized: "https://images.unsplash.com/photo-1631217b228b1b89f396b741fb092e575db0d2b43?w=900&q=80&auto=format&fit=crop",
  advantage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop",
  healing: "https://images.unsplash.com/photo-1599304346991-b6b27d39ba1d?w=900&q=80&auto=format&fit=crop",
  testimonials: "https://images.unsplash.com/photo-1584820927498-cfe52129dd1e?w=900&q=80&auto=format&fit=crop",
  faq: "https://images.unsplash.com/photo-1516549655169-df83a0774518?w=900&q=80&auto=format&fit=crop",
  cta: "https://images.unsplash.com/photo-1538108149393-fbbd73099215?w=900&q=80&auto=format&fit=crop",
};

const splitImageCss = `
  .dg-split-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: clamp(28px, 4vw, 52px);
    margin-bottom: clamp(36px, 5vw, 52px);
  }
  .dg-split-track { will-change: transform, opacity; }
  @media (prefers-reduced-motion: reduce) {
    .dg-split-track { transition: none !important; opacity: 1 !important; transform: none !important; }
  }
  .dg-frame-circle {
    width: min(280px, 82vw);
    height: min(280px, 82vw);
    max-width: 300px;
    max-height: 300px;
    margin: 0 auto;
    border-radius: 50%;
    overflow: hidden;
    border: 4px solid rgba(0, 181, 200, 0.28);
    box-shadow: 0 22px 56px rgba(0, 181, 200, 0.2);
    flex-shrink: 0;
  }
  .dg-frame-circle img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .dg-frame-square {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    border-radius: 20px;
    overflow: hidden;
    border: 3px solid rgba(0, 181, 200, 0.22);
    box-shadow: 0 18px 48px rgba(0, 181, 200, 0.14);
  }
  .dg-frame-square img { width: 100%; height: 260px; object-fit: cover; display: block; }
  .hbc-hero-photo {
    width: 100%;
    min-height: 380px;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 20px 56px rgba(0, 151, 170, 0.2);
  }
  .hbc-hero-photo img {
    width: 100%;
    height: 100%;
    min-height: 380px;
    object-fit: cover;
    display: block;
    animation: hbcHeroFloat 5.5s ease-in-out infinite;
  }
  @keyframes hbcHeroFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .hbc-hero-photo img { animation: none !important; }
  }
`;

/* ─── Global Animation CSS ───────────────────────────────────── */
const animCss = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,700;1,400&display=swap');

  .hbc-page * { box-sizing: border-box; }
  .hbc-page { font-family: 'Plus Jakarta Sans', sans-serif; color: ${S.blue}; }

  /* ── Scroll reveal with better easing ── */
  .fade-up {
    opacity: 0;
    transform: translateY(42px);
    transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    will-change: opacity, transform;
  }
  .fade-up.visible { opacity: 1; transform: translateY(0); }

  .stagger > * {
    opacity: 0;
    transform: translateY(32px) scale(0.97);
    transition: opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    will-change: opacity, transform;
  }
  .stagger.visible > *:nth-child(1) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.05s; }
  .stagger.visible > *:nth-child(2) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.15s; }
  .stagger.visible > *:nth-child(3) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.25s; }
  .stagger.visible > *:nth-child(4) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.35s; }

  /* ── Hero text animation ── */
  @keyframes heroSlideIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hero-line1 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.12s both; }
  .hero-line2 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.28s both; }
  .hero-line3 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.42s both; }
  .hero-btns { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.58s both; }

  /* ── Floating blobs ── */
  @keyframes blobFloat {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-20px) scale(1.05); }
  }
  @keyframes blobFloat2 {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(8deg); }
  }
  @keyframes blobFloat3 {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-25px) scale(1.06); }
  }
  .blob1 { animation: blobFloat 7.5s cubic-bezier(0.4, 0.0, 0.2, 1) infinite; }
  .blob2 { animation: blobFloat2 9s cubic-bezier(0.4, 0.0, 0.2, 1) infinite; }
  .blob3 { animation: blobFloat3 8s cubic-bezier(0.4, 0.0, 0.2, 1) infinite 0.5s; }

  /* ── Pulse ring animations ── */
  @keyframes pulseRing {
    0% { box-shadow: 0 0 0 0 rgba(0, 181, 200, 0.7); }
    50% { box-shadow: 0 0 0 10px rgba(0, 181, 200, 0.4); }
    100% { box-shadow: 0 0 0 18px rgba(0, 181, 200, 0); }
  }
  @keyframes pulseRing2 {
    0% { box-shadow: 0 0 0 0 rgba(0, 151, 170, 0.8); }
    50% { box-shadow: 0 0 0 12px rgba(0, 151, 170, 0.35); }
    100% { box-shadow: 0 0 0 20px rgba(0, 151, 170, 0); }
  }
  .pulse-icon { animation: pulseRing 3s ease-out infinite; }
  .pulse-icon-alt { animation: pulseRing2 3.2s ease-out infinite; }

  /* ── Card hover lift ── */
  .card-lift {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform, box-shadow;
  }
  .card-lift:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 181, 200, 0.22) !important;
  }

  /* ── Gradient text ── */
  .grad-text {
    background: linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 60%, ${S.blue} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── CTA button with shimmer ── */
  .oip-cta-btn {
    background: linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 100%);
    color: #fff !important;
    box-shadow: 0 8px 28px rgba(0, 181, 200, 0.38);
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
    position: relative;
    overflow: hidden;
  }
  .oip-cta-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }
  .oip-cta-btn:hover::before { left: 100%; }
  .oip-cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 38px rgba(0, 181, 200, 0.52);
  }

  /* ── Stat animations ── */
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.8) translateY(20px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  .stat-val { animation: countUp 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both; }

  /* ── Shimmer effect ── */
  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 200%; }
  }
  .stat-card { position: relative; overflow: hidden; }
  .stat-card::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.22), transparent);
    animation: shimmer 3.5s ease-in-out infinite;
  }

  /* ── Gradient shift animation ── */
  @keyframes gradShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  .hero-grad-art {
    background: linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 30%, ${S.blue} 60%, #00cfe0 100%);
    background-size: 300% 300%;
    animation: gradShift 9s ease infinite;
    border-radius: 24px;
    position: relative;
    overflow: hidden;
  }

  /* ── Scroll indicator bounce ── */
  @keyframes scrollBounce {
    0%, 100% { transform: translateY(0); opacity: 1; }
    50% { transform: translateY(12px); opacity: 0.6; }
  }
  .scroll-ind { animation: scrollBounce 2s ease-in-out infinite; }

  /* ── FAQ smooth expand ── */
  .faq-body {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94), padding 0.35s;
    padding-bottom: 0;
  }
  .faq-body.open {
    max-height: 360px;
    padding-bottom: 22px;
  }

  /* ── Testimonial slide ── */
  @keyframes fadeSlide {
    from { opacity: 0; transform: translateX(25px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .testi-card { animation: fadeSlide 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both; }

  /* ── Responsive animations ── */
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }

  @media (max-width: 768px) {
    .dg-split-row { flex-direction: column; }
    .stagger { grid-template-columns: 1fr 1fr !important; }
  }

  @media (max-width: 640px) {
    .dg-split-row { flex-direction: column; }
    .stagger { grid-template-columns: 1fr !important; }
    .hero-line1, .hero-line2, .hero-line3, .hero-btns { animation-delay: 0s !important; }
  }
`;

/* ─── Scroll Reveal Hook ─────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up, .stagger");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useElementInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function SplitImageText({
  imageSrc,
  imageAlt,
  imageLeft = true,
  frame = "square",
  marginBottom = 44,
  children,
}) {
  const [ref, inView] = useElementInView(0.12);
  const slide = 52;
  const imgHidden = imageLeft ? `translateX(-${slide}px)` : `translateX(${slide}px)`;
  const textHidden = imageLeft ? `translateX(${slide}px)` : `translateX(-${slide}px)`;
  const frameClass = frame === "circle" ? "dg-frame-circle" : "dg-frame-square";

  return (
    <div ref={ref} className="dg-split-row" style={{ marginBottom }}>
      <div
        className="dg-split-track"
        style={{
          flex: "1 1 280px",
          display: "flex",
          justifyContent: "center",
          order: imageLeft ? 0 : 2,
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : imgHidden,
          transition: "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className={frameClass}>
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            onError={(e) => {
              if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
            }}
          />
        </div>
      </div>
      <div
        className="dg-split-track"
        style={{
          flex: "1 1 300px",
          minWidth: 0,
          order: imageLeft ? 1 : 0,
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : textHidden,
          transition:
            "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Hero Gradient Illustration ────────────────────────────── */
const HeroGradientArt = () => (
  <div className="hero-grad-art" style={{ width:"100%", height:"100%", minHeight:380, display:"flex", alignItems:"center", justifyContent:"center" }}>
    {/* floating blobs */}
    <div className="blob1" style={{ position:"absolute", top:"10%", left:"8%", width:88, height:88, borderRadius:"50%", background:"rgba(255,255,255,0.12)" }} />
    <div className="blob2" style={{ position:"absolute", bottom:"12%", right:"6%", width:66, height:66, borderRadius:"50%", background:"rgba(255,255,255,0.09)" }} />
    <div className="blob3" style={{ position:"absolute", top:"48%", right:"18%", width:48, height:48, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />

    {/* central illustration */}
    <div style={{ textAlign:"center", zIndex:2, padding:"0 16px" }}>
      {/* Nurse / wound care icon */}
      <svg width="108" height="108" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="54" fill="rgba(255,255,255,0.10)" />
        {/* person silhouette */}
        <circle cx="60" cy="36" r="14" fill="rgba(255,255,255,0.88)" />
        <path d="M32 92c0-15.5 12.5-28 28-28s28 12.5 28 28" fill="rgba(255,255,255,0.70)" />
        {/* cross badge */}
        <rect x="78" y="20" width="24" height="24" rx="12" fill="rgba(255,255,255,0.95)" />
        <rect x="88" y="24" width="4" height="16" rx="2" fill="#00b5c8" />
        <rect x="82" y="30" width="16" height="4" rx="2" fill="#00b5c8" />
        {/* wound/dressing icon */}
        <rect x="36" y="75" width="48" height="18" rx="5" fill="rgba(255,255,255,0.30)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
        <path d="M44 84h32" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3" />
      </svg>

      {/* chip labels */}
      <div style={{ display:"flex", gap:8, justifyContent:"center", marginTop:18, flexWrap:"wrap" }}>
        {["Certified Nurses","Pain Relief","Wound Care"].map((label) => (
          <span key={label} style={{ background:"rgba(255,255,255,0.18)", backdropFilter:"blur(8px)", color:"#fff", padding:"6px 14px", borderRadius:20, fontSize:12, fontWeight:600, border:"1px solid rgba(255,255,255,0.30)" }}>
            {label}
          </span>
        ))}
      </div>
    </div>

    {/* pulse rings */}
    {[["12%","12%"],["78%","70%"]].map(([t,l],i) => (
      <div key={i} style={{ position:"absolute", top:t, left:l, width:34, height:34, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.28)", animation:`pulseRing ${2+i}s ease-out infinite` }} />
    ))}
  </div>
);

/* ─── Wound Stage Visual ─────────────────────────────────────── */
const WoundStageVisual = () => {
  const stages = [
    { label:"Stage 1", color:"#fcd34d", desc:"Redness, skin intact" },
    { label:"Stage 2", color:"#fb923c", desc:"Partial skin loss" },
    { label:"Stage 3", color:"#f87171", desc:"Full thickness loss" },
    { label:"Stage 4", color:"#dc2626", desc:"Deep tissue damage" },
  ];
  return (
    <div style={{ background:"linear-gradient(135deg,#fff9f5 0%,#fff3ee 100%)", borderRadius:20, padding:"32px 28px", border:"1px solid rgba(251,146,60,0.18)" }}>
      <h4 style={{ color:S.blue, fontWeight:700, fontSize:15, marginBottom:20, textAlign:"center" }}>Bedsore Stages We Treat</h4>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {stages.map((st, i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:42, height:42, borderRadius:"50%", background:st.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:11, flexShrink:0, boxShadow:`0 4px 12px ${st.color}55` }}>
              {i+1}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, color:S.blue, fontSize:13 }}>{st.label}</div>
              <div style={{ fontSize:12, color:S.gray }}>{st.desc}</div>
            </div>
            <div style={{ width:80, height:8, borderRadius:4, background:"#f1f5f9", overflow:"hidden" }}>
              <div style={{ width:`${(i+1)*25}%`, height:"100%", borderRadius:4, background:st.color, transition:"width 1s ease" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── Stats ──────────────────────────────────────────────────── */
const stats = [
  { val:"200+", label:"Patients Served" },
  { val:"Stage 1–4", label:"All Stages Treated" },
  { val:"98%", label:"Wound Healing Rate" },
  { val:"Same Day", label:"Nurse Dispatch" },
];

/* ─── Main Component ─────────────────────────────────────────── */
export const HomeBedsoreCare = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  useScrollReveal();

  const testimonials = [
    { initials:"A.K.", name:"A. Kumar", role:"Family Member, Cuttack", text:"We were so worried about my father's condition. The bedsore care attendant in Cuttack was a lifesaver. My father had stage-3 sores and we are so grateful for the dedicated, expert care." },
    { initials:"P.S.", name:"P. Sahoo", role:"Patient, Puri", text:"The preventative advice and care plan we received was exceptional. We were able to address the issue before it worsened. The nurse was thorough and caring. Highly recommended." },
    { initials:"S.N.", name:"S. Nanda", role:"Caregiver, Bhubaneswar", text:"My mother developed bedsores after a long surgery recovery. The daily dressing changes and repositioning guidance from the nurse made a visible difference within two weeks." },
  ];

  const faqs = [
    { q:"What is a bedsore and who is at risk?", a:"Bedsores (pressure ulcers) are wounds that form when sustained pressure cuts off blood supply to the skin. They most commonly affect bedridden patients, wheelchair users, elderly individuals, post-surgical patients, and those with diabetes or circulation problems. Any person with reduced mobility is at risk." },
    { q:"How do you treat bedsores at home?", a:"Our certified nurses perform thorough wound assessment to determine the stage of the bedsore, followed by professional cleaning, debridement (removal of damaged tissue), sterile dressing changes, infection control, and pain management. We also guide family members on repositioning techniques and skin care routines between visits." },
    { q:"Do you provide equipment to prevent bedsores?", a:"Yes. We can advise on and help arrange pressure-relief mattresses, foam wedges, heel protectors, and other positioning aids that significantly reduce the risk of new pressure sores developing or existing sores worsening. Our nurses will assess your home setup and recommend the most suitable equipment." },
    { q:"How many visits per week are needed?", a:"Frequency depends on the wound's severity and stage. Early-stage sores may require 2–3 visits per week, while advanced or infected wounds often need daily nursing visits. After the first assessment, our nurse will create a visit schedule tailored to your loved one's specific needs." },
  ];

  return (
    <>
      <CustomCursor />
      <style>{animCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="hbc-page hh-page lt-home-type">

          {/* ══════════════════════════════════════════════
              HERO
          ══════════════════════════════════════════════ */}
          <section className="oip-hero" style={{ position:"relative", overflow:"hidden", background:"linear-gradient(135deg,#f0fbfd 0%,#e4f6fa 40%,#daf0f5 100%)", paddingBottom:0 }}>
            <div style={{ position:"absolute", top:-80, right:-80, width:340, height:340, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,181,200,0.12) 0%,transparent 70%)", pointerEvents:"none" }} />
            <div style={{ position:"absolute", bottom:-60, left:-60, width:260, height:260, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,151,170,0.09) 0%,transparent 70%)", pointerEvents:"none" }} />

            <div className="container">
              <div className="oip-hero-inner">
                <div className="oip-hero-text">
                  <div className="hero-line1 oip-hero-kicker" style={{ display:"inline-flex", alignItems:"center", gap:8 }}>
                    <span style={{ width:8, height:8, borderRadius:"50%", background:S.teal, display:"inline-block" }} />
                    Bedsore Care
                  </div>
                  <h1 className="hero-line2" style={{ marginBottom:18, fontFamily:"'Fraunces', serif" }}>
                    Expert <span className="grad-text">Bedsore Care,</span> For<br />a Swift Recovery
                  </h1>
                  <p className="hero-line3" style={{ maxWidth:560, marginBottom:32, color:S.gray, lineHeight:1.8 }}>
                    Our certified nurses provide specialized and compassionate bedsore care, right in the comfort of your home. We focus on healing, pain relief, and prevention.
                  </p>
                  <div className="hero-btns" style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                    <a href="#" className="oip-cta-btn" style={{ padding:"13px 30px", borderRadius:10, fontWeight:700, textDecoration:"none", fontSize:15 }}>
                      Book a Nurse Visit
                    </a>
                    <a href="#" style={{ border:`2px solid ${S.teal}`, color:S.teal, padding:"13px 30px", borderRadius:8, fontWeight:600, textDecoration:"none", fontSize:15, transition:"all 0.2s" }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=S.teal; e.currentTarget.style.color="#fff"; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.color=S.teal; }}
                    >
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="oip-hero-media">
                  <div className="oip-hero-img" style={{ borderRadius:24, overflow:"hidden" }}>
                    <HeroGradientArt />
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-ind" style={{ textAlign:"center", paddingBottom:24 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12l7 7 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              STATS STRIP
          ══════════════════════════════════════════════ */}
          <section style={{ background:`linear-gradient(135deg,${S.teal} 0%,${S.tealDark} 100%)`, padding:"32px 0" }}>
            <div className="container">
              <div className="stagger" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
                {stats.map((s,i) => (
                  <div key={i} className="stat-card" style={{ textAlign:"center", color:"#fff", padding:"16px 0" }}>
                    <div className="stat-val" style={{ fontSize:"clamp(22px,2.8vw,34px)", fontWeight:800, letterSpacing:-0.5, animationDelay:`${i*0.1}s` }}>{s.val}</div>
                    <div style={{ fontSize:13, opacity:0.88, marginTop:4, fontWeight:500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 2 — Specialized Care + 2×2 Services
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:"#fff" }}>
            <div className="container">
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"start" }}>

                {/* Left */}
                <div className="fade-up">
                  <h2 style={{ fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.blue, marginBottom:16, fontFamily:"'Fraunces', serif" }}>
                    Specialized Care for Healing and Comfort
                  </h2>
                  <p style={{ color:S.gray, lineHeight:1.8, marginBottom:28 }}>
                    We provide expert bedsore care, focusing on proper treatment, pain management, and preventative measures to ensure a safe and comfortable recovery for your loved one in the home environment.
                  </p>
                  {[
                    { label:"Certified Nurses", desc:"Our team is composed of licensed nurses with specialized training in bedsore management and wound care." },
                    { label:"Pain Management", desc:"We focus on relieving discomfort and managing symptoms to ensure a better quality of life for the patient." },
                    { label:"Preventative Care", desc:"Our care plans include proactive preventive measures to discourage the development of new bedsores and promote overall skin health." },
                  ].map((f,i) => (
                    <div key={i} style={{ display:"flex", gap:12, marginBottom:18, padding:"14px 16px", borderRadius:10, background:"linear-gradient(135deg,rgba(0,181,200,0.04) 0%,rgba(0,151,170,0.07) 100%)", border:`1px solid rgba(0,181,200,0.12)` }}>
                      <div style={{ width:28, height:28, borderRadius:"50%", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
                      </div>
                      <div>
                        <strong style={{ color:S.blue }}>{f.label}: </strong>
                        <span style={{ color:S.gray }}>{f.desc}</span>
                      </div>
                    </div>
                  ))}

                  {/* Wound stage visual — extra content */}
                  <div style={{ marginTop:28 }}>
                    <WoundStageVisual />
                  </div>
                </div>

                {/* Right 2×2 */}
                <div className="stagger" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
                  {[
                    {
                      grad:"linear-gradient(135deg,#e6f9fb 0%,#cff5fa 100%)",
                      icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round"/><path d="M13 15l4 4M15 15l-2 2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round"/></svg>),
                      title:"Wound Assessment & Dressing",
                      desc:"Professional inspection and sterile dressing changes to accelerate healing.",
                    },
                    {
                      grad:"linear-gradient(135deg,#fdf3f0 0%,#fae4dd 100%)",
                      icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill="#f97040" opacity=".8"/><path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none"/></svg>),
                      title:"Pain & Symptom Management",
                      desc:"Effective strategies to manage discomfort and improve the patient's quality of life.",
                    },
                    {
                      grad:"linear-gradient(135deg,#f0fbf6 0%,#d6f5e8 100%)",
                      icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.2L12 14l-4.8 2.5.9-5.2L4.3 7.6l5.3-.8z" fill="#22c97a" opacity=".8"/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>),
                      title:"Infection Prevention",
                      desc:"Strict hygiene protocols and professional care to prevent infection and complications.",
                    },
                    {
                      grad:"linear-gradient(135deg,#e8edf8 0%,#d6dfef 100%)",
                      icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill={S.blue} opacity=".8"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.blue} opacity=".5"/><path d="M17 14l2 2m0-2l-2 2" stroke={S.blue} strokeWidth="1.8" strokeLinecap="round"/></svg>),
                      title:"Patient Repositioning",
                      desc:"Safe and proper repositioning techniques to alleviate pressure and prevent further skin damage.",
                    },
                  ].map((s,i) => (
                    <div key={i} className="card-lift" style={{ background:s.grad, borderRadius:14, padding:"26px 18px", textAlign:"center", boxShadow:"0 4px 16px rgba(0,0,0,0.05)", border:"1px solid rgba(255,255,255,0.8)" }}>
                      <div className="pulse-icon" style={{ width:56, height:56, borderRadius:"50%", background:"rgba(255,255,255,0.75)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px" }}>
                        {s.icon}
                      </div>
                      <h4 style={{ color:S.blue, fontWeight:700, fontSize:14, marginBottom:8 }}>{s.title}</h4>
                      <p style={{ color:S.gray, fontSize:13, lineHeight:1.6 }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 3 — The At-Home Advantage
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:"linear-gradient(160deg,#f4f8fb 0%,#eaf6f9 50%,#f0fbfd 100%)" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign:"center", marginBottom:52 }}>
                <div style={{ display:"inline-block", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, color:"#fff", padding:"4px 18px", borderRadius:20, fontSize:12, fontWeight:700, letterSpacing:1, marginBottom:14, textTransform:"uppercase" }}>Why Home Care</div>
                <h2 style={{ fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.blue, marginBottom:14, fontFamily:"'Fraunces', serif" }}>The At-Home Advantage</h2>
                <p style={{ color:S.gray, maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>
                  Discover the significant benefits of receiving professional bedsore treatment where you are most comfortable — your home.
                </p>
              </div>
              <div className="stagger" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
                {[
                  {
                    grad:"linear-gradient(160deg,#ffffff 0%,#e6f9fb 100%)",
                    accent:S.teal,
                    icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none"/><path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8"/></svg>),
                    title:"Skip the Clinic, Not the Care",
                    desc:"Receive top-tier bedsore treatment without the stress and inconvenience of travel or waiting rooms. We bring the expertise to you.",
                  },
                  {
                    grad:"linear-gradient(160deg,#ffffff 0%,#e8edf8 100%)",
                    accent:S.blue,
                    icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill={S.blue}/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.blue} opacity=".6"/><path d="M17 13l2 2 3-3" stroke={S.blue} strokeWidth="2" strokeLinecap="round" fill="none"/></svg>),
                    title:"Truly Personalised Sessions",
                    desc:"Your therapist's focus is entirely on you, tailoring every exercise and technique to your needs and unique home environment.",
                  },
                  {
                    grad:"linear-gradient(160deg,#ffffff 0%,#f0fbf6 100%)",
                    accent:"#22c97a",
                    icon:(<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill="#22c97a" opacity=".8"/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none"/></svg>),
                    title:"Comfort Breeds Confidence",
                    desc:"Recovering in a familiar, stress-free space reduces anxiety and can significantly improve your mobility and confidence.",
                  },
                ].map((b,i) => (
                  <div key={i} className="card-lift" style={{ background:b.grad, borderRadius:18, padding:"40px 28px", textAlign:"center", boxShadow:"0 4px 20px rgba(0,0,0,0.06)", border:"1px solid rgba(0,0,0,0.04)", position:"relative", overflow:"hidden" }}>
                    <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:`linear-gradient(90deg,${b.accent},${b.accent}88)`, borderRadius:"18px 18px 0 0" }} />
                    <div className="pulse-icon" style={{ width:64, height:64, borderRadius:"50%", background:"#fff", boxShadow:`0 4px 20px ${b.accent}30`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                      {b.icon}
                    </div>
                    <h3 style={{ color:S.blue, fontWeight:700, fontSize:17, marginBottom:12 }}>{b.title}</h3>
                    <p style={{ color:S.gray, fontSize:14, lineHeight:1.75 }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 4 — Your Path to Healing and Relief
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:"#fff" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign:"center", marginBottom:52 }}>
                <div style={{ display:"inline-block", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, color:"#fff", padding:"4px 18px", borderRadius:20, fontSize:12, fontWeight:700, letterSpacing:1, marginBottom:14, textTransform:"uppercase" }}>The Process</div>
                <h2 style={{ fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.blue, marginBottom:14, fontFamily:"'Fraunces', serif" }}>Your Path to Healing and Relief</h2>
                <p style={{ color:S.gray, maxWidth:480, margin:"0 auto", lineHeight:1.8 }}>
                  We've designed a simple and compassionate process to ensure your loved one receives expert bedsore care without delay.
                </p>
              </div>
              <div style={{ background:`linear-gradient(135deg,rgba(0,181,200,0.06) 0%,rgba(0,151,170,0.09) 100%)`, borderRadius:20, padding:"48px 32px" }}>
                <div className="stagger" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24, position:"relative" }}>
                  <div style={{ position:"absolute", top:27, left:"12%", right:"12%", height:2, background:`linear-gradient(90deg,${S.teal},${S.tealDark})`, opacity:0.22, zIndex:0 }} />
                  {[
                    { icon:(<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal}/></svg>), title:"Initial Call", desc:"A brief assessment call to understand the patient's condition and to inform you of the full range of options available." },
                    { icon:(<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round"/></svg>), title:"Expert Assessment", desc:"A certified nurse conducts a thorough in-home assessment to evaluate the bedsore and recommend a course of action." },
                    { icon:(<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2"/><path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none"/></svg>), title:"Personalized Care Plan", desc:"We create a customized care plan, including pain management, wound care, and prevention strategies to ensure a safe and comfortable recovery." },
                    { icon:(<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none"/><path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round"/></svg>), title:"Consistent Care & Monitoring", desc:"Our nurses provide consistent care and monitor the bedsore's progress, adjusting the treatment plan as needed until full healing is achieved." },
                  ].map((s,i) => (
                    <div key={i} style={{ textAlign:"center", position:"relative", zIndex:1 }}>
                      <div style={{ width:58, height:58, borderRadius:"50%", background:"#fff", border:`3px solid ${S.teal}`, boxShadow:`0 6px 20px rgba(0,181,200,0.22)`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto" }}>
                        {s.icon}
                      </div>
                      <div style={{ width:24, height:24, borderRadius:"50%", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, color:"#fff", fontSize:12, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", margin:"-11px auto 18px", boxShadow:`0 2px 8px rgba(0,181,200,0.4)` }}>
                        {i+1}
                      </div>
                      <h4 style={{ color:S.blue, fontWeight:700, fontSize:15, marginBottom:10 }}>{s.title}</h4>
                      <p style={{ color:S.gray, fontSize:13, lineHeight:1.65 }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 5 — Testimonials
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:"linear-gradient(160deg,#f4f8fb 0%,#eaf6f9 100%)" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign:"center", marginBottom:52 }}>
                <div style={{ display:"inline-block", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, color:"#fff", padding:"4px 18px", borderRadius:20, fontSize:12, fontWeight:700, letterSpacing:1, marginBottom:14, textTransform:"uppercase" }}>Patient Stories</div>
                <h2 style={{ fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.blue, marginBottom:14, fontFamily:"'Fraunces', serif" }}>Stories of Healing and Comfort</h2>
                <p style={{ color:S.gray, maxWidth:480, margin:"0 auto", lineHeight:1.8 }}>
                  Hear from patients and families who found compassionate and expert bedsore care in the comfort of their home.
                </p>
              </div>
              <div style={{ maxWidth:880, margin:"0 auto", position:"relative" }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
                  {[active, (active+1) % testimonials.length].map((idx, ci) => {
                    const t = testimonials[idx];
                    return (
                      <div key={`${idx}-${ci}`} className="testi-card" style={{ background:"#fff", borderRadius:18, padding:"36px 30px", boxShadow:"0 6px 28px rgba(0,0,0,0.08)", position:"relative", overflow:"hidden", animationDelay:`${ci*0.1}s` }}>
                        <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:`linear-gradient(90deg,${S.teal},${S.tealDark})` }} />
                        <div style={{ fontSize:48, color:S.teal, lineHeight:1, marginBottom:14, fontFamily:"Georgia,serif", opacity:0.6 }}>"</div>
                        <p style={{ color:S.gray, fontSize:14, lineHeight:1.85, marginBottom:24 }}>{t.text}</p>
                        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                          <div style={{ width:46, height:46, borderRadius:"50%", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, color:"#fff", fontSize:13, flexShrink:0 }}>
                            {t.initials}
                          </div>
                          <div>
                            <div style={{ fontWeight:700, color:S.blue, fontSize:14 }}>{t.name}</div>
                            <div style={{ color:S.teal, fontSize:12, marginTop:2 }}>{t.role}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {[-1,1].map((dir,i) => (
                  <button key={i} onClick={() => setActive(p => (p+dir+testimonials.length) % testimonials.length)}
                    style={{ position:"absolute", top:"45%", [dir===-1?"left":"right"]:-56, transform:"translateY(-50%)", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, border:"none", color:"#fff", width:42, height:42, borderRadius:"50%", cursor:"pointer", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 16px rgba(0,181,200,0.35)`, transition:"transform 0.2s" }}
                    onMouseEnter={e=>e.currentTarget.style.transform="translateY(-50%) scale(1.1)"}
                    onMouseLeave={e=>e.currentTarget.style.transform="translateY(-50%) scale(1)"}
                  >
                    {dir===-1 ? "‹" : "›"}
                  </button>
                ))}
                <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:32 }}>
                  {testimonials.map((_,i) => (
                    <button key={i} onClick={() => setActive(i)}
                      style={{ width:i===active?28:10, height:10, borderRadius:5, border:"none", background:i===active?S.teal:"#ccc", cursor:"pointer", padding:0, transition:"all 0.3s" }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 6 — FAQ
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:"#fff" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign:"center", marginBottom:52 }}>
                <div style={{ display:"inline-block", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, color:"#fff", padding:"4px 18px", borderRadius:20, fontSize:12, fontWeight:700, letterSpacing:1, marginBottom:14, textTransform:"uppercase" }}>FAQ</div>
                <h2 style={{ fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.blue, marginBottom:14, fontFamily:"'Fraunces', serif" }}>Your Questions, Answered</h2>
                <p style={{ color:S.gray, maxWidth:480, margin:"0 auto", lineHeight:1.8 }}>
                  We are here to provide clarity and reassurance. Here are answers to some of the most common questions about bedsore care.
                </p>
              </div>
              <div className="fade-up" style={{ maxWidth:740, margin:"0 auto" }}>
                {faqs.map((f,i) => (
                  <div key={i} style={{ borderBottom:"1px solid #e8eef3", background: openFaq===i ? "linear-gradient(135deg,rgba(0,181,200,0.03),rgba(0,151,170,0.06))" : "transparent", transition:"background 0.2s" }}>
                    <button onClick={() => setOpenFaq(openFaq===i ? null : i)}
                      style={{ width:"100%", background:"none", border:"none", padding:"22px 18px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", textAlign:"left" }}
                    >
                      <span style={{ fontWeight:600, color:S.blue, fontSize:15 }}>{f.q}</span>
                      <span style={{ width:30, height:30, borderRadius:"50%", background: openFaq===i ? `linear-gradient(135deg,${S.teal},${S.tealDark})` : S.tealLight, display:"flex", alignItems:"center", justifyContent:"center", color: openFaq===i ? "#fff" : S.teal, fontSize:20, transition:"all 0.25s", flexShrink:0, marginLeft:16 }}>
                        <span style={{ display:"block", transform: openFaq===i ? "rotate(45deg)" : "rotate(0)", transition:"transform 0.25s" }}>+</span>
                      </span>
                    </button>
                    <div className={`faq-body ${openFaq===i ? "open":""}`} style={{ paddingLeft:18, paddingRight:18, color:S.gray, lineHeight:1.8, fontSize:14 }}>
                      {f.a}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 7 — CTA
          ══════════════════════════════════════════════ */}
          <section style={{ padding:"90px 0", background:`linear-gradient(135deg,${S.teal} 0%,${S.tealDark} 50%,#1a3c6e 100%)`, textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.07)", pointerEvents:"none" }} />
            <div style={{ position:"absolute", bottom:-80, left:-80, width:320, height:320, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
            <div style={{ position:"absolute", top:"30%", left:"25%", width:120, height:120, borderRadius:"50%", background:"rgba(255,255,255,0.04)", pointerEvents:"none" }} />

            <div className="container fade-up" style={{ position:"relative", zIndex:1 }}>
              <div style={{ display:"inline-block", background:"rgba(255,255,255,0.18)", backdropFilter:"blur(8px)", color:"#fff", padding:"4px 18px", borderRadius:20, fontSize:12, fontWeight:700, letterSpacing:1, marginBottom:20, textTransform:"uppercase", border:"1px solid rgba(255,255,255,0.25)" }}>Get Started</div>
              <h2 style={{ fontSize:"clamp(24px,3.5vw,40px)", fontWeight:800, color:"#fff", marginBottom:16, fontFamily:"'Fraunces', serif", lineHeight:1.3 }}>
                Ready to Take the First Step Towards<br />
                <span style={{ opacity:0.85, fontStyle:"italic" }}>Healing?</span>
              </h2>
              <p style={{ color:"rgba(255,255,255,0.82)", maxWidth:520, margin:"0 auto 40px", lineHeight:1.85, fontSize:15 }}>
                Our certified nurses are ready to provide the compassionate and expert bedsore care your loved one needs. Contact us today for a free consultation.
              </p>
              <a href="#"
                style={{ display:"inline-block", background:"#fff", color:S.teal, padding:"15px 44px", borderRadius:10, fontWeight:800, fontSize:16, textDecoration:"none", boxShadow:"0 8px 28px rgba(0,0,0,0.18)", transition:"transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 14px 36px rgba(0,0,0,0.22)"; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(0,0,0,0.18)"; }}
              >
                Request Your Free Consultation
              </a>
            </div>
          </section>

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