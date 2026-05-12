// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// import { LineIconChevronDown } from "../components/PageLineIcons";

// /* ═══════════════════════════ STYLES ═══════════════════════════ */
// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

//   :root {
//     --fr-teal:       #00B8A9;
//     --fr-teal-light: #E0F7F5;
//     --fr-teal-dark:  #009E90;
//     --fr-green:      #22C55E;
//     --fr-green-dark: #16A34A;
//     --fr-text:       #1a2e44;
//     --fr-mid:        #4a5568;
//     --fr-light:      #718096;
//     --fr-white:      #ffffff;
//     --fr-soft:       #f7fdfc;
//     --fr-border:     #d0f5f1;
//   }

//   .fr-page * { box-sizing: border-box; }
//   .fr-page {
//     font-family: 'Nunito', sans-serif;
//     color: var(--fr-text);
//   }

//   /* ── SHARED ── */
//   .fr-container { max-width: 1200px; margin: 0 auto; padding: 0 28px; }
//   .fr-section   { padding: 84px 0; }

//   .fr-heading {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.65rem, 3vw, 2.2rem);
//     font-weight: 800;
//     color: var(--fr-text);
//     text-align: center;
//     margin-bottom: 12px;
//   }
//   .fr-subtext {
//     text-align: center;
//     color: var(--fr-light);
//     font-size: 0.97rem;
//     max-width: 560px;
//     margin: 0 auto 52px;
//     line-height: 1.75;
//   }

//   /* ── HERO ── */
//   .fr-hero {
//     background: linear-gradient(135deg, #e6faf8 0%, #d0f5f1 45%, #eafff8 100%);
//     padding: 90px 0 0;
//     min-height: 500px;
//     overflow: hidden;
//     position: relative;
//   }
//   .fr-hero::after {
//     content: '';
//     position: absolute;
//     bottom: 0; left: 0; right: 0;
//     height: 60px;
//     background: #fff;
//     clip-path: ellipse(55% 100% at 50% 100%);
//   }
//   .fr-hero-inner {
//     display: flex;
//     align-items: flex-end;
//     gap: 48px;
//     padding-bottom: 60px;
//   }
//   .fr-hero-text { flex: 1; }
//   .fr-hero-text h1 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(2rem, 4vw, 3rem);
//     font-weight: 800;
//     line-height: 1.18;
//     margin-bottom: 18px;
//   }
//   .fr-hero-text h1 span { color: var(--fr-teal); }
//   .fr-hero-text p {
//     color: var(--fr-mid);
//     font-size: 1rem;
//     line-height: 1.75;
//     max-width: 440px;
//     margin-bottom: 32px;
//   }
//   .fr-hero-img-wrap {
//     width: 420px;
//     flex-shrink: 0;
//     position: relative;
//   }
//   .fr-hero-img-wrap img {
//     width: 100%;
//     display: block;
//     border-radius: 18px 18px 0 0;
//     object-fit: cover;
//     height: 360px;
//     animation: fr-imgFloat 4.5s ease-in-out infinite;
//     box-shadow: 0 20px 50px rgba(0,184,169,0.18);
//   }
//   @keyframes fr-imgFloat {
//     0%,100% { transform: translateY(0); }
//     50%      { transform: translateY(-12px); }
//   }

//   /* ── BUTTON ── */
//   .fr-btn {
//     display: inline-flex;
//     align-items: center;
//     gap: 8px;
//     padding: 14px 28px;
//     border-radius: 8px;
//     font-weight: 700;
//     font-size: 0.95rem;
//     border: none;
//     cursor: pointer;
//     text-decoration: none;
//     transition: transform 0.22s, box-shadow 0.22s, background 0.22s;
//   }
//   .fr-btn-green {
//     background: var(--fr-green);
//     color: #fff;
//     box-shadow: 0 4px 18px rgba(34,197,94,0.3);
//   }
//   .fr-btn-green:hover {
//     background: var(--fr-green-dark);
//     transform: translateY(-2px);
//     box-shadow: 0 8px 24px rgba(34,197,94,0.38);
//   }
//   .fr-btn-teal {
//     background: var(--fr-teal);
//     color: #fff;
//     box-shadow: 0 4px 18px rgba(0,184,169,0.28);
//   }
//   .fr-btn-teal:hover {
//     background: var(--fr-teal-dark);
//     transform: translateY(-2px);
//   }

//   /* ── PROVEN MODEL CARDS ── */
//   .fr-model { background: #fff; }
//   .fr-model-grid {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 24px;
//   }
//   /* last row: 1 card centred in col-1 */
//   .fr-model-grid .fr-model-card:nth-child(4) {
//     grid-column: 1 / 2;
//   }
//   .fr-model-card {
//     border: 1.5px solid var(--fr-border);
//     border-radius: 16px;
//     padding: 32px 26px;
//     background: #fff;
//     opacity: 0;
//     transform: translateY(28px);
//     transition: opacity 0.55s, transform 0.55s, box-shadow 0.3s, border-color 0.3s;
//   }
//   .fr-model-card.fr-visible {
//     opacity: 1;
//     transform: translateY(0);
//   }
//   .fr-model-card:hover {
//     box-shadow: 0 12px 38px rgba(0,184,169,0.14);
//     border-color: var(--fr-teal);
//     transform: translateY(-5px);
//   }
//   .fr-card-icon {
//     width: 50px; height: 50px;
//     border-radius: 12px;
//     background: var(--fr-teal-light);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 1.45rem;
//     margin-bottom: 18px;
//     color: var(--fr-teal);
//   }
//   .fr-model-card h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.02rem;
//     font-weight: 700;
//     margin-bottom: 10px;
//   }
//   .fr-model-card p {
//     font-size: 0.88rem;
//     color: var(--fr-mid);
//     line-height: 1.7;
//   }

//   /* ── TIMELINE / JOURNEY ── */
//   .fr-journey { background: var(--fr-soft); }
//   .fr-timeline {
//     position: relative;
//     max-width: 820px;
//     margin: 0 auto;
//   }
//   .fr-timeline::before {
//     content: '';
//     position: absolute;
//     left: 50%; top: 0; bottom: 0;
//     width: 3px;
//     background: linear-gradient(to bottom, var(--fr-teal), var(--fr-green));
//     transform: translateX(-50%);
//   }
//   .fr-tstep {
//     display: flex;
//     margin-bottom: 52px;
//     position: relative;
//     opacity: 0;
//   }
//   /* LEFT steps */
//   .fr-tstep.fr-left {
//     justify-content: flex-end;
//     padding-right: calc(50% + 40px);
//     transform: translateX(-36px);
//     transition: opacity 0.6s, transform 0.6s;
//   }
//   /* RIGHT steps */
//   .fr-tstep.fr-right {
//     justify-content: flex-start;
//     padding-left: calc(50% + 40px);
//     transform: translateX(36px);
//     transition: opacity 0.6s, transform 0.6s;
//   }
//   .fr-tstep.fr-visible {
//     opacity: 1;
//     transform: translateX(0);
//   }
//   .fr-tstep-dot {
//     position: absolute;
//     left: 50%;
//     top: 26px;
//     width: 20px; height: 20px;
//     border-radius: 50%;
//     background: var(--fr-teal);
//     border: 3px solid #fff;
//     box-shadow: 0 0 0 3px var(--fr-teal);
//     transform: translateX(-50%);
//     z-index: 2;
//     transition: background 0.3s;
//   }
//   .fr-tstep:hover .fr-tstep-dot { background: var(--fr-green); box-shadow: 0 0 0 3px var(--fr-green); }
//   .fr-tstep-card {
//     background: #fff;
//     border-radius: 14px;
//     padding: 24px 26px;
//     max-width: 308px;
//     box-shadow: 0 4px 20px rgba(0,0,0,0.07);
//     transition: box-shadow 0.3s, transform 0.3s;
//     position: relative;
//   }
//   .fr-tstep.fr-left  .fr-tstep-card { border-right: 4px solid var(--fr-teal); }
//   .fr-tstep.fr-right .fr-tstep-card { border-left: 4px solid var(--fr-green); }
//   .fr-tstep-card:hover {
//     box-shadow: 0 10px 36px rgba(0,184,169,0.18);
//     transform: translateY(-3px);
//   }
//   .fr-step-num {
//     font-size: 0.72rem;
//     font-weight: 700;
//     color: var(--fr-teal);
//     text-transform: uppercase;
//     letter-spacing: 1px;
//     margin-bottom: 6px;
//   }
//   .fr-tstep.fr-right .fr-step-num { color: var(--fr-green); }
//   .fr-tstep-icon { font-size: 1.5rem; margin-bottom: 10px; display: block; color: var(--fr-teal); }
//   .fr-tstep-card h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1rem;
//     font-weight: 700;
//     margin-bottom: 8px;
//   }
//   .fr-tstep-card p { font-size: 0.87rem; color: var(--fr-mid); line-height: 1.65; }

//   /* ── TESTIMONIALS ── */
//   .fr-testi { background: #fff; }
//   .fr-testi-wrap {
//     position: relative;
//     max-width: 940px;
//     margin: 0 auto;
//   }
//   .fr-testi-overflow { overflow: hidden; }
//   .fr-testi-track {
//     display: flex;
//     transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
//   }
//   .fr-testi-slide {
//     min-width: 100%;
//     display: flex;
//     gap: 24px;
//     padding: 4px 6px;
//   }
//   .fr-testi-card {
//     flex: 1;
//     background: var(--fr-soft);
//     border: 1.5px solid var(--fr-border);
//     border-radius: 16px;
//     padding: 30px 28px;
//     position: relative;
//     transition: box-shadow 0.3s;
//   }
//   .fr-testi-card:hover { box-shadow: 0 8px 30px rgba(0,184,169,0.13); }
//   .fr-quote-mark {
//     font-size: 3.8rem;
//     color: var(--fr-teal);
//     opacity: 0.18;
//     font-family: Georgia, serif;
//     line-height: 1;
//     position: absolute;
//     top: 14px; left: 22px;
//   }
//   .fr-testi-card p {
//     font-size: 0.92rem;
//     color: var(--fr-mid);
//     line-height: 1.75;
//     margin-bottom: 22px;
//     position: relative;
//     z-index: 1;
//   }
//   .fr-testi-author { display: flex; align-items: center; gap: 12px; }
//   .fr-testi-avatar {
//     width: 46px; height: 46px;
//     border-radius: 50%;
//     background: var(--fr-teal-light);
//     display: flex; align-items: center; justify-content: center;
//     font-weight: 800; font-size: 1rem;
//     color: var(--fr-teal);
//     flex-shrink: 0;
//   }
//   .fr-testi-author h4 { font-size: 0.93rem; font-weight: 700; }
//   .fr-testi-author span { font-size: 0.8rem; color: var(--fr-light); }

//   .fr-arrow-btn {
//     position: absolute;
//     top: 50%; transform: translateY(-50%);
//     width: 42px; height: 42px;
//     border-radius: 50%;
//     background: #fff;
//     border: 1.5px solid var(--fr-border);
//     color: var(--fr-teal);
//     font-size: 1.2rem;
//     display: flex; align-items: center; justify-content: center;
//     cursor: pointer;
//     transition: background 0.2s, color 0.2s;
//     z-index: 10;
//   }
//   .fr-arrow-btn:hover { background: var(--fr-teal); color: #fff; }
//   .fr-arrow-btn.prev { left: -56px; }
//   .fr-arrow-btn.next { right: -56px; }
//   .fr-dots {
//     display: flex; justify-content: center; gap: 8px; margin-top: 26px;
//   }
//   .fr-dot {
//     width: 9px; height: 9px;
//     border-radius: 50%;
//     background: #c5e8e5;
//     border: none; cursor: pointer;
//     transition: all 0.3s;
//   }
//   .fr-dot.active { background: var(--fr-teal); width: 22px; border-radius: 5px; }

//   /* ── FAQ ── */
//   .fr-faq { background: var(--fr-soft); }
//   .fr-faq-list {
//     max-width: 740px;
//     margin: 0 auto;
//     display: flex;
//     flex-direction: column;
//     gap: 14px;
//   }
//   .fr-faq-item {
//     border-radius: 10px;
//     overflow: hidden;
//     box-shadow: 0 2px 10px rgba(0,0,0,0.05);
//   }
//   .fr-faq-btn {
//     width: 100%;
//     background: var(--fr-teal);
//     color: #fff;
//     border: none;
//     cursor: pointer;
//     padding: 16px 22px;
//     text-align: left;
//     font-size: 0.92rem;
//     font-weight: 700;
//     font-family: 'Nunito', sans-serif;
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     transition: background 0.2s;
//   }
//   .fr-faq-btn:hover,
//   .fr-faq-btn.open { background: var(--fr-teal-dark); }
//   .fr-faq-chevron {
//     font-size: 0.78rem;
//     transition: transform 0.3s;
//   }
//   .fr-faq-btn.open .fr-faq-chevron { transform: rotate(180deg); }
//   .fr-faq-body {
//     max-height: 0;
//     overflow: hidden;
//     background: #fff;
//     font-size: 0.9rem;
//     color: var(--fr-mid);
//     line-height: 1.75;
//     padding: 0 22px;
//     transition: max-height 0.4s ease, padding 0.3s;
//   }
//   .fr-faq-body.open { max-height: 300px; padding: 16px 22px; }

//   /* ── BOTTOM CTA + FORM ── */
//   .fr-bottom { background: #fff; padding: 80px 0; }
//   .fr-bottom-inner {
//     display: flex;
//     align-items: flex-start;
//     gap: 60px;
//   }
//   .fr-bottom-left { flex: 1; padding-top: 10px; }
//   .fr-bottom-left h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.5rem, 3vw, 2rem);
//     font-weight: 800;
//     line-height: 1.28;
//     margin-bottom: 16px;
//   }
//   .fr-bottom-left h2 span { color: var(--fr-teal); }
//   .fr-bottom-left p {
//     color: var(--fr-mid);
//     line-height: 1.75;
//     font-size: 0.95rem;
//     margin-bottom: 28px;
//   }
//   .fr-form-box {
//     flex: 1;
//     background: var(--fr-soft);
//     border: 1.5px solid var(--fr-border);
//     border-radius: 18px;
//     padding: 36px 32px;
//   }
//   .fr-form-box h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.25rem;
//     font-weight: 700;
//     margin-bottom: 6px;
//   }
//   .fr-form-box > p {
//     font-size: 0.86rem;
//     color: var(--fr-light);
//     margin-bottom: 24px;
//   }
//   .fr-form-row {
//     display: flex;
//     gap: 14px;
//     margin-bottom: 14px;
//   }
//   .fr-form-group {
//     display: flex;
//     flex-direction: column;
//     flex: 1;
//   }
//   .fr-form-group label {
//     font-size: 0.81rem;
//     font-weight: 600;
//     color: var(--fr-mid);
//     margin-bottom: 5px;
//   }
//   .fr-form-group input,
//   .fr-form-group select {
//     border: 1.5px solid #d1e9e7;
//     border-radius: 7px;
//     padding: 10px 14px;
//     font-size: 0.9rem;
//     font-family: 'Nunito', sans-serif;
//     outline: none;
//     background: #fff;
//     transition: border-color 0.2s, box-shadow 0.2s;
//     color: var(--fr-text);
//   }
//   .fr-form-group input:focus,
//   .fr-form-group select:focus {
//     border-color: var(--fr-teal);
//     box-shadow: 0 0 0 3px rgba(0,184,169,0.1);
//   }
//   .fr-phone-row { display: flex; gap: 8px; }
//   .fr-phone-flag {
//     border: 1.5px solid #d1e9e7;
//     border-radius: 7px;
//     padding: 10px 12px;
//     font-size: 0.88rem;
//     background: #fff;
//     width: 82px;
//     flex-shrink: 0;
//     color: var(--fr-text);
//   }
//   .fr-submit {
//     background: var(--fr-teal);
//     color: #fff;
//     border: none;
//     border-radius: 8px;
//     padding: 13px 36px;
//     font-size: 0.95rem;
//     font-weight: 700;
//     font-family: 'Nunito', sans-serif;
//     cursor: pointer;
//     margin-top: 8px;
//     transition: background 0.2s, transform 0.2s;
//   }
//   .fr-submit:hover { background: var(--fr-teal-dark); transform: translateY(-2px); }

//   /* ── RESPONSIVE ── */
//   @media (max-width: 960px) {
//     .fr-hero-img-wrap { width: 280px; }
//     .fr-model-grid { grid-template-columns: 1fr 1fr; }
//     .fr-model-grid .fr-model-card:nth-child(4) { grid-column: auto; }
//     .fr-arrow-btn.prev { left: -12px; }
//     .fr-arrow-btn.next { right: -12px; }
//     .fr-testi-slide { flex-direction: column; }
//     .fr-bottom-inner { flex-direction: column; }
//   }
//   @media (max-width: 680px) {
//     .fr-hero-inner { flex-direction: column; align-items: flex-start; }
//     .fr-hero-img-wrap { width: 100%; }
//     .fr-model-grid { grid-template-columns: 1fr; }
//     .fr-timeline::before { left: 18px; }
//     .fr-tstep.fr-left,
//     .fr-tstep.fr-right {
//       justify-content: flex-start;
//       padding-left: 52px;
//       padding-right: 0;
//     }
//     .fr-tstep-dot { left: 18px; }
//     .fr-tstep.fr-left .fr-tstep-card { border-right: none; border-left: 4px solid var(--fr-teal); }
//     .fr-form-row { flex-direction: column; }
//   }
// `;

// const franchaiseStyles = `${styles}\n${subpagesHomeAlignCss}`;

// /* ═══════════════════════════ DATA ═══════════════════════════ */
// const MODEL_CARDS = [
//   {
//     icon: "fas fa-chart-line",
//     title: "Proven Business Model",
//     desc: "Benefit from our extensive owner research and a fine-tuned operational framework that is built for growth and profitability.",
//   },
//   {
//     icon: "fas fa-shield-alt",
//     title: "Comprehensive Support",
//     desc: "Receive end-to-end guidance, from site selection and training to marketing and daily operations, ensuring your success.",
//   },
//   {
//     icon: "fas fa-star",
//     title: "Established Brand Reputation",
//     desc: "Leverage the trust and credibility of a recognised healthcare brand, attracting patients from day one.",
//   },
//   {
//     icon: "fas fa-rupee-sign",
//     title: "Strong Financial Viability",
//     desc: "Benefit from our transparent financial model and a service that is always in demand, providing a stable path to profitability.",
//   },
// ];

// const JOURNEY_STEPS = [
//   {
//     side: "left",
//     num: "Step 1",
//     icon: "fas fa-handshake",
//     title: "Inquiry & Consultation",
//     desc: "Our franchise team will be on hand to answer all your questions and walk you through the opportunity and process.",
//   },
//   {
//     side: "right",
//     num: "Step 2",
//     icon: "fas fa-search",
//     title: "Due Diligence & Site Selection",
//     desc: "We will guide you through the financial and legal processes and assist with identifying and finalising the ideal location for your clinic.",
//   },
//   {
//     side: "left",
//     num: "Step 3",
//     icon: "fas fa-graduation-cap",
//     title: "Comprehensive Training",
//     desc: "You and your key staff will receive hands-on training, covering all operational aspects, from clinical procedures to platform management and customer service.",
//   },
//   {
//     side: "right",
//     num: "Step 4",
//     icon: "fas fa-rocket",
//     title: "Grand Opening & Ongoing Support",
//     desc: "Our marketing team will support your launch, and your dedicated support manager will be available to assist in scaling your business for long-term success.",
//   },
// ];

// const TESTIMONIALS = [
//   [
//     {
//       text: "The training and ongoing support have been incredible. I had no prior experience in healthcare, but with their guidance, I'm running a successful, profitable business. The brand recognition is invaluable.",
//       name: "Mr. Rohan Das",
//       role: "Franchise Owner, Bhubaneswar",
//     },
//     {
//       text: "The business model is solid. The brand reputation alone attracts patients from day one, and the integrated technology makes daily operations simple and incredibly efficient.",
//       name: "Mrs. Smita Sahu",
//       role: "Franchise Owner, Cuttack",
//     },
//   ],
//   [
//     {
//       text: "From site selection to grand opening, every step was handled professionally. My ROI exceeded projections by the sixth month. I highly recommend this to any aspiring entrepreneur.",
//       name: "Mr. Anil Patra",
//       role: "Franchise Owner, Berhampur",
//     },
//     {
//       text: "The comprehensive training gave me the confidence to run a healthcare clinic without a medical background. The support team is always just a call away — truly a partnership you can count on.",
//       name: "Ms. Kavita Mohanty",
//       role: "Franchise Owner, Rourkela",
//     },
//   ],
// ];

// const FAQS = [
//   {
//     q: "WHAT IS THE INITIAL INVESTMENT REQUIRED?",
//     a: "The initial investment varies depending on the clinic size and location. Our team provides a full financial disclosure document during the consultation phase so you have complete clarity before committing.",
//   },
//   {
//     q: "WHAT KIND OF ONGOING SUPPORT WILL I RECEIVE?",
//     a: "You will receive continuous support including a dedicated relationship manager, regular business reviews, marketing resources, technology updates, and access to our nationwide network of franchise partners.",
//   },
//   {
//     q: "ARE THERE SPECIFIC SITE REQUIREMENTS FOR THE CLINIC?",
//     a: "Yes, we have guidelines on location, footprint, and accessibility to ensure the best possible patient experience. Our site selection team will guide you through the entire process and help finalise the ideal space.",
//   },
//   {
//     q: "WHAT IS THE TIMELINE FROM APPLICATION TO OPENING?",
//     a: "The typical timeline from application approval to grand opening is approximately 3 to 5 months, depending on site availability, local permits, and training schedules. We aim to make the process as smooth as possible.",
//   },
// ];

// /* ═══════════════════════════ HOOK ═══════════════════════════ */
// function useInView(ref, threshold = 0.15) {
//   const [vis, setVis] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([e]) => { if (e.isIntersecting) setVis(true); },
//       { threshold }
//     );
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [ref, threshold]);
//   return vis;
// }

// /* ═══════════════════════════ SUB-COMPONENTS ═══════════════════════════ */

// /* — Proven Model Card — */
// function ModelCard({ icon, title, desc, delay }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   return (
//     <div
//       ref={ref}
//       className={`fr-model-card${vis ? " fr-visible" : ""}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       <div className="fr-card-icon"><i className={icon} aria-hidden /></div>
//       <h3>{title}</h3>
//       <p>{desc}</p>
//     </div>
//   );
// }

// /* — Timeline Step — */
// function JourneyStep({ side, num, icon, title, desc, delay }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   return (
//     <div
//       ref={ref}
//       className={`fr-tstep fr-${side}${vis ? " fr-visible" : ""}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       <div className="fr-tstep-dot" />
//       <div className="fr-tstep-card">
//         <span className="fr-tstep-icon"><i className={icon} aria-hidden /></span>
//         <div className="fr-step-num">{num}</div>
//         <h3>{title}</h3>
//         <p>{desc}</p>
//       </div>
//     </div>
//   );
// }

// /* — Testimonials Carousel — */
// function Testimonials() {
//   const [idx, setIdx] = useState(0);
//   const total = TESTIMONIALS.length;
//   return (
//     <section className="fr-section fr-testi">
//       <div className="fr-container">
//         <h2 className="fr-heading">Hear from Our Successful Franchisees</h2>
//         <p className="fr-subtext">Stories of growth, support, and community impact from our trusted partners.</p>
//         <div className="fr-testi-wrap">
//           <button className="fr-arrow-btn prev" onClick={() => setIdx((idx - 1 + total) % total)}>&#8249;</button>
//           <div className="fr-testi-overflow">
//             <div
//               className="fr-testi-track"
//               style={{ transform: `translateX(-${idx * 100}%)` }}
//             >
//               {TESTIMONIALS.map((slide, si) => (
//                 <div key={si} className="fr-testi-slide">
//                   {slide.map((t, ti) => (
//                     <div key={ti} className="fr-testi-card">
//                       <div className="fr-quote-mark">"</div>
//                       <p>{t.text}</p>
//                       <div className="fr-testi-author">
//                         <div className="fr-testi-avatar">
//                           {t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
//                         </div>
//                         <div>
//                           <h4>{t.name}</h4>
//                           <span>{t.role}</span>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//           <button className="fr-arrow-btn next" onClick={() => setIdx((idx + 1) % total)}>&#8250;</button>
//           <div className="fr-dots">
//             {TESTIMONIALS.map((_, i) => (
//               <button
//                 key={i}
//                 className={`fr-dot${i === idx ? " active" : ""}`}
//                 onClick={() => setIdx(i)}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* — FAQ Accordion — */
// function FAQ() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section className="fr-section fr-faq">
//       <div className="fr-container">
//         <h2 className="fr-heading">Your Franchise Questions, Answered</h2>
//         <p className="fr-subtext">Get the information you need to make an informed decision about your future.</p>
//         <div className="fr-faq-list">
//           {FAQS.map((f, i) => (
//             <div key={i} className="fr-faq-item">
//               <button
//                 className={`fr-faq-btn${open === i ? " open" : ""}`}
//                 onClick={() => setOpen(open === i ? null : i)}
//               >
//                 {f.q}
//                 <span className="fr-faq-chevron" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}><LineIconChevronDown size={16} stroke="currentColor" /></span>
//               </button>
//               <div className={`fr-faq-body${open === i ? " open" : ""}`}>{f.a}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* — Contact Form — */
// function ContactForm() {
//   const [form, setForm] = useState({
//     name: "", email: "", phone: "", investment: "", city: "", state: "",
//   });
//   const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

//   return (
//     <section className="fr-bottom">
//       <div className="fr-container">
//         <div className="fr-bottom-inner">
//           <div className="fr-bottom-left">
//             <h2>
//               Ready to <span>Start Your<br />Healthcare Business?</span>
//             </h2>
//             <p>
//               Contact our franchise team to learn more about this rewarding opportunity and take the first step towards ownership.
//             </p>
//             <a href="#fr-form" className="fr-btn fr-btn-teal"><i className="fas fa-play" aria-hidden /> Explore Franchise Opportunities</a>
//           </div>

//           <div className="fr-form-box" id="fr-form">
//             <h3>Fill The Form</h3>
//             <p>Fill out the form below to connect with our franchise team.</p>

//             <div className="fr-form-row">
//               <div className="fr-form-group">
//                 <label>Name *</label>
//                 <input placeholder="Full Name" value={form.name} onChange={set("name")} />
//               </div>
//               <div className="fr-form-group">
//                 <label>Email *</label>
//                 <input placeholder="Email address" type="email" value={form.email} onChange={set("email")} />
//               </div>
//             </div>

//             <div className="fr-form-row">
//               <div className="fr-form-group">
//                 <label>Phone *</label>
//                 <div className="fr-phone-row">
//                   <input className="fr-phone-flag" defaultValue="+91" readOnly title="India" />
//                   <input
//                     placeholder="91234 56789"
//                     value={form.phone}
//                     onChange={set("phone")}
//                     style={{ flex: 1 }}
//                   />
//                 </div>
//               </div>
//               <div className="fr-form-group">
//                 <label>Investment Range</label>
//                 <select value={form.investment} onChange={set("investment")}>
//                   <option value="">Select</option>
//                   <option>₹10L – ₹25L</option>
//                   <option>₹25L – ₹50L</option>
//                   <option>₹50L – ₹1Cr</option>
//                   <option>Above ₹1Cr</option>
//                 </select>
//               </div>
//             </div>

//             <div className="fr-form-row">
//               <div className="fr-form-group">
//                 <label>City</label>
//                 <input placeholder="Your city" value={form.city} onChange={set("city")} />
//               </div>
//               <div className="fr-form-group">
//                 <label>State</label>
//                 <select value={form.state} onChange={set("state")}>
//                   <option value="">State</option>
//                   <option>Odisha</option>
//                   <option>West Bengal</option>
//                   <option>Andhra Pradesh</option>
//                   <option>Jharkhand</option>
//                   <option>Chhattisgarh</option>
//                   <option>Other</option>
//                 </select>
//               </div>
//             </div>

//             <button className="fr-submit">Submit</button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
// export const Franchaise = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{franchaiseStyles}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="fr-page lt-home-type">

//         {/* ── HERO ── */}
//         <section className="fr-hero">
//           <div className="fr-container">
//             <div className="fr-hero-inner">
//               <div className="fr-hero-text">
//                 <h1>
//                   Invest in Healthcare,<br />
//                   Impact Your<br />
//                   <span>Community</span>
//                 </h1>
//                 <p>
//                   Become a franchise partner with Y Way to Healthcare and own a profitable, purpose-driven business.
//                 </p>
//                 <a href="#fr-form" className="fr-btn fr-btn-green">
//                   <i className="fas fa-play" aria-hidden /> Explore Franchise Opportunities
//                 </a>
//               </div>
//               <div className="fr-hero-img-wrap">
//                 <img
//                   src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&auto=format&fit=crop&q=80"
//                   alt="Franchise business partners"
//                   onError={e => {
//                     e.target.src =
//                       "https://via.placeholder.com/420x360/e0f7f5/00B8A9?text=Franchise+Partner";
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── PROVEN MODEL ── */}
//         <section className="fr-section fr-model">
//           <div className="fr-container">
//             <h2 className="fr-heading">A Proven Model for Success</h2>
//             <p className="fr-subtext">
//               Discover the unmatched advantages of a partnership that puts you in control.
//             </p>
//             <div className="fr-model-grid">
//               {MODEL_CARDS.map((c, i) => (
//                 <ModelCard key={i} {...c} delay={i * 110} />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── JOURNEY / TIMELINE ── */}
//         <section className="fr-section fr-journey">
//           <div className="fr-container">
//             <h2 className="fr-heading">Your Guided Journey to Ownership</h2>
//             <p className="fr-subtext">
//               From your first inquiry to your grand opening, we are with you every step of the way.
//             </p>
//             <div className="fr-timeline">
//               {JOURNEY_STEPS.map((s, i) => (
//                 <JourneyStep key={i} {...s} delay={i * 160} />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── TESTIMONIALS ── */}
//         <Testimonials />

//         {/* ── FAQ ── */}
//         <FAQ />

//         {/* ── BOTTOM CTA + FORM ── */}
//         <ContactForm />

//         </div>
//         <NewsletterSection
//           title="Ready to Begin Your Journey to Wellness?"
//           text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//         />
//         <SiteFooter />
//       </div>
//     </>
//   );
// };





import React, { useState, useEffect, useRef } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
import {
  LineIconChevronDown,
  LineIconArrowRight,
  LineIconArrowLeft,
  LineIconTrendUp,
  LineIconShield,
  LineIconStarFill,
  LineIconMedal,
  LineIconHospital,
  LineIconHandshake,
  LineIconSearch,
  LineIconClipboard,
  LineIconUsers,
  LineIconMapPin,
  LineIconPhone,
  LineIconCheck,
  LineIconX,
  LineIconQuote,
  LineIconLock,
  LineIconTrophy,
} from "../components/PageLineIcons";

/* Verified Unsplash slugs (same pattern as Doctor_joinUs / Diagnostic) */
const SECTION_IMG = {
  model: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80&auto=format&fit=crop",
  why: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop",
  invest: "https://images.unsplash.com/photo-1538108149393-fbbd73099215?w=900&q=80&auto=format&fit=crop",
  testimonial: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&q=80&auto=format&fit=crop",
  faq: "https://images.unsplash.com/photo-1584820927498-cfe52129dd1e?w=900&q=80&auto=format&fit=crop",
  journey: "https://images.unsplash.com/photo-1579165466949-5f78ee8d96f9?w=900&q=80&auto=format&fit=crop",
};
const SECTION_IMG_FALLBACK =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80&auto=format&fit=crop";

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
    border: 4px solid rgba(5, 189, 236, 0.28);
    box-shadow: 0 22px 56px rgba(5, 189, 236, 0.2);
    flex-shrink: 0;
  }
  .dg-frame-circle img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .dg-frame-square {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    border-radius: 20px;
    overflow: hidden;
    border: 3px solid rgba(5, 189, 236, 0.22);
    box-shadow: 0 18px 48px rgba(5, 189, 236, 0.14);
  }
  .dg-frame-square img { width: 100%; height: 260px; object-fit: cover; display: block; }
`;

/* ═══════════════════════════ STYLES ═══════════════════════════ */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');

  :root {
    --fr-teal:        #00b5c8;
    --fr-teal-light:  #e4f7fb;
    --fr-teal-dark:   #009E90;
    --fr-teal-deep:   #007A6E;
    --fr-green:       #22C55E;
    --fr-green-dark:  #16A34A;
    --fr-emerald:     #10b981;
    --fr-gold:        #f59e0b;
    --fr-coral:       #f97316;
    --fr-navy:        #0a2a5e;
    --fr-navy-mid:    #1a3c6e;
    --fr-text:        #0a2a5e;
    --fr-mid:         #5c6b7a;
    --fr-light:       #6d7e8e;
    --fr-white:       #ffffff;
    --fr-soft:        #f0fbfd;
    --fr-border:      #d0eef4;

    --grad-hero:      linear-gradient(135deg, #0a2a5e 0%, #005f8f 48%, #00b5c8 100%);
    --grad-teal:      linear-gradient(135deg, #00b5c8 0%, #00dfe0 55%, #16d9a5 100%);
    --grad-green:     linear-gradient(135deg, #22C55E 0%, #10b981 100%);
    --grad-gold:      linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
    --grad-navy:      linear-gradient(135deg, #1e4d8c 0%, #00b5c8 100%);
    --grad-warm:      linear-gradient(135deg, #f97316 0%, #f59e0b 100%);
    --grad-section:   linear-gradient(180deg, #f0fbfd 0%, #ffffff 100%);

    --shadow-teal:    0 12px 40px rgba(0,184,169,0.22);
    --shadow-navy:    0 12px 40px rgba(15,41,66,0.18);
    --shadow-card:    0 6px 28px rgba(0,0,0,0.08);
  }

  .fr-page * { box-sizing: border-box; }
  .fr-page {
    font-family: 'Manrope', sans-serif;
    color: var(--fr-light);
    overflow-x: hidden;
  }

  /* ── SHARED ── */
  .fr-container { max-width: 1200px; margin: 0 auto; padding: 0 32px; }
  .fr-section   { padding: 96px 0; }

  .fr-pill-label {
    display: inline-block;
    padding: 6px 20px;
    border-radius: 50px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    margin-bottom: 18px;
  }

  .fr-heading {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 3.5vw, 2.8rem);
    font-weight: 700;
    color: var(--fr-text);
    text-align: center;
    margin-bottom: 14px;
    line-height: 1.2;
  }
  .fr-heading em { font-style: italic; color: var(--fr-teal); }
  .fr-subtext {
    text-align: center;
    color: var(--fr-light);
    font-size: 1rem;
    max-width: 560px;
    margin: 0 auto 56px;
    line-height: 1.8;
  }

  /* ── HERO ── */
  .fr-hero {
    background: var(--grad-hero);
    padding: 100px 0 0;
    min-height: 560px;
    overflow: hidden;
    position: relative;
  }
  .fr-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 70% at 75% 45%, rgba(0,184,169,0.2) 0%, transparent 65%),
      radial-gradient(ellipse 35% 40% at 15% 80%, rgba(34,197,94,0.12) 0%, transparent 60%);
    pointer-events: none;
  }
  /* diagonal bottom cut */
  .fr-hero::after {
    content: '';
    position: absolute;
    bottom: -1px; left: 0; right: 0;
    height: 72px;
    background: #fff;
    clip-path: polygon(0 100%, 100% 100%, 100% 0);
  }
  .fr-hero-inner {
    display: flex;
    align-items: flex-end;
    gap: 56px;
    padding-bottom: 72px;
    position: relative;
    z-index: 1;
  }
  .fr-hero-text { flex: 1; }
  .fr-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(0,184,169,0.18);
    border: 1px solid rgba(0,184,169,0.35);
    border-radius: 50px;
    padding: 8px 20px;
    color: #7ef7ee;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-bottom: 24px;
  }
  .fr-hero-badge svg { flex-shrink: 0; }
  .fr-hero-text h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.4rem, 5vw, 3.8rem);
    font-weight: 400;
    line-height: 1.12;
    margin-bottom: 22px;
    color: #fff;
  }
  .fr-hero-text h1 em {
    font-style: italic;
    background: linear-gradient(135deg, #00dfd1, #7ef7ee, #22C55E);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .fr-hero-text p {
    color: rgba(255,255,255,0.78);
    font-size: 1.05rem;
    line-height: 1.8;
    max-width: 460px;
    margin-bottom: 0;
  }
  .fr-hero-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 28px 0 36px;
  }
  .fr-hero-pill {
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 50px;
    padding: 9px 20px;
    color: rgba(255,255,255,0.9);
    font-size: 13px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .fr-hero-pill svg { color: #00dfe0; flex-shrink: 0; }

  .fr-hero-img-wrap {
    width: min(460px, 42vw);
    flex-shrink: 0;
    position: relative;
  }
  .fr-hero-img-wrap img {
    width: 100%;
    display: block;
    border-radius: 22px 22px 0 0;
    object-fit: cover;
    height: 400px;
    box-shadow: 0 -8px 60px rgba(0,0,0,0.35);
    animation: fr-imgFloat 5s ease-in-out infinite;
  }
  /* floating stat bubble */
  .fr-hero-stat {
    position: absolute;
    bottom: 40px;
    left: -40px;
    background: #fff;
    border-radius: 16px;
    padding: 16px 20px;
    box-shadow: var(--shadow-teal);
    display: flex;
    align-items: center;
    gap: 12px;
    animation: fr-imgFloat 5s ease-in-out infinite 0.8s;
  }
  .fr-hero-stat-icon {
    width: 44px; height: 44px;
    border-radius: 12px;
    background: var(--grad-teal);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 18px;
    flex-shrink: 0;
  }
  .fr-hero-stat-val { font-size: 22px; font-weight: 900; color: var(--fr-text); line-height: 1; }
  .fr-hero-stat-lbl { font-size: 11px; color: var(--fr-light); font-weight: 600; }

  @keyframes fr-imgFloat {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-14px); }
  }

  /* ── BUTTON ── */
  .fr-btn {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 15px 32px;
    border-radius: 50px;
    font-weight: 800;
    font-size: 0.95rem;
    border: none;
    cursor: pointer;
    text-decoration: none;
    transition: transform 0.25s, box-shadow 0.25s;
    font-family: 'Manrope', sans-serif;
  }
  .fr-btn svg { flex-shrink: 0; }
  .fr-btn-green {
    background: var(--grad-green);
    color: #fff;
    box-shadow: 0 6px 22px rgba(34,197,94,0.38);
  }
  .fr-btn-green:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(34,197,94,0.46); }
  .fr-btn-teal {
    background: var(--grad-teal);
    color: #fff;
    box-shadow: 0 6px 22px rgba(0,184,169,0.35);
  }
  .fr-btn-teal:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,184,169,0.44); }
  .fr-btn-outline {
    background: transparent;
    border: 2px solid var(--fr-teal);
    color: var(--fr-teal);
  }
  .fr-btn-outline:hover { background: var(--fr-teal); color: #fff; transform: translateY(-2px); }

  /* ── TRUST BAR ── */
  .fr-trust-bar {
    background: linear-gradient(90deg, #0a2a5e 0%, #005f8f 50%, #0a2a5e 100%);
    padding: 18px 0;
  }
  .fr-trust-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
  }
  .fr-trust-item {
    display: flex;
    align-items: center;
    gap: 9px;
    color: rgba(255,255,255,0.82);
    font-size: 13px;
    font-weight: 700;
  }
  .fr-trust-item svg { color: #00dfe0; flex-shrink: 0; }

  /* ── STATS STRIP ── */
  .fr-stats-strip {
    background: var(--grad-teal);
    padding: 64px 0;
    position: relative;
    overflow: hidden;
  }
  .fr-stats-strip::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 50% 80% at 85% 50%, rgba(255,255,255,0.12) 0%, transparent 60%);
    pointer-events: none;
  }
  .fr-stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 32px;
    position: relative;
    z-index: 1;
  }
  .fr-stat-item { text-align: center; }
  .fr-stat-num {
    font-family: 'Playfair Display', serif;
    font-size: clamp(38px, 5vw, 56px);
    color: #fff;
    line-height: 1;
    display: block;
  }
  .fr-stat-label {
    color: rgba(255,255,255,0.82);
    font-size: 13px;
    font-weight: 700;
    margin-top: 6px;
    display: block;
    letter-spacing: 0.5px;
  }
  .fr-stat-divider {
    width: 1px;
    background: rgba(255,255,255,0.2);
    align-self: stretch;
  }

  /* ── PROVEN MODEL CARDS ── */
  .fr-model { background: #fff; }
  .fr-model-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 24px;
  }
  .fr-model-card {
    border-radius: 20px;
    padding: 34px 28px;
    color: #fff;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.55s, transform 0.55s, box-shadow 0.3s;
  }
  .fr-model-card.fr-visible { opacity: 1; transform: translateY(0); }
  .fr-model-card::after {
    content: '';
    position: absolute;
    bottom: -18px; right: -18px;
    width: 80px; height: 80px;
    border-radius: 50%;
    background: rgba(255,255,255,0.1);
  }
  .fr-model-card:hover { transform: translateY(-6px) !important; box-shadow: 0 20px 48px rgba(0,0,0,0.2); }
  .fr-card-icon {
    width: 54px; height: 54px;
    border-radius: 14px;
    background: rgba(255,255,255,0.18);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 18px;
  }
  .fr-card-icon svg { display: block; }
  .fr-model-card h3 {
    font-family: 'Manrope', sans-serif;
    font-size: 1.05rem;
    font-weight: 700;
    margin-bottom: 10px;
  }
  .fr-model-card p { font-size: 0.88rem; color: rgba(255,255,255,0.82); line-height: 1.75; }

  /* ── WHY NOW SECTION ── */
  .fr-why { background: var(--grad-section); }
  .fr-why-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
  }
  .fr-why-img {
    border-radius: 24px;
    overflow: hidden;
    position: relative;
    box-shadow: var(--shadow-navy);
  }
  .fr-why-img img { width: 100%; height: 420px; object-fit: cover; display: block; transition: transform 0.6s; }
  .fr-why-img:hover img { transform: scale(1.04); }
  .fr-why-img-badge {
    position: absolute;
    bottom: 24px; left: 24px;
    background: var(--grad-teal);
    color: #fff;
    border-radius: 14px;
    padding: 14px 20px;
    font-weight: 800;
    font-size: 14px;
    box-shadow: var(--shadow-teal);
  }
  .fr-why-img-badge span { display: block; font-size: 24px; font-weight: 900; }
  .fr-why-text { }
  .fr-why-text h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.8rem, 3vw, 2.6rem);
    line-height: 1.2;
    margin-bottom: 18px;
    color: var(--fr-text);
  }
  .fr-why-text h2 em { font-style: italic; color: var(--fr-teal); }
  .fr-why-text p { color: var(--fr-mid); font-size: 0.97rem; line-height: 1.8; margin-bottom: 28px; }
  .fr-why-points { display: flex; flex-direction: column; gap: 16px; }
  .fr-why-point {
    display: flex;
    align-items: flex-start;
    gap: 14px;
  }
  .fr-why-point-icon {
    width: 40px; height: 40px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .fr-why-point-icon svg { display: block; }
  .fr-why-point-text h4 { font-size: 14px; font-weight: 800; color: var(--fr-text); margin-bottom: 3px; }
  .fr-why-point-text p { font-size: 13px; color: var(--fr-mid); line-height: 1.65; margin: 0; }

  /* ── INVESTMENT TIERS ── */
  .fr-invest { background: #fff; }
  .fr-invest-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 28px;
  }
  .fr-invest-card {
    border-radius: 24px;
    padding: 40px 32px;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.55s, transform 0.55s, box-shadow 0.3s;
    cursor: default;
  }
  .fr-invest-card.fr-visible { opacity: 1; transform: translateY(0); }
  .fr-invest-card:hover { transform: translateY(-8px) !important; }
  .fr-invest-card.featured {
    box-shadow: 0 20px 60px rgba(0,184,169,0.3);
  }
  .fr-invest-badge {
    display: inline-block;
    background: var(--grad-gold);
    color: #fff;
    border-radius: 50px;
    padding: 4px 14px;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    margin-bottom: 16px;
  }
  .fr-invest-card h3 {
    font-family: 'Manrope', sans-serif;
    font-size: 1.3rem;
    font-weight: 800;
    margin-bottom: 6px;
  }
  .fr-invest-price {
    font-family: 'Playfair Display', serif;
    font-size: 2.4rem;
    line-height: 1;
    margin: 12px 0 20px;
  }
  .fr-invest-price sub { font-size: 1rem; vertical-align: baseline; }
  .fr-invest-features { list-style: none; padding: 0; margin: 0 0 28px; display: flex; flex-direction: column; gap: 10px; }
  .fr-invest-features li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13.5px;
    font-weight: 600;
  }
  .fr-invest-features li svg { flex-shrink: 0; }

  /* ── GALLERY ── */
  .fr-gallery { background: var(--grad-section); }
  .fr-gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto auto;
    gap: 16px;
  }
  .fr-gallery-item {
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    cursor: pointer;
  }
  .fr-gallery-item:first-child { grid-row: span 2; }
  .fr-gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
    min-height: 200px;
  }
  .fr-gallery-item:first-child img { min-height: 440px; }
  .fr-gallery-item:hover img { transform: scale(1.06); }
  .fr-gallery-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(15,41,66,0.65) 0%, transparent 55%);
    display: flex;
    align-items: flex-end;
    padding: 20px;
    opacity: 0;
    transition: opacity 0.4s;
  }
  .fr-gallery-item:hover .fr-gallery-overlay { opacity: 1; }
  .fr-gallery-overlay span { color: #fff; font-weight: 800; font-size: 14px; }

  /* ── TIMELINE / JOURNEY (light, airy — matches Doctor_joinUs soft sections) ── */
  .fr-journey { background: linear-gradient(180deg, #f0fbfd 0%, #e8f7fa 50%, #ffffff 100%); position: relative; overflow: hidden; }
  .fr-journey::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 55% 50% at 70% 30%, rgba(0,181,200,0.12) 0%, transparent 60%);
    pointer-events: none;
  }
  .fr-journey .fr-heading { color: var(--fr-text); }
  .fr-journey .fr-subtext { color: var(--fr-mid); }
  .fr-timeline {
    position: relative;
    max-width: 840px;
    margin: 0 auto;
  }
  .fr-timeline::before {
    content: '';
    position: absolute;
    left: 50%; top: 0; bottom: 0;
    width: 3px;
    background: linear-gradient(to bottom, #00b5c8, #16d9a5);
    transform: translateX(-50%);
    border-radius: 4px;
  }
  .fr-tstep {
    display: flex;
    margin-bottom: 56px;
    position: relative;
    opacity: 0;
  }
  .fr-tstep.fr-left {
    justify-content: flex-end;
    padding-right: calc(50% + 44px);
    transform: translateX(-40px);
    transition: opacity 0.65s, transform 0.65s;
  }
  .fr-tstep.fr-right {
    justify-content: flex-start;
    padding-left: calc(50% + 44px);
    transform: translateX(40px);
    transition: opacity 0.65s, transform 0.65s;
  }
  .fr-tstep.fr-visible { opacity: 1; transform: translateX(0); }
  .fr-tstep-dot {
    position: absolute;
    left: 50%; top: 28px;
    width: 22px; height: 22px;
    border-radius: 50%;
    background: var(--grad-teal);
    border: 3px solid #fff;
    box-shadow: 0 0 0 4px rgba(0,181,200,0.22);
    transform: translateX(-50%);
    z-index: 2;
    transition: box-shadow 0.3s;
  }
  .fr-tstep:hover .fr-tstep-dot { box-shadow: 0 0 0 6px rgba(22,217,165,0.35); background: var(--grad-green); }
  .fr-tstep-card {
    background: #fff;
    border: 1.5px solid var(--fr-border);
    border-radius: 18px;
    padding: 26px 28px;
    max-width: 316px;
    transition: background 0.3s, transform 0.3s, box-shadow 0.3s;
    position: relative;
    box-shadow: 0 4px 20px rgba(0,181,200,0.08);
  }
  .fr-tstep.fr-left  .fr-tstep-card { border-right: 3px solid #00b5c8; }
  .fr-tstep.fr-right .fr-tstep-card { border-left: 3px solid #16d9a5; }
  .fr-tstep-card:hover { transform: translateY(-4px); box-shadow: 0 14px 40px rgba(0,181,200,0.15); }
  .fr-step-num {
    font-size: 10px; font-weight: 800; color: #00b5c8;
    text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px;
  }
  .fr-tstep.fr-right .fr-step-num { color: #0a2a5e; }
  .fr-tstep-icon { margin-bottom: 10px; display: flex; align-items: center; }
  .fr-tstep.fr-left  .fr-tstep-icon { color: #00b5c8; }
  .fr-tstep.fr-right .fr-tstep-icon { color: #16a34a; }
  .fr-tstep-card h3 { font-family: 'Manrope', sans-serif; font-size: 1.02rem; font-weight: 800; margin-bottom: 8px; color: var(--fr-text); }
  .fr-tstep-card p  { font-size: 0.87rem; color: var(--fr-mid); line-height: 1.7; }

  /* ── TESTIMONIALS ── */
  .fr-testi { background: var(--fr-soft); }
  .fr-testi-wrap { position: relative; max-width: 960px; margin: 0 auto; }
  .fr-testi-overflow { overflow: hidden; border-radius: 20px; }
  .fr-testi-track { display: flex; transition: transform 0.55s cubic-bezier(0.4,0,0.2,1); }
  .fr-testi-slide { min-width: 100%; display: flex; gap: 24px; padding: 6px 4px; }
  .fr-testi-card {
    flex: 1;
    background: #fff;
    border: 1.5px solid var(--fr-border);
    border-radius: 20px;
    padding: 32px 30px;
    position: relative;
    overflow: hidden;
    transition: box-shadow 0.3s, transform 0.3s;
  }
  .fr-testi-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: var(--grad-teal);
  }
  .fr-testi-card:hover { box-shadow: var(--shadow-teal); transform: translateY(-4px); }
  .fr-stars { display: flex; gap: 3px; margin-bottom: 16px; }
  .fr-stars svg { flex-shrink: 0; }
  .fr-quote-mark {
    font-size: 4rem; color: var(--fr-teal); opacity: 0.12;
    font-family: Georgia, serif; line-height: 1;
    position: absolute; top: 16px; left: 24px;
  }
  .fr-testi-card p {
    font-size: 0.92rem; color: var(--fr-mid); line-height: 1.8;
    margin-bottom: 24px; position: relative; z-index: 1;
    font-style: italic;
  }
  .fr-testi-author { display: flex; align-items: center; gap: 12px; }
  .fr-testi-avatar {
    width: 48px; height: 48px; border-radius: 50%;
    background: var(--grad-teal);
    display: flex; align-items: center; justify-content: center;
    font-weight: 900; font-size: 1rem; color: #fff; flex-shrink: 0;
  }
  .fr-testi-author h4 { font-size: 0.93rem; font-weight: 800; color: var(--fr-text); }
  .fr-testi-author span { font-size: 0.8rem; color: var(--fr-light); }

  .fr-arrow-btn {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 44px; height: 44px; border-radius: 50%;
    background: #fff; border: 1.5px solid var(--fr-border);
    color: var(--fr-teal); font-size: 1.3rem;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all 0.25s; z-index: 10;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  }
  .fr-arrow-btn:hover { background: var(--grad-teal); color: #fff; border-color: transparent; }
  .fr-arrow-btn.prev { left: -60px; }
  .fr-arrow-btn.next { right: -60px; }
  .fr-dots { display: flex; justify-content: center; gap: 8px; margin-top: 28px; }
  .fr-dot { width: 9px; height: 9px; border-radius: 50%; background: #c5e8e5; border: none; cursor: pointer; transition: all 0.35s; }
  .fr-dot.active { background: var(--grad-teal); width: 24px; border-radius: 6px; }

  /* ── FAQ ── */
  .fr-faq { background: #fff; }
  .fr-faq-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: start;
  }
  .fr-faq-img { border-radius: 24px; overflow: hidden; position: relative; }
  .fr-faq-img img { width: 100%; height: 480px; object-fit: cover; display: block; }
  .fr-faq-img::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, transparent 50%, rgba(15,41,66,0.4));
  }
  .fr-faq-list { display: flex; flex-direction: column; gap: 14px; }
  .fr-faq-item { border-radius: 14px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
  .fr-faq-btn {
    width: 100%; background: var(--grad-teal);
    color: #fff; border: none; cursor: pointer;
    padding: 17px 22px; text-align: left;
    font-size: 0.9rem; font-weight: 800;
    font-family: 'Manrope', sans-serif; letter-spacing: 0.3px;
    display: flex; justify-content: space-between; align-items: center;
    transition: background 0.2s;
  }
  .fr-faq-btn:hover,
  .fr-faq-btn.open { background: linear-gradient(135deg, #0a2a5e 0%, #00b5c8 100%); }
  .fr-faq-chevron { transition: transform 0.35s; flex-shrink: 0; }
  .fr-faq-btn.open .fr-faq-chevron { transform: rotate(180deg); }
  .fr-faq-body {
    max-height: 0; overflow: hidden; background: var(--fr-soft);
    font-size: 0.9rem; color: var(--fr-mid); line-height: 1.8;
    padding: 0 22px; transition: max-height 0.45s ease, padding 0.3s;
  }
  .fr-faq-body.open { max-height: 240px; padding: 18px 22px; }

  /* ── BOTTOM CTA + FORM ── */
  .fr-bottom {
    background: linear-gradient(135deg, #0a2a5e 0%, #005f8f 48%, #00b5c8 100%);
    padding: 96px 0;
    position: relative;
    overflow: hidden;
  }
  .fr-bottom::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse 55% 70% at 80% 50%, rgba(0,184,169,0.18) 0%, transparent 65%);
    pointer-events: none;
  }
  .fr-bottom-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 440px);
    gap: clamp(32px, 5vw, 64px);
    align-items: start;
    position: relative;
    z-index: 1;
  }
  .fr-bottom-left { flex: 1; padding-top: 10px; }
  .fr-bottom-left h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.8rem, 3vw, 2.6rem);
    font-weight: 400; line-height: 1.22;
    margin-bottom: 18px; color: #fff;
  }
  .fr-bottom-left h2 em {
    font-style: italic;
    background: linear-gradient(135deg, #00dfd1, #22C55E);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .fr-bottom-left p { color: rgba(255,255,255,0.72); line-height: 1.8; font-size: 0.97rem; margin-bottom: 32px; }
  .fr-bottom-perks { display: flex; flex-direction: column; gap: 14px; }
  .fr-bottom-perk {
    display: flex; align-items: center; gap: 12px;
    color: rgba(255,255,255,0.85); font-size: 14px; font-weight: 600;
  }
  .fr-bottom-perk-icon {
    width: 36px; height: 36px; border-radius: 10px;
    background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28);
    display: flex; align-items: center; justify-content: center;
    color: #00dfe0; flex-shrink: 0;
  }
  .fr-bottom-perk-icon svg { display: block; }

  .fr-form-box {
    width: 100%; max-width: 440px; justify-self: end;
    background: #fff; border-radius: 24px;
    padding: 40px 36px; box-shadow: 0 24px 64px rgba(0,0,0,0.25);
  }
  .fr-form-box h3 { font-family: 'Manrope', sans-serif; font-size: 1.35rem; font-weight: 800; margin-bottom: 6px; color: var(--fr-text); }
  .fr-form-box > p { font-size: 0.87rem; color: var(--fr-light); margin-bottom: 26px; }
  .fr-form-row { display: flex; gap: 14px; margin-bottom: 16px; }
  .fr-form-group { display: flex; flex-direction: column; flex: 1; }
  .fr-form-group label { font-size: 11px; font-weight: 800; color: var(--fr-mid); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.6px; }
  .fr-form-group input,
  .fr-form-group select {
    border: 1.5px solid #d1e9e7; border-radius: 10px;
    padding: 11px 15px; font-size: 0.9rem; font-family: 'Manrope', sans-serif;
    outline: none; background: #fff;
    transition: border-color 0.25s, box-shadow 0.25s; color: var(--fr-text);
  }
  .fr-form-group input:focus,
  .fr-form-group select:focus { border-color: var(--fr-teal); box-shadow: 0 0 0 3px rgba(0,184,169,0.12); }
  .fr-phone-row { display: flex; gap: 8px; }
  .fr-phone-flag { border: 1.5px solid #d1e9e7; border-radius: 10px; padding: 11px 12px; font-size: 0.88rem; background: #f8fffe; width: 80px; flex-shrink: 0; color: var(--fr-text); }
  .fr-submit {
    background: var(--grad-teal); color: #fff; border: none; border-radius: 50px;
    padding: 14px 0; font-size: 0.97rem; font-weight: 800; font-family: 'Manrope', sans-serif;
    cursor: pointer; margin-top: 10px; width: 100%;
    transition: transform 0.25s, box-shadow 0.25s;
    box-shadow: 0 8px 24px rgba(0,184,169,0.35);
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .fr-submit:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(0,184,169,0.45); }

  /* ── SCROLL REVEAL ── */
  .fr-reveal {
    opacity: 0;
    transform: translateY(36px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .fr-reveal.fr-in { opacity: 1; transform: translateY(0); }
  .fr-reveal-left { opacity: 0; transform: translateX(-40px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .fr-reveal-left.fr-in { opacity: 1; transform: translateX(0); }
  .fr-reveal-right { opacity: 0; transform: translateX(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .fr-reveal-right.fr-in { opacity: 1; transform: translateX(0); }

  /* ── RESPONSIVE ── */
  @media (max-width: 960px) {
    .fr-hero-img-wrap { width: 280px; }
    .fr-why-inner,
    .fr-faq-inner { grid-template-columns: 1fr; }
    .fr-faq-img { display: none; }
    .fr-arrow-btn.prev { left: -10px; }
    .fr-arrow-btn.next { right: -10px; }
    .fr-testi-slide { flex-direction: column; }
    .fr-bottom-inner { grid-template-columns: 1fr; }
    .fr-form-box { max-width: none !important; justify-self: stretch !important; }
    .fr-gallery-grid { grid-template-columns: 1fr 1fr; }
    .fr-gallery-item:first-child { grid-row: auto; }
  }
  @media (max-width: 680px) {
    .fr-hero-inner { flex-direction: column; align-items: flex-start; }
    .fr-hero-img-wrap { width: 100%; }
    .fr-timeline::before { left: 18px; }
    .fr-tstep.fr-left,
    .fr-tstep.fr-right { justify-content: flex-start; padding-left: 52px; padding-right: 0; }
    .fr-tstep-dot { left: 18px; }
    .fr-tstep.fr-left .fr-tstep-card { border-right: none; border-left: 3px solid var(--fr-teal); }
    .fr-form-row { flex-direction: column; }
    .fr-gallery-grid { grid-template-columns: 1fr; }
    .fr-stats-grid { grid-template-columns: 1fr 1fr; }
  }
`;

/* ═══════════════════════════ DATA ═══════════════════════════ */
const MODEL_CARDS = [
  { Icon: LineIconTrendUp, title: "Proven Business Model", desc: "Benefit from our extensive owner research and a fine-tuned operational framework built for sustained growth and profitability.", grad: "linear-gradient(135deg,#00b5c8,#16d9a5)" },
  { Icon: LineIconShield, title: "Comprehensive Support", desc: "End-to-end guidance from site selection and training to marketing and daily operations—ensuring your lasting success.", grad: "linear-gradient(135deg,#1e4d8c,#00b5c8)" },
  { Icon: LineIconStarFill, title: "Established Brand Reputation", desc: "Leverage the trust and credibility of a recognised healthcare brand, attracting quality patients from day one.", grad: "linear-gradient(135deg,#f59e0b,#f97316)" },
  { Icon: LineIconMedal, title: "Strong Financial Viability", desc: "A transparent financial model with a service always in demand—providing a stable, predictable path to profitability.", grad: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
];

const WHY_POINTS = [
  { Icon: LineIconHospital, color: "linear-gradient(135deg,#00b5c8,#16d9a5)", title: "Healthcare demand is at an all-time high", text: "Rising awareness and insurance penetration in Tier 2 & 3 cities creates an unprecedented patient base." },
  { Icon: LineIconMapPin, color: "linear-gradient(135deg,#0a2a5e,#005f8f)", title: "Underserved markets across Odisha", text: "Most districts lack organised, tech-enabled diagnostic and consultation centres—a gap you can fill." },
  { Icon: LineIconTrendUp, color: "linear-gradient(135deg,#f59e0b,#f97316)", title: "Asset-light, high-margin operation", text: "Our model is designed for strong ROI with low overheads, backed by technology that replaces manual effort." },
];

const INVESTMENT_TIERS = [
  {
    name: "Starter Clinic",
    range: "₹10L – ₹25L",
    badge: null,
    grad: "linear-gradient(145deg,#f4fdfb,#e6faf7)",
    textColor: "#0a2a5e",
    borderColor: "#c8ede9",
    features: [
      { text: "Single consultation room", ok: true },
      { text: "Basic diagnostic panel", ok: true },
      { text: "1-year operational support", ok: true },
      { text: "Advanced imaging suite", ok: false },
      { text: "Priority territory lock", ok: false },
    ],
  },
  {
    name: "Full-Service Clinic",
    range: "₹25L – ₹50L",
    badge: "Most Popular",
    featured: true,
    grad: "linear-gradient(145deg,#0a2a5e,#00b5c8)",
    textColor: "#fff",
    borderColor: "transparent",
    features: [
      { text: "Multi-specialty consultation rooms", ok: true },
      { text: "Full diagnostic panel", ok: true },
      { text: "3-year operational support", ok: true },
      { text: "Dedicated relationship manager", ok: true },
      { text: "Priority territory lock", ok: false },
    ],
  },
  {
    name: "Premium Hub",
    range: "₹50L – ₹1Cr+",
    badge: "Best ROI",
    grad: "linear-gradient(145deg,#f59e0b,#f97316)",
    textColor: "#fff",
    borderColor: "transparent",
    features: [
      { text: "Multi-specialty + imaging suite", ok: true },
      { text: "Complete diagnostic panel", ok: true },
      { text: "5-year priority support", ok: true },
      { text: "Dedicated territory exclusivity", ok: true },
      { text: "Co-branding opportunities", ok: true },
    ],
  },
];

const JOURNEY_STEPS = [
  { side: "left",  num: "Step 1", Icon: LineIconHandshake, title: "Inquiry & Consultation",           desc: "Our franchise team answers all your questions and walks you through the opportunity and process in a personal call." },
  { side: "right", num: "Step 2", Icon: LineIconSearch, title: "Due Diligence & Site Selection",   desc: "We guide you through the financial and legal process and assist in identifying and finalising the ideal clinic location." },
  { side: "left",  num: "Step 3", Icon: LineIconClipboard, title: "Comprehensive Training",            desc: "You and your key staff receive hands-on training covering clinical procedures, platform management, and customer service." },
  { side: "right", num: "Step 4", Icon: LineIconHospital, title: "Clinic Setup & Branding",          desc: "Our operations team coordinates equipment procurement, interior setup, signage, and technology installation at your site." },
  { side: "left",  num: "Step 5", Icon: LineIconTrendUp, title: "Grand Opening & Ongoing Support", desc: "Our marketing team supports your launch. Your dedicated manager is available to help you scale for long-term success." },
];

const GALLERY_ITEMS = [
  { src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&q=80&auto=format&fit=crop", label: "Modern Clinic Interior" },
  { src: "https://images.unsplash.com/photo-1579165466949-5f78ee8d96f9?w=600&q=80&auto=format&fit=crop", label: "Advanced Diagnostics" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80&auto=format&fit=crop", label: "Patient Care Zone" },
  { src: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&q=80&auto=format&fit=crop", label: "Consultation Room" },
  { src: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80&auto=format&fit=crop", label: "Grand Opening Event" },
];

const TESTIMONIALS = [
  [
    { text: "The training and ongoing support have been incredible. I had no prior experience in healthcare, but with their guidance I'm running a successful, profitable business. The brand recognition is invaluable.", name: "Mr. Rohan Das", role: "Franchise Owner, Bhubaneswar", rating: 5 },
    { text: "The business model is solid. Brand reputation alone attracts patients from day one, and the integrated technology makes daily operations simple and incredibly efficient.", name: "Mrs. Smita Sahu", role: "Franchise Owner, Cuttack", rating: 5 },
  ],
  [
    { text: "From site selection to grand opening, every step was handled professionally. My ROI exceeded projections by the sixth month. I highly recommend this to any aspiring entrepreneur.", name: "Mr. Anil Patra", role: "Franchise Owner, Berhampur", rating: 5 },
    { text: "Comprehensive training gave me the confidence to run a healthcare clinic without a medical background. The support team is always just a call away—truly a partnership you can count on.", name: "Ms. Kavita Mohanty", role: "Franchise Owner, Rourkela", rating: 5 },
  ],
];

const FAQS = [
  { q: "WHAT IS THE INITIAL INVESTMENT REQUIRED?", a: "The investment varies by clinic size and location. Our team provides a full financial disclosure document during the consultation phase so you have complete clarity before committing." },
  { q: "WHAT KIND OF ONGOING SUPPORT WILL I RECEIVE?", a: "You receive a dedicated relationship manager, regular business reviews, marketing resources, technology updates, and access to our nationwide network of franchise partners." },
  { q: "ARE THERE SPECIFIC SITE REQUIREMENTS?", a: "Yes, we have guidelines on location, footprint, and accessibility. Our site selection team guides you through the entire process and helps finalise the ideal space." },
  { q: "WHAT IS THE TIMELINE FROM APPLICATION TO OPENING?", a: "Typically 3–5 months from approval to grand opening, depending on site availability, local permits, and training schedules. We make the process as smooth as possible." },
  { q: "DO I NEED A MEDICAL BACKGROUND TO APPLY?", a: "No medical background is required. Our comprehensive training programme and ongoing operational support are designed to empower any motivated entrepreneur." },
  { q: "HOW IS TERRITORY EXCLUSIVITY HANDLED?", a: "Premium Hub tier partners receive full territory exclusivity. All partners benefit from geographic zones designed to prevent internal competition within our network." },
];

/* ═══════════════════════════ HOOKS ═══════════════════════════ */
function useInView(ref, threshold = 0.14) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return vis;
}

function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const ref = useRef(null);
  const vis = useInView(ref);
  const cls = dir === "left" ? "fr-reveal-left" : dir === "right" ? "fr-reveal-right" : "fr-reveal";
  return (
    <div ref={ref} className={`${cls}${vis ? " fr-in" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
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

/** Split image / text bands — same motion as Doctor_joinUs */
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
            onError={e => {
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

/* ═══════════════════════════ SUB-COMPONENTS ═══════════════════════════ */

function HeroSection() {
  return (
    <section className="fr-hero">
      <div className="fr-container">
        <div className="fr-hero-inner">
          <div className="fr-hero-text">
            <div className="fr-hero-badge"><LineIconTrophy size={14} stroke="currentColor" /> Franchise Partner Programme</div>
            <h1>
              Invest in Healthcare,<br />
              Impact Your<br />
              <em>Community</em>
            </h1>
            <p>
              Become a franchise partner with 1 Way Healthcare and own a profitable, purpose-driven business backed by a proven system and dedicated ongoing support.
            </p>
            <div className="fr-hero-pills">
              <div className="fr-hero-pill"><LineIconCheck size={15} stroke="#00dfe0" /> Zero Royalty First Year</div>
              <div className="fr-hero-pill"><LineIconCheck size={15} stroke="#00dfe0" /> Go Live in 90 Days</div>
              <div className="fr-hero-pill"><LineIconCheck size={15} stroke="#00dfe0" /> Exclusive Territory</div>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#fr-form" className="fr-btn fr-btn-green"><LineIconArrowRight size={16} stroke="#fff" /> Explore Opportunities</a>
              <a href="#fr-why" className="fr-btn fr-btn-outline" style={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.35)" }}>Learn More</a>
            </div>
          </div>

          <div className="fr-hero-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=760&q=85&auto=format&fit=crop"
              alt="Franchise business partners"
              onError={e => {
                if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
              }}
            />
            <div className="fr-hero-stat">
              <div className="fr-hero-stat-icon"><LineIconHospital size={20} stroke="#fff" /></div>
              <div>
                <div className="fr-hero-stat-val">120+</div>
                <div className="fr-hero-stat-lbl">Active Franchisees</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { Icon: LineIconMedal, text: "ISO 9001 Certified" },
    { Icon: LineIconShield, text: "NABH Compliant" },
    { Icon: LineIconLock, text: "Secure Patient Data" },
    { Icon: LineIconPhone, text: "24 / 7 Support" },
    { Icon: LineIconMapPin, text: "15+ Districts Covered" },
  ];
  return (
    <div className="fr-trust-bar">
      <div className="fr-container">
        <div className="fr-trust-inner">
          {items.map((it, i) => {
            const Ico = it.Icon;
            return (
              <div className="fr-trust-item" key={i}>
                <Ico size={17} stroke="currentColor" />
                {it.text}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StatsStrip() {
  const stats = [
    { num: "120+", label: "Active Franchise Clinics" },
    { num: "15+",  label: "Districts in Odisha" },
    { num: "₹50Cr+", label: "Combined Partner Revenue" },
    { num: "94%",  label: "Franchisee Satisfaction" },
    { num: "90",   label: "Days Avg. Time to Open" },
  ];
  return (
    <div className="fr-stats-strip">
      <div className="fr-container">
        <div className="fr-stats-grid">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="fr-stat-item">
                <span className="fr-stat-num">{s.num}</span>
                <span className="fr-stat-label">{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModelCard({ Icon, title, desc, grad, delay }) {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <div ref={ref} className={`fr-model-card${vis ? " fr-visible" : ""}`} style={{ transitionDelay: `${delay}ms`, background: grad }}>
      <div className="fr-card-icon">
        {Icon === LineIconStarFill ? (
          <LineIconStarFill size={28} fill="#fff" />
        ) : (
          <Icon size={28} stroke="#fff" />
        )}
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function WhyNow() {
  return (
    <section className="fr-section fr-why" id="fr-why">
      <div className="fr-container">
        <div className="fr-why-inner">
          <Reveal dir="left">
            <div className="fr-why-img">
              <img
                src={SECTION_IMG.why}
                alt="Healthcare opportunity"
                onError={e => {
                  if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
                }}
              />
              <div className="fr-why-img-badge">
                <span>₹8.6T</span>
                Indian Healthcare Market by 2027
              </div>
            </div>
          </Reveal>

          <Reveal dir="right">
            <div className="fr-why-text">
              <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#00b5c8,#16d9a5)", color: "#0a2a5e" }}>Why Now</div>
              <h2>
                The <em>right time</em> to own<br />a healthcare business
              </h2>
              <p>
                India's healthcare sector is growing at 22% CAGR. Odisha alone has over 40 districts where organised, tech-enabled primary care is virtually absent. This is the window.
              </p>
              <div className="fr-why-points">
                {WHY_POINTS.map((pt, i) => {
                  const WIco = pt.Icon;
                  return (
                  <div className="fr-why-point" key={i}>
                    <div className="fr-why-point-icon" style={{ background: pt.color }}>
                      <WIco size={18} stroke="#fff" />
                    </div>
                    <div className="fr-why-point-text">
                      <h4>{pt.title}</h4>
                      <p>{pt.text}</p>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InvestmentTiers() {
  return (
    <section className="fr-section fr-invest">
      <div className="fr-container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#f59e0b,#f97316)", color: "#fff" }}>Investment Plans</div>
            <h2 className="fr-heading">Choose Your <em>Level of Ambition</em></h2>
            <p className="fr-subtext" style={{ marginBottom: 0 }}>Three clearly defined tiers designed to match your capital, market, and growth goals.</p>
          </div>
        </Reveal>
        <SplitImageText
          imageSrc={SECTION_IMG.invest}
          imageAlt="Modern franchise clinic facility"
          imageLeft={false}
          frame="circle"
          marginBottom={48}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Flexible tiers let you enter at the scale that fits your market—from a focused starter clinic to a full diagnostic hub with territory exclusivity.
            </p>
          </div>
        </SplitImageText>
        <div className="fr-invest-grid">
          {INVESTMENT_TIERS.map((tier, i) => {
            const ref = useRef(null);
            const vis = useInView(ref);
            return (
              <div
                key={i}
                ref={ref}
                className={`fr-invest-card${vis ? " fr-visible" : ""}${tier.featured ? " featured" : ""}`}
                style={{ transitionDelay: `${i * 0.12}s`, background: tier.grad, border: `1.5px solid ${tier.borderColor}`, boxShadow: tier.featured ? "0 24px 64px rgba(0,184,169,0.28)" : "var(--shadow-card)" }}
              >
                {tier.badge && <div className="fr-invest-badge">{tier.badge}</div>}
                <h3 style={{ color: tier.textColor }}>{tier.name}</h3>
                <p style={{ color: tier.textColor === "#fff" ? "rgba(255,255,255,0.65)" : "var(--fr-light)", fontSize: 13, marginBottom: 0 }}>Investment Range</p>
                <div className="fr-invest-price" style={{ color: tier.textColor }}>{tier.range}</div>
                <ul className="fr-invest-features">
                  {tier.features.map((f, j) => (
                    <li key={j} style={{ color: tier.textColor === "#fff" ? (f.ok ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)") : (f.ok ? "var(--fr-text)" : "#c0c7d0"), textDecoration: f.ok ? "none" : "line-through" }}>
                      {f.ok ? (
                        <LineIconCheck
                          size={14}
                          stroke={tier.textColor === "#fff" ? "#7ef7ee" : "var(--fr-teal)"}
                        />
                      ) : (
                        <LineIconX
                          size={14}
                          stroke={tier.textColor === "#fff" ? "rgba(255,255,255,0.35)" : "#d1d9e0"}
                        />
                      )}
                      {f.text}
                    </li>
                  ))}
                </ul>
                <a href="#fr-form" className="fr-btn" style={{ background: tier.featured ? "rgba(255,255,255,0.15)" : "var(--grad-teal)", color: "#fff", border: tier.featured ? "1.5px solid rgba(255,255,255,0.3)" : "none", width: "100%", justifyContent: "center" }}>
                  Apply for This Plan <LineIconArrowRight size={16} stroke="#fff" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="fr-section fr-gallery">
      <div className="fr-container">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#1e4d8c,#00b5c8)", color: "#fff" }}>Our Clinics</div>
            <h2 className="fr-heading">A Glimpse Inside <em>Our Network</em></h2>
            <p className="fr-subtext" style={{ marginBottom: 0 }}>Purpose-built spaces designed to deliver trust, comfort, and clinical excellence.</p>
          </div>
        </Reveal>
        <div className="fr-gallery-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <div className="fr-gallery-item">
                <img
                  src={item.src}
                  alt={item.label}
                  onError={e => { e.target.src = `https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80`; }}
                />
                <div className="fr-gallery-overlay"><span>{item.label}</span></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyStep({ side, num, Icon, title, desc, delay }) {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <div ref={ref} className={`fr-tstep fr-${side}${vis ? " fr-visible" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
      <div className="fr-tstep-dot" />
      <div className="fr-tstep-card">
        <span className="fr-tstep-icon"><Icon size={24} stroke="currentColor" /></span>
        <div className="fr-step-num">{num}</div>
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const total = TESTIMONIALS.length;
  return (
    <section className="fr-section fr-testi">
      <div className="fr-container">
        <Reveal>
          <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#00b5c8,#16d9a5)", color: "#0a2a5e", display: "block", textAlign: "center", width: "fit-content", margin: "0 auto 16px" }}>Success Stories</div>
          <h2 className="fr-heading">Hear from Our <em>Successful Franchisees</em></h2>
          <p className="fr-subtext">Stories of growth, support, and community impact from our trusted partners.</p>
        </Reveal>
        <SplitImageText
          imageSrc={SECTION_IMG.testimonial}
          imageAlt="Franchise partner success"
          imageLeft
          frame="square"
          marginBottom={40}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Partners across Odisha share how training, brand strength, and operations support translated into real growth.
            </p>
          </div>
        </SplitImageText>
        <div className="fr-testi-wrap">
          <button type="button" className="fr-arrow-btn prev" aria-label="Previous" onClick={() => setIdx((idx - 1 + total) % total)}>
            <LineIconArrowLeft size={18} stroke="currentColor" />
          </button>
          <div className="fr-testi-overflow">
            <div className="fr-testi-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
              {TESTIMONIALS.map((slide, si) => (
                <div key={si} className="fr-testi-slide">
                  {slide.map((t, ti) => (
                    <div key={ti} className="fr-testi-card">
                      <div className="fr-stars">{Array.from({ length: t.rating }).map((_, s) => <LineIconStarFill key={s} size={13} fill="#f59e0b" />)}</div>
                      <LineIconQuote size={42} stroke="rgba(0,181,200,0.15)" />
                      <p style={{ marginTop: 10 }}>{t.text}</p>
                      <div className="fr-testi-author">
                        <div className="fr-testi-avatar">{t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
                        <div><h4>{t.name}</h4><span>{t.role}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <button type="button" className="fr-arrow-btn next" aria-label="Next" onClick={() => setIdx((idx + 1) % total)}>
            <LineIconArrowRight size={18} stroke="currentColor" />
          </button>
          <div className="fr-dots">
            {TESTIMONIALS.map((_, i) => <button key={i} type="button" className={`fr-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="fr-section fr-faq">
      <div className="fr-container">
        <Reveal>
          <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#0a2a5e,#00b5c8)", color: "#fff", display: "block", textAlign: "center", width: "fit-content", margin: "0 auto 16px" }}>FAQ</div>
          <h2 className="fr-heading">Your Franchise Questions, <em>Answered</em></h2>
          <p className="fr-subtext">Get the information you need to make a fully informed decision about your future.</p>
        </Reveal>
        <div className="fr-faq-inner">
          <Reveal dir="left">
            <div className="fr-faq-img">
              <img
                src={SECTION_IMG.faq}
                alt="Healthcare franchise FAQ"
                onError={e => {
                  if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
                }}
              />
            </div>
          </Reveal>
          <Reveal dir="right">
            <div className="fr-faq-list">
              {FAQS.map((f, i) => (
                <div key={i} className="fr-faq-item">
                  <button className={`fr-faq-btn${open === i ? " open" : ""}`} type="button" onClick={() => setOpen(open === i ? null : i)}>
                    {f.q}
                    <span className="fr-faq-chevron" style={{ display: "inline-flex", alignItems: "center" }}><LineIconChevronDown size={16} stroke="currentColor" /></span>
                  </button>
                  <div className={`fr-faq-body${open === i ? " open" : ""}`}>{f.a}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", investment: "", city: "", state: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const perks = [
    { Icon: LineIconMapPin, text: "Territory exclusivity available" },
    { Icon: LineIconUsers, text: "Dedicated relationship manager" },
    { Icon: LineIconClipboard, text: "Full staff training included" },
    { Icon: LineIconTrendUp, text: "ROI typically achieved in 18–24 months" },
    { Icon: LineIconHospital, text: "Go live in as little as 90 days" },
  ];

  return (
    <section className="fr-bottom" id="fr-form">
      <div className="fr-container">
        <div className="fr-bottom-inner">
          <Reveal dir="left">
            <div className="fr-bottom-left">
              <div className="fr-pill-label" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.28)", color: "#00dfe0" }}>Apply Now</div>
              <h2>
                Ready to <em>Start Your<br />Healthcare Business?</em>
              </h2>
              <p>
                Contact our franchise team today and take the first confident step towards ownership of a purpose-driven, profitable healthcare clinic.
              </p>
              <div className="fr-bottom-perks">
                {perks.map((p, i) => {
                  const Pi = p.Icon;
                  return (
                  <div className="fr-bottom-perk" key={i}>
                    <div className="fr-bottom-perk-icon"><Pi size={17} stroke="currentColor" /></div>
                    {p.text}
                  </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal dir="right" delay={0.15}>
            <div className="fr-form-box">
              {submitted ? (
                <div style={{ textAlign: "center", padding: "36px 0" }}>
                  <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#00b5c8,#16d9a5)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <LineIconCheck size={32} stroke="#fff" />
                  </div>
                  <h3 style={{ color: "#0a2a5e", fontFamily: "'Manrope',sans-serif", fontSize: 20, marginBottom: 10 }}>Enquiry Submitted!</h3>
                  <p style={{ color: "#718096", fontSize: 14, lineHeight: 1.7 }}>Our franchise team will contact you within 24 hours to discuss next steps. Welcome to the 1 Way Healthcare family!</p>
                </div>
              ) : (
                <>
                  <h3>Fill The Form</h3>
                  <p>Fill out the form below and our franchise team will be in touch within 24 hours.</p>

                  <div className="fr-form-row">
                    <div className="fr-form-group">
                      <label>Full Name *</label>
                      <input placeholder="Your full name" value={form.name} onChange={set("name")} />
                    </div>
                    <div className="fr-form-group">
                      <label>Email *</label>
                      <input placeholder="your@email.com" type="email" value={form.email} onChange={set("email")} />
                    </div>
                  </div>

                  <div className="fr-form-row">
                    <div className="fr-form-group">
                      <label>Phone *</label>
                      <div className="fr-phone-row">
                        <input className="fr-phone-flag" defaultValue="+91" readOnly />
                        <input placeholder="91234 56789" value={form.phone} onChange={set("phone")} style={{ flex: 1 }} />
                      </div>
                    </div>
                    <div className="fr-form-group">
                      <label>Investment Range</label>
                      <select value={form.investment} onChange={set("investment")}>
                        <option value="">Select range</option>
                        <option>₹10L – ₹25L</option>
                        <option>₹25L – ₹50L</option>
                        <option>₹50L – ₹1Cr</option>
                        <option>Above ₹1Cr</option>
                      </select>
                    </div>
                  </div>

                  <div className="fr-form-row">
                    <div className="fr-form-group">
                      <label>City</label>
                      <input placeholder="Preferred city" value={form.city} onChange={set("city")} />
                    </div>
                    <div className="fr-form-group">
                      <label>State</label>
                      <select value={form.state} onChange={set("state")}>
                        <option value="">Select state</option>
                        <option>Odisha</option>
                        <option>West Bengal</option>
                        <option>Andhra Pradesh</option>
                        <option>Jharkhand</option>
                        <option>Chhattisgarh</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="fr-form-row" style={{ marginBottom: 0 }}>
                    <div className="fr-form-group" style={{ flex: 1 }}>
                      <label>Message (Optional)</label>
                      <input placeholder="Any specific questions or details?" value={form.message} onChange={set("message")} />
                    </div>
                  </div>

                  <button className="fr-submit" type="button" onClick={() => setSubmitted(true)}>
                    Submit Franchise Enquiry <LineIconArrowRight size={16} stroke="#fff" />
                  </button>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════ MAIN PAGE ═══════════════════════════ */
export const Franchaise = () => {
  return (
    <>
      <CustomCursor />
      <style>{styles}</style>
      <style>{splitImageCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="fr-page lt-home-type">

          <HeroSection />
          <TrustBar />
          <StatsStrip />

          {/* ── PROVEN MODEL ── */}
          <section className="fr-section fr-model">
            <div className="fr-container">
              <Reveal>
                <div className="fr-pill-label" style={{ background: "linear-gradient(135deg,#00b5c8,#16d9a5)", color: "#0a2a5e", display: "block", textAlign: "center", width: "fit-content", margin: "0 auto 16px" }}>Why Partner With Us</div>
                <h2 className="fr-heading">A Proven Model for <em>Success</em></h2>
                <p className="fr-subtext">Discover the unmatched advantages of a partnership that puts you in control of your growth.</p>
              </Reveal>
              <SplitImageText
                imageSrc={SECTION_IMG.model}
                imageAlt="Healthcare franchise partnership"
                imageLeft
                frame="square"
                marginBottom={48}
              >
                <div
                  style={{
                    background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
                    border: "1.5px solid rgba(5,189,236,.18)",
                    borderRadius: 20,
                    padding: "22px 26px",
                    boxShadow: "0 8px 28px rgba(5,189,236,.08)",
                  }}
                >
                  <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
                    Brand, operations, and demand—you plug into a system built for healthcare entrepreneurs who want clarity and momentum from day one.
                  </p>
                </div>
              </SplitImageText>
              <div className="fr-model-grid">
                {MODEL_CARDS.map((c, i) => <ModelCard key={i} {...c} delay={i * 110} />)}
              </div>
            </div>
          </section>

          <WhyNow />
          <InvestmentTiers />
          <GallerySection />

          {/* ── JOURNEY / TIMELINE ── */}
          <section className="fr-section fr-journey">
            <div className="fr-container" style={{ position: "relative", zIndex: 1 }}>
              <Reveal>
                <div className="fr-pill-label" style={{ background: "rgba(0,181,200,0.12)", border: "1px solid rgba(0,181,200,0.28)", color: "#0a2a5e", display: "block", textAlign: "center", width: "fit-content", margin: "0 auto 16px" }}>Onboarding Journey</div>
                <h2 className="fr-heading">Your Guided Path <em>to Ownership</em></h2>
                <p className="fr-subtext">From your first inquiry to grand opening—we are with you at every step.</p>
              </Reveal>
              <SplitImageText
                imageSrc={SECTION_IMG.journey}
                imageAlt="Franchise onboarding and clinic operations"
                imageLeft={false}
                frame="circle"
                marginBottom={44}
              >
                <div
                  style={{
                    background: "#fff",
                    border: "1.5px solid rgba(5,189,236,.18)",
                    borderRadius: 20,
                    padding: "22px 26px",
                    boxShadow: "0 8px 28px rgba(5,189,236,.08)",
                  }}
                >
                  <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
                    Five clear milestones—from first call to launch—with specialists guiding legal, site, training, build-out, and growth.
                  </p>
                </div>
              </SplitImageText>
              <div className="fr-timeline">
                {JOURNEY_STEPS.map((s, i) => <JourneyStep key={i} {...s} delay={i * 150} />)}
              </div>
            </div>
          </section>

          <Testimonials />
          <FAQ />
          <ContactForm />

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