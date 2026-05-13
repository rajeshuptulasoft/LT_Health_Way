// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* ═══════════════════════════════════════════════════
//    STYLES
// ═══════════════════════════════════════════════════ */
// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

//   :root {
//     --ok-teal:        #00B8A9;
//     --ok-teal-light:  #E0F7F5;
//     --ok-teal-dark:   #009E90;
//     --ok-green:       #22C55E;
//     --ok-green-dark:  #16A34A;
//     --ok-text:        #1a2e44;
//     --ok-mid:         #4a5568;
//     --ok-light:       #718096;
//     --ok-white:       #ffffff;
//     --ok-soft:        #f7fdfc;
//     --ok-border:      #d0f5f1;
//     --ok-gold:        #F59E0B;
//     --ok-diamond:     #6366F1;
//   }

//   .ok-page * { box-sizing: border-box; }
//   .ok-page {
//     font-family: 'Nunito', sans-serif;
//     color: var(--ok-text);
//   }

//   /* ── SHARED ── */
//   .ok-container { max-width: 1200px; margin: 0 auto; padding: 0 28px; }
//   .ok-section   { padding: 80px 0; }
//   .ok-heading {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.6rem, 3vw, 2.15rem);
//     font-weight: 800;
//     color: var(--ok-text);
//     text-align: center;
//     margin-bottom: 12px;
//   }
//   .ok-heading span { color: var(--ok-teal); }
//   .ok-subtext {
//     text-align: center;
//     color: var(--ok-light);
//     font-size: 0.95rem;
//     max-width: 580px;
//     margin: 0 auto 52px;
//     line-height: 1.75;
//   }

//   /* ─────────── HERO ─────────── */
//   .ok-hero {
//     background: linear-gradient(135deg, #e6faf8 0%, #d0f5f1 45%, #eafff8 100%);
//     padding: 90px 0 0;
//     min-height: 520px;
//     overflow: hidden;
//     position: relative;
//   }
//   .ok-hero::after {
//     content: '';
//     position: absolute; bottom: 0; left: 0; right: 0; height: 56px;
//     background: #fff;
//     clip-path: ellipse(55% 100% at 50% 100%);
//   }
//   .ok-hero-bubble {
//     position: absolute;
//     border-radius: 50%;
//     background: rgba(0,184,169,0.1);
//     pointer-events: none;
//   }
//   .ok-hero-bubble.b1 { width: 280px; height: 280px; top: -60px; right: 80px; }
//   .ok-hero-bubble.b2 { width: 160px; height: 160px; top: 200px; right: 20px; }
//   .ok-hero-inner {
//     display: flex;
//     align-items: flex-end;
//     gap: 40px;
//     padding-bottom: 60px;
//   }
//   .ok-hero-text { flex: 1; }
//   .ok-hero-text h1 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(2rem, 4.5vw, 3.2rem);
//     font-weight: 800;
//     line-height: 1.15;
//     margin-bottom: 18px;
//   }
//   .ok-hero-text h1 span { color: var(--ok-teal); }
//   .ok-hero-text p {
//     color: var(--ok-mid);
//     font-size: 0.97rem;
//     line-height: 1.75;
//     max-width: 430px;
//     margin-bottom: 30px;
//   }
//   .ok-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
//   .ok-hero-img-wrap {
//     width: 400px; flex-shrink: 0;
//     position: relative;
//   }
//   .ok-hero-img-wrap img {
//     width: 100%; display: block;
//     border-radius: 16px 16px 0 0;
//     object-fit: cover; height: 380px;
//     animation: ok-float 4.5s ease-in-out infinite;
//     box-shadow: 0 20px 50px rgba(0,184,169,0.18);
//   }
//   @keyframes ok-float {
//     0%,100% { transform: translateY(0); }
//     50%      { transform: translateY(-12px); }
//   }

//   /* ── BUTTONS ── */
//   .ok-btn {
//     display: inline-flex; align-items: center; gap: 8px;
//     padding: 13px 26px; border-radius: 8px;
//     font-weight: 700; font-size: 0.93rem;
//     border: none; cursor: pointer; text-decoration: none;
//     transition: transform 0.22s, box-shadow 0.22s, background 0.22s;
//     font-family: 'Nunito', sans-serif;
//   }
//   .ok-btn-teal {
//     background: var(--ok-teal); color: #fff;
//     box-shadow: 0 4px 18px rgba(0,184,169,0.28);
//   }
//   .ok-btn-teal:hover { background: var(--ok-teal-dark); transform: translateY(-2px); }
//   .ok-btn-outline {
//     background: transparent; color: var(--ok-teal);
//     border: 2px solid var(--ok-teal);
//   }
//   .ok-btn-outline:hover { background: var(--ok-teal-light); transform: translateY(-2px); }
//   .ok-btn-green {
//     background: var(--ok-green); color: #fff;
//     box-shadow: 0 4px 18px rgba(34,197,94,0.3);
//   }
//   .ok-btn-green:hover { background: var(--ok-green-dark); transform: translateY(-2px); }
//   .ok-btn-red {
//     background: #EF4444; color: #fff;
//     box-shadow: 0 4px 18px rgba(239,68,68,0.28);
//   }
//   .ok-btn-red:hover { background: #DC2626; transform: translateY(-2px); }

//   /* ─────────── PIONEERING ─────────── */
//   .ok-pioneer { background: #fff; }
//   .ok-pioneer-inner {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 60px;
//     align-items: start;
//   }
//   .ok-pioneer-left h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.4rem, 2.8vw, 1.95rem);
//     font-weight: 800;
//     margin-bottom: 20px;
//     line-height: 1.25;
//   }
//   .ok-pioneer-left p {
//     color: var(--ok-mid);
//     font-size: 0.93rem;
//     line-height: 1.8;
//     margin-bottom: 14px;
//   }
//   .ok-pioneer-right h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.15rem;
//     font-weight: 700;
//     margin-bottom: 28px;
//   }
//   .ok-values-list { display: flex; flex-direction: column; gap: 22px; }
//   .ok-value-item { display: flex; gap: 16px; align-items: flex-start; }
//   .ok-value-icon {
//     width: 44px; height: 44px; border-radius: 10px;
//     background: var(--ok-teal-light);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 1.2rem; flex-shrink: 0;
//   }
//   .ok-value-icon i { color: var(--ok-teal); font-size: 1.05rem; }
//   .ok-value-item h4 {
//     font-weight: 700; font-size: 0.96rem; margin-bottom: 4px;
//   }
//   .ok-value-item p { font-size: 0.86rem; color: var(--ok-mid); line-height: 1.6; }

//   /* ─────────── COMMITMENT ─────────── */
//   .ok-commitment { background: var(--ok-soft); }
//   .ok-commit-inner {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 60px;
//     align-items: center;
//   }
//   .ok-commit-img img {
//     width: 100%; border-radius: 16px;
//     object-fit: cover; height: 380px;
//     box-shadow: 0 12px 40px rgba(0,184,169,0.15);
//   }
//   .ok-commit-text h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.4rem, 2.5vw, 1.9rem);
//     font-weight: 800;
//     margin-bottom: 16px;
//     line-height: 1.25;
//   }
//   .ok-commit-text h2 span { color: var(--ok-teal); }
//   .ok-commit-text > p {
//     color: var(--ok-mid); font-size: 0.93rem;
//     line-height: 1.8; margin-bottom: 28px;
//   }
//   .ok-commit-box {
//     background: #fff;
//     border-radius: 12px;
//     padding: 22px 24px;
//     margin-bottom: 16px;
//     border-left: 4px solid var(--ok-teal);
//     box-shadow: 0 2px 12px rgba(0,0,0,0.05);
//   }
//   .ok-commit-box h4 {
//     font-family: 'Poppins', sans-serif;
//     font-weight: 700; font-size: 1rem; margin-bottom: 8px;
//   }
//   .ok-commit-box p { font-size: 0.88rem; color: var(--ok-mid); line-height: 1.7; }

//   /* ─────────── SERVICE NETWORK ─────────── */
//   .ok-network { background: #fff; }
//   .ok-network-tabs {
//     display: flex;
//     justify-content: center;
//     gap: 6px;
//     flex-wrap: wrap;
//     margin-bottom: 36px;
//   }
//   .ok-tab-btn {
//     display: flex; align-items: center; gap: 7px;
//     padding: 10px 20px; border-radius: 8px;
//     font-size: 0.88rem; font-weight: 700;
//     border: 2px solid var(--ok-border);
//     background: #fff; color: var(--ok-mid);
//     cursor: pointer;
//     transition: all 0.22s;
//     font-family: 'Nunito', sans-serif;
//   }
//   .ok-tab-btn:hover { border-color: var(--ok-teal); color: var(--ok-teal); background: var(--ok-teal-light); }
//   .ok-tab-btn.active {
//     background: var(--ok-teal); color: #fff;
//     border-color: var(--ok-teal);
//     box-shadow: 0 4px 14px rgba(0,184,169,0.3);
//   }
//   .ok-tab-content {
//     border: 1.5px solid var(--ok-border);
//     border-radius: 14px;
//     padding: 30px 28px;
//     background: var(--ok-soft);
//     animation: ok-fadeIn 0.35s ease;
//   }
//   @keyframes ok-fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
//   .ok-tab-content h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.05rem; font-weight: 700;
//     color: var(--ok-teal); margin-bottom: 12px;
//   }
//   .ok-tab-content p { font-size: 0.9rem; color: var(--ok-mid); line-height: 1.75; }
//   .ok-tab-benefits {
//     display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px;
//   }
//   .ok-benefit-chip {
//     background: var(--ok-teal-light); color: var(--ok-teal-dark);
//     border-radius: 20px; padding: 5px 14px;
//     font-size: 0.82rem; font-weight: 700;
//   }

//   /* ─────────── GETTING STARTED (step cards with images) ─────────── */
//   .ok-start { background: var(--ok-soft); }
//   .ok-steps-grid {
//     display: grid;
//     grid-template-columns: repeat(4, 1fr);
//     gap: 24px;
//     position: relative;
//   }
//   .ok-step-item {
//     text-align: center;
//     position: relative;
//     z-index: 1;
//     background: #fff;
//     border-radius: 12px;
//     overflow: hidden;
//     border: 1px solid #d0f5f1;
//     transition: all 0.3s ease;
//   }
//   .ok-step-item:hover { box-shadow: 0 8px 24px rgba(0, 184, 169, 0.15); transform: translateY(-4px); }
//   .ok-step-image-wrapper {
//     position: relative;
//     width: 100%;
//     height: 140px;
//     overflow: hidden;
//     background: #f0f9f8;
//   }
//   .ok-step-image-wrapper img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     display: block;
//   }
//   .ok-step-icon-ring {
//     width: 50px;
//     height: 50px;
//     border-radius: 50%;
//     background: var(--ok-teal-light);
//     border: 2px solid var(--ok-teal);
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     position: absolute;
//     top: 10px;
//     right: 10px;
//     z-index: 3;
//     box-shadow: 0 2px 8px rgba(0, 184, 169, 0.3);
//   }
//   .ok-step-icon-ring i { color: var(--ok-teal); font-size: 1.2rem; }
//   .ok-step-icon-ring svg {
//     display: block;
//     flex-shrink: 0;
//   }
//   .ok-step-num-badge {
//     width: 26px;
//     height: 26px;
//     border-radius: 50%;
//     background: var(--ok-teal);
//     color: #fff;
//     font-size: 12px;
//     font-weight: 800;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     margin: 16px auto 0;
//     position: relative;
//     z-index: 2;
//     border: 2px solid #fff;
//     box-shadow: 0 2px 8px rgba(0, 184, 169, 0.25);
//   }
//   .ok-step-item h4 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 0.92rem;
//     font-weight: 700;
//     color: var(--ok-text);
//     margin: 12px 12px 8px;
//   }
//   .ok-step-item p {
//     font-size: 0.78rem;
//     color: var(--ok-mid);
//     line-height: 1.5;
//     padding: 0 12px 12px;
//   }
//   @media (max-width: 960px) {
//     .ok-steps-grid { grid-template-columns: repeat(2, 1fr); }
//   }
//   @media (max-width: 600px) {
//     .ok-steps-grid { grid-template-columns: 1fr; }
//   }

//   /* ─────────── MEMBERSHIP PLANS ─────────── */
//   .ok-plans { background: #fff; }
//   .ok-plans-grid {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 24px;
//     align-items: start;
//   }
//   .ok-plan-card {
//     border-radius: 18px;
//     padding: 28px 24px;
//     border: 2px solid var(--ok-border);
//     background: #fff;
//     opacity: 0; transform: translateY(28px);
//     transition: opacity 0.55s, transform 0.55s, box-shadow 0.3s;
//     position: relative;
//     overflow: hidden;
//   }
//   .ok-plan-card.ok-vis { opacity: 1; transform: translateY(0); }
//   .ok-plan-card:hover { box-shadow: 0 14px 44px rgba(0,184,169,0.15); }
//   .ok-plan-card.ok-gold-plan   { border-color: var(--ok-gold);    }
//   .ok-plan-card.ok-diamond-plan { border-color: var(--ok-diamond); }
//   .ok-plan-badge {
//     position: absolute; top: 14px; right: 14px;
//     background: var(--ok-teal); color: #fff;
//     border-radius: 20px; padding: 3px 10px;
//     font-size: 0.72rem; font-weight: 700;
//   }
//   .ok-gold-plan    .ok-plan-badge { background: var(--ok-gold); }
//   .ok-diamond-plan .ok-plan-badge { background: var(--ok-diamond); }
//   .ok-plan-name {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.1rem; font-weight: 800;
//     margin-bottom: 4px;
//   }
//   .ok-plan-price {
//     font-family: 'Poppins', sans-serif;
//     font-size: 2.2rem; font-weight: 800;
//     color: var(--ok-teal); margin: 10px 0 4px;
//   }
//   .ok-gold-plan    .ok-plan-price { color: var(--ok-gold); }
//   .ok-diamond-plan .ok-plan-price { color: var(--ok-diamond); }
//   .ok-plan-price sup { font-size: 1rem; vertical-align: super; }
//   .ok-plan-price span { font-size: 0.85rem; color: var(--ok-light); font-weight: 400; }
//   .ok-plan-divider { border: none; border-top: 1.5px solid var(--ok-border); margin: 16px 0; }
//   .ok-plan-features { list-style: none; display: flex; flex-direction: column; gap: 7px; margin-bottom: 22px; }
//   .ok-plan-features li {
//     display: flex; align-items: flex-start; gap: 8px;
//     font-size: 0.83rem; color: var(--ok-mid); line-height: 1.5;
//   }
//   .ok-feat-icon { flex-shrink: 0; font-size: 0.75rem; margin-top: 2px; display: inline-flex; align-items: center; justify-content: center; width: 1rem; }
//   .ok-feat-yes  { color: var(--ok-teal); }
//   .ok-feat-no   { color: #ccc; }
//   .ok-plan-btn {
//     width: 100%; padding: 12px;
//     border-radius: 8px; border: none;
//     font-weight: 700; font-size: 0.9rem;
//     cursor: pointer; font-family: 'Nunito', sans-serif;
//     transition: all 0.22s;
//   }
//   .ok-plan-btn-silver  { background: var(--ok-teal-light); color: var(--ok-teal-dark); }
//   .ok-plan-btn-silver:hover  { background: var(--ok-teal); color: #fff; }
//   .ok-plan-btn-gold    { background: #FEF3C7; color: #92400E; }
//   .ok-plan-btn-gold:hover    { background: var(--ok-gold); color: #fff; }
//   .ok-plan-btn-diamond { background: #EDE9FE; color: #4338CA; }
//   .ok-plan-btn-diamond:hover { background: var(--ok-diamond); color: #fff; }

//   /* ─────────── EMERGENCY CARE ─────────── */
//   .ok-emergency { background: var(--ok-soft); }
//   .ok-emg-inner {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 60px;
//     align-items: center;
//   }
//   .ok-emg-img img {
//     width: 100%; border-radius: 14px;
//     object-fit: cover; height: 320px;
//     box-shadow: 0 12px 36px rgba(0,0,0,0.12);
//   }
//   .ok-emg-text h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.4rem, 2.5vw, 1.9rem);
//     font-weight: 800; margin-bottom: 16px; line-height: 1.25;
//   }
//   .ok-emg-text h2 span { color: #EF4444; }
//   .ok-emg-text > p { color: var(--ok-mid); font-size: 0.93rem; line-height: 1.8; margin-bottom: 24px; }
//   .ok-emg-features { display: flex; flex-direction: column; gap: 16px; margin-bottom: 28px; }
//   .ok-emg-feat { display: flex; gap: 14px; align-items: flex-start; }
//   .ok-emg-feat-icon {
//     width: 40px; height: 40px; border-radius: 8px;
//     background: #FEE2E2; color: #EF4444;
//     display: flex; align-items: center; justify-content: center;
//     font-size: 1.1rem; flex-shrink: 0;
//   }
//   .ok-emg-feat-icon i { color: #EF4444; font-size: 1rem; }
//   .ok-emg-feat h4 { font-weight: 700; font-size: 0.93rem; margin-bottom: 3px; }
//   .ok-emg-feat p  { font-size: 0.84rem; color: var(--ok-mid); line-height: 1.6; }

//   /* ─────────── PASSPORT ─────────── */
//   .ok-passport { background: #fff; }
//   .ok-passport-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
//   .ok-passport-left h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.4rem, 2.5vw, 1.9rem);
//     font-weight: 800; margin-bottom: 16px;
//   }
//   .ok-passport-left h2 span { color: var(--ok-teal); }
//   .ok-passport-left > p { color: var(--ok-mid); font-size: 0.93rem; line-height: 1.8; margin-bottom: 28px; }
//   .ok-passport-right { display: flex; flex-direction: column; gap: 20px; }
//   .ok-passport-feat {
//     display: flex; gap: 16px; align-items: flex-start;
//     padding: 20px 22px; border-radius: 12px;
//     border: 1.5px solid var(--ok-border);
//     background: var(--ok-soft);
//     transition: box-shadow 0.25s, transform 0.25s;
//   }
//   .ok-passport-feat:hover { box-shadow: 0 6px 22px rgba(0,184,169,0.12); transform: translateY(-2px); }
//   .ok-passport-feat-icon {
//     width: 44px; height: 44px; border-radius: 10px;
//     background: var(--ok-teal-light);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 1.2rem; flex-shrink: 0;
//   }
//   .ok-passport-feat-icon i { color: var(--ok-teal); font-size: 1.05rem; }
//   .ok-passport-feat h4 { font-weight: 700; font-size: 0.96rem; margin-bottom: 5px; }
//   .ok-passport-feat p  { font-size: 0.86rem; color: var(--ok-mid); line-height: 1.65; }

//   /* ─────────── TAKE FIRST STEP ─────────── */
//   .ok-cta {
//     background: linear-gradient(135deg, #e6faf8 0%, #d0f5f1 50%, #eafff8 100%);
//     padding: 80px 0;
//     text-align: center;
//     position: relative; overflow: hidden;
//   }
//   .ok-cta h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.6rem, 3vw, 2.2rem);
//     font-weight: 800; margin-bottom: 16px;
//   }
//   .ok-cta h2 span { color: var(--ok-teal); }
//   .ok-cta p {
//     color: var(--ok-mid); font-size: 0.97rem;
//     line-height: 1.75; max-width: 560px;
//     margin: 0 auto 32px;
//   }

//   /* ─────────── FADE-UP ANIMATION ─────────── */
//   .ok-fade-up {
//     opacity: 0; transform: translateY(28px);
//     transition: opacity 0.6s, transform 0.6s;
//   }
//   .ok-fade-up.ok-vis { opacity: 1; transform: translateY(0); }

//   /* ─────────── RESPONSIVE ─────────── */
//   @media (max-width: 960px) {
//     .ok-pioneer-inner,
//     .ok-commit-inner,
//     .ok-emg-inner,
//     .ok-passport-inner { grid-template-columns: 1fr; }
//     .ok-plans-grid { grid-template-columns: 1fr; max-width: 420px; margin: 0 auto; }
//     .ok-steps-grid { grid-template-columns: 1fr 1fr; }
//     .ok-steps-grid::before { display: none; }
//   }
//   @media (max-width: 640px) {
//     .ok-hero-inner { flex-direction: column; align-items: flex-start; }
//     .ok-hero-img-wrap { width: 100%; }
//     .ok-steps-grid { grid-template-columns: 1fr; }
//     .ok-network-tabs { gap: 8px; }
//   }
// `;

// const oskyStyles = `${styles}\n${subpagesHomeAlignCss}`;

// /* ── SVG icons (same pattern as HomeDoctorVisit.jsx Icon + S.teal; stroke/fill use OK_TEAL = --ok-teal) ── */
// const OK_TEAL = "#00B8A9";

// const Icon = {
//   surgery: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke={OK_TEAL} strokeWidth="2" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="5" stroke={OK_TEAL} strokeWidth="2" fill="none" />
//       <path d="M10 12l2 2 3-3" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   pain: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={OK_TEAL} opacity=".8" />
//       <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   elderly: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="6" r="3.5" fill={OK_TEAL} />
//       <path d="M7 21v-2a5 5 0 0 1 10 0v2" stroke={OK_TEAL} strokeWidth="1.8" fill="none" strokeLinecap="round" />
//       <path d="M10 14l-2 4M14 14l2 4" stroke={OK_TEAL} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   neuro: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M9 3C6 3 4 5.5 4 8c0 2 1 3.5 2.5 4.5C5 13.5 4 15 4 17c0 2.5 2 4 5 4h6c3 0 5-1.5 5-4 0-2-1-3.5-2.5-4.5C19 11.5 20 10 20 8c0-2.5-2-5-5-5-1 0-2 .5-3 1.5C11 3.5 10 3 9 3z" fill={OK_TEAL} opacity=".7" />
//       <path d="M12 8v4M10 10h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   time: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={OK_TEAL} strokeWidth="2" fill="none" />
//       <path d="M12 7v5l3 3" stroke={OK_TEAL} strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   ),
//   oneonone: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={OK_TEAL} />
//       <circle cx="17" cy="9" r="2.5" fill={OK_TEAL} opacity=".6" />
//       <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill={OK_TEAL} />
//       <path d="M17 15c2.2 0 4 1.5 4 4" stroke={OK_TEAL} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//     </svg>
//   ),
//   comfort: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={OK_TEAL} strokeWidth="1.8" fill="none" />
//       <path d="M9 21V12h6v9" stroke={OK_TEAL} strokeWidth="1.8" />
//     </svg>
//   ),
//   schedule: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="4" width="18" height="18" rx="2" stroke={OK_TEAL} strokeWidth="1.8" fill="none" />
//       <path d="M8 2v4M16 2v4M3 10h18" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" />
//       <path d="M8 14h2m2 0h4M8 18h2" stroke={OK_TEAL} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   match: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" fill={OK_TEAL} />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={OK_TEAL} opacity=".6" />
//       <path d="M17 13l2 2 3-3" stroke={OK_TEAL} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   consult: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={OK_TEAL} opacity=".7" />
//       <path d="M8 10h8M8 14h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   followup: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M4 12a8 8 0 0 1 14.93-4" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M20 12a8 8 0 0 1-14.93 4" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M19 4v4h-4" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M5 20v-4H9" stroke={OK_TEAL} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   // OSKY membership card (same stroke style as HomeDoctorVisit icons)
//   card: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="2" y="6" width="20" height="12" rx="2" stroke={OK_TEAL} strokeWidth="1.8" fill="none" />
//       <path d="M2 10h20" stroke={OK_TEAL} strokeWidth="1.8" />
//       <rect x="5" y="13" width="7" height="2.5" rx="0.5" fill={OK_TEAL} opacity="0.55" />
//     </svg>
//   ),
// };

// /* ═══════════════════════════════════════════════════
//    DATA
// ═══════════════════════════════════════════════════ */
// const CORE_VALUES = [
//   { icon: "fas fa-star", title: "Integrity", desc: "Upholding transparency and ethical standards in every service we provide." },
//   { icon: "fas fa-heart", title: "Empathy", desc: "Genuinely caring for the well-being and health of every single patient." },
//   { icon: "fas fa-universal-access", title: "Accessibility", desc: "Making top-quality healthcare and treatments easily available to everyone, irrespective of geography." },
//   { icon: "fas fa-lightbulb", title: "Innovation", desc: "Continuously improving our services to provide the best possible care and experience." },
//   { icon: "fas fa-users", title: "Community Focus", desc: "Ensuring that health benefits reach and positively impact every corner of the community." },
// ];

// const SERVICE_TABS = [
//   {
//     id: "doctor",
//     icon: "fas fa-user-md",
//     label: "Doctor Consultation",
//     title: "Doctor Consultation Benefits",
//     desc: "As an OSKY cardholder, you receive unlimited discounts on consultation fees with both general physicians and specialists in our network, along with priority appointment scheduling.",
//     chips: ["Unlimited Discounts", "Priority Scheduling", "General & Specialist", "Video Consultation"],
//   },
//   {
//     id: "diagnostics",
//     icon: "fas fa-microscope",
//     label: "Diagnostics",
//     title: "Diagnostic Services",
//     desc: "Access discounted lab tests, X-rays, MRI, CT scans and pathology services at partner diagnostic centres across Odisha.",
//     chips: ["Lab Tests", "X-Ray & Imaging", "MRI / CT Scan", "Home Sample Collection"],
//   },
//   {
//     id: "pharmacy",
//     icon: "fas fa-pills",
//     label: "Pharmacy",
//     title: "Pharmacy Discounts",
//     desc: "Get up to 30% off on branded and generic medicines at partner pharmacies. Your OSKY card works both at the counter and for online orders.",
//     chips: ["Up to 30% Off", "Generic Medicines", "Branded Medicines", "Online Orders"],
//   },
//   {
//     id: "dental",
//     icon: "fas fa-tooth",
//     label: "Dental & Vision",
//     title: "Dental & Vision Care",
//     desc: "Discounts on dental procedures, eye check-ups, spectacles, and contact lenses at a wide network of dental clinics and optical centres.",
//     chips: ["Dental Check-ups", "Eye Exams", "Spectacles", "Root Canal & More"],
//   },
//   {
//     id: "wellness",
//     icon: "fas fa-spa",
//     label: "Wellness",
//     title: "Wellness & Preventive Care",
//     desc: "Take advantage of annual health check-up packages, nutrition counselling, mental health support, and fitness-related benefits.",
//     chips: ["Annual Health Check", "Nutrition Counselling", "Mental Health", "Fitness Benefits"],
//   },
//   {
//     id: "emergency",
//     icon: "fas fa-ambulance",
//     label: "Emergency",
//     title: "Emergency Assistance",
//     desc: "24/7 ambulance assistance, emergency helpline access, and priority admission support at empanelled hospitals across the state.",
//     chips: ["24/7 Helpline", "Ambulance Support", "Priority Admission", "Hospital Network"],
//   },
// ];

// const STEPS = [
//   { iconKey: "schedule", title: "Choose Your Plan", desc: "Pick the Silver, Gold, or Diamond plan that best fits your family's healthcare needs." },
//   { iconKey: "match", title: "Easy Registration", desc: "Fill a simple online form. Verification is quick and the process takes only minutes." },
//   { iconKey: "card", title: "Receive Your OSKY Card", desc: "Your physical and digital OSKY card will be delivered or made available instantly." },
//   { iconKey: "consult", title: "Access Your Benefits", desc: "Start using your card at partner hospitals, clinics, pharmacies, and labs from day one." },
// ];

// const SILVER_FEATURES = [
//   { text: "Doctor Consultations (GP)", yes: true },
//   { text: "Diagnostic Discounts – 10%", yes: true },
//   { text: "Pharmacy Discounts – 10%", yes: true },
//   { text: "Digital Health Card", yes: true },
//   { text: "Emergency Helpline Access", yes: true },
//   { text: "Specialist Consultations", yes: false },
//   { text: "Annual Health Check-up", yes: false },
//   { text: "Vision & Dental Benefits", yes: false },
//   { text: "Dedicated Relationship Manager", yes: false },
// ];
// const GOLD_FEATURES = [
//   { text: "Doctor Consultations (GP + Specialist)", yes: true },
//   { text: "Diagnostic Discounts – 20%", yes: true },
//   { text: "Pharmacy Discounts – 20%", yes: true },
//   { text: "Digital + Physical Card", yes: true },
//   { text: "Emergency Helpline Access", yes: true },
//   { text: "Annual Health Check-up Package", yes: true },
//   { text: "Vision & Dental Benefits", yes: true },
//   { text: "Dedicated Relationship Manager", yes: false },
//   { text: "Priority Hospital Admission", yes: false },
// ];
// const DIAMOND_FEATURES = [
//   { text: "Unlimited GP + Specialist Consultations", yes: true },
//   { text: "Diagnostic Discounts – 30%", yes: true },
//   { text: "Pharmacy Discounts – 30%", yes: true },
//   { text: "Digital + Physical Premium Card", yes: true },
//   { text: "24/7 Emergency Helpline", yes: true },
//   { text: "Comprehensive Annual Health Check", yes: true },
//   { text: "Vision, Dental & Mental Health", yes: true },
//   { text: "Dedicated Relationship Manager", yes: true },
//   { text: "Priority Hospital Admission", yes: true },
// ];

// const PASSPORT_FEATS = [
//   { icon: "fas fa-tags", title: "Instant Discounts", desc: "Your OSKY card gives instant discounts not just on consultations but across diagnostics, pharmacy, and information." },
//   { icon: "fas fa-globe", title: "Wide Network Access", desc: "The card is accepted as a trust mark at every empanelled hospital, clinic, lab, and pharmacy in our network." },
//   { icon: "fas fa-id-card", title: "Digital & Physical Card", desc: "Each member comes with a dedicated digital card that can be stored in your wallet for easy, instant access to all benefits." },
// ];

// /* ═══════════════════════════════════════════════════
//    HOOK
// ═══════════════════════════════════════════════════ */
// function useInView(ref, threshold = 0.13) {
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

// function FadeUp({ children, delay = 0, style = {} }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   return (
//     <div
//       ref={ref}
//       className={`ok-fade-up${vis ? " ok-vis" : ""}`}
//       style={{ transitionDelay: `${delay}ms`, ...style }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════
//    PLAN CARD
// ═══════════════════════════════════════════════════ */
// function PlanCard({ name, price, features, btnClass, cardClass, badge, delay }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   return (
//     <div
//       ref={ref}
//       className={`ok-plan-card ${cardClass}${vis ? " ok-vis" : ""}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       {badge && <span className="ok-plan-badge">{badge}</span>}
//       <div className="ok-plan-name">{name}</div>
//       <div className="ok-plan-price">
//         <sup>₹</sup>{price}<span>/yr</span>
//       </div>
//       <hr className="ok-plan-divider" />
//       <ul className="ok-plan-features">
//         {features.map((f, i) => (
//           <li key={i}>
//             <span className={`ok-feat-icon ${f.yes ? "ok-feat-yes" : "ok-feat-no"}`}>
//               <i className={f.yes ? "fas fa-check" : "fas fa-times"} aria-hidden />
//             </span>
//             {f.text}
//           </li>
//         ))}
//       </ul>
//       <button className={`ok-plan-btn ${btnClass}`}>Get Started</button>
//     </div>
//   );
// }

// /* ═══════════════════════════════════════════════════
//    SERVICE NETWORK TABS
// ═══════════════════════════════════════════════════ */
// function ServiceNetwork() {
//   const [active, setActive] = useState("doctor");
//   const tab = SERVICE_TABS.find(t => t.id === active);
//   return (
//     <section className="ok-section ok-network">
//       <div className="ok-container">
//         <h2 className="ok-heading">Our Integrated Service Network</h2>
//         <p className="ok-subtext">Click on any service below to learn how our network supports your health and well-being at every level.</p>
//         <div className="ok-network-tabs">
//           {SERVICE_TABS.map(t => (
//             <button
//               key={t.id}
//               className={`ok-tab-btn${active === t.id ? " active" : ""}`}
//               onClick={() => setActive(t.id)}
//             >
//               <span><i className={t.icon} aria-hidden /></span> {t.label}
//             </button>
//           ))}
//         </div>
//         <div className="ok-tab-content" key={active}>
//           <h3>{tab.title}</h3>
//           <p>{tab.desc}</p>
//           <div className="ok-tab-benefits">
//             {tab.chips.map((c, i) => <span key={i} className="ok-benefit-chip">{c}</span>)}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ═══════════════════════════════════════════════════
//    MAIN PAGE
// ═══════════════════════════════════════════════════ */
// export const OskyMemberShip = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{oskyStyles}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="ok-page lt-home-type">

//         {/* ── HERO ── */}
//         <section className="ok-hero">
//           <div className="ok-hero-bubble b1" />
//           <div className="ok-hero-bubble b2" />
//           <div className="ok-container">
//             <div className="ok-hero-inner">
//               <div className="ok-hero-text">
//                 <h1>
//                   Accessible<br />Healthcare for<br />
//                   <span>Every Family in<br />Odisha</span>
//                 </h1>
//                 <p>
//                   Join OSKY for accessible membership plans that provide timely medical consultations, diagnostics, and wellness programs at a minimal cost.
//                 </p>
//                 <div className="ok-hero-btns">
//                   <a href="#ok-plans" className="ok-btn ok-btn-teal">Explore Membership Plans</a>
//                   <a href="#ok-steps" className="ok-btn ok-btn-outline">How It Works</a>
//                 </div>
//               </div>
//               <div className="ok-hero-img-wrap">
//                 <img
//                   src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&auto=format&fit=crop&q=80"
//                   alt="Healthcare access"
//                   onError={e => { e.target.src = "https://via.placeholder.com/400x380/e0f7f5/00B8A9?text=OSKY+Health"; }}
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── PIONEERING ── */}
//         <section className="ok-section ok-pioneer">
//           <div className="ok-container">
//             <div className="ok-pioneer-inner">
//               <FadeUp delay={0}>
//                 <div className="ok-pioneer-left">
//                   <h2>Pioneering a Healthier Future for Odisha</h2>
//                   <p>
//                     The Odisha Swasthya Kalyan Yojana (OSKY) is a pioneering healthcare initiative by Y Way to Healthcare, designed to make accessible, affordable, and comprehensive health coverage in the people of Odisha. In 2021, we believe that quality healthcare is a fundamental right, not a luxury. OSKY brings preventive, curative, and wellness services directly to every community.
//                   </p>
//                   <p>
//                     Powered by our expansive hospital and clinic network, OSKY is committed to bridging the gap between healthcare providers and the community, making health management simpler, reliable, and affordable for life.
//                   </p>
//                 </div>
//               </FadeUp>
//               <FadeUp delay={150}>
//                 <div className="ok-pioneer-right">
//                   <h3>Our Core Values</h3>
//                   <div className="ok-values-list">
//                     {CORE_VALUES.map((v, i) => (
//                       <div key={i} className="ok-value-item">
//                         <div className="ok-value-icon"><i className={v.icon} aria-hidden /></div>
//                         <div>
//                           <h4>{v.title}</h4>
//                           <p>{v.desc}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </FadeUp>
//             </div>
//           </div>
//         </section>

//         {/* ── COMMITMENT ── */}
//         <section className="ok-section ok-commitment">
//           <div className="ok-container">
//             <div className="ok-commit-inner">
//               <FadeUp delay={0}>
//                 <div className="ok-commit-img">
//                   <img
//                     src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&auto=format&fit=crop&q=80"
//                     alt="Healthcare technology"
//                     onError={e => { e.target.src = "https://via.placeholder.com/520x380/e0f7f5/00B8A9?text=Healthcare"; }}
//                   />
//                 </div>
//               </FadeUp>
//               <FadeUp delay={160}>
//                 <div className="ok-commit-text">
//                   <h2>Our Commitment to a <span>Healthier Odisha</span></h2>
//                   <p>
//                     At the heart of OSKY is a powerful mission and a clear vision for the future of healthcare in our community.
//                   </p>
//                   <div className="ok-commit-box">
//                     <h4>Our Mission</h4>
//                     <p>To provide accessible, affordable, and reliable healthcare to every citizen of Odisha through innovative membership plans, a growing network of partner providers, and technology-driven care for all.</p>
//                   </div>
//                   <div className="ok-commit-box" style={{ borderLeftColor: "var(--ok-green)" }}>
//                     <h4>Our Vision</h4>
//                     <p>A society where every individual in Odisha has a rightful, privileged, and equal standing that is grounded in wellness, preventive care, and a holistic health management model, transparent and inclusive.</p>
//                   </div>
//                 </div>
//               </FadeUp>
//             </div>
//           </div>
//         </section>

//         {/* ── SERVICE NETWORK TABS ── */}
//         <ServiceNetwork />

//         {/* ── GETTING STARTED (step pattern aligned with HomeDoctorVisit “A Simple Path…”) ── */}
//         <section className="ok-section ok-start" id="ok-steps">
//           <div className="ok-container">
//             <h2 className="ok-heading">Getting Started is Simple</h2>
//             <p className="ok-subtext">Follow these simple steps to ensure a world of healthcare protection for you and your family.</p>
//             <FadeUp delay={80}>
//               <div className="ok-steps-grid">
//                 {STEPS.map((s, i) => (
//                   <div key={i} className="ok-step-item">
//                     <div className="ok-step-image-wrapper">
//                       <img src={s.img} alt={s.title} onError={e => { e.target.src = "https://via.placeholder.com/400x140/e0f7f5/00B8A9?text=Step+" + (i+1); }} />
//                       <div className="ok-step-icon-ring">
//                         {Icon[s.iconKey]}
//                       </div>
//                     </div>
//                     <div className="ok-step-num-badge">{i + 1}</div>
//                     <h4>{s.title}</h4>
//                     <p>{s.desc}</p>
//                   </div>
//                 ))}
//               </div>
//             </FadeUp>
//           </div>
//         </section>

//         {/* ── MEMBERSHIP PLANS ── */}
//         <section className="ok-section ok-plans" id="ok-plans">
//           <div className="ok-container">
//             <h2 className="ok-heading">OSKY Membership Plans</h2>
//             <p className="ok-subtext">Choose the right membership while enjoying the most comprehensive, one-stop healthcare access.</p>
//             <div className="ok-plans-grid">
//               <PlanCard
//                 name="Silver Plan"
//                 price="299"
//                 features={SILVER_FEATURES}
//                 btnClass="ok-plan-btn-silver"
//                 cardClass=""
//                 badge="Starter"
//                 delay={0}
//               />
//               <PlanCard
//                 name="Gold Plan"
//                 price="999"
//                 features={GOLD_FEATURES}
//                 btnClass="ok-plan-btn-gold"
//                 cardClass="ok-gold-plan"
//                 badge="Most Popular"
//                 delay={120}
//               />
//               <PlanCard
//                 name="Diamond Plan"
//                 price="1999"
//                 features={DIAMOND_FEATURES}
//                 btnClass="ok-plan-btn-diamond"
//                 cardClass="ok-diamond-plan"
//                 badge="Premium"
//                 delay={240}
//               />
//             </div>
//           </div>
//         </section>

//         {/* ── EMERGENCY CARE ── */}
//         <section className="ok-section ok-emergency">
//           <div className="ok-container">
//             <div className="ok-emg-inner">
//               <FadeUp delay={0}>
//                 <div className="ok-emg-img">
//                   <img
//                     src="https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=700&auto=format&fit=crop&q=80"
//                     alt="Emergency ambulance"
//                     onError={e => { e.target.src = "https://via.placeholder.com/520x320/ffe0e0/EF4444?text=Emergency+Care"; }}
//                   />
//                 </div>
//               </FadeUp>
//               <FadeUp delay={160}>
//                 <div className="ok-emg-text">
//                   <h2>Reliable <span>Emergency Care</span>, Around the Clock</h2>
//                   <p>
//                     As an OSKY cardholder, the network provides swift access to emergency services, ensuring you get the critical care you need, right when you need it most.
//                   </p>
//                   <div className="ok-emg-features">
//                     {[
//                       { icon: "fas fa-clock", title: "24/7 Availability", desc: "Emergency ambulance services are available 24 hours a day, 7 days a week, across all empanelled zones." },
//                       { icon: "fas fa-hospital", title: "Access to All OPD Departments", desc: "Your OSKY card provides direct access to all OPD departments in 250+ partner hospitals across Odisha." },
//                       { icon: "fas fa-book-medical", title: "Ambulance Guidance", desc: "Receive comprehensive education on access to care, ensuring you always know what to do in a medical emergency." },
//                     ].map((f, i) => (
//                       <div key={i} className="ok-emg-feat">
//                         <div className="ok-emg-feat-icon"><i className={f.icon} aria-hidden /></div>
//                         <div><h4>{f.title}</h4><p>{f.desc}</p></div>
//                       </div>
//                     ))}
//                   </div>
//                   <a href="#ok-plans" className="ok-btn ok-btn-red"><i className="fas fa-phone-alt" aria-hidden /> Call Emergency Helpline</a>
//                 </div>
//               </FadeUp>
//             </div>
//           </div>
//         </section>

//         {/* ── PASSPORT TO HEALTH ── */}
//         <section className="ok-section ok-passport">
//           <div className="ok-container">
//             <div className="ok-passport-inner">
//               <FadeUp delay={0}>
//                 <div className="ok-passport-left">
//                   <h2>Your <span>Passport to Health</span> &amp; Wellness</h2>
//                   <p>
//                     Your membership card is more than a card — it is your passport to a network of affordable, accessible, and high-quality care across our entire network in Odisha.
//                   </p>
//                   <a href="#ok-plans" className="ok-btn ok-btn-teal"><i className="fas fa-play" aria-hidden /> Become an OSKY Member</a>
//                 </div>
//               </FadeUp>
//               <FadeUp delay={160}>
//                 <div className="ok-passport-right">
//                   {PASSPORT_FEATS.map((f, i) => (
//                     <div key={i} className="ok-passport-feat">
//                       <div className="ok-passport-feat-icon"><i className={f.icon} aria-hidden /></div>
//                       <div><h4>{f.title}</h4><p>{f.desc}</p></div>
//                     </div>
//                   ))}
//                 </div>
//               </FadeUp>
//             </div>
//           </div>
//         </section>

//         {/* ── TAKE FIRST STEP CTA ── */}
//         <section className="ok-cta">
//           <div className="ok-container">
//             <h2>Take the <span>First Step</span> Towards a Healthier Life</h2>
//             <p>
//               Ready to join the OSKY community today? Book an obligation-free consultation and see how OSKY membership can work for you and your family.
//             </p>
//             <a href="#ok-plans" className="ok-btn ok-btn-teal"><i className="fas fa-play" aria-hidden /> Become an OSKY Member</a>
//           </div>
//         </section>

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

/* ═══════════════════════════════════════════════════
   COLOR TOKENS
═══════════════════════════════════════════════════ */
const OK_TEAL      = "#00B8A9";
const OK_TEAL_DARK = "#009E90";
const OK_TEAL_LT   = "#E0F7F5";
const OK_BLUE      = "#1a2e44";
const OK_MID       = "#4a5568";
const OK_LIGHT     = "#718096";
const OK_SOFT      = "#f7fdfc";
const OK_GOLD      = "#F59E0B";
const OK_DIAMOND   = "#6366F1";
const OK_BORDER    = "#d0f5f1";

/* ═══════════════════════════════════════════════════
   INTERSECTION OBSERVER HOOK
═══════════════════════════════════════════════════ */
function useInView(threshold = 0.13) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function FadeUp({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function SlideIn({ children, from = "left", delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  const tx = from === "left" ? "-64px" : "64px";
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateX(0)" : `translateX(${tx})`,
      transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   INJECTED CSS
═══════════════════════════════════════════════════ */
const extraCss = `
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

  @keyframes ok-float {
    0%,100% { transform: translateY(0px) rotate(-1deg); }
    50%      { transform: translateY(-14px) rotate(1deg); }
  }
  @keyframes ok-rotate-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes ok-fade-up {
    from { opacity:0; transform:translateY(28px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes ok-dot-pulse {
    0%,100% { transform:scale(1); opacity:1; }
    50%      { transform:scale(1.4); opacity:0.7; }
  }
  @keyframes ok-tab-in {
    from { opacity:0; transform:translateY(10px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes ok-shimmer {
    0%   { background-position:-200% center; }
    100% { background-position:200% center; }
  }

  .ok-page { font-family: 'Nunito', sans-serif; color: #1a2e44; }
  .ok-page * { box-sizing: border-box; }
  .ok-container { max-width:1200px; margin:0 auto; padding:0 28px; }

  /* ── buttons ── */
  .ok-btn {
    display:inline-flex; align-items:center; gap:8px;
    padding:13px 26px; border-radius:8px;
    font-weight:700; font-size:0.93rem; border:none;
    cursor:pointer; text-decoration:none;
    transition:transform 0.22s, box-shadow 0.22s, background 0.22s;
    font-family:'Nunito',sans-serif;
  }
  .ok-btn-teal    { background:#00B8A9; color:#fff; box-shadow:0 4px 18px rgba(0,184,169,0.28); }
  .ok-btn-teal:hover { background:#009E90; transform:translateY(-2px); }
  .ok-btn-outline { background:transparent; color:#00B8A9; border:2px solid #00B8A9; }
  .ok-btn-outline:hover { background:#E0F7F5; transform:translateY(-2px); }
  .ok-btn-red  { background:#EF4444; color:#fff; box-shadow:0 4px 18px rgba(239,68,68,0.28); }
  .ok-btn-red:hover  { background:#DC2626; transform:translateY(-2px); }
  .ok-btn-white { background:#fff; color:#00B8A9; box-shadow:0 4px 18px rgba(0,0,0,0.12); }
  .ok-btn-white:hover { background:#f0fffe; transform:translateY(-2px); }

  /* ── image shapes ── */
  .ok-img-circle {
    border-radius:50%; overflow:hidden;
    box-shadow:0 0 0 0 rgba(0,184,169,0.4);
    animation:ok-dot-pulse 3.5s ease-in-out infinite;
  }
  .ok-img-square { border-radius:20px; overflow:hidden; box-shadow:0 20px 60px rgba(0,0,0,0.14); }
  .ok-img-blob   {
    border-radius:60% 40% 55% 45% / 50% 60% 40% 50%;
    overflow:hidden;
    box-shadow:0 20px 60px rgba(0,184,169,0.22);
  }

  /* ── stat badge ── */
  .ok-stat-badge {
    position:absolute; background:#fff; border-radius:14px;
    padding:12px 18px; box-shadow:0 8px 28px rgba(0,0,0,0.12);
    display:flex; align-items:center; gap:10px;
    animation:ok-fade-up 1s ease forwards;
  }

  /* ── section label ── */
  .ok-label {
    display:inline-flex; align-items:center; gap:7px;
    color:#00B8A9; font-weight:700; font-size:13px;
    letter-spacing:0.08em; text-transform:uppercase; margin-bottom:10px;
  }

  /* ── cards ── */
  .ok-service-card {
    background:#fff; border-radius:16px; padding:30px 22px;
    text-align:center; box-shadow:0 4px 24px rgba(0,0,0,0.07);
    transition:transform 0.3s, box-shadow 0.3s;
    border-top:3px solid transparent;
  }
  .ok-service-card:hover {
    transform:translateY(-8px);
    box-shadow:0 18px 44px rgba(0,184,169,0.2);
    border-top-color:#00B8A9;
  }
  .ok-adv-slide {
    display:flex; gap:16px; align-items:flex-start;
    background:#fff; border-radius:14px; padding:20px 22px;
    box-shadow:0 4px 18px rgba(0,0,0,0.06);
    transition:transform 0.25s; cursor:default; margin-bottom:16px;
  }
  .ok-adv-slide:hover { transform:translateX(6px); }

  /* ── step cards ── */
  .ok-step-card { transition:transform 0.3s; }
  .ok-step-card:hover { transform:translateY(-6px); }
  .ok-step-img { transition:transform 0.4s; }
  .ok-step-card:hover .ok-step-img { transform:scale(1.08); }

  /* ── tab UI ── */
  .ok-tab-btn {
    display:flex; align-items:center; gap:7px;
    padding:10px 20px; border-radius:8px;
    font-size:0.88rem; font-weight:700;
    border:2px solid #d0f5f1;
    background:#fff; color:#4a5568;
    cursor:pointer; transition:all 0.22s;
    font-family:'Nunito',sans-serif;
  }
  .ok-tab-btn:hover { border-color:#00B8A9; color:#00B8A9; background:#E0F7F5; }
  .ok-tab-btn.active { background:#00B8A9; color:#fff; border-color:#00B8A9; box-shadow:0 4px 14px rgba(0,184,169,0.3); }
  .ok-tab-content { border:1.5px solid #d0f5f1; border-radius:14px; padding:30px 28px; background:#f7fdfc; animation:ok-tab-in 0.35s ease; }
  .ok-tab-content h3 { font-family:'Poppins',sans-serif; font-size:1.05rem; font-weight:700; color:#00B8A9; margin-bottom:12px; }
  .ok-tab-content p  { font-size:0.9rem; color:#4a5568; line-height:1.75; }
  .ok-benefit-chip { background:#E0F7F5; color:#009E90; border-radius:20px; padding:5px 14px; font-size:0.82rem; font-weight:700; }
  
  /* ── tab content with image ── */
  .ok-tab-content-with-image { 
    display:flex; gap:32px; align-items:stretch;
    border:1.5px solid #d0f5f1; border-radius:14px; overflow:hidden; 
    background:#f7fdfc; animation:ok-tab-in 0.35s ease;
  }
  .ok-tab-image-wrapper { 
    flex:0 0 40%; overflow:hidden;
  }
  .ok-tab-image { 
    width:100%; height:100%; object-fit:cover; display:block;
    transition:transform 0.4s ease;
  }
  .ok-tab-content-with-image:hover .ok-tab-image { transform:scale(1.05); }
  .ok-tab-text-wrapper { 
    flex:1; padding:30px 28px; display:flex; flex-direction:column; justify-content:center;
  }
  .ok-tab-text-wrapper h3 { 
    font-family:'Poppins',sans-serif; font-size:1.15rem; font-weight:700; 
    color:#00B8A9; margin-bottom:12px;
  }
  .ok-tab-text-wrapper p { 
    font-size:0.9rem; color:#4a5568; line-height:1.75; margin-bottom:16px;
  }
  
  @media (max-width:768px) {
    .ok-tab-content-with-image { flex-direction:column; }
    .ok-tab-image-wrapper { flex:0 0 auto; height:250px; }
    .ok-tab-text-wrapper { padding:24px 20px; }
  }

  /* ── plan cards ── */
  .ok-plan-card {
    border-radius:18px; padding:28px 24px;
    border:2px solid #d0f5f1; background:#fff;
    opacity:0; transform:translateY(28px);
    transition:opacity 0.55s, transform 0.55s, box-shadow 0.3s;
    position:relative; overflow:hidden;
  }
  .ok-plan-card.ok-vis { opacity:1; transform:translateY(0); }
  .ok-plan-card:hover  { box-shadow:0 14px 44px rgba(0,184,169,0.15); }
  .ok-plan-card.ok-gold-plan    { border-color:#F59E0B; }
  .ok-plan-card.ok-diamond-plan { border-color:#6366F1; }
  .ok-plan-badge { position:absolute; top:14px; right:14px; background:#00B8A9; color:#fff; border-radius:20px; padding:3px 10px; font-size:0.72rem; font-weight:700; }
  .ok-gold-plan    .ok-plan-badge { background:#F59E0B; }
  .ok-diamond-plan .ok-plan-badge { background:#6366F1; }
  .ok-plan-name  { font-family:'Poppins',sans-serif; font-size:1.1rem; font-weight:800; margin-bottom:4px; }
  .ok-plan-price { font-family:'Poppins',sans-serif; font-size:2.2rem; font-weight:800; color:#00B8A9; margin:10px 0 4px; }
  .ok-gold-plan    .ok-plan-price { color:#F59E0B; }
  .ok-diamond-plan .ok-plan-price { color:#6366F1; }
  .ok-plan-price sup { font-size:1rem; vertical-align:super; }
  .ok-plan-price span { font-size:0.85rem; color:#718096; font-weight:400; }
  .ok-plan-divider { border:none; border-top:1.5px solid #d0f5f1; margin:16px 0; }
  .ok-plan-features { list-style:none; display:flex; flex-direction:column; gap:7px; margin-bottom:22px; }
  .ok-plan-features li { display:flex; align-items:flex-start; gap:8px; font-size:0.83rem; color:#4a5568; line-height:1.5; }
  .ok-feat-yes { color:#00B8A9; font-size:0.75rem; margin-top:2px; }
  .ok-feat-no  { color:#ccc;    font-size:0.75rem; margin-top:2px; }
  .ok-plan-btn { width:100%; padding:12px; border-radius:8px; border:none; font-weight:700; font-size:0.9rem; cursor:pointer; font-family:'Nunito',sans-serif; transition:all 0.22s; }
  .ok-plan-btn-silver  { background:#E0F7F5; color:#009E90; }
  .ok-plan-btn-silver:hover  { background:#00B8A9; color:#fff; }
  .ok-plan-btn-gold    { background:#FEF3C7; color:#92400E; }
  .ok-plan-btn-gold:hover    { background:#F59E0B; color:#fff; }
  .ok-plan-btn-diamond { background:#EDE9FE; color:#4338CA; }
  .ok-plan-btn-diamond:hover { background:#6366F1; color:#fff; }

  /* ── commit boxes ── */
  .ok-commit-box {
    background:#fff; border-radius:12px; padding:22px 24px;
    margin-bottom:16px; border-left:4px solid #00B8A9;
    box-shadow:0 2px 12px rgba(0,0,0,0.05);
    transition:transform 0.25s;
  }
  .ok-commit-box:hover { transform:translateX(6px); }
  .ok-commit-box h4 { font-family:'Poppins',sans-serif; font-weight:700; font-size:1rem; margin-bottom:8px; }
  .ok-commit-box p  { font-size:0.88rem; color:#4a5568; line-height:1.7; }

  /* ── passport feats ── */
  .ok-passport-feat {
    display:flex; gap:16px; align-items:flex-start;
    padding:20px 22px; border-radius:12px;
    border:1.5px solid #d0f5f1; background:#f7fdfc;
    transition:box-shadow 0.25s, transform 0.25s; margin-bottom:16px;
  }
  .ok-passport-feat:hover { box-shadow:0 6px 22px rgba(0,184,169,0.12); transform:translateY(-2px); }
  .ok-passport-feat h4 { font-weight:700; font-size:0.96rem; margin-bottom:5px; }
  .ok-passport-feat p  { font-size:0.86rem; color:#4a5568; line-height:1.65; }

  /* ── value items ── */
  .ok-value-item { display:flex; gap:16px; align-items:flex-start; margin-bottom:22px; }
  .ok-value-icon { width:44px; height:44px; border-radius:10px; background:#E0F7F5; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .ok-value-icon i { color:#00B8A9; font-size:1.05rem; }
  .ok-value-item h4 { font-weight:700; font-size:0.96rem; margin-bottom:4px; }
  .ok-value-item p  { font-size:0.86rem; color:#4a5568; line-height:1.6; }

  @media (max-width:960px) {
    .ok-grid-2 { grid-template-columns:1fr !important; }
    .ok-plans-grid { grid-template-columns:1fr; max-width:420px; margin:0 auto; }
  }
  @media (max-width:640px) {
    .ok-steps-grid { grid-template-columns:1fr 1fr !important; }
  }
`;

/* ═══════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════ */
const CORE_VALUES = [
  { icon:"fas fa-star",             title:"Integrity",        desc:"Upholding transparency and ethical standards in every service we provide." },
  { icon:"fas fa-heart",            title:"Empathy",          desc:"Genuinely caring for the well-being and health of every single patient." },
  { icon:"fas fa-universal-access", title:"Accessibility",    desc:"Making top-quality healthcare and treatments easily available to everyone, irrespective of geography." },
  { icon:"fas fa-lightbulb",        title:"Innovation",       desc:"Continuously improving our services to provide the best possible care and experience." },
  { icon:"fas fa-users",            title:"Community Focus",  desc:"Ensuring that health benefits reach and positively impact every corner of the community." },
];

const SERVICE_TABS = [
  { id:"doctor",      icon:"fas fa-user-md",   label:"Doctor Consultation", title:"Doctor Consultation Benefits",    desc:"As an OSKY cardholder, you receive unlimited discounts on consultation fees with both general physicians and specialists in our network, along with priority appointment scheduling.", chips:["Unlimited Discounts","Priority Scheduling","General & Specialist","Video Consultation"], img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=80" },
  { id:"diagnostics", icon:"fas fa-microscope",label:"Diagnostics",         title:"Diagnostic Services",             desc:"Access discounted lab tests, X-rays, MRI, CT scans and pathology services at partner diagnostic centres across Odisha.", chips:["Lab Tests","X-Ray & Imaging","MRI / CT Scan","Home Sample Collection"], img:"https://images.unsplash.com/photo-1576091160692-112b5b4efed1?w=500&auto=format&fit=crop&q=80" },
  { id:"pharmacy",    icon:"fas fa-pills",     label:"Pharmacy",            title:"Pharmacy Discounts",              desc:"Get up to 30% off on branded and generic medicines at partner pharmacies. Your OSKY card works both at the counter and for online orders.", chips:["Up to 30% Off","Generic Medicines","Branded Medicines","Online Orders"], img:"https://images.unsplash.com/photo-1563903297-c63db66f0d04?w=500&auto=format&fit=crop&q=80" },
  { id:"dental",      icon:"fas fa-tooth",     label:"Dental & Vision",     title:"Dental & Vision Care",            desc:"Discounts on dental procedures, eye check-ups, spectacles, and contact lenses at a wide network of dental clinics and optical centres.", chips:["Dental Check-ups","Eye Exams","Spectacles","Root Canal & More"], img:"https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500&auto=format&fit=crop&q=80" },
  { id:"wellness",    icon:"fas fa-spa",       label:"Wellness",            title:"Wellness & Preventive Care",      desc:"Take advantage of annual health check-up packages, nutrition counselling, mental health support, and fitness-related benefits.", chips:["Annual Health Check","Nutrition Counselling","Mental Health","Fitness Benefits"], img:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&auto=format&fit=crop&q=80" },
  { id:"emergency",   icon:"fas fa-ambulance", label:"Emergency",           title:"Emergency Assistance",            desc:"24/7 ambulance assistance, emergency helpline access, and priority admission support at empanelled hospitals across the state.", chips:["24/7 Helpline","Ambulance Support","Priority Admission","Hospital Network"], img:"https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80" },
];

const STEPS = [
  { iconKey:"time",  title:"Choose Your Plan",       desc:"Pick the Silver, Gold, or Diamond plan that best fits your family's healthcare needs.",            img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80", bg:"#E0F7F5" },
  { iconKey:"time",  title:"Easy Registration",      desc:"Fill a simple online form. Verification is quick and the process takes only minutes.",             img:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80", bg:"#FEF3C7" },
  { iconKey:"time",  title:"Receive Your OSKY Card", desc:"Your physical and digital OSKY card will be delivered or made available instantly.",               img:"https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80", bg:"#EDE9FE" },
  { iconKey:"time",  title:"Access Your Benefits",   desc:"Start using your card at partner hospitals, clinics, pharmacies, and labs from day one.",          img:"https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400&q=80", bg:"#E8F5E9" },
];

const SILVER_FEATURES  = [
  { text:"Doctor Consultations (GP)", yes:true },
  { text:"Diagnostic Discounts – 10%", yes:true },
  { text:"Pharmacy Discounts – 10%", yes:true },
  { text:"Digital Health Card", yes:true },
  { text:"Emergency Helpline Access", yes:true },
  { text:"Specialist Consultations", yes:false },
  { text:"Annual Health Check-up", yes:false },
  { text:"Vision & Dental Benefits", yes:false },
  { text:"Dedicated Relationship Manager", yes:false },
];
const GOLD_FEATURES    = [
  { text:"Doctor Consultations (GP + Specialist)", yes:true },
  { text:"Diagnostic Discounts – 20%", yes:true },
  { text:"Pharmacy Discounts – 20%", yes:true },
  { text:"Digital + Physical Card", yes:true },
  { text:"Emergency Helpline Access", yes:true },
  { text:"Annual Health Check-up Package", yes:true },
  { text:"Vision & Dental Benefits", yes:true },
  { text:"Dedicated Relationship Manager", yes:false },
  { text:"Priority Hospital Admission", yes:false },
];
const DIAMOND_FEATURES = [
  { text:"Unlimited GP + Specialist Consultations", yes:true },
  { text:"Diagnostic Discounts – 30%", yes:true },
  { text:"Pharmacy Discounts – 30%", yes:true },
  { text:"Digital + Physical Premium Card", yes:true },
  { text:"24/7 Emergency Helpline", yes:true },
  { text:"Comprehensive Annual Health Check", yes:true },
  { text:"Vision, Dental & Mental Health", yes:true },
  { text:"Dedicated Relationship Manager", yes:true },
  { text:"Priority Hospital Admission", yes:true },
];

const PASSPORT_FEATS = [
  { icon:"fas fa-tags",    title:"Instant Discounts",    desc:"Your OSKY card gives instant discounts not just on consultations but across diagnostics, pharmacy, and information." },
  { icon:"fas fa-globe",   title:"Wide Network Access",  desc:"The card is accepted as a trust mark at every empanelled hospital, clinic, lab, and pharmacy in our network." },
  { icon:"fas fa-id-card", title:"Digital & Physical Card", desc:"Each member gets a dedicated digital card that can be stored in your wallet for easy, instant access to all benefits." },
];

/* ── Plan Card ── */
function PlanCard({ name, price, features, btnClass, cardClass, badge, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`ok-plan-card ${cardClass}${inView ? " ok-vis" : ""}`} style={{ transitionDelay:`${delay}ms` }}>
      {badge && <span className="ok-plan-badge">{badge}</span>}
      <div className="ok-plan-name">{name}</div>
      <div className="ok-plan-price"><sup>₹</sup>{price}<span>/yr</span></div>
      <hr className="ok-plan-divider" />
      <ul className="ok-plan-features">
        {features.map((f,i) => (
          <li key={i}>
            <i className={`fas ${f.yes ? "fa-check ok-feat-yes" : "fa-times ok-feat-no"}`} aria-hidden />
            {f.text}
          </li>
        ))}
      </ul>
      <button className={`ok-plan-btn ${btnClass}`}>Get Started</button>
    </div>
  );
}

/* ── Service Network Tabs ── */
function ServiceNetwork() {
  const [active, setActive] = useState("doctor");
  const tab = SERVICE_TABS.find(t => t.id === active);
  return (
    <section style={{ padding:"90px 0",background:"#fff" }}>
      <div className="ok-container">
        <FadeUp>
          <div style={{ textAlign:"center",marginBottom:52 }}>
            <div className="ok-label"><i className="fas fa-network-wired" />Our Network</div>
            <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.6rem,3vw,2.15rem)",fontWeight:800,color:OK_BLUE,marginBottom:12 }}>
              Our Integrated Service Network
            </h2>
            <p style={{ color:OK_LIGHT,fontSize:"0.95rem",maxWidth:580,margin:"0 auto",lineHeight:1.75 }}>
              Click on any service below to learn how our network supports your health and well-being at every level.
            </p>
          </div>
        </FadeUp>
        <FadeUp delay={100}>
          <div style={{ display:"flex",justifyContent:"center",gap:6,flexWrap:"wrap",marginBottom:36 }}>
            {SERVICE_TABS.map(t => (
              <button key={t.id} className={`ok-tab-btn${active===t.id?" active":""}`} onClick={()=>setActive(t.id)}>
                <i className={t.icon} aria-hidden />{t.label}
              </button>
            ))}
          </div>
          <div className="ok-tab-content-with-image" key={active}>
            <div className="ok-tab-image-wrapper">
              <img 
                src={tab.img} 
                alt={tab.title}
                onError={e => { e.target.src = "https://via.placeholder.com/400x300/e0f7f5/00B8A9?text=Service+Image"; }}
                className="ok-tab-image"
              />
            </div>
            <div className="ok-tab-text-wrapper">
              <h3>{tab.title}</h3>
              <p>{tab.desc}</p>
              <div style={{ display:"flex",flexWrap:"wrap",gap:10,marginTop:16 }}>
                {tab.chips.map((c,i) => <span key={i} className="ok-benefit-chip">{c}</span>)}
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════ */
export const OskyMemberShip = () => {
  return (
    <>
      <CustomCursor />
      <style>{subpagesHomeAlignCss}</style>
      <style>{extraCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="ok-page lt-home-type">

          {/* ══════════════════════════════════════════
              HERO
          ══════════════════════════════════════════ */}
          <section style={{
            position:"relative",overflow:"hidden",
            background:"linear-gradient(135deg,#0a2e44 0%,#1a4a5a 45%,#006e6a 100%)",
            padding:"100px 0 80px",
          }}>
            <div style={{ position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(0,184,169,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-80,left:-40,width:280,height:280,borderRadius:"50%",background:"rgba(0,184,169,0.08)",pointerEvents:"none" }} />

            <div className="ok-container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }} className="ok-grid-2">

                {/* LEFT text */}
                <div style={{ animation:"ok-fade-up 0.9s ease both" }}>
                  <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,184,169,0.18)",border:"1px solid rgba(0,184,169,0.4)",borderRadius:30,padding:"6px 16px",marginBottom:20 }}>
                    <i className="fas fa-id-card" style={{ color:OK_TEAL,fontSize:13 }} />
                    <span style={{ color:OK_TEAL,fontWeight:600,fontSize:13,letterSpacing:"0.05em" }}>OSKY Membership</span>
                  </div>
                  <h1 style={{ fontFamily:"'Poppins',sans-serif",color:"#fff",fontSize:"clamp(28px,4vw,52px)",fontWeight:800,lineHeight:1.18,marginBottom:18 }}>
                    Accessible Healthcare for{" "}
                    <span style={{ background:"linear-gradient(90deg,#00B8A9,#4dd9d0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
                      Every Family in Odisha
                    </span>
                  </h1>
                  <p style={{ color:"rgba(255,255,255,0.75)",maxWidth:520,marginBottom:36,lineHeight:1.8,fontSize:16 }}>
                    Join OSKY for accessible membership plans that provide timely medical consultations, diagnostics, and wellness programs at a minimal cost.
                  </p>
                  <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
                    <a href="#ok-plans" className="ok-btn ok-btn-teal">
                      <i className="fas fa-play" />Explore Membership Plans
                    </a>
                    <a href="#ok-steps" className="ok-btn ok-btn-outline" style={{ color:"rgba(255,255,255,0.9)",borderColor:"rgba(255,255,255,0.35)" }}>
                      <i className="fas fa-info-circle" />How It Works
                    </a>
                  </div>

                  {/* mini stats */}
                  <div style={{ display:"flex",gap:28,marginTop:44,flexWrap:"wrap" }}>
                    {[
                      { icon:"fa-hospital",     val:"250+",  label:"Partner Hospitals" },
                      { icon:"fa-users",         val:"50K+",  label:"Members Enrolled" },
                      { icon:"fa-map-marker-alt",val:"Odisha",label:"Wide Coverage" },
                    ].map((s,i) => (
                      <div key={i} style={{ textAlign:"center",animation:`ok-fade-up 0.9s ease ${200+i*150}ms both` }}>
                        <i className={`fas ${s.icon}`} style={{ color:OK_TEAL,fontSize:20,marginBottom:6,display:"block" }} />
                        <div style={{ color:"#fff",fontWeight:800,fontSize:20 }}>{s.val}</div>
                        <div style={{ color:"rgba(255,255,255,0.55)",fontSize:12 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT — circle image */}
                <div style={{ display:"flex",justifyContent:"center",position:"relative" }}>
                  <div style={{ width:420,height:420,position:"relative",animation:"ok-float 5s ease-in-out infinite" }}>
                    <div style={{ position:"absolute",inset:-16,borderRadius:"50%",border:"2px dashed rgba(0,184,169,0.3)",animation:"ok-rotate-slow 22s linear infinite" }} />
                    <div className="ok-img-circle" style={{ width:"100%",height:"100%",border:"4px solid rgba(0,184,169,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
                        alt="OSKY Healthcare"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div className="ok-stat-badge" style={{ bottom:28,left:-28 }}>
                      <i className="fas fa-shield-heart" style={{ color:OK_TEAL,fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:OK_BLUE }}>Trusted Network</div>
                        <div style={{ fontSize:11,color:OK_LIGHT }}>250+ Partner Hospitals</div>
                      </div>
                    </div>
                    <div className="ok-stat-badge" style={{ top:28,right:-28 }}>
                      <i className="fas fa-award" style={{ color:OK_GOLD,fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:OK_BLUE }}>Government Backed</div>
                        <div style={{ fontSize:11,color:OK_LIGHT }}>Y Way to Healthcare</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              PIONEERING
              LEFT text · RIGHT values
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="ok-container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"start" }} className="ok-grid-2">

                {/* LEFT text + image */}
                <SlideIn from="left">
                  <div>
                    <div className="ok-label"><i className="fas fa-leaf" />About OSKY</div>
                    <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.4rem,2.8vw,1.95rem)",fontWeight:800,color:OK_BLUE,marginBottom:20,lineHeight:1.25 }}>
                      Pioneering a Healthier Future for Odisha
                    </h2>
                    <p style={{ color:OK_MID,fontSize:"0.93rem",lineHeight:1.8,marginBottom:14 }}>
                      The Odisha Swasthya Kalyan Yojana (OSKY) is a pioneering healthcare initiative by Y Way to Healthcare, designed to make accessible, affordable, and comprehensive health coverage in the people of Odisha. In 2021, we believe that quality healthcare is a fundamental right, not a luxury.
                    </p>
                    <p style={{ color:OK_MID,fontSize:"0.93rem",lineHeight:1.8,marginBottom:28 }}>
                      Powered by our expansive hospital and clinic network, OSKY is committed to bridging the gap between healthcare providers and the community, making health management simpler, reliable, and affordable for life.
                    </p>
                    <div style={{ position:"relative",borderRadius:20,overflow:"hidden",width:"100%",aspectRatio:"16/9",boxShadow:"0 20px 60px rgba(0,0,0,0.14)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80"
                        alt="Pioneering healthcare"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                      <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,46,68,0.5),transparent)" }} />
                      <div style={{ position:"absolute",bottom:18,left:18,color:"#fff" }}>
                        <div style={{ fontWeight:800,fontSize:18,fontFamily:"'Poppins',sans-serif" }}>Since 2021</div>
                        <div style={{ fontSize:13,opacity:0.85 }}>Serving Odisha with Pride</div>
                      </div>
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT values */}
                <SlideIn from="right" delay={100}>
                  <div>
                    <h3 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"1.15rem",fontWeight:700,marginBottom:28,color:OK_BLUE }}>
                      Our Core Values
                    </h3>
                    {CORE_VALUES.map((v,i) => (
                      <div key={i} className="ok-value-item">
                        <div className="ok-value-icon"><i className={v.icon} aria-hidden /></div>
                        <div>
                          <h4 style={{ color:OK_BLUE }}>{v.title}</h4>
                          <p>{v.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              COMMITMENT
              LEFT image · RIGHT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fffe 0%,${OK_SOFT} 100%)` }}>
            <div className="ok-container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }} className="ok-grid-2">

                {/* LEFT image — blob */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="ok-img-blob" style={{ width:440,height:440 }}>
                      <img
                        src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787?w=700&q=80"
                        alt="Our commitment to Odisha"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",bottom:10,right:0,width:100,height:100,borderRadius:"50%",background:`linear-gradient(135deg,${OK_TEAL},${OK_TEAL_DARK})`,opacity:0.12 }} />
                  </div>
                </SlideIn>

                {/* RIGHT text */}
                <SlideIn from="right" delay={100}>
                  <div>
                    <div className="ok-label"><i className="fas fa-handshake" />Our Commitment</div>
                    <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.4rem,2.5vw,1.9rem)",fontWeight:800,color:OK_BLUE,marginBottom:16,lineHeight:1.25 }}>
                      Our Commitment to a{" "}
                      <span style={{ color:OK_TEAL }}>Healthier Odisha</span>
                    </h2>
                    <p style={{ color:OK_MID,fontSize:"0.93rem",lineHeight:1.8,marginBottom:28 }}>
                      At the heart of OSKY is a powerful mission and a clear vision for the future of healthcare in our community.
                    </p>
                    <div className="ok-commit-box">
                      <h4><i className="fas fa-bullseye" style={{ color:OK_TEAL,marginRight:8 }} />Our Mission</h4>
                      <p>To provide accessible, affordable, and reliable healthcare to every citizen of Odisha through innovative membership plans, a growing network of partner providers, and technology-driven care for all.</p>
                    </div>
                    <div className="ok-commit-box" style={{ borderLeftColor:"#22C55E" }}>
                      <h4><i className="fas fa-eye" style={{ color:"#22C55E",marginRight:8 }} />Our Vision</h4>
                      <p>A society where every individual in Odisha has a rightful, privileged, and equal standing that is grounded in wellness, preventive care, and a holistic health management model, transparent and inclusive.</p>
                    </div>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ── SERVICE NETWORK TABS ── */}
          <ServiceNetwork />

          {/* ══════════════════════════════════════════
              GETTING STARTED — 4 steps with images
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fffe,${OK_SOFT})` }} id="ok-steps">
            <div className="ok-container">
              <FadeUp>
                <div style={{ textAlign:"center",marginBottom:60 }}>
                  <div className="ok-label"><i className="fas fa-route" />How It Works</div>
                  <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.6rem,3vw,2.15rem)",fontWeight:800,color:OK_BLUE,marginBottom:12 }}>
                    Getting Started is Simple
                  </h2>
                  <p style={{ color:OK_LIGHT,fontSize:"0.95rem",maxWidth:580,margin:"0 auto",lineHeight:1.75 }}>
                    Follow these simple steps to ensure a world of healthcare protection for you and your family.
                  </p>
                </div>
              </FadeUp>

              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative" }} className="ok-steps-grid">
                <div style={{ position:"absolute",top:80,left:"12%",right:"12%",height:3,background:`linear-gradient(to right,${OK_TEAL},${OK_TEAL_DARK})`,opacity:0.2,borderRadius:2,zIndex:0 }} />
                {STEPS.map((s,i) => (
                  <FadeUp key={i} delay={i*120}>
                    <div className="ok-step-card" style={{ background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,0.08)",position:"relative",zIndex:1 }}>
                      <div style={{ width:"100%",height:140,overflow:"hidden",position:"relative" }}>
                        <img className="ok-step-img" src={s.img} alt={s.title} style={{ width:"100%",height:"100%",objectFit:"cover" }} onError={(e)=>{ e.target.style.display="none"; }} />
                        <div style={{ position:"absolute",top:10,left:10,width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${OK_TEAL},${OK_TEAL_DARK})`,color:"#fff",fontSize:13,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center" }}>{i+1}</div>
                      </div>
                      <div style={{ padding:"22px 18px 26px",background:s.bg }}>
                        <div style={{ width:48,height:48,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",margin:"-36px auto 14px",boxShadow:"0 4px 16px rgba(0,184,169,0.2)" }}>
                          <i className={`fas ${s.icon}`} style={{ color:OK_TEAL,fontSize:18 }} />
                        </div>
                        <h4 style={{ fontFamily:"'Poppins',sans-serif",color:OK_BLUE,fontWeight:700,fontSize:14,marginBottom:8,textAlign:"center" }}>{s.title}</h4>
                        <p style={{ color:OK_MID,fontSize:13,lineHeight:1.6,margin:0,textAlign:"center" }}>{s.desc}</p>
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              MEMBERSHIP PLANS
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }} id="ok-plans">
            <div className="ok-container">
              <FadeUp>
                <div style={{ textAlign:"center",marginBottom:52 }}>
                  <div className="ok-label"><i className="fas fa-crown" />Membership</div>
                  <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.6rem,3vw,2.15rem)",fontWeight:800,color:OK_BLUE,marginBottom:12 }}>OSKY Membership Plans</h2>
                  <p style={{ color:OK_LIGHT,fontSize:"0.95rem",maxWidth:580,margin:"0 auto",lineHeight:1.75 }}>Choose the right membership while enjoying the most comprehensive, one-stop healthcare access.</p>
                </div>
              </FadeUp>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24,alignItems:"start" }} className="ok-plans-grid">
                <PlanCard name="Silver Plan"  price="299"  features={SILVER_FEATURES}  btnClass="ok-plan-btn-silver"  cardClass=""                badge="Starter"      delay={0}   />
                <PlanCard name="Gold Plan"    price="999"  features={GOLD_FEATURES}    btnClass="ok-plan-btn-gold"    cardClass="ok-gold-plan"    badge="Most Popular"  delay={120} />
                <PlanCard name="Diamond Plan" price="1999" features={DIAMOND_FEATURES} btnClass="ok-plan-btn-diamond" cardClass="ok-diamond-plan" badge="Premium"       delay={240} />
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              EMERGENCY CARE
              RIGHT image · LEFT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fffe,${OK_SOFT})` }}>
            <div className="ok-container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }} className="ok-grid-2">

                {/* LEFT text */}
                <SlideIn from="left">
                  <div>
                    <div className="ok-label" style={{ color:"#EF4444" }}><i className="fas fa-ambulance" />Emergency Care</div>
                    <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.4rem,2.5vw,1.9rem)",fontWeight:800,color:OK_BLUE,marginBottom:16,lineHeight:1.25 }}>
                      Reliable <span style={{ color:"#EF4444" }}>Emergency Care</span>, Around the Clock
                    </h2>
                    <p style={{ color:OK_MID,fontSize:"0.93rem",lineHeight:1.8,marginBottom:24 }}>
                      As an OSKY cardholder, the network provides swift access to emergency services, ensuring you get the critical care you need, right when you need it most.
                    </p>
                    <div style={{ display:"flex",flexDirection:"column",gap:16,marginBottom:28 }}>
                      {[
                        { icon:"fa-clock",        title:"24/7 Availability",            desc:"Emergency ambulance services are available 24 hours a day, 7 days a week, across all empanelled zones." },
                        { icon:"fa-hospital",     title:"Access to All OPD Departments",desc:"Your OSKY card provides direct access to all OPD departments in 250+ partner hospitals across Odisha." },
                        { icon:"fa-book-medical", title:"Ambulance Guidance",           desc:"Receive comprehensive education on access to care, ensuring you always know what to do in a medical emergency." },
                      ].map((f,i) => (
                        <div key={i} style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
                          <div style={{ width:40,height:40,borderRadius:8,background:"#FEE2E2",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                            <i className={`fas ${f.icon}`} style={{ color:"#EF4444",fontSize:16 }} />
                          </div>
                          <div>
                            <h4 style={{ fontWeight:700,fontSize:"0.93rem",marginBottom:3,color:OK_BLUE }}>{f.title}</h4>
                            <p style={{ fontSize:"0.84rem",color:OK_MID,lineHeight:1.6,margin:0 }}>{f.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <a href="#ok-plans" className="ok-btn ok-btn-red">
                      <i className="fas fa-phone-alt" aria-hidden />Call Emergency Helpline
                    </a>
                  </div>
                </SlideIn>

                {/* RIGHT image — square */}
                <SlideIn from="right" delay={100}>
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="ok-img-square" style={{ width:"100%",maxWidth:460,aspectRatio:"4/3" }}>
                      <img
                        src="https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=700&q=80"
                        alt="Emergency ambulance care"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",bottom:-20,right:-20,width:110,height:110,borderRadius:16,background:"linear-gradient(135deg,#EF4444,#DC2626)",opacity:0.12,zIndex:0 }} />
                    <div style={{ position:"absolute",top:-16,left:-16,width:76,height:76,borderRadius:14,background:"#FEE2E2",border:"2px solid #EF4444",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2 }}>
                      <i className="fas fa-ambulance" style={{ color:"#EF4444",fontSize:26 }} />
                    </div>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              PASSPORT TO HEALTH
              LEFT image · RIGHT features
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="ok-container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }} className="ok-grid-2">

                {/* LEFT image — circle */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div style={{ width:400,height:400,position:"relative" }}>
                      <div style={{ position:"absolute",inset:-16,borderRadius:"50%",border:"2px dashed rgba(0,184,169,0.3)",animation:"ok-rotate-slow 25s linear infinite" }} />
                      <div className="ok-img-circle" style={{ width:"100%",height:"100%",border:`4px solid rgba(0,184,169,0.5)` }}>
                        <img
                          src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80"
                          alt="OSKY membership card"
                          style={{ width:"100%",height:"100%",objectFit:"cover" }}
                          onError={(e)=>{ e.target.style.display="none"; }}
                        />
                      </div>
                      <div className="ok-stat-badge" style={{ bottom:20,left:-24 }}>
                        <i className="fas fa-check-circle" style={{ color:OK_TEAL,fontSize:22 }} />
                        <div>
                          <div style={{ fontWeight:700,fontSize:13,color:OK_BLUE }}>Instant Activation</div>
                          <div style={{ fontSize:11,color:OK_LIGHT }}>Benefits from Day 1</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT features */}
                <SlideIn from="right" delay={100}>
                  <div>
                    <div className="ok-label"><i className="fas fa-passport" />Your OSKY Card</div>
                    <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.4rem,2.5vw,1.9rem)",fontWeight:800,color:OK_BLUE,marginBottom:16 }}>
                      Your <span style={{ color:OK_TEAL }}>Passport to Health</span> &amp; Wellness
                    </h2>
                    <p style={{ color:OK_MID,fontSize:"0.93rem",lineHeight:1.8,marginBottom:28 }}>
                      Your membership card is more than a card — it is your passport to a network of affordable, accessible, and high-quality care across our entire network in Odisha.
                    </p>
                    {PASSPORT_FEATS.map((f,i) => (
                      <div key={i} className="ok-passport-feat">
                        <div style={{ width:44,height:44,borderRadius:10,background:OK_TEAL_LT,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                          <i className={f.icon} style={{ color:OK_TEAL,fontSize:16 }} aria-hidden />
                        </div>
                        <div>
                          <h4 style={{ color:OK_BLUE }}>{f.title}</h4>
                          <p>{f.desc}</p>
                        </div>
                      </div>
                    ))}
                    <a href="#ok-plans" className="ok-btn ok-btn-teal" style={{ marginTop:10 }}>
                      <i className="fas fa-play" />Become an OSKY Member
                    </a>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              CTA
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2e44 0%,#1a4a5a 50%,#006e6a 100%)",textAlign:"center",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(0,184,169,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-40,width:240,height:240,borderRadius:"50%",background:"rgba(0,184,169,0.08)",pointerEvents:"none" }} />

            <div className="ok-container" style={{ position:"relative",zIndex:1 }}>
              <FadeUp>
                <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,184,169,0.18)",border:"1px solid rgba(0,184,169,0.4)",borderRadius:30,padding:"6px 18px",marginBottom:22 }}>
                  <i className="fas fa-star" style={{ color:OK_TEAL,fontSize:13 }} />
                  <span style={{ color:OK_TEAL,fontWeight:600,fontSize:13 }}>Join Today</span>
                </div>
                <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:800,color:"#fff",marginBottom:16,lineHeight:1.2 }}>
                  Take the{" "}
                  <span style={{ background:"linear-gradient(90deg,#00B8A9,#4dd9d0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
                    First Step
                  </span>{" "}
                  Towards a Healthier Life
                </h2>
                <p style={{ color:"rgba(255,255,255,0.65)",maxWidth:560,margin:"0 auto 36px",lineHeight:1.8,fontSize:16 }}>
                  Ready to join the OSKY community today? Book an obligation-free consultation and see how OSKY membership can work for you and your family.
                </p>
                <div style={{ display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap" }}>
                  <a href="#ok-plans" className="ok-btn ok-btn-teal" style={{ fontSize:16,padding:"15px 42px" }}>
                    <i className="fas fa-play" />Become an OSKY Member
                  </a>
                  <a href="tel:+918080000000"
                    style={{ display:"inline-flex",alignItems:"center",gap:8,border:"2px solid rgba(255,255,255,0.4)",color:"#fff",padding:"15px 42px",borderRadius:10,fontWeight:700,fontSize:16,textDecoration:"none",transition:"background 0.25s,transform 0.2s" }}
                    onMouseEnter={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.12)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                    onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.transform="translateY(0)"; }}
                  >
                    <i className="fas fa-phone" />Call Us Now
                  </a>
                </div>
              </FadeUp>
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