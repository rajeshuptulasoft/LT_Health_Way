// // import React, { useState, useEffect, useRef } from "react";
// // import { SiteHeader } from "../components/SiteHeader";
// // import { CustomCursor } from "../components/CustomCursor";
// // import { SiteFooter } from "../components/SiteFooter";
// // import { NewsletterSection } from "../components/NewsletterSection";
// // import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// // import { LineIconPlus, LineIconX } from "../components/PageLineIcons";

// // /* ═══════════════════════════════════════════
// //    STYLES
// // ═══════════════════════════════════════════ */
// // const styles = `
// //   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

// //   :root {
// //     --op-teal:       #00B8A9;
// //     --op-teal-lt:    #E0F7F5;
// //     --op-teal-dk:    #009E90;
// //     --op-green:      #22C55E;
// //     --op-green-dk:   #16A34A;
// //     --op-text:       #1a2e44;
// //     --op-mid:        #4a5568;
// //     --op-light:      #718096;
// //     --op-soft:       #f7fdfc;
// //     --op-border:     #d0f5f1;
// //   }

// //   .op-page * { box-sizing: border-box; }
// //   .op-page {
// //     font-family: 'Nunito', sans-serif;
// //     color: var(--op-text);
// //   }

// //   /* ── SHARED ── */
// //   .op-wrap  { max-width: 1200px; margin: 0 auto; padding: 0 28px; }
// //   .op-sec   { padding: 80px 0; }
// //   .op-title {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: clamp(1.6rem, 3vw, 2.15rem);
// //     font-weight: 800;
// //     color: var(--op-text);
// //     text-align: center;
// //     margin-bottom: 12px;
// //     line-height: 1.25;
// //   }
// //   .op-title span { color: var(--op-teal); }
// //   .op-sub {
// //     text-align: center;
// //     color: var(--op-light);
// //     font-size: 0.95rem;
// //     max-width: 580px;
// //     margin: 0 auto 52px;
// //     line-height: 1.75;
// //   }

// //   /* ── BUTTONS ── */
// //   .op-btn {
// //     display: inline-flex; align-items: center; gap: 8px;
// //     padding: 13px 28px; border-radius: 8px;
// //     font-weight: 700; font-size: 0.93rem;
// //     border: none; cursor: pointer; text-decoration: none;
// //     transition: transform .22s, box-shadow .22s, background .22s;
// //     font-family: 'Nunito', sans-serif;
// //   }
// //   .op-btn-teal {
// //     background: var(--op-teal); color: #fff;
// //     box-shadow: 0 4px 18px rgba(0,184,169,.28);
// //   }
// //   .op-btn-teal:hover { background: var(--op-teal-dk); transform: translateY(-2px); }
// //   .op-btn-outline {
// //     background: transparent; color: var(--op-teal);
// //     border: 2px solid var(--op-teal);
// //   }
// //   .op-btn-outline:hover { background: var(--op-teal-lt); transform: translateY(-2px); }
// //   .op-btn-green {
// //     background: var(--op-green); color: #fff;
// //     box-shadow: 0 4px 18px rgba(34,197,94,.3);
// //   }
// //   .op-btn-green:hover { background: var(--op-green-dk); transform: translateY(-2px); }

// //   /* ── FADE-UP ── */
// //   .op-fu {
// //     opacity: 0; transform: translateY(28px);
// //     transition: opacity .6s, transform .6s;
// //   }
// //   .op-fu.op-vis { opacity: 1; transform: translateY(0); }

// //   /* ═════════════ HERO ═════════════ */
// //   .op-hero {
// //     background: linear-gradient(135deg,#e6faf8 0%,#d0f5f1 40%,#eafff8 100%);
// //     padding: 88px 0 0;
// //     overflow: hidden;
// //     position: relative;
// //     min-height: 480px;
// //   }
// //   .op-hero::after {
// //     content: '';
// //     position: absolute; bottom: 0; left: 0; right: 0; height: 52px;
// //     background: #fff;
// //     clip-path: ellipse(55% 100% at 50% 100%);
// //   }
// //   /* decorative circles */
// //   .op-hero-c {
// //     position: absolute; border-radius: 50%;
// //     background: rgba(0,184,169,.1); pointer-events: none;
// //   }
// //   .op-hero-c.c1 { width: 260px; height: 260px; top: -50px; right: 60px; }
// //   .op-hero-c.c2 { width: 140px; height: 140px; top: 220px; right: 0px; }
// //   .op-hero-inner {
// //     display: flex; align-items: flex-end; gap: 40px;
// //     padding-bottom: 56px;
// //   }
// //   .op-hero-text { flex: 1; }
// //   .op-hero-text h1 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: clamp(2rem, 4.5vw, 3rem);
// //     font-weight: 800; line-height: 1.15; margin-bottom: 18px;
// //   }
// //   .op-hero-text h1 span { color: var(--op-teal); }
// //   .op-hero-text p {
// //     color: var(--op-mid); font-size: .97rem;
// //     line-height: 1.75; max-width: 430px; margin-bottom: 30px;
// //   }
// //   .op-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
// //   .op-hero-img {
// //     width: 420px; flex-shrink: 0;
// //   }
// //   .op-hero-img img {
// //     width: 100%; display: block;
// //     border-radius: 16px 16px 0 0;
// //     object-fit: cover; height: 340px;
// //     animation: op-float 4.5s ease-in-out infinite;
// //     box-shadow: 0 20px 50px rgba(0,184,169,.18);
// //   }
// //   @keyframes op-float {
// //     0%,100% { transform: translateY(0); }
// //     50%      { transform: translateY(-12px); }
// //   }

// //   /* ═════════════ EXPERT CONSULTATIONS ═════════════ */
// //   .op-expert { background: #fff; }
// //   .op-expert-inner {
// //     display: grid;
// //     grid-template-columns: 1fr 1fr;
// //     gap: 56px;
// //     align-items: start;
// //   }
// //   .op-expert-left h2 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: clamp(1.4rem,2.8vw,1.9rem);
// //     font-weight: 800; margin-bottom: 16px; line-height: 1.25;
// //   }
// //   .op-expert-left > p {
// //     color: var(--op-mid); font-size: .93rem; line-height: 1.8; margin-bottom: 22px;
// //   }
// //   .op-spec-list { display: flex; flex-direction: column; gap: 14px; }
// //   .op-spec-item { display: flex; gap: 12px; align-items: flex-start; }
// //   .op-spec-dot {
// //     width: 10px; height: 10px; border-radius: 50%;
// //     background: var(--op-teal); flex-shrink: 0; margin-top: 6px;
// //   }
// //   .op-spec-item strong { font-weight: 700; color: var(--op-text); }
// //   .op-spec-item p { font-size: .88rem; color: var(--op-mid); line-height: 1.6; }

// //   /* right — specialty cards 2×2 grid */
// //   .op-spec-grid {
// //     display: grid;
// //     grid-template-columns: 1fr 1fr;
// //     gap: 18px;
// //   }
// //   .op-spec-card {
// //     border: 1.5px solid var(--op-border);
// //     border-radius: 14px;
// //     padding: 22px 20px;
// //     background: #fff;
// //     text-align: center;
// //     opacity: 0; transform: translateY(24px);
// //     transition: opacity .55s, transform .55s, box-shadow .3s, border-color .3s;
// //     cursor: pointer;
// //   }
// //   .op-spec-card.op-vis { opacity: 1; transform: translateY(0); }
// //   .op-spec-card:hover {
// //     box-shadow: 0 10px 34px rgba(0,184,169,.14);
// //     border-color: var(--op-teal);
// //     transform: translateY(-5px);
// //   }
// //   .op-spec-icon {
// //     font-size: 2rem; margin-bottom: 10px; display: block;
// //     color: var(--op-teal);
// //   }
// //   .op-spec-card h4 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: .97rem; font-weight: 700; margin-bottom: 7px;
// //   }
// //   .op-spec-card p { font-size: .82rem; color: var(--op-mid); line-height: 1.6; }

// //   /* ═════════════ ADVANTAGES ═════════════ */
// //   .op-adv { background: var(--op-soft); }
// //   .op-adv-grid {
// //     display: grid;
// //     grid-template-columns: repeat(3,1fr);
// //     gap: 24px;
// //   }
// //   .op-adv-card {
// //     background: #fff;
// //     border: 1.5px solid var(--op-border);
// //     border-radius: 16px;
// //     padding: 32px 26px;
// //     text-align: center;
// //     opacity: 0; transform: translateY(26px);
// //     transition: opacity .55s, transform .55s, box-shadow .3s;
// //   }
// //   .op-adv-card.op-vis { opacity: 1; transform: translateY(0); }
// //   .op-adv-card:hover {
// //     box-shadow: 0 12px 38px rgba(0,184,169,.14);
// //     transform: translateY(-5px);
// //   }
// //   .op-adv-icon {
// //     width: 60px; height: 60px; border-radius: 50%;
// //     background: var(--op-teal-lt);
// //     display: flex; align-items: center; justify-content: center;
// //     font-size: 1.7rem; margin: 0 auto 18px;
// //     color: var(--op-teal);
// //   }
// //   .op-adv-card h3 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: 1rem; font-weight: 700; margin-bottom: 10px;
// //   }
// //   .op-adv-card p { font-size: .87rem; color: var(--op-mid); line-height: 1.7; }

// //   /* ═════════════ PATH / JOURNEY ═════════════ */
// //   .op-path { background: #fff; }
// //   .op-path-grid {
// //     display: grid;
// //     grid-template-columns: repeat(4,1fr);
// //     gap: 20px;
// //     position: relative;
// //   }
// //   .op-path-grid::before {
// //     content: '';
// //     position: absolute;
// //     top: 40px; left: 12.5%; right: 12.5%; height: 3px;
// //     background: linear-gradient(to right, var(--op-teal), var(--op-green));
// //     z-index: 0;
// //   }
// //   .op-path-step {
// //     text-align: center; position: relative; z-index: 1;
// //     opacity: 0; transform: translateY(24px);
// //     transition: opacity .55s, transform .55s;
// //   }
// //   .op-path-step.op-vis { opacity: 1; transform: translateY(0); }
// //   .op-path-num {
// //     width: 64px; height: 64px; border-radius: 50%;
// //     background: var(--op-teal); color: #fff;
// //     display: flex; align-items: center; justify-content: center;
// //     font-size: 1.6rem; margin: 0 auto 18px;
// //     box-shadow: 0 4px 18px rgba(0,184,169,.3);
// //     border: 3px solid #fff; position: relative; z-index: 2;
// //     transition: transform .3s, box-shadow .3s;
// //   }
// //   .op-path-step:hover .op-path-num {
// //     transform: scale(1.12);
// //     box-shadow: 0 8px 28px rgba(0,184,169,.4);
// //   }
// //   .op-path-step h4 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: .97rem; font-weight: 700; margin-bottom: 8px;
// //   }
// //   .op-path-step p { font-size: .84rem; color: var(--op-mid); line-height: 1.65; }

// //   /* ═════════════ TESTIMONIALS ═════════════ */
// //   .op-testi { background: var(--op-soft); }
// //   .op-testi-wrap {
// //     position: relative; max-width: 940px; margin: 0 auto;
// //   }
// //   .op-testi-overflow { overflow: hidden; }
// //   .op-testi-track {
// //     display: flex;
// //     transition: transform .5s cubic-bezier(.4,0,.2,1);
// //   }
// //   .op-testi-slide {
// //     min-width: 100%; display: flex; gap: 24px; padding: 4px 6px;
// //   }
// //   .op-testi-card {
// //     flex: 1; background: #fff;
// //     border: 1.5px solid var(--op-border);
// //     border-radius: 16px; padding: 30px 28px;
// //     position: relative;
// //     transition: box-shadow .3s;
// //   }
// //   .op-testi-card:hover { box-shadow: 0 8px 30px rgba(0,184,169,.13); }
// //   .op-testi-q {
// //     font-size: 3.6rem; color: var(--op-teal); opacity: .18;
// //     font-family: Georgia, serif; line-height: 1;
// //     position: absolute; top: 14px; left: 22px;
// //   }
// //   .op-testi-card p {
// //     font-size: .91rem; color: var(--op-mid);
// //     line-height: 1.75; margin-bottom: 22px; position: relative; z-index: 1;
// //     font-style: italic;
// //   }
// //   .op-testi-author { display: flex; align-items: center; gap: 12px; }
// //   .op-testi-av {
// //     width: 44px; height: 44px; border-radius: 50%;
// //     background: var(--op-teal-lt);
// //     display: flex; align-items: center; justify-content: center;
// //     font-weight: 800; font-size: .95rem; color: var(--op-teal); flex-shrink: 0;
// //   }
// //   .op-testi-author h4 { font-size: .93rem; font-weight: 700; }
// //   .op-testi-author span { font-size: .8rem; color: var(--op-light); }
// //   .op-arr {
// //     position: absolute; top: 50%; transform: translateY(-50%);
// //     width: 42px; height: 42px; border-radius: 50%;
// //     background: #fff; border: 1.5px solid var(--op-border);
// //     color: var(--op-teal); font-size: 1.2rem;
// //     display: flex; align-items: center; justify-content: center;
// //     cursor: pointer; transition: background .2s, color .2s; z-index: 10;
// //   }
// //   .op-arr:hover { background: var(--op-teal); color: #fff; }
// //   .op-arr.prev { left: -54px; }
// //   .op-arr.next { right: -54px; }
// //   .op-dots {
// //     display: flex; justify-content: center; gap: 8px; margin-top: 26px;
// //   }
// //   .op-dot {
// //     width: 9px; height: 9px; border-radius: 50%;
// //     background: #c5e8e5; border: none; cursor: pointer;
// //     transition: all .3s;
// //   }
// //   .op-dot.active { background: var(--op-teal); width: 22px; border-radius: 5px; }

// //   /* ═════════════ FAQ ═════════════ */
// //   .op-faq { background: #fff; }
// //   .op-faq-list {
// //     max-width: 740px; margin: 0 auto;
// //     display: flex; flex-direction: column; gap: 14px;
// //   }
// //   .op-faq-item { border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
// //   .op-faq-btn {
// //     width: 100%; background: #fff;
// //     border: 1.5px solid var(--op-border);
// //     color: var(--op-text); cursor: pointer;
// //     padding: 16px 22px; text-align: left;
// //     font-size: .93rem; font-weight: 700;
// //     font-family: 'Nunito', sans-serif;
// //     display: flex; justify-content: space-between; align-items: center;
// //     transition: background .2s, color .2s, border-color .2s;
// //   }
// //   .op-faq-btn:hover { border-color: var(--op-teal); color: var(--op-teal); }
// //   .op-faq-btn.open {
// //     background: var(--op-teal); color: #fff;
// //     border-color: var(--op-teal);
// //   }
// //   .op-faq-chev { font-size: .78rem; transition: transform .3s; }
// //   .op-faq-btn.open .op-faq-chev { transform: rotate(45deg); }
// //   .op-faq-body {
// //     max-height: 0; overflow: hidden;
// //     background: var(--op-soft);
// //     font-size: .9rem; color: var(--op-mid); line-height: 1.75;
// //     padding: 0 22px;
// //     transition: max-height .4s ease, padding .3s;
// //     border-left: 1.5px solid var(--op-border);
// //     border-right: 1.5px solid var(--op-border);
// //     border-bottom: 0;
// //   }
// //   .op-faq-body.open { max-height: 300px; padding: 16px 22px; border-bottom: 1.5px solid var(--op-border); }

// //   /* ═════════════ CTA BOTTOM ═════════════ */
// //   .op-cta {
// //     background: linear-gradient(135deg,#e6faf8 0%,#d0f5f1 50%,#eafff8 100%);
// //     padding: 80px 0; text-align: center; overflow: hidden; position: relative;
// //   }
// //   .op-cta h2 {
// //     font-family: 'Poppins', sans-serif;
// //     font-size: clamp(1.6rem,3vw,2.2rem);
// //     font-weight: 800; margin-bottom: 16px; line-height: 1.25;
// //   }
// //   .op-cta h2 span { color: var(--op-teal); }
// //   .op-cta p {
// //     color: var(--op-mid); font-size: .97rem; line-height: 1.75;
// //     max-width: 560px; margin: 0 auto 32px;
// //   }

// //   /* ═════════════ RESPONSIVE ═════════════ */
// //   @media (max-width: 960px) {
// //     .op-expert-inner { grid-template-columns: 1fr; }
// //     .op-adv-grid { grid-template-columns: 1fr 1fr; }
// //     .op-path-grid { grid-template-columns: 1fr 1fr; }
// //     .op-path-grid::before { display: none; }
// //     .op-testi-slide { flex-direction: column; }
// //     .op-arr.prev { left: -10px; }
// //     .op-arr.next { right: -10px; }
// //   }
// //   @media (max-width: 640px) {
// //     .op-hero-inner { flex-direction: column; align-items: flex-start; }
// //     .op-hero-img { width: 100%; }
// //     .op-spec-grid { grid-template-columns: 1fr 1fr; }
// //     .op-adv-grid { grid-template-columns: 1fr; }
// //     .op-path-grid { grid-template-columns: 1fr; }
// //   }
// // `;

// // const opdStyles = `${styles}\n${subpagesHomeAlignCss}`;

// // /* ═══════════════════════════════════════════
// //    DATA
// // ═══════════════════════════════════════════ */
// // const SPECIALTIES = [
// //   { icon: "fas fa-brain", title: "Neurology OPD",      desc: "Specialised consultations for all types of neurological conditions." },
// //   { icon: "fas fa-bone", title: "Orthopedic OPD",     desc: "Expert treatment for fractures, joint care, and sports injuries." },
// //   { icon: "fas fa-user-clock", title: "Geriatric OPD",      desc: "Medical care focused on the unique health needs of elderly patients." },
// //   { icon: "fas fa-stethoscope", title: "General Medicine OPD", desc: "Routine check-ups, diagnostics, and treatment for general health issues." },
// // ];

// // const SPEC_DETAILS = [
// //   { label: "Neurology",       desc: "Diagnosis and treatment for conditions like epilepsy and movement disorders." },
// //   { label: "Orthopedics",     desc: "Expert care for bone, joint, and spinal issues." },
// //   { label: "Geriatrics",      desc: "Specialised medical attention for age-related health conditions." },
// //   { label: "General Medicine", desc: "Routine check-ups and treatment for common ailments." },
// // ];

// // const ADVANTAGES = [
// //   { icon: "fas fa-handshake", title: "Integrated & Coordinated Care",       desc: "Our multi-specialty team collaborates seamlessly to provide a holistic view of your health, leading to more accurate diagnosis and effective treatment plans." },
// //   { icon: "fas fa-users", title: "Access to Multi-Specialty Experts",   desc: "Easily book consultations with our team of specialists in Neurology, Orthopedics, Geriatrics, and General Medicine, all in one convenient location." },
// //   { icon: "fas fa-bolt", title: "Streamlined & Timely Service",        desc: "Our efficient appointment scheduling and in-house diagnostic network reduces waiting times, providing you with a quick and hassle-free healthcare experience." },
// // ];

// // const PATH_STEPS = [
// //   { icon: "fas fa-calendar-alt", title: "Book an Appointment",        desc: "Call us or use our online portal to schedule a consultation with the appropriate specialist." },
// //   { icon: "fas fa-user-md", title: "In-Person Consultation",    desc: "Meet with our expert doctors for a thorough examination and to discuss your health concerns in detail." },
// //   { icon: "fas fa-clipboard-list", title: "Diagnosis & Treatment Plan", desc: "After a detailed assessment, your doctor provides a clear and actionable diagnosis, treatment or recovery plan." },
// //   { icon: "fas fa-phone-alt", title: "Follow-up & Ongoing Support", desc: "We provide continuous support and follow-up consultations to ensure your treatment plan is working and your health goals are met." },
// // ];

// // const TESTIMONIALS = [
// //   [
// //     { text: "The care and monitoring after my surgery in Bhubaneswar were exceptional. The nurses went above and beyond, and the dedicated environment helped me recover much faster than I expected.", name: "V.S. Sahoo", role: "Post-Surgery Patient, Bhubaneswar" },
// //     { text: "The physical therapy team in Cuttack was brilliant. They worked with me every day to help me regain mobility, and their expert guidance made a world of difference in my recovery.", name: "A. Das", role: "Rehabilitation Patient, Cuttack" },
// //   ],
// //   [
// //     { text: "The neurology department caught what other hospitals had missed. The team's expertise and compassion made a genuinely stressful experience feel manageable and hopeful.", name: "P. Mohanty", role: "Neurology Patient, Berhampur" },
// //     { text: "Booking was effortless, the waiting time was minimal, and the orthopedic specialist was extremely thorough. I finally have a clear plan for managing my knee condition.", name: "R. Nanda", role: "Orthopedic Patient, Rourkela" },
// //   ],
// // ];

// // const FAQS = [
// //   { q: "Who is eligible for your inpatient care services?",         a: "Our inpatient care services are available to all patients who require intensive monitoring, post-surgical recovery, or management of complex medical conditions. A doctor's referral or assessment is typically required for admission." },
// //   { q: "What is the role of rehabilitation in the recovery process?", a: "Rehabilitation plays a critical role in restoring function, strength, and independence after surgery or illness. Our dedicated physiotherapy and rehabilitation team creates personalised recovery plans for each patient." },
// //   { q: "How do you ensure patient safety and comfort?",             a: "Patient safety is our top priority. We maintain strict clinical protocols, round-the-clock nursing supervision, and a clean, comfortable environment. Patient feedback is actively gathered and acted upon." },
// //   { q: "Do you offer support for families?",                        a: "Yes, we understand that recovery is a family journey. We provide counselling support, regular updates to family members, and guidance on how to assist their loved one's recovery at home post-discharge." },
// // ];

// // /* ═══════════════════════════════════════════
// //    HOOK
// // ═══════════════════════════════════════════ */
// // function useInView(ref, threshold = 0.13) {
// //   const [vis, setVis] = useState(false);
// //   useEffect(() => {
// //     const obs = new IntersectionObserver(
// //       ([e]) => { if (e.isIntersecting) setVis(true); },
// //       { threshold }
// //     );
// //     if (ref.current) obs.observe(ref.current);
// //     return () => obs.disconnect();
// //   }, [ref, threshold]);
// //   return vis;
// // }

// // /* Generic fade-up wrapper */
// // function FU({ children, delay = 0, className = "", style = {} }) {
// //   const ref = useRef(null);
// //   const vis = useInView(ref);
// //   return (
// //     <div
// //       ref={ref}
// //       className={`op-fu${vis ? " op-vis" : ""} ${className}`}
// //       style={{ transitionDelay: `${delay}ms`, ...style }}
// //     >
// //       {children}
// //     </div>
// //   );
// // }

// // /* ═══════════════════════════════════════════
// //    TESTIMONIALS CAROUSEL
// // ═══════════════════════════════════════════ */
// // function Testimonials() {
// //   const [idx, setIdx] = useState(0);
// //   const total = TESTIMONIALS.length;
// //   return (
// //     <section className="op-sec op-testi">
// //       <div className="op-wrap">
// //         <h2 className="op-title">Stories of Safe &amp; Speedy Recovery</h2>
// //         <p className="op-sub">Hear from patients who have experienced the difference our inpatient and post-surgery care has made.</p>
// //         <div className="op-testi-wrap">
// //           <button className="op-arr prev" onClick={() => setIdx((idx - 1 + total) % total)}>&#8249;</button>
// //           <div className="op-testi-overflow">
// //             <div className="op-testi-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
// //               {TESTIMONIALS.map((slide, si) => (
// //                 <div key={si} className="op-testi-slide">
// //                   {slide.map((t, ti) => (
// //                     <div key={ti} className="op-testi-card">
// //                       <div className="op-testi-q">"</div>
// //                       <p>{t.text}</p>
// //                       <div className="op-testi-author">
// //                         <div className="op-testi-av">{t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
// //                         <div><h4>{t.name}</h4><span>{t.role}</span></div>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //           <button className="op-arr next" onClick={() => setIdx((idx + 1) % total)}>&#8250;</button>
// //           <div className="op-dots">
// //             {TESTIMONIALS.map((_, i) => (
// //               <button key={i} className={`op-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════════════════
// //    FAQ ACCORDION
// // ═══════════════════════════════════════════ */
// // function FAQ() {
// //   const [open, setOpen] = useState(null);
// //   return (
// //     <section className="op-sec op-faq">
// //       <div className="op-wrap">
// //         <h2 className="op-title">Your Questions, Answered</h2>
// //         <p className="op-sub">We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our inpatient and post-surgery care.</p>
// //         <div className="op-faq-list">
// //           {FAQS.map((f, i) => (
// //             <FU key={i} delay={i * 80}>
// //               <div className="op-faq-item">
// //                 <button
// //                   className={`op-faq-btn${open === i ? " open" : ""}`}
// //                   onClick={() => setOpen(open === i ? null : i)}
// //                 >
// //                   {f.q}
// //                   <span className="op-faq-chev">{open === i ? <LineIconX size={16} stroke="currentColor" /> : <LineIconPlus size={16} stroke="currentColor" />}</span>
// //                 </button>
// //                 <div className={`op-faq-body${open === i ? " open" : ""}`}>{f.a}</div>
// //               </div>
// //             </FU>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════════════════
// //    MAIN PAGE
// // ═══════════════════════════════════════════ */
// // export const Opd = () => {
// //   return (
// //     <>
// //       <CustomCursor />
// //       <style>{opdStyles}</style>
// //       <div className="page-wrapper">
// //         <SiteHeader />
// //         <div className="op-page lt-home-type">

// //         {/* ── HERO ── */}
// //         <section className="op-hero">
// //           <div className="op-hero-c c1" />
// //           <div className="op-hero-c c2" />
// //           <div className="op-wrap">
// //             <div className="op-hero-inner">
// //               <div className="op-hero-text">
// //                 <h1>
// //                   Expert <span>Multi-Specialty</span><br />
// //                   Care, Tailored to You
// //                 </h1>
// //                 <p>
// //                   Our comprehensive outpatient (OPD) and inpatient department (IPD) offers specialised consultations and care across Neurology, Orthopedics, Geriatrics, and General Medicine for a complete healthcare experience.
// //                 </p>
// //                 <div className="op-hero-btns">
// //                   <a href="#op-consult" className="op-btn op-btn-teal"><i className="fas fa-play" aria-hidden /> Register Now</a>
// //                   <a href="#op-path"    className="op-btn op-btn-outline">Explore</a>
// //                 </div>
// //               </div>
// //               <div className="op-hero-img">
// //                 <img
// //                   src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&auto=format&fit=crop&q=80"
// //                   alt="Multi-specialty OPD"
// //                   onError={e => { e.target.src = "https://via.placeholder.com/420x340/e0f7f5/00B8A9?text=OPD+Care"; }}
// //                 />
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         {/* ── EXPERT CONSULTATIONS ── */}
// //         <section className="op-sec op-expert" id="op-consult">
// //           <div className="op-wrap">
// //             <div className="op-expert-inner">

// //               {/* LEFT */}
// //               <FU delay={0}>
// //                 <h2>Expert Consultations Across Multiple Specialties</h2>
// //                 <p>Our comprehensive outpatient department provides specialised care for a wide range of conditions under one roof. We offer expert consultations, diagnostics, and treatment plans in Neurology, Orthopedics, Geriatrics, and General Medicine.</p>
// //                 <div className="op-spec-list">
// //                   {SPEC_DETAILS.map((s, i) => (
// //                     <div key={i} className="op-spec-item">
// //                       <div className="op-spec-dot" />
// //                       <div><p><strong>{s.label}:</strong> {s.desc}</p></div>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </FU>

// //               {/* RIGHT — 2×2 specialty cards */}
// //               <div className="op-spec-grid">
// //                 {SPECIALTIES.map((s, i) => {
// //                   const ref = useRef(null);
// //                   const vis = useInView(ref);
// //                   return (
// //                     <div
// //                       key={i}
// //                       ref={ref}
// //                       className={`op-spec-card${vis ? " op-vis" : ""}`}
// //                       style={{ transitionDelay: `${i * 110}ms` }}
// //                     >
// //                       <span className="op-spec-icon"><i className={s.icon} aria-hidden /></span>
// //                       <h4>{s.title}</h4>
// //                       <p>{s.desc}</p>
// //                     </div>
// //                   );
// //                 })}
// //               </div>

// //             </div>
// //           </div>
// //         </section>

// //         {/* ── ADVANTAGES ── */}
// //         <section className="op-sec op-adv">
// //           <div className="op-wrap">
// //             <h2 className="op-title">The Advantages of Our Outpatient Services</h2>
// //             <p className="op-sub">We provide a comprehensive, multi-specialty environment for care, ensuring expert diagnostics and treatment for every patient.</p>
// //             <div className="op-adv-grid">
// //               {ADVANTAGES.map((a, i) => {
// //                 const ref = useRef(null);
// //                 const vis = useInView(ref);
// //                 return (
// //                   <div
// //                     key={i}
// //                     ref={ref}
// //                     className={`op-adv-card${vis ? " op-vis" : ""}`}
// //                     style={{ transitionDelay: `${i * 130}ms` }}
// //                   >
// //                     <div className="op-adv-icon"><i className={a.icon} aria-hidden /></div>
// //                     <h3>{a.title}</h3>
// //                     <p>{a.desc}</p>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </section>

// //         {/* ── YOUR PATH ── */}
// //         <section className="op-sec op-path" id="op-path">
// //           <div className="op-wrap">
// //             <h2 className="op-title">Your Path to Expert Outpatient Care</h2>
// //             <p className="op-sub">We have designed a clear and supportive process to ensure a smooth and efficient experience for our patients.</p>
// //             <div className="op-path-grid">
// //               {PATH_STEPS.map((s, i) => {
// //                 const ref = useRef(null);
// //                 const vis = useInView(ref);
// //                 return (
// //                   <div
// //                     key={i}
// //                     ref={ref}
// //                     className={`op-path-step${vis ? " op-vis" : ""}`}
// //                     style={{ transitionDelay: `${i * 130}ms` }}
// //                   >
// //                     <div className="op-path-num"><i className={s.icon} aria-hidden /></div>
// //                     <h4>{s.title}</h4>
// //                     <p>{s.desc}</p>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </section>

// //         {/* ── TESTIMONIALS ── */}
// //         <Testimonials />

// //         {/* ── FAQ ── */}
// //         <FAQ />

// //         {/* ── BOTTOM CTA ── */}
// //         <section className="op-cta">
// //           <div className="op-wrap">
// //             <h2>Ready for <span>Specialized Care</span> &amp; a Full Recovery?</h2>
// //             <p>Our expert medical team is here to provide the compassionate and specialised inpatient and post-surgery care you need. Contact us today to discuss your treatment options.</p>
// //             <a href="#op-consult" className="op-btn op-btn-green"><i className="fas fa-play" aria-hidden /> Request a Consultation</a>
// //           </div>
// //         </section>

// //         </div>
// //         <NewsletterSection
// //           title="Ready to Begin Your Journey to Wellness?"
// //           text="Whether you are a patient, partner, or future team member, we are here to support your next step."
// //         />
// //         <SiteFooter />
// //       </div>
// //     </>
// //   );
// // };




// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// import { LineIconPlus, LineIconX } from "../components/PageLineIcons";

// /* ═══════════════════════════════════════════
//    STYLES
// ═══════════════════════════════════════════ */
// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

//   :root {
//     --op-teal:       #00B8A9;
//     --op-teal-lt:    #E0F7F5;
//     --op-teal-dk:    #009E90;
//     --op-green:      #22C55E;
//     --op-green-dk:   #16A34A;
//     --op-text:       #1a2e44;
//     --op-mid:        #4a5568;
//     --op-light:      #718096;
//     --op-soft:       #f7fdfc;
//     --op-border:     #d0f5f1;
//   }

//   .op-page * { box-sizing: border-box; }
//   .op-page {
//     font-family: 'Nunito', sans-serif;
//     color: var(--op-text);
//   }

//   /* ── SHARED ── */
//   .op-wrap  { max-width: 1200px; margin: 0 auto; padding: 0 28px; }
//   .op-sec   { padding: 80px 0; }
//   .op-title {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.6rem, 3vw, 2.15rem);
//     font-weight: 800;
//     color: var(--op-text);
//     text-align: center;
//     margin-bottom: 12px;
//     line-height: 1.25;
//   }
//   .op-title span { color: var(--op-teal); }
//   .op-sub {
//     text-align: center;
//     color: var(--op-light);
//     font-size: 0.95rem;
//     max-width: 580px;
//     margin: 0 auto 52px;
//     line-height: 1.75;
//   }

//   /* ── BUTTONS ── */
//   .op-btn {
//     display: inline-flex; align-items: center; gap: 8px;
//     padding: 13px 28px; border-radius: 8px;
//     font-weight: 700; font-size: 0.93rem;
//     border: none; cursor: pointer; text-decoration: none;
//     transition: transform .22s, box-shadow .22s, background .22s;
//     font-family: 'Nunito', sans-serif;
//   }
//   .op-btn-teal {
//     background: var(--op-teal); color: #fff;
//     box-shadow: 0 4px 18px rgba(0,184,169,.28);
//   }
//   .op-btn-teal:hover { background: var(--op-teal-dk); transform: translateY(-2px); }
//   .op-btn-outline {
//     background: transparent; color: var(--op-teal);
//     border: 2px solid var(--op-teal);
//   }
//   .op-btn-outline:hover { background: var(--op-teal-lt); transform: translateY(-2px); }
//   .op-btn-green {
//     background: var(--op-green); color: #fff;
//     box-shadow: 0 4px 18px rgba(34,197,94,.3);
//   }
//   .op-btn-green:hover { background: var(--op-green-dk); transform: translateY(-2px); }

//   /* ── FADE-UP ── */
//   .op-fu {
//     opacity: 0; transform: translateY(28px);
//     transition: opacity .6s, transform .6s;
//   }
//   .op-fu.op-vis { opacity: 1; transform: translateY(0); }

//   /* ── SLIDE FROM LEFT ── */
//   .op-sl-left {
//     opacity: 0; transform: translateX(-60px);
//     transition: opacity .75s ease, transform .75s ease;
//   }
//   .op-sl-left.op-vis { opacity: 1; transform: translateX(0); }

//   /* ── SLIDE FROM RIGHT ── */
//   .op-sl-right {
//     opacity: 0; transform: translateX(60px);
//     transition: opacity .75s ease, transform .75s ease;
//   }
//   .op-sl-right.op-vis { opacity: 1; transform: translateX(0); }

//   /* ── FLOAT ANIMATION ── */
//   @keyframes op-float {
//     0%,100% { transform: translateY(0); }
//     50%      { transform: translateY(-12px); }
//   }
//   @keyframes op-pulse {
//     0%,100% { transform: scale(1); opacity: 0.7; }
//     50%      { transform: scale(1.15); opacity: 1; }
//   }

//   /* ═════════════ HERO ═════════════ */
//   .op-hero {
//     background: linear-gradient(135deg,#e6faf8 0%,#d0f5f1 40%,#eafff8 100%);
//     padding: 88px 0 0;
//     overflow: hidden;
//     position: relative;
//     min-height: 480px;
//   }
//   .op-hero::after {
//     content: '';
//     position: absolute; bottom: 0; left: 0; right: 0; height: 52px;
//     background: #fff;
//     clip-path: ellipse(55% 100% at 50% 100%);
//   }
//   .op-hero-c {
//     position: absolute; border-radius: 50%;
//     background: rgba(0,184,169,.1); pointer-events: none;
//   }
//   .op-hero-c.c1 { width: 260px; height: 260px; top: -50px; right: 60px; }
//   .op-hero-c.c2 { width: 140px; height: 140px; top: 220px; right: 0px; }
//   .op-hero-inner {
//     display: flex; align-items: flex-end; gap: 40px;
//     padding-bottom: 56px;
//   }
//   .op-hero-text { flex: 1; }
//   .op-hero-text h1 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(2rem, 4.5vw, 3rem);
//     font-weight: 800; line-height: 1.15; margin-bottom: 18px;
//   }
//   .op-hero-text h1 span { color: var(--op-teal); }
//   .op-hero-text p {
//     color: var(--op-mid); font-size: .97rem;
//     line-height: 1.75; max-width: 430px; margin-bottom: 30px;
//   }
//   .op-hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
//   .op-hero-img { width: 420px; flex-shrink: 0; }
//   .op-hero-img img {
//     width: 100%; display: block;
//     border-radius: 16px 16px 0 0;
//     object-fit: cover; height: 340px;
//     animation: op-float 4.5s ease-in-out infinite;
//     box-shadow: 0 20px 50px rgba(0,184,169,.18);
//   }

//   /* ═════════════ STATS STRIP ═════════════ */
//   .op-stats-strip {
//     background: linear-gradient(135deg, #00b8a9 0%, #009e90 50%, #00d4c3 100%);
//     padding: 48px 0;
//   }
//   .op-stats-grid {
//     display: grid;
//     grid-template-columns: repeat(4, 1fr);
//     gap: 20px;
//     text-align: center;
//   }
//   .op-stat-card {
//     background: rgba(255,255,255,0.12);
//     border: 1px solid rgba(255,255,255,0.22);
//     backdrop-filter: blur(8px);
//     border-radius: 14px;
//     padding: 28px 16px;
//     transition: transform .3s, background .3s;
//   }
//   .op-stat-card:hover {
//     transform: translateY(-6px);
//     background: rgba(255,255,255,0.2);
//   }
//   .op-stat-icon {
//     width: 50px; height: 50px; border-radius: 50%;
//     background: rgba(255,255,255,0.18);
//     border: 2px solid rgba(255,255,255,0.35);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 20px; color: #fff; margin: 0 auto 12px;
//   }
//   .op-stat-num {
//     font-family: 'Poppins', sans-serif;
//     font-size: 2rem; font-weight: 800;
//     color: #fff; line-height: 1;
//   }
//   .op-stat-lbl {
//     font-size: 0.82rem;
//     color: rgba(255,255,255,0.82);
//     margin-top: 5px;
//     font-family: 'Nunito', sans-serif;
//   }

//   /* ═════════════ EXPERT CONSULTATIONS ═════════════ */
//   .op-expert { background: #fff; }
//   .op-expert-inner {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 56px;
//     align-items: start;
//   }
//   .op-expert-left h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.4rem,2.8vw,1.9rem);
//     font-weight: 800; margin-bottom: 16px; line-height: 1.25;
//   }
//   .op-expert-left > p {
//     color: var(--op-mid); font-size: .93rem; line-height: 1.8; margin-bottom: 22px;
//   }
//   .op-spec-list { display: flex; flex-direction: column; gap: 14px; }
//   .op-spec-item { display: flex; gap: 12px; align-items: flex-start; }
//   .op-spec-dot {
//     width: 10px; height: 10px; border-radius: 50%;
//     background: var(--op-teal); flex-shrink: 0; margin-top: 6px;
//   }
//   .op-spec-item strong { font-weight: 700; color: var(--op-text); }
//   .op-spec-item p { font-size: .88rem; color: var(--op-mid); line-height: 1.6; }

//   .op-spec-grid {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 18px;
//   }
//   .op-spec-card {
//     border: 1.5px solid var(--op-border);
//     border-radius: 14px;
//     padding: 22px 20px;
//     background: #fff;
//     text-align: center;
//     opacity: 0; transform: translateY(24px);
//     transition: opacity .55s, transform .55s, box-shadow .3s, border-color .3s;
//     cursor: pointer;
//   }
//   .op-spec-card.op-vis { opacity: 1; transform: translateY(0); }
//   .op-spec-card:hover {
//     box-shadow: 0 10px 34px rgba(0,184,169,.14);
//     border-color: var(--op-teal);
//     transform: translateY(-5px);
//   }
//   .op-spec-icon {
//     font-size: 2rem; margin-bottom: 10px; display: block;
//     color: var(--op-teal);
//   }
//   .op-spec-card h4 {
//     font-family: 'Poppins', sans-serif;
//     font-size: .97rem; font-weight: 700; margin-bottom: 7px;
//   }
//   .op-spec-card p { font-size: .82rem; color: var(--op-mid); line-height: 1.6; }

//   /* ═════════════ FEATURE ALTERNATING SECTIONS ═════════════ */
//   .op-feature-sec {
//     padding: 80px 0;
//   }
//   .op-feature-inner {
//     max-width: 1200px; margin: 0 auto; padding: 0 28px;
//     display: flex; gap: 60px; align-items: center;
//   }
//   .op-feature-inner.reverse { flex-direction: row-reverse; }

//   /* Image wrappers */
//   .op-feat-img-wrap {
//     flex: 1 1 44%;
//     position: relative;
//     display: flex; justify-content: center; align-items: center;
//   }
//   /* Circle */
//   .op-feat-circle {
//     width: 320px; height: 320px;
//     border-radius: 50%;
//     overflow: hidden;
//     border: 6px solid var(--op-teal);
//     box-shadow: 0 20px 60px rgba(0,184,169,0.22);
//     animation: op-float 5s ease-in-out infinite;
//     position: relative; z-index: 2;
//     margin: 0 auto;
//   }
//   .op-feat-circle img { width: 100%; height: 100%; object-fit: cover; }
//   /* Square */
//   .op-feat-square {
//     width: 310px; height: 290px;
//     border-radius: 20px;
//     overflow: hidden;
//     border: 5px solid #009e90;
//     box-shadow: 0 20px 60px rgba(0,158,144,0.2);
//     animation: op-float 4.5s ease-in-out infinite;
//     position: relative; z-index: 2;
//     margin: 0 auto;
//   }
//   .op-feat-square img { width: 100%; height: 100%; object-fit: cover; }

//   /* Decorative blobs behind images */
//   .op-feat-blob {
//     position: absolute; border-radius: 50%;
//     background: rgba(0,184,169,0.1);
//     animation: op-pulse 4s ease-in-out infinite;
//     pointer-events: none; z-index: 1;
//   }
//   .op-blob-a { width: 110px; height: 110px; top: -20px; left: -10px; animation-delay: 0.2s; }
//   .op-blob-b { width: 65px; height: 65px; bottom: 10px; right: 0; animation-delay: 1s; }
//   .op-feat-sq-deco {
//     position: absolute; border-radius: 10px;
//     background: rgba(0,158,144,0.08);
//     animation: op-float 6s ease-in-out infinite;
//     pointer-events: none; z-index: 1;
//   }
//   .op-sq-a { width: 75px; height: 75px; top: -14px; right: 20px; animation-delay: 0.4s; }
//   .op-sq-b { width: 48px; height: 48px; bottom: -8px; left: 30px; animation-delay: 1.4s; }

//   /* Badge on feature images */
//   .op-feat-badge {
//     position: absolute; bottom: -6px; left: 50%;
//     transform: translateX(-50%);
//     background: linear-gradient(135deg, var(--op-teal), #009e90);
//     color: #fff; padding: 7px 18px; border-radius: 20px;
//     font-family: 'Nunito', sans-serif; font-size: 12px; font-weight: 700;
//     box-shadow: 0 6px 18px rgba(0,158,144,0.3);
//     white-space: nowrap; z-index: 5;
//   }

//   /* Text side */
//   .op-feat-text { flex: 1 1 52%; }
//   .op-feat-tag {
//     display: inline-block;
//     background: var(--op-teal-lt);
//     color: var(--op-teal);
//     font-size: 11px; font-weight: 700;
//     letter-spacing: 1.4px; text-transform: uppercase;
//     padding: 4px 14px; border-radius: 20px;
//     margin-bottom: 14px;
//     font-family: 'Nunito', sans-serif;
//   }
//   .op-feat-text h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.35rem, 2.5vw, 1.85rem);
//     font-weight: 800; color: var(--op-text);
//     margin: 0 0 14px; line-height: 1.3;
//   }
//   .op-feat-text h2 span { color: var(--op-teal); }
//   .op-feat-text > p {
//     font-size: .93rem; color: var(--op-mid);
//     line-height: 1.8; margin-bottom: 22px;
//   }
//   .op-feat-list { list-style: none; padding: 0; margin: 0 0 26px; }
//   .op-feat-list li {
//     display: flex; align-items: center; gap: 10px;
//     font-size: .9rem; color: var(--op-mid);
//     padding: 6px 0;
//   }
//   .op-feat-list li i { color: var(--op-teal); font-size: 13px; width: 16px; }

//   /* ═════════════ ADVANTAGES ═════════════ */
//   .op-adv {
//     background: linear-gradient(135deg, #f0fdfb 0%, #e6faf8 100%);
//   }
//   .op-adv-grid {
//     display: grid;
//     grid-template-columns: repeat(3,1fr);
//     gap: 24px;
//   }
//   .op-adv-card {
//     background: #fff;
//     border: 1.5px solid var(--op-border);
//     border-radius: 16px;
//     padding: 32px 26px;
//     text-align: center;
//     opacity: 0; transform: translateY(26px);
//     transition: opacity .55s, transform .55s, box-shadow .3s;
//   }
//   .op-adv-card.op-vis { opacity: 1; transform: translateY(0); }
//   .op-adv-card:hover {
//     box-shadow: 0 12px 38px rgba(0,184,169,.14);
//     transform: translateY(-5px);
//   }
//   .op-adv-icon {
//     width: 60px; height: 60px; border-radius: 50%;
//     background: var(--op-teal-lt);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 1.7rem; margin: 0 auto 18px;
//     color: var(--op-teal);
//   }
//   .op-adv-card h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1rem; font-weight: 700; margin-bottom: 10px;
//   }
//   .op-adv-card p { font-size: .87rem; color: var(--op-mid); line-height: 1.7; }

//   /* ═════════════ TECH / IMAGE CARDS GRID ═════════════ */
//   .op-imgcards-sec {
//     padding: 80px 0;
//     background: #fff;
//   }
//   .op-imgcards-grid {
//     display: grid;
//     grid-template-columns: repeat(2, 1fr);
//     gap: 28px;
//     margin-top: 48px;
//   }
//   .op-imgcard {
//     border-radius: 18px;
//     overflow: hidden;
//     position: relative;
//     height: 240px;
//     box-shadow: 0 8px 30px rgba(0,0,0,0.09);
//     transition: transform .3s, box-shadow .3s;
//     cursor: pointer;
//   }
//   .op-imgcard:hover {
//     transform: translateY(-6px);
//     box-shadow: 0 16px 44px rgba(0,184,169,0.2);
//   }
//   .op-imgcard img {
//     width: 100%; height: 100%; object-fit: cover;
//     transition: transform .5s;
//   }
//   .op-imgcard:hover img { transform: scale(1.06); }
//   .op-imgcard-overlay {
//     position: absolute; inset: 0;
//     background: linear-gradient(to top, rgba(0,60,54,0.82) 0%, rgba(0,60,54,0.2) 55%, transparent 100%);
//     display: flex; flex-direction: column; justify-content: flex-end;
//     padding: 22px;
//   }
//   .op-imgcard-overlay i { font-size: 24px; color: var(--op-teal); margin-bottom: 7px; }
//   .op-imgcard-overlay h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 18px; color: #fff; margin: 0 0 5px;
//   }
//   .op-imgcard-overlay p {
//     font-size: 12px; color: rgba(255,255,255,0.8); line-height: 1.5; margin: 0;
//     font-family: 'Nunito', sans-serif;
//   }

//   /* ═════════════ PATH / JOURNEY ═════════════ */
//   .op-path { background: linear-gradient(135deg, #00b8a9 0%, #009e90 60%, #00d4c3 100%); }
//   .op-path .op-title { color: #fff; }
//   .op-path .op-title span { color: #ccfaf6; }
//   .op-path .op-sub { color: rgba(255,255,255,0.82); }
//   .op-path-grid {
//     display: grid;
//     grid-template-columns: repeat(4,1fr);
//     gap: 20px;
//     position: relative;
//   }
//   .op-path-grid::before {
//     content: '';
//     position: absolute;
//     top: 40px; left: 12.5%; right: 12.5%; height: 3px;
//     background: rgba(255,255,255,0.35);
//     z-index: 0;
//   }
//   .op-path-step {
//     text-align: center; position: relative; z-index: 1;
//     opacity: 0; transform: translateY(24px);
//     transition: opacity .55s, transform .55s;
//   }
//   .op-path-step.op-vis { opacity: 1; transform: translateY(0); }

//   /* Step image circle */
//   .op-path-img {
//     width: 80px; height: 80px; border-radius: 50%;
//     overflow: hidden;
//     border: 3px solid rgba(255,255,255,0.55);
//     box-shadow: 0 8px 22px rgba(0,0,0,0.15);
//     margin: 0 auto 10px;
//     position: relative; z-index: 2;
//   }
//   .op-path-img img { width: 100%; height: 100%; object-fit: cover; }

//   .op-path-num {
//     width: 40px; height: 40px; border-radius: 50%;
//     background: rgba(255,255,255,0.9); color: var(--op-teal);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 14px; font-weight: 800;
//     font-family: 'Poppins', sans-serif;
//     margin: 0 auto 8px;
//     box-shadow: 0 4px 12px rgba(0,0,0,0.12);
//     position: relative; z-index: 2;
//   }
//   .op-path-icon {
//     font-size: 22px; color: #fff; margin-bottom: 12px;
//     display: block;
//   }
//   .op-path-step h4 {
//     font-family: 'Poppins', sans-serif;
//     font-size: .95rem; font-weight: 700; margin-bottom: 8px;
//     color: #fff;
//   }
//   .op-path-step p { font-size: .82rem; color: rgba(255,255,255,0.82); line-height: 1.65; }

//   /* ═════════════ TESTIMONIALS ═════════════ */
//   .op-testi { background: var(--op-soft); }
//   .op-testi-wrap {
//     position: relative; max-width: 940px; margin: 0 auto;
//   }
//   .op-testi-overflow { overflow: hidden; }
//   .op-testi-track {
//     display: flex;
//     transition: transform .5s cubic-bezier(.4,0,.2,1);
//   }
//   .op-testi-slide {
//     min-width: 100%; display: flex; gap: 24px; padding: 4px 6px;
//   }
//   .op-testi-card {
//     flex: 1; background: #fff;
//     border: 1.5px solid var(--op-border);
//     border-radius: 16px; padding: 30px 28px;
//     position: relative;
//     transition: box-shadow .3s;
//   }
//   .op-testi-card:hover { box-shadow: 0 8px 30px rgba(0,184,169,.13); }
//   .op-testi-q {
//     font-size: 3.6rem; color: var(--op-teal); opacity: .18;
//     font-family: Georgia, serif; line-height: 1;
//     position: absolute; top: 14px; left: 22px;
//   }
//   .op-testi-card p {
//     font-size: .91rem; color: var(--op-mid);
//     line-height: 1.75; margin-bottom: 22px; position: relative; z-index: 1;
//     font-style: italic;
//   }
//   .op-testi-author { display: flex; align-items: center; gap: 12px; }
//   .op-testi-av {
//     width: 44px; height: 44px; border-radius: 50%;
//     background: var(--op-teal-lt);
//     display: flex; align-items: center; justify-content: center;
//     font-weight: 800; font-size: .95rem; color: var(--op-teal); flex-shrink: 0;
//   }
//   .op-testi-author h4 { font-size: .93rem; font-weight: 700; }
//   .op-testi-author span { font-size: .8rem; color: var(--op-light); }
//   .op-arr {
//     position: absolute; top: 50%; transform: translateY(-50%);
//     width: 42px; height: 42px; border-radius: 50%;
//     background: #fff; border: 1.5px solid var(--op-border);
//     color: var(--op-teal); font-size: 1.2rem;
//     display: flex; align-items: center; justify-content: center;
//     cursor: pointer; transition: background .2s, color .2s; z-index: 10;
//   }
//   .op-arr:hover { background: var(--op-teal); color: #fff; }
//   .op-arr.prev { left: -54px; }
//   .op-arr.next { right: -54px; }
//   .op-dots {
//     display: flex; justify-content: center; gap: 8px; margin-top: 26px;
//   }
//   .op-dot {
//     width: 9px; height: 9px; border-radius: 50%;
//     background: #c5e8e5; border: none; cursor: pointer;
//     transition: all .3s;
//   }
//   .op-dot.active { background: var(--op-teal); width: 22px; border-radius: 5px; }

//   /* ═════════════ FAQ ═════════════ */
//   .op-faq { background: #fff; }
//   .op-faq-list {
//     max-width: 740px; margin: 0 auto;
//     display: flex; flex-direction: column; gap: 14px;
//   }
//   .op-faq-item { border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
//   .op-faq-btn {
//     width: 100%; background: #fff;
//     border: 1.5px solid var(--op-border);
//     color: var(--op-text); cursor: pointer;
//     padding: 16px 22px; text-align: left;
//     font-size: .93rem; font-weight: 700;
//     font-family: 'Nunito', sans-serif;
//     display: flex; justify-content: space-between; align-items: center;
//     transition: background .2s, color .2s, border-color .2s;
//   }
//   .op-faq-btn:hover { border-color: var(--op-teal); color: var(--op-teal); }
//   .op-faq-btn.open {
//     background: var(--op-teal); color: #fff;
//     border-color: var(--op-teal);
//   }
//   .op-faq-chev { font-size: .78rem; transition: transform .3s; }
//   .op-faq-btn.open .op-faq-chev { transform: rotate(45deg); }
//   .op-faq-body {
//     max-height: 0; overflow: hidden;
//     background: var(--op-soft);
//     font-size: .9rem; color: var(--op-mid); line-height: 1.75;
//     padding: 0 22px;
//     transition: max-height .4s ease, padding .3s;
//     border-left: 1.5px solid var(--op-border);
//     border-right: 1.5px solid var(--op-border);
//     border-bottom: 0;
//   }
//   .op-faq-body.open { max-height: 300px; padding: 16px 22px; border-bottom: 1.5px solid var(--op-border); }

//   /* ═════════════ EMERGENCY STRIP ═════════════ */
//   .op-emergency {
//     background: linear-gradient(135deg, #0f766e 0%, #00b8a9 50%, #0d9488 100%);
//     padding: 44px 0;
//   }
//   .op-emergency-inner {
//     max-width: 1200px; margin: 0 auto; padding: 0 28px;
//     display: flex; align-items: center; justify-content: space-between; gap: 28px;
//   }
//   .op-emergency-left { display: flex; align-items: center; gap: 18px; }
//   .op-emergency-icon {
//     width: 60px; height: 60px; border-radius: 50%;
//     background: rgba(255,255,255,0.15);
//     border: 2px solid rgba(255,255,255,0.4);
//     display: flex; align-items: center; justify-content: center;
//     font-size: 24px; color: #fff;
//     animation: op-pulse 2s ease-in-out infinite;
//   }
//   .op-emergency-text h3 {
//     font-family: 'Poppins', sans-serif;
//     font-size: 1.3rem; color: #fff; font-weight: 800; margin: 0 0 4px;
//   }
//   .op-emergency-text p {
//     font-size: .88rem; color: rgba(255,255,255,0.85); margin: 0;
//   }
//   .op-emergency-btn {
//     background: #fff; color: var(--op-teal);
//     padding: 13px 30px; border-radius: 30px;
//     font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 800;
//     border: none; cursor: pointer;
//     box-shadow: 0 6px 20px rgba(0,0,0,0.12);
//     transition: transform .2s, box-shadow .2s;
//     white-space: nowrap; display: inline-flex; align-items: center; gap: 8px;
//   }
//   .op-emergency-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,0,0,0.18); }

//   /* ═════════════ CTA BOTTOM ═════════════ */
//   .op-cta {
//     background: linear-gradient(135deg,#e6faf8 0%,#d0f5f1 50%,#eafff8 100%);
//     padding: 80px 0; text-align: center; overflow: hidden; position: relative;
//   }
//   .op-cta h2 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(1.6rem,3vw,2.2rem);
//     font-weight: 800; margin-bottom: 16px; line-height: 1.25;
//   }
//   .op-cta h2 span { color: var(--op-teal); }
//   .op-cta p {
//     color: var(--op-mid); font-size: .97rem; line-height: 1.75;
//     max-width: 560px; margin: 0 auto 32px;
//   }

//   /* ═════════════ RESPONSIVE ═════════════ */
//   @media (max-width: 960px) {
//     .op-expert-inner { grid-template-columns: 1fr; }
//     .op-adv-grid { grid-template-columns: 1fr 1fr; }
//     .op-path-grid { grid-template-columns: 1fr 1fr; }
//     .op-path-grid::before { display: none; }
//     .op-testi-slide { flex-direction: column; }
//     .op-arr.prev { left: -10px; }
//     .op-arr.next { right: -10px; }
//     .op-feature-inner,
//     .op-feature-inner.reverse { flex-direction: column; }
//     .op-imgcards-grid { grid-template-columns: 1fr; }
//     .op-stats-grid { grid-template-columns: repeat(2, 1fr); }
//     .op-emergency-inner { flex-direction: column; text-align: center; }
//     .op-emergency-left { flex-direction: column; text-align: center; }
//   }
//   @media (max-width: 640px) {
//     .op-hero-inner { flex-direction: column; align-items: flex-start; }
//     .op-hero-img { width: 100%; }
//     .op-spec-grid { grid-template-columns: 1fr 1fr; }
//     .op-adv-grid { grid-template-columns: 1fr; }
//     .op-path-grid { grid-template-columns: 1fr; }
//     .op-stats-grid { grid-template-columns: 1fr; }
//     .op-feat-circle,
//     .op-feat-square { width: 240px; height: 240px; }
//   }
// `;

// const opdStyles = `${styles}\n${subpagesHomeAlignCss}`;

// /* ═══════════════════════════════════════════
//    DATA
// ═══════════════════════════════════════════ */
// const SPECIALTIES = [
//   { icon: "fas fa-brain",       title: "Neurology OPD",        desc: "Specialised consultations for all types of neurological conditions." },
//   { icon: "fas fa-bone",        title: "Orthopedic OPD",       desc: "Expert treatment for fractures, joint care, and sports injuries." },
//   { icon: "fas fa-user-clock",  title: "Geriatric OPD",        desc: "Medical care focused on the unique health needs of elderly patients." },
//   { icon: "fas fa-stethoscope", title: "General Medicine OPD", desc: "Routine check-ups, diagnostics, and treatment for general health issues." },
// ];

// const SPEC_DETAILS = [
//   { label: "Neurology",        desc: "Diagnosis and treatment for conditions like epilepsy and movement disorders." },
//   { label: "Orthopedics",      desc: "Expert care for bone, joint, and spinal issues." },
//   { label: "Geriatrics",       desc: "Specialised medical attention for age-related health conditions." },
//   { label: "General Medicine", desc: "Routine check-ups and treatment for common ailments." },
// ];

// const ADVANTAGES = [
//   { icon: "fas fa-handshake",   title: "Integrated & Coordinated Care",     desc: "Our multi-specialty team collaborates seamlessly to provide a holistic view of your health, leading to more accurate diagnosis and effective treatment plans." },
//   { icon: "fas fa-users",       title: "Access to Multi-Specialty Experts", desc: "Easily book consultations with our team of specialists in Neurology, Orthopedics, Geriatrics, and General Medicine, all in one convenient location." },
//   { icon: "fas fa-bolt",        title: "Streamlined & Timely Service",      desc: "Our efficient appointment scheduling and in-house diagnostic network reduces waiting times, providing you with a quick and hassle-free healthcare experience." },
// ];

// const PATH_STEPS = [
//   {
//     icon: "fas fa-calendar-alt",
//     img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&q=80",
//     num: "1", title: "Book an Appointment",
//     desc: "Call us or use our online portal to schedule a consultation with the appropriate specialist.",
//   },
//   {
//     icon: "fas fa-user-md",
//     img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80",
//     num: "2", title: "In-Person Consultation",
//     desc: "Meet with our expert doctors for a thorough examination and to discuss your health concerns in detail.",
//   },
//   {
//     icon: "fas fa-clipboard-list",
//     img: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=300&q=80",
//     num: "3", title: "Diagnosis & Treatment Plan",
//     desc: "After a detailed assessment, your doctor provides a clear and actionable diagnosis and recovery plan.",
//   },
//   {
//     icon: "fas fa-phone-alt",
//     img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
//     num: "4", title: "Follow-up & Ongoing Support",
//     desc: "We provide continuous support and follow-up consultations to ensure your treatment plan is working.",
//   },
// ];

// const TESTIMONIALS = [
//   [
//     { text: "The care and monitoring after my surgery in Bhubaneswar were exceptional. The nurses went above and beyond, and the dedicated environment helped me recover much faster than I expected.", name: "V.S. Sahoo", role: "Post-Surgery Patient, Bhubaneswar" },
//     { text: "The physical therapy team in Cuttack was brilliant. They worked with me every day to help me regain mobility, and their expert guidance made a world of difference in my recovery.", name: "A. Das", role: "Rehabilitation Patient, Cuttack" },
//   ],
//   [
//     { text: "The neurology department caught what other hospitals had missed. The team's expertise and compassion made a genuinely stressful experience feel manageable and hopeful.", name: "P. Mohanty", role: "Neurology Patient, Berhampur" },
//     { text: "Booking was effortless, the waiting time was minimal, and the orthopedic specialist was extremely thorough. I finally have a clear plan for managing my knee condition.", name: "R. Nanda", role: "Orthopedic Patient, Rourkela" },
//   ],
// ];

// const FAQS = [
//   { q: "Who is eligible for your inpatient care services?",          a: "Our inpatient care services are available to all patients who require intensive monitoring, post-surgical recovery, or management of complex medical conditions. A doctor's referral or assessment is typically required for admission." },
//   { q: "What is the role of rehabilitation in the recovery process?", a: "Rehabilitation plays a critical role in restoring function, strength, and independence after surgery or illness. Our dedicated physiotherapy and rehabilitation team creates personalised recovery plans for each patient." },
//   { q: "How do you ensure patient safety and comfort?",              a: "Patient safety is our top priority. We maintain strict clinical protocols, round-the-clock nursing supervision, and a clean, comfortable environment. Patient feedback is actively gathered and acted upon." },
//   { q: "Do you offer support for families?",                         a: "Yes, we understand that recovery is a family journey. We provide counselling support, regular updates to family members, and guidance on how to assist their loved one's recovery at home post-discharge." },
// ];

// const IMGCARDS = [
//   { img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80", icon: "fas fa-brain",         title: "Neuro-Diagnostics Suite",   desc: "High-field MRI and EEG monitoring for precise neurological assessment." },
//   { img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&q=80", icon: "fas fa-laptop-medical", title: "Shared EMR Network",        desc: "Real-time digital records accessible across the entire partner network." },
//   { img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=700&q=80",icon: "fas fa-video",         title: "Tele-OPD Consultations",    desc: "Secure video consultations with top specialists from the comfort of home." },
//   { img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80",icon: "fas fa-robot",         title: "AI-Assisted Diagnostics",   desc: "AI-powered imaging tools that accelerate accurate clinical decisions." },
// ];

// /* ═══════════════════════════════════════════
//    HOOKS & HELPERS
// ═══════════════════════════════════════════ */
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

// function FU({ children, delay = 0, className = "", style = {} }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   return (
//     <div
//       ref={ref}
//       className={`op-fu${vis ? " op-vis" : ""} ${className}`}
//       style={{ transitionDelay: `${delay}ms`, ...style }}
//     >
//       {children}
//     </div>
//   );
// }

// /* Slide wrapper */
// function Slide({ children, direction = "left", delay = 0 }) {
//   const ref = useRef(null);
//   const vis = useInView(ref);
//   const cls = direction === "left" ? "op-sl-left" : "op-sl-right";
//   return (
//     <div
//       ref={ref}
//       className={`${cls}${vis ? " op-vis" : ""}`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       {children}
//     </div>
//   );
// }

// /* Animated counter */
// function Counter({ target, suffix = "" }) {
//   const [count, setCount] = useState(0);
//   const ref = useRef(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(([e]) => {
//       if (e.isIntersecting) {
//         obs.disconnect();
//         let cur = 0;
//         const step = Math.max(1, Math.ceil(target / 60));
//         const t = setInterval(() => {
//           cur += step;
//           if (cur >= target) { setCount(target); clearInterval(t); }
//           else setCount(cur);
//         }, 25);
//       }
//     }, { threshold: 0.5 });
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [target]);
//   return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
// }

// /* ═══════════════════════════════════════════
//    TESTIMONIALS CAROUSEL
// ═══════════════════════════════════════════ */
// function Testimonials() {
//   const [idx, setIdx] = useState(0);
//   const total = TESTIMONIALS.length;
//   useEffect(() => {
//     const t = setInterval(() => setIdx(i => (i + 1) % total), 5500);
//     return () => clearInterval(t);
//   }, [total]);
//   return (
//     <section className="op-sec op-testi">
//       <div className="op-wrap">
//         <h2 className="op-title">Stories of Safe &amp; Speedy Recovery</h2>
//         <p className="op-sub">Hear from patients who have experienced the difference our inpatient and post-surgery care has made.</p>
//         <div className="op-testi-wrap">
//           <button className="op-arr prev" onClick={() => setIdx((idx - 1 + total) % total)}><i className="fas fa-chevron-left" /></button>
//           <div className="op-testi-overflow">
//             <div className="op-testi-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
//               {TESTIMONIALS.map((slide, si) => (
//                 <div key={si} className="op-testi-slide">
//                   {slide.map((t, ti) => (
//                     <div key={ti} className="op-testi-card">
//                       <div className="op-testi-q">"</div>
//                       <p>{t.text}</p>
//                       <div className="op-testi-author">
//                         <div className="op-testi-av">{t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}</div>
//                         <div><h4>{t.name}</h4><span>{t.role}</span></div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//           <button className="op-arr next" onClick={() => setIdx((idx + 1) % total)}><i className="fas fa-chevron-right" /></button>
//           <div className="op-dots">
//             {TESTIMONIALS.map((_, i) => (
//               <button key={i} className={`op-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ═══════════════════════════════════════════
//    FAQ ACCORDION
// ═══════════════════════════════════════════ */
// function FAQ() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section className="op-sec op-faq">
//       <div className="op-wrap">
//         <h2 className="op-title">Your Questions, Answered</h2>
//         <p className="op-sub">We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our inpatient and post-surgery care.</p>
//         <div className="op-faq-list">
//           {FAQS.map((f, i) => (
//             <FU key={i} delay={i * 80}>
//               <div className="op-faq-item">
//                 <button
//                   className={`op-faq-btn${open === i ? " open" : ""}`}
//                   onClick={() => setOpen(open === i ? null : i)}
//                 >
//                   {f.q}
//                   <span className="op-faq-chev">
//                     {open === i
//                       ? <LineIconX size={16} stroke="currentColor" />
//                       : <LineIconPlus size={16} stroke="currentColor" />}
//                   </span>
//                 </button>
//                 <div className={`op-faq-body${open === i ? " open" : ""}`}>{f.a}</div>
//               </div>
//             </FU>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ═══════════════════════════════════════════
//    MAIN PAGE
// ═══════════════════════════════════════════ */
// export const Opd = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{opdStyles}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="op-page lt-home-type">

//         {/* ── HERO ── */}
//         <section className="op-hero">
//           <div className="op-hero-c c1" />
//           <div className="op-hero-c c2" />
//           <div className="op-wrap">
//             <div className="op-hero-inner">
//               <div className="op-hero-text">
//                 <h1>
//                   Expert <span>Multi-Specialty</span><br />
//                   Care, Tailored to You
//                 </h1>
//                 <p>
//                   Our comprehensive outpatient (OPD) and inpatient department (IPD) offers specialised consultations and care across Neurology, Orthopedics, Geriatrics, and General Medicine for a complete healthcare experience.
//                 </p>
//                 <div className="op-hero-btns">
//                   <a href="#op-consult" className="op-btn op-btn-teal">
//                     <i className="fas fa-calendar-check" aria-hidden /> Register Now
//                   </a>
//                   <a href="#op-path" className="op-btn op-btn-outline">
//                     <i className="fas fa-search" aria-hidden /> Explore
//                   </a>
//                 </div>
//               </div>
//               <div className="op-hero-img">
//                 <img
//                   src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&auto=format&fit=crop&q=80"
//                   alt="Multi-specialty OPD"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── STATS STRIP ── */}
//         <section className="op-stats-strip">
//           <div className="op-wrap">
//             <div className="op-stats-grid">
//               {[
//                 { icon: "fas fa-hospital",  value: 80,    suffix: "+",   label: "Partner Clinics" },
//                 { icon: "fas fa-user-md",   value: 200,   suffix: "+",   label: "Specialist Doctors" },
//                 { icon: "fas fa-smile",     value: 12000, suffix: "+",   label: "OPD Patients Served" },
//                 { icon: "fas fa-award",     value: 15,    suffix: " Yrs",label: "Years of Excellence" },
//               ].map((s, i) => (
//                 <FU key={i} delay={i * 80}>
//                   <div className="op-stat-card">
//                     <div className="op-stat-icon"><i className={s.icon} aria-hidden /></div>
//                     <div className="op-stat-num"><Counter target={s.value} suffix={s.suffix} /></div>
//                     <div className="op-stat-lbl">{s.label}</div>
//                   </div>
//                 </FU>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── EXPERT CONSULTATIONS ── */}
//         <section className="op-sec op-expert" id="op-consult">
//           <div className="op-wrap">
//             <div className="op-expert-inner">
//               <FU delay={0}>
//                 <div className="op-expert-left">
//                   <h2>Expert Consultations Across Multiple Specialties</h2>
//                   <p>Our comprehensive outpatient department provides specialised care for a wide range of conditions under one roof. We offer expert consultations, diagnostics, and treatment plans in Neurology, Orthopedics, Geriatrics, and General Medicine.</p>
//                   <div className="op-spec-list">
//                     {SPEC_DETAILS.map((s, i) => (
//                       <div key={i} className="op-spec-item">
//                         <div className="op-spec-dot" />
//                         <div><p><strong>{s.label}:</strong> {s.desc}</p></div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </FU>
//               <div className="op-spec-grid">
//                 {SPECIALTIES.map((s, i) => {
//                   const ref = useRef(null);
//                   const vis = useInView(ref);
//                   return (
//                     <div key={i} ref={ref}
//                       className={`op-spec-card${vis ? " op-vis" : ""}`}
//                       style={{ transitionDelay: `${i * 110}ms` }}
//                     >
//                       <span className="op-spec-icon"><i className={s.icon} aria-hidden /></span>
//                       <h4>{s.title}</h4>
//                       <p>{s.desc}</p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ FEATURE 1 — Image LEFT (circle) · Text RIGHT ══ */}
//         <section className="op-feature-sec" style={{ background: "linear-gradient(135deg,#f0fdfb 0%,#e6faf8 100%)" }}>
//           <div className="op-feature-inner">
//             <Slide direction="left" delay={0}>
//               <div className="op-feat-img-wrap">
//                 <div className="op-feat-blob op-blob-a" />
//                 <div className="op-feat-blob op-blob-b" />
//                 <div className="op-feat-circle">
//                   <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80" alt="Neurology OPD" />
//                 </div>
//                 <div className="op-feat-badge">
//                   <i className="fas fa-brain" style={{ marginRight: 6 }} />
//                   Neuro OPD
//                 </div>
//               </div>
//             </Slide>
//             <Slide direction="right" delay={160}>
//               <div className="op-feat-text">
//                 <span className="op-feat-tag">Neurology</span>
//                 <h2>Advanced <span>Neurology OPD</span> Consultations</h2>
//                 <p>
//                   Our Neurology OPD is led by internationally trained neurologists equipped with
//                   state-of-the-art diagnostic tools. We provide compassionate and precise care for
//                   the full spectrum of neurological conditions — from headaches and migraines to
//                   complex epilepsy and movement disorders.
//                 </p>
//                 <ul className="op-feat-list">
//                   <li><i className="fas fa-check-circle" /> Epilepsy &amp; seizure disorder management</li>
//                   <li><i className="fas fa-check-circle" /> Migraine &amp; headache clinics</li>
//                   <li><i className="fas fa-check-circle" /> Parkinson's disease assessment</li>
//                   <li><i className="fas fa-check-circle" /> Memory &amp; cognitive disorder evaluation</li>
//                 </ul>
//                 <a href="#op-consult" className="op-btn op-btn-teal">
//                   <i className="fas fa-arrow-right" /> Book Neuro OPD
//                 </a>
//               </div>
//             </Slide>
//           </div>
//         </section>

//         {/* ══ FEATURE 2 — Text LEFT · Image RIGHT (square) ══ */}
//         <section className="op-feature-sec" style={{ background: "#fff" }}>
//           <div className="op-feature-inner reverse">
//             <Slide direction="right" delay={0}>
//               <div className="op-feat-img-wrap">
//                 <div className="op-feat-sq-deco op-sq-a" />
//                 <div className="op-feat-sq-deco op-sq-b" />
//                 <div className="op-feat-square">
//                   <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80" alt="Orthopedic OPD" />
//                 </div>
//                 <div className="op-feat-badge">
//                   <i className="fas fa-bone" style={{ marginRight: 6 }} />
//                   Ortho OPD
//                 </div>
//               </div>
//             </Slide>
//             <Slide direction="left" delay={160}>
//               <div className="op-feat-text">
//                 <span className="op-feat-tag">Orthopedics</span>
//                 <h2>Expert <span>Orthopedic OPD</span> &amp; Joint Care</h2>
//                 <p>
//                   Our Orthopedic OPD brings together leading bone and joint specialists to
//                   diagnose and treat a wide range of musculoskeletal conditions. Whether you
//                   are managing a sports injury, recovering from a fracture, or seeking relief
//                   from chronic joint pain, our experts provide evidence-based solutions.
//                 </p>
//                 <ul className="op-feat-list">
//                   <li><i className="fas fa-check-circle" /> Fracture management &amp; bone health</li>
//                   <li><i className="fas fa-check-circle" /> Knee &amp; hip replacement consultation</li>
//                   <li><i className="fas fa-check-circle" /> Sports injury assessment &amp; rehab</li>
//                   <li><i className="fas fa-check-circle" /> Spine &amp; scoliosis evaluation</li>
//                 </ul>
//                 <a href="#op-consult" className="op-btn op-btn-teal">
//                   <i className="fas fa-arrow-right" /> Book Ortho OPD
//                 </a>
//               </div>
//             </Slide>
//           </div>
//         </section>

//         {/* ══ FEATURE 3 — Image LEFT (circle) · Text RIGHT ══ */}
//         <section className="op-feature-sec" style={{ background: "linear-gradient(135deg,#f0fdfb 0%,#e6faf8 100%)" }}>
//           <div className="op-feature-inner">
//             <Slide direction="left" delay={0}>
//               <div className="op-feat-img-wrap">
//                 <div className="op-feat-blob op-blob-a" />
//                 <div className="op-feat-blob op-blob-b" />
//                 <div className="op-feat-circle">
//                   <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80" alt="Geriatric OPD" />
//                 </div>
//                 <div className="op-feat-badge">
//                   <i className="fas fa-user-clock" style={{ marginRight: 6 }} />
//                   Senior Care
//                 </div>
//               </div>
//             </Slide>
//             <Slide direction="right" delay={160}>
//               <div className="op-feat-text">
//                 <span className="op-feat-tag">Geriatrics</span>
//                 <h2>Dedicated <span>Geriatric OPD</span> for Senior Wellness</h2>
//                 <p>
//                   Our Geriatric OPD is designed to meet the unique healthcare demands of elderly
//                   patients. Our specialists understand the complexity of age-related conditions
//                   and provide personalised, dignified care that preserves independence and
//                   improves quality of life.
//                 </p>
//                 <ul className="op-feat-list">
//                   <li><i className="fas fa-check-circle" /> Comprehensive geriatric assessment</li>
//                   <li><i className="fas fa-check-circle" /> Polypharmacy review &amp; medication management</li>
//                   <li><i className="fas fa-check-circle" /> Falls prevention &amp; mobility programs</li>
//                   <li><i className="fas fa-check-circle" /> Dementia &amp; memory care counselling</li>
//                 </ul>
//                 <a href="#op-consult" className="op-btn op-btn-teal">
//                   <i className="fas fa-arrow-right" /> Book Geriatric OPD
//                 </a>
//               </div>
//             </Slide>
//           </div>
//         </section>

//         {/* ══ FEATURE 4 — Text LEFT · Image RIGHT (square) ══ */}
//         <section className="op-feature-sec" style={{ background: "#fff" }}>
//           <div className="op-feature-inner reverse">
//             <Slide direction="right" delay={0}>
//               <div className="op-feat-img-wrap">
//                 <div className="op-feat-sq-deco op-sq-a" />
//                 <div className="op-feat-sq-deco op-sq-b" />
//                 <div className="op-feat-square">
//                   <img src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=600&q=80" alt="General Medicine OPD" />
//                 </div>
//                 <div className="op-feat-badge">
//                   <i className="fas fa-stethoscope" style={{ marginRight: 6 }} />
//                   General Medicine
//                 </div>
//               </div>
//             </Slide>
//             <Slide direction="left" delay={160}>
//               <div className="op-feat-text">
//                 <span className="op-feat-tag">General Medicine</span>
//                 <h2>Holistic <span>General Medicine</span> OPD</h2>
//                 <p>
//                   Our General Medicine OPD serves as the first point of contact for patients
//                   seeking comprehensive health evaluation and treatment. Our internists handle
//                   a broad spectrum of acute and chronic illnesses, ensuring early detection
//                   and preventive care for all age groups.
//                 </p>
//                 <ul className="op-feat-list">
//                   <li><i className="fas fa-check-circle" /> Routine health check-ups &amp; screenings</li>
//                   <li><i className="fas fa-check-circle" /> Chronic disease management (diabetes, BP)</li>
//                   <li><i className="fas fa-check-circle" /> Fever, infection &amp; acute illness treatment</li>
//                   <li><i className="fas fa-check-circle" /> Pre-operative &amp; preventive assessments</li>
//                 </ul>
//                 <a href="#op-consult" className="op-btn op-btn-teal">
//                   <i className="fas fa-arrow-right" /> Book General OPD
//                 </a>
//               </div>
//             </Slide>
//           </div>
//         </section>

//         {/* ── ADVANTAGES ── */}
//         <section className="op-sec op-adv">
//           <div className="op-wrap">
//             <h2 className="op-title">The Advantages of Our Outpatient Services</h2>
//             <p className="op-sub">We provide a comprehensive, multi-specialty environment for care, ensuring expert diagnostics and treatment for every patient.</p>
//             <div className="op-adv-grid">
//               {ADVANTAGES.map((a, i) => {
//                 const ref = useRef(null);
//                 const vis = useInView(ref);
//                 return (
//                   <div key={i} ref={ref}
//                     className={`op-adv-card${vis ? " op-vis" : ""}`}
//                     style={{ transitionDelay: `${i * 130}ms` }}
//                   >
//                     <div className="op-adv-icon"><i className={a.icon} aria-hidden /></div>
//                     <h3>{a.title}</h3>
//                     <p>{a.desc}</p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ── EMERGENCY STRIP ── */}
//         <section className="op-emergency">
//           <div className="op-emergency-inner">
//             <div className="op-emergency-left">
//               <div className="op-emergency-icon">
//                 <i className="fas fa-ambulance" aria-hidden />
//               </div>
//               <div className="op-emergency-text">
//                 <h3>24/7 Emergency OPD &amp; Critical Care</h3>
//                 <p>Walk-in and emergency consultations available round the clock across all our OPD centres.</p>
//               </div>
//             </div>
//             <button className="op-emergency-btn">
//               <i className="fas fa-phone-alt" /> Call Emergency Now
//             </button>
//           </div>
//         </section>

//         {/* ── TECHNOLOGY IMAGE CARDS ── */}
//         <section className="op-imgcards-sec">
//           <div className="op-wrap">
//             <FU>
//               <h2 className="op-title">Powered by <span>Advanced</span> OPD Technology</h2>
//               <p className="op-sub">Our outpatient facilities integrate cutting-edge diagnostics and digital tools to ensure fast, accurate, and seamless care.</p>
//             </FU>
//             <div className="op-imgcards-grid">
//               {IMGCARDS.map((c, i) => (
//                 <FU key={i} delay={i * 100}>
//                   <div className="op-imgcard">
//                     <img src={c.img} alt={c.title} />
//                     <div className="op-imgcard-overlay">
//                       <i className={c.icon} aria-hidden />
//                       <h3>{c.title}</h3>
//                       <p>{c.desc}</p>
//                     </div>
//                   </div>
//                 </FU>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── YOUR PATH ── */}
//         <section className="op-sec op-path" id="op-path">
//           <div className="op-wrap">
//             <h2 className="op-title">Your Path to Expert Outpatient Care</h2>
//             <p className="op-sub">We have designed a clear and supportive process to ensure a smooth and efficient experience for our patients.</p>
//             <div className="op-path-grid">
//               {PATH_STEPS.map((s, i) => {
//                 const ref = useRef(null);
//                 const vis = useInView(ref);
//                 return (
//                   <div key={i} ref={ref}
//                     className={`op-path-step${vis ? " op-vis" : ""}`}
//                     style={{ transitionDelay: `${i * 130}ms` }}
//                   >
//                     <div className="op-path-img">
//                       <img src={s.img} alt={s.title} />
//                     </div>
//                     <div className="op-path-num">{s.num}</div>
//                     <span className="op-path-icon"><i className={s.icon} aria-hidden /></span>
//                     <h4>{s.title}</h4>
//                     <p>{s.desc}</p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ── TESTIMONIALS ── */}
//         <Testimonials />

//         {/* ── FAQ ── */}
//         <FAQ />

//         {/* ── BOTTOM CTA ── */}
//         <section className="op-cta">
//           <div className="op-wrap">
//             <FU>
//               <h2>Ready for <span>Specialized Care</span> &amp; a Full Recovery?</h2>
//               <p>Our expert medical team is here to provide the compassionate and specialised inpatient and post-surgery care you need. Contact us today to discuss your treatment options.</p>
//               <a href="#op-consult" className="op-btn op-btn-green">
//                 <i className="fas fa-calendar-check" aria-hidden /> Request a Consultation
//               </a>
//             </FU>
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
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

const S = {
  teal: "#00b5c8",
  tealDark: "#0097aa",
  tealLight: "#e6f9fb",
  blue: "#1a3c6e",
  gray: "#666",
  lightGray: "#f4f8fb",
};

/* ── Intersection Observer hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ── Fade-up wrapper ── */
function AnimatedSection({ children, style, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── Slide-in from direction ── */
function SlideIn({ children, from = "left", delay = 0, style }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateX(0)" : `translateX(${from === "left" ? "-64px" : "64px"})`,
      transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── injected CSS ── */
const extraCss = `
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

  @keyframes heroFloat {
    0%,100% { transform: translateY(0px) rotate(-1deg); }
    50%      { transform: translateY(-14px) rotate(1deg); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(28px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes dotPulse {
    0%,100% { transform:scale(1); opacity:1; }
    50%      { transform:scale(1.4); opacity:0.7; }
  }

  .oip-cta-primary {
    background: linear-gradient(135deg,#00b5c8,#0097aa);
    color:#fff; border:none;
    padding:14px 36px; border-radius:10px;
    font-weight:700; font-size:15px;
    cursor:pointer; text-decoration:none;
    display:inline-block;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 6px 22px rgba(0,181,200,0.35);
  }
  .oip-cta-primary:hover {
    transform:translateY(-3px);
    box-shadow: 0 12px 30px rgba(0,181,200,0.5);
  }
  .oip-cta-outline {
    border:2px solid #00b5c8; color:#00b5c8;
    padding:12px 30px; border-radius:8px;
    font-weight:600; font-size:15px;
    text-decoration:none; display:inline-block;
    transition: background 0.25s, color 0.25s, transform 0.2s;
  }
  .oip-cta-outline:hover { background:#00b5c8; color:#fff; transform:translateY(-2px); }

  .oip-service-card {
    background:#fff; border-radius:16px; padding:30px 22px;
    text-align:center; box-shadow:0 4px 24px rgba(0,0,0,0.07);
    transition: transform 0.3s, box-shadow 0.3s;
    border-top:3px solid transparent;
  }
  .oip-service-card:hover {
    transform:translateY(-8px);
    box-shadow:0 18px 44px rgba(0,181,200,0.2);
    border-top-color:#00b5c8;
  }
  .oip-adv-slide {
    display:flex; gap:16px; align-items:flex-start;
    background:#fff; border-radius:14px; padding:20px 22px;
    box-shadow:0 4px 18px rgba(0,0,0,0.06);
    transition:transform 0.25s; cursor:default;
  }
  .oip-adv-slide:hover { transform:translateX(6px); }

  .oip-step-card { transition: transform 0.3s; }
  .oip-step-card:hover { transform:translateY(-6px); }
  .oip-step-img { transition: transform 0.4s; }
  .oip-step-card:hover .oip-step-img { transform:scale(1.08); }

  .oip-img-circle {
    border-radius:50%; overflow:hidden;
    box-shadow: 0 0 0 0 rgba(0,181,200,0.4);
    animation: dotPulse 3.5s ease-in-out infinite;
  }
  .oip-img-square {
    border-radius:20px; overflow:hidden;
    box-shadow:0 20px 60px rgba(0,0,0,0.14);
  }
  .oip-img-blob {
    border-radius:60% 40% 55% 45% / 50% 60% 40% 50%;
    overflow:hidden;
    box-shadow:0 20px 60px rgba(0,181,200,0.22);
  }
  .oip-stat-badge {
    position:absolute; background:#fff; border-radius:14px;
    padding:12px 18px; box-shadow:0 8px 28px rgba(0,0,0,0.12);
    display:flex; align-items:center; gap:10px;
    animation:fadeUp 1s ease forwards;
  }
  .oip-feature-row {
    display:flex; gap:14px; align-items:flex-start; margin-bottom:18px;
  }
  .oip-feature-icon {
    width:38px; height:38px; border-radius:10px;
    background:#e6f9fb; display:flex; align-items:center;
    justify-content:center; flex-shrink:0;
  }
  .oip-faq-btn {
    width:100%; background:none; border:none; padding:20px 0;
    cursor:pointer; display:flex; justify-content:space-between;
    align-items:center; text-align:left;
  }
`;

export const Opd = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      initials: "A.K.",
      name: "A. Kumar",
      role: "Parent of Patient, Cuttack",
      text: "We were so worried about my son's sports injury, but the doctors in your department in Cuttack were amazing. They gave us a clear plan and the recovery has been remarkable. We are so thankful for their expertise.",
    },
    {
      initials: "R.P.",
      name: "R. Panda",
      role: "Spinal Surgery Patient, Puri",
      text: "The care after my spinal surgery was exceptional. The nurses were attentive and compassionate, and the physical therapy sessions were invaluable. I'm now pain-free and regaining my independence.",
    },
    {
      initials: "S.M.",
      name: "S. Mohanty",
      role: "Patient, Bhubaneswar",
      text: "After my knee replacement surgery I was nervous about recovery. The orthopaedic team here provided outstanding post-operative care and rehabilitation. I'm walking freely again thanks to their dedicated support.",
    },
  ];

  const faqs = [
    {
      q: "What conditions do you treat in your orthopaedic department?",
      a: "Our Ortho IPD treats a comprehensive range of bone, joint, and musculoskeletal conditions including fractures, joint replacement (knee, hip, shoulder), sports injuries, spinal disorders (disc herniation, scoliosis, stenosis), ligament and tendon injuries, arthritis, bone infections, and congenital bone deformities. Both surgical and non-surgical treatment options are available.",
    },
    {
      q: "What is the admission process for the department?",
      a: "Admission begins with an outpatient consultation with one of our orthopaedic surgeons. Following assessment and any required diagnostic imaging, a treatment plan is discussed. If surgery or inpatient care is recommended, our team will guide you through the pre-admission process including blood tests, anaesthesia review, and scheduling. Emergency admissions are also handled 24/7.",
    },
    {
      q: "Do you offer rehabilitation services?",
      a: "Yes, comprehensive rehabilitation is a core part of our orthopaedic care. We have dedicated physiotherapists and occupational therapists who begin rehabilitation programmes from the first day post-surgery. Our rehab programmes are tailored to each patient's surgery and recovery goals, covering mobility, strength, pain management, and independent living skills.",
    },
    {
      q: "What type of technology do you use for diagnosis?",
      a: "Our department uses the latest diagnostic imaging including digital X-ray, CT scanning, MRI, and ultrasound for musculoskeletal assessment. We also use arthroscopic technology for minimally invasive diagnostic procedures. Bone density scanning (DEXA) is available for osteoporosis assessment. All imaging is reviewed by specialist radiologists working alongside our orthopaedic team.",
    },
  ];

  return (
    <>
      <CustomCursor />
      <style>{subpagesHomeAlignCss}</style>
      <style>{extraCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="oip-page lt-home-type">

          {/* ══════════════════════════════════════════
              HERO
          ══════════════════════════════════════════ */}
          <section style={{
            position:"relative", overflow:"hidden",
            background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 45%,#006e80 100%)",
            padding:"100px 0 80px",
          }}>
            <div style={{ position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-80,left:-40,width:280,height:280,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>

                {/* LEFT — text */}
                <div style={{ animation:"fadeUp 0.9s ease both" }}>
                  <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 16px",marginBottom:20 }}>
                    <i className="fas fa-bone" style={{ color:S.teal,fontSize:13 }} />
                    <span style={{ color:S.teal,fontWeight:600,fontSize:13,letterSpacing:"0.05em" }}>Ortho IPD</span>
                  </div>
                  <h1 style={{ color:"#fff",fontSize:"clamp(28px,4vw,52px)",fontWeight:800,lineHeight:1.18,marginBottom:18 }}>
                    Advanced{" "}
                    <span style={{
                      background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",
                      WebkitBackgroundClip:"text",
                      WebkitTextFillColor:"transparent",
                      backgroundClip:"text",
                    }}>
                      Orthopedic Care,
                    </span>
                    <br />In a Healing Environment
                  </h1>
                  <p style={{ color:"rgba(255,255,255,0.75)",maxWidth:520,marginBottom:36,lineHeight:1.8,fontSize:16 }}>
                    Our dedicated indoor patient department provides specialized diagnostics, advanced surgical care, and expert rehabilitation for a full spectrum of orthopaedic conditions.
                  </p>
                  <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
                    <a href="#" className="oip-cta-primary">
                      <i className="fas fa-file-medical" style={{ marginRight:8 }} />Request Admission Information
                    </a>
                    <a href="#" className="oip-cta-outline" style={{ color:"rgba(255,255,255,0.9)",borderColor:"rgba(255,255,255,0.35)" }}>
                      <i className="fas fa-info-circle" style={{ marginRight:8 }} />Learn More
                    </a>
                  </div>

                  {/* mini stats */}
                  <div style={{ display:"flex",gap:28,marginTop:44,flexWrap:"wrap" }}>
                    {[
                      { icon:"fa-user-doctor", val:"40+",  label:"Ortho Surgeons" },
                      { icon:"fa-clock",       val:"24/7", label:"Surgical Monitoring" },
                      { icon:"fa-person-walking", val:"8000+", label:"Surgeries Done" },
                    ].map((s,i) => (
                      <div key={i} style={{ textAlign:"center",animation:`fadeUp 0.9s ease ${0.2+i*0.15}s both` }}>
                        <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:20,marginBottom:6,display:"block" }} />
                        <div style={{ color:"#fff",fontWeight:800,fontSize:20 }}>{s.val}</div>
                        <div style={{ color:"rgba(255,255,255,0.55)",fontSize:12 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT — circle image */}
                <div style={{ display:"flex",justifyContent:"center",position:"relative" }}>
                  <div style={{ width:420,height:420,position:"relative",animation:"heroFloat 5s ease-in-out infinite" }}>
                    <div style={{ position:"absolute",inset:-16,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.3)",animation:"rotateSlow 22s linear infinite" }} />
                    <div className="oip-img-circle" style={{ width:"100%",height:"100%",border:"4px solid rgba(0,181,200,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                        alt="Orthopaedic care department"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div className="oip-stat-badge" style={{ bottom:28,left:-28 }}>
                      <i className="fas fa-shield-heart" style={{ color:S.teal,fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Expert Surgeons</div>
                        <div style={{ fontSize:11,color:S.gray }}>Board-Certified Team</div>
                      </div>
                    </div>
                    <div className="oip-stat-badge" style={{ top:28,right:-28 }}>
                      <i className="fas fa-award" style={{ color:"#f59e0b",fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>NABH Accredited</div>
                        <div style={{ fontSize:11,color:S.gray }}>Certified Department</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 2 — Advanced Diagnostics
              LEFT image · RIGHT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT image — square */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="oip-img-square" style={{ width:"100%",maxWidth:460,aspectRatio:"4/3" }}>
                      <img
                        src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&q=80"
                        alt="Advanced orthopaedic diagnostics"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",bottom:-20,left:-20,width:110,height:110,borderRadius:16,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14,zIndex:0 }} />
                    <div style={{ position:"absolute",top:-16,right:-16,width:76,height:76,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2 }}>
                      <i className="fas fa-x-ray" style={{ color:S.teal,fontSize:26 }} />
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT text */}
                <SlideIn from="right" delay={0.1}>
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-stethoscope" style={{ marginRight:6 }} />Surgical Excellence
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16,lineHeight:1.25 }}>
                      Advanced Diagnostics and Expert Surgical Care
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:28,fontSize:15 }}>
                      Our orthopaedic department is equipped with state-of-the-art facilities and staffed by a highly experienced team of surgeons and medical professionals, dedicated to treating a broad spectrum of bone and joint conditions.
                    </p>
                    {[
                      { icon:"fa-user-doctor",    label:"Specialised Surgical Team",       desc:"Our team includes board-certified orthopaedic surgeons and highly trained nurses." },
                      { icon:"fa-microscope",     label:"Advanced Diagnostics",            desc:"We utilise modern imaging and diagnostic tools to ensure accurate assessments." },
                      { icon:"fa-person-walking", label:"Comprehensive Rehabilitation",    desc:"We provide expert post-operative physical therapy for a successful recovery." },
                    ].map((f,i) => (
                      <div key={i} className="oip-feature-row">
                        <div className="oip-feature-icon">
                          <i className={`fas ${f.icon}`} style={{ color:S.teal,fontSize:15 }} />
                        </div>
                        <div>
                          <strong style={{ color:S.blue,display:"block",marginBottom:3 }}>{f.label}</strong>
                          <span style={{ color:S.gray,fontSize:14 }}>{f.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </SlideIn>
              </div>

              {/* 4-service cards */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:22,marginTop:64 }}>
                {[
                  { icon:"fa-joint",           title:"Joint Replacement Surgery",  desc:"Specialised procedures for knee, hip, and shoulder joint replacement.",         grad:"linear-gradient(135deg,#e6f9fb,#b8f0f7)" },
                  { icon:"fa-bone",            title:"Fracture Management",        desc:"Expert care for all types of fractures, from diagnosis to complete healing.",   grad:"linear-gradient(135deg,#fff3e0,#ffe0b2)" },
                  { icon:"fa-person-running",  title:"Sports Injury Treatment",    desc:"Specialised care for athletes, including ligament and tendon repairs.",         grad:"linear-gradient(135deg,#f3e5f5,#e1bee7)" },
                  { icon:"fa-spine",           title:"Spinal Disorder Care",       desc:"Advanced diagnostics and treatment for back pain, disc issues, and spinal conditions.", grad:"linear-gradient(135deg,#e8f5e9,#c8e6c9)" },
                ].map((s,i) => (
                  <AnimatedSection key={i} delay={i*0.1}>
                    <div className="oip-service-card">
                      <div style={{ width:60,height:60,borderRadius:"50%",background:s.grad,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
                        <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:22 }} />
                      </div>
                      <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8 }}>{s.title}</h4>
                      <p style={{ color:S.gray,fontSize:13,lineHeight:1.6 }}>{s.desc}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 3 — Advantages
              RIGHT image · LEFT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fbfd 0%,${S.lightGray} 100%)` }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT text */}
                <SlideIn from="left">
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-star" style={{ marginRight:6 }} />Our Advantages
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16 }}>
                      The Advantages of Our Orthopedic Department
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:34,fontSize:15 }}>
                      We provide a comprehensive, dedicated environment for orthopaedic care, ensuring the best possible outcomes for our patients.
                    </p>
                    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                      {[
                        { icon:"fa-clock",        title:"24/7 Expert Surgical Monitoring",  desc:"Our in-house team of orthopaedic surgeons and specialised nurses provides continuous post-operative monitoring and immediate response to any changes in a patient's condition." },
                        { icon:"fa-people-group", title:"Collaborative Specialist Care",    desc:"Patients benefit from a multidisciplinary team, including surgeons, physiotherapists, and nurses that all work together on a single, comprehensive treatment plan." },
                        { icon:"fa-heart-circle-check", title:"Rapid Rehabilitation & Recovery", desc:"Our in-house physical therapy programmes are designed for a swift recovery, helping patients regain strength and mobility quickly and safely." },
                      ].map((b,i) => (
                        <div key={i} className="oip-adv-slide">
                          <div style={{ width:48,height:48,borderRadius:12,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                            <i className={`fas ${b.icon}`} style={{ color:"#fff",fontSize:18 }} />
                          </div>
                          <div>
                            <h4 style={{ color:S.blue,fontWeight:700,fontSize:15,marginBottom:4 }}>{b.title}</h4>
                            <p style={{ color:S.gray,fontSize:13,lineHeight:1.7,margin:0 }}>{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT image — blob */}
                <SlideIn from="right" delay={0.1}>
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="oip-img-blob" style={{ width:440,height:440 }}>
                      <img
                        src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"
                        alt="Collaborative orthopaedic care"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",bottom:10,right:0,width:100,height:100,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.12 }} />
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 4 — 4-Step Path (with images)
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <AnimatedSection>
                <div style={{ textAlign:"center",marginBottom:60 }}>
                  <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                    <i className="fas fa-route" style={{ marginRight:6 }} />Patient Journey
                  </div>
                  <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
                    Your Path to Quality Orthopedic Care
                  </h2>
                  <p style={{ color:S.gray,maxWidth:480,margin:"0 auto",lineHeight:1.8 }}>
                    We've designed a clear and supportive process to ensure a smooth transition for patients and their families.
                  </p>
                </div>
              </AnimatedSection>

              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative" }}>
                <div style={{ position:"absolute",top:80,left:"12%",right:"12%",height:3,background:`linear-gradient(to right,${S.teal},${S.tealDark})`,opacity:0.2,borderRadius:2,zIndex:0 }} />
                {[
                  { icon:"fa-phone-volume",       title:"Initial Consultation",     desc:"A comprehensive discussion to understand the patient's condition, medical history, and specific needs.",                                   img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80", bg:"#e6f9fb" },
                  { icon:"fa-clipboard-list",     title:"Admission & Evaluation",   desc:"Our team reviews medical records and performs a thorough evaluation to create a personalised treatment plan.",                            img:"https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=400&q=80", bg:"#fff3e0" },
                  { icon:"fa-scalpel",            title:"Dedicated Treatment",      desc:"The patient is admitted to our operations department, where they receive continuous care, manage, and monitoring.",                       img:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80", bg:"#f3e5f5" },
                  { icon:"fa-person-walking-with-cane", title:"Recovery & Rehabilitation", desc:"We work closely with the patient and provide expert physical therapy to ensure a smooth and full recovery.",                      img:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80", bg:"#e8f5e9" },
                ].map((s,i) => (
                  <AnimatedSection key={i} delay={i*0.12}>
                    <div className="oip-step-card" style={{ background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,0.08)",position:"relative",zIndex:1 }}>
                      <div style={{ width:"100%",height:140,overflow:"hidden",position:"relative" }}>
                        <img
                          className="oip-step-img"
                          src={s.img}
                          alt={s.title}
                          style={{ width:"100%",height:"100%",objectFit:"cover" }}
                          onError={(e)=>{ e.target.style.display="none"; }}
                        />
                        <div style={{ position:"absolute",top:10,left:10,width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,color:"#fff",fontSize:13,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center" }}>
                          {i+1}
                        </div>
                      </div>
                      <div style={{ padding:"22px 18px 26px",background:s.bg }}>
                        <div style={{ width:48,height:48,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",margin:"-36px auto 14px",boxShadow:"0 4px 16px rgba(0,181,200,0.2)" }}>
                          <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:18 }} />
                        </div>
                        <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8,textAlign:"center" }}>{s.title}</h4>
                        <p style={{ color:S.gray,fontSize:13,lineHeight:1.6,margin:0,textAlign:"center" }}>{s.desc}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 5 — Testimonials
              LEFT image · RIGHT slider
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 60%,#006e80 100%)",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(0,181,200,0.1)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-60,width:260,height:260,borderRadius:"50%",background:"rgba(0,181,200,0.07)",pointerEvents:"none" }} />

            <div className="container" style={{ position:"relative",zIndex:1 }}>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT — circle image */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="oip-img-circle" style={{ width:400,height:400,border:"4px solid rgba(0,181,200,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1530026405186-ed1f139313f4?w=600&q=80"
                        alt="Orthopaedic patient recovery"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",inset:-12,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.25)",animation:"rotateSlow 28s linear infinite reverse" }} />
                  </div>
                </SlideIn>

                {/* RIGHT — testimonials */}
                <SlideIn from="right" delay={0.1}>
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-quote-left" style={{ marginRight:6 }} />Patient Stories
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:"#fff",marginBottom:14 }}>
                      Stories of Successful Recovery
                    </h2>
                    <p style={{ color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:34 }}>
                      Hear from patients and families who have found compassionate and expert orthopaedic care in our dedicated department.
                    </p>

                    <div style={{ background:"rgba(255,255,255,0.08)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:"28px 28px 24px" }}>
                      <i className="fas fa-quote-left" style={{ color:S.teal,fontSize:24,marginBottom:14,display:"block" }} />
                      <p style={{ color:"rgba(255,255,255,0.88)",fontSize:15,lineHeight:1.9,marginBottom:24 }}>
                        {testimonials[active].text}
                      </p>
                      <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                        <div style={{ width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"#fff",fontSize:13 }}>
                          {testimonials[active].initials}
                        </div>
                        <div>
                          <div style={{ fontWeight:700,color:"#fff",fontSize:14 }}>{testimonials[active].name}</div>
                          <div style={{ color:S.teal,fontSize:12 }}>{testimonials[active].role}</div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display:"flex",alignItems:"center",gap:20,marginTop:22 }}>
                      <div style={{ display:"flex",gap:8 }}>
                        {testimonials.map((_,i) => (
                          <button key={i} onClick={()=>setActive(i)}
                            style={{ width:10,height:10,borderRadius:"50%",border:"none",background:i===active?S.teal:"rgba(255,255,255,0.3)",cursor:"pointer",padding:0,animation:i===active?"dotPulse 1.5s infinite":"none" }}
                          />
                        ))}
                      </div>
                      <div style={{ display:"flex",gap:10,marginLeft:"auto" }}>
                        {[-1,1].map((dir,i) => (
                          <button key={i}
                            onClick={()=>setActive(p=>(p+dir+testimonials.length)%testimonials.length)}
                            style={{ width:40,height:40,borderRadius:"50%",background:dir===1?`linear-gradient(135deg,${S.teal},${S.tealDark})`:"rgba(255,255,255,0.1)",border:dir===1?"none":"1px solid rgba(255,255,255,0.2)",color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}
                          >
                            <i className={`fas fa-chevron-${dir===-1?"left":"right"}`} style={{ fontSize:12 }} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 6 — FAQ
              RIGHT image · LEFT FAQ
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"start" }}>

                {/* LEFT — FAQ */}
                <SlideIn from="left">
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-circle-question" style={{ marginRight:6 }} />FAQs
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
                      Your Questions, Answered
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.8,marginBottom:36,fontSize:15 }}>
                      We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our department.
                    </p>
                    <div>
                      {faqs.map((f,i) => (
                        <div key={i} style={{ borderBottom:"1px solid #e8eef3" }}>
                          <button className="oip-faq-btn" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                            <span style={{ fontWeight:600,color:openFaq===i?S.teal:S.blue,fontSize:15,transition:"color 0.2s" }}>{f.q}</span>
                            <span style={{ width:28,height:28,borderRadius:"50%",background:openFaq===i?S.teal:S.tealLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginLeft:16,transition:"background 0.2s" }}>
                              <i className={`fas fa-chevron-${openFaq===i?"up":"down"}`} style={{ color:openFaq===i?"#fff":S.teal,fontSize:11 }} />
                            </span>
                          </button>
                          {openFaq===i && (
                            <div style={{ paddingBottom:20,color:S.gray,lineHeight:1.8,fontSize:14,animation:"fadeUp 0.3s ease" }}>
                              {f.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT image — square */}
                <SlideIn from="right" delay={0.1}>
                  <div style={{ position:"relative",display:"flex",justifyContent:"center",alignItems:"center" }}>
                    <div className="oip-img-square" style={{ width:"100%",maxWidth:440,aspectRatio:"3/4" }}>
                      <img
                        src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80"
                        alt="Orthopaedic FAQ"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",top:-16,left:-16,width:88,height:88,borderRadius:20,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14 }} />
                    <div style={{ position:"absolute",bottom:-16,right:-16,width:68,height:68,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
                      <i className="fas fa-headset" style={{ color:S.teal,fontSize:24 }} />
                    </div>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 7 — CTA
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 50%,#006e80 100%)",textAlign:"center",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-40,width:240,height:240,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

            <div className="container" style={{ position:"relative",zIndex:1 }}>
              <AnimatedSection>
                <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 18px",marginBottom:22 }}>
                  <i className="fas fa-hospital" style={{ color:S.teal,fontSize:13 }} />
                  <span style={{ color:S.teal,fontWeight:600,fontSize:13 }}>Take the Next Step</span>
                </div>
                <h2 style={{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,color:"#fff",marginBottom:14,lineHeight:1.2 }}>
                  Ready to Take the Next Step Towards
                  <br />
                  <span style={{ background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
                    Mobility and Health?
                  </span>
                </h2>
                <p style={{ color:"rgba(255,255,255,0.65)",maxWidth:520,margin:"0 auto 40px",lineHeight:1.8,fontSize:16 }}>
                  Our expert orthopaedic team is here to provide the compassionate and advanced care you need. Contact us today to discuss your treatment options or to book a consultation.
                </p>
                <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap" }}>
                  <a href="#" className="oip-cta-primary" style={{ fontSize:16,padding:"15px 42px" }}>
                    <i className="fas fa-file-medical" style={{ marginRight:10 }} />Request Admission Information
                  </a>
                  <a href="tel:+918080000000"
                    style={{ display:"inline-block",border:"2px solid rgba(255,255,255,0.4)",color:"#fff",padding:"15px 42px",borderRadius:10,fontWeight:700,fontSize:16,textDecoration:"none",transition:"background 0.25s,transform 0.2s" }}
                    onMouseEnter={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.12)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                    onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.transform="translateY(0)"; }}
                  >
                    <i className="fas fa-phone" style={{ marginRight:10 }} />Call Us Now
                  </a>
                </div>
              </AnimatedSection>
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