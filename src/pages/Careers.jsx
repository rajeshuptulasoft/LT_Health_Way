// import React, { useEffect, useRef, useState } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* ─────────────────────────────────────────────────────────────
//    GLOBAL STYLES
// ───────────────────────────────────────────────────────────── */
// export const CareersStyles = () => (
//   <style>{`
//     @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

//     :root {
//       --teal:        #2bbfbf;
//       --teal2:       #1a9e9e;
//       --teal-light:  #e8f9f9;
//       --green:       #6dc04b;
//       --green2:      #55a337;
//       --dark:        #1a2e35;
//       --text:        #4a5568;
//       --light:       #f7fbfb;
//       --white:       #ffffff;
//       --border:      #e2ecec;
//       --shadow:      0 4px 24px rgba(43,191,191,.13);
//       --radius:      14px;
//     }

//     @keyframes cr-fadeUp {
//       from { opacity:0; transform:translateY(28px); }
//       to   { opacity:1; transform:translateY(0); }
//     }
//     @keyframes cr-float {
//       0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)}
//     }
//     @keyframes cr-pulse {
//       0%  {box-shadow:0 0 0 0 rgba(43,191,191,.45)}
//       70% {box-shadow:0 0 0 14px rgba(43,191,191,0)}
//       100%{box-shadow:0 0 0 0 rgba(43,191,191,0)}
//     }
//     @keyframes cr-slideIn {
//       from{opacity:0;transform:translateX(-18px)} to{opacity:1;transform:translateX(0)}
//     }
//     @keyframes cr-blob {
//       0%,100%{border-radius:60% 40% 50% 60%/60% 50% 60% 40%}
//       33%    {border-radius:50% 60% 40% 50%/40% 60% 50% 60%}
//       66%    {border-radius:40% 50% 60% 40%/50% 40% 60% 50%}
//     }

//     .cr-reveal { opacity:0; transform:translateY(26px); transition:opacity .6s ease,transform .6s ease; }
//     .cr-visible { opacity:1 !important; transform:translateY(0) !important; }

//     /* ── hero ── */
//     .cr-hero {
//       background:linear-gradient(140deg,#e8f9f9 0%,#cef3f3 55%,#b8ebeb 100%);
//       min-height:460px; overflow:hidden; position:relative;
//     }
//     .cr-hero::before {
//       content:''; position:absolute; right:-60px; bottom:-60px;
//       width:340px; height:340px; border-radius:50%;
//       background:rgba(43,191,191,.08); pointer-events:none;
//     }
//     .cr-hero-inner {
//       max-width:1180px; margin:0 auto; padding:70px 28px;
//       display:flex; align-items:center; gap:48px;
//     }
//     .cr-hero-copy { flex:1; animation:cr-fadeUp .7s ease both; }
//     .cr-hero-copy h1 {
//       font-family:'Poppins',sans-serif;
//       font-size:clamp(28px,4vw,48px); font-weight:800;
//       line-height:1.12; color:var(--dark); margin-bottom:16px;
//     }
//     .cr-hero-copy h1 em { color:var(--teal); font-style:normal; }
//     .cr-hero-copy p { font-size:15.5px; color:var(--text); line-height:1.75; max-width:440px; margin-bottom:28px; }
//     .cr-hero-img {
//       flex:0 0 400px;
//       animation:cr-float 4.5s ease-in-out infinite, cr-fadeUp .9s ease both .15s;
//     }
//     .cr-hero-img img {
//       width:100%; border-radius:20px 20px 20px 60px;
//       object-fit:cover; height:320px;
//       box-shadow:0 20px 48px rgba(43,191,191,.18);
//     }

//     /* ── buttons ── */
//     .cr-btn {
//       display:inline-flex; align-items:center; gap:8px;
//       background:var(--green); color:#fff; border:none;
//       padding:13px 28px; border-radius:50px;
//       font-family:'Poppins',sans-serif; font-weight:600; font-size:14px;
//       cursor:pointer; text-decoration:none;
//       transition:background .25s,transform .2s,box-shadow .25s;
//     }
//     .cr-btn:hover { background:var(--green2); transform:translateY(-2px); box-shadow:0 8px 24px rgba(109,192,75,.32); }
//     .cr-btn-teal { background:var(--teal); }
//     .cr-btn-teal:hover { background:var(--teal2); box-shadow:0 8px 24px rgba(43,191,191,.32); }

//     /* ── section commons ── */
//     .cr-sec { padding:80px 28px; }
//     .cr-sec-inner { max-width:1180px; margin:0 auto; }
//     .cr-sec-head { text-align:center; margin-bottom:52px; }
//     .cr-sec-head h2 {
//       font-family:'Poppins',sans-serif;
//       font-size:clamp(22px,2.8vw,34px); font-weight:700; color:var(--dark); margin-bottom:10px;
//     }
//     .cr-sec-head p { color:var(--text); font-size:15px; max-width:500px; margin:0 auto; line-height:1.7; }

//     /* ── mission cards ── */
//     .cr-mission-grid {
//       display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:26px;
//     }
//     .cr-mcard {
//       background:var(--white); border:1.5px solid var(--border);
//       border-radius:var(--radius); padding:30px 24px 26px;
//       transition:box-shadow .3s,transform .3s,border-color .3s;
//     }
//     .cr-mcard:hover { box-shadow:var(--shadow); transform:translateY(-5px); border-color:var(--teal); }
//     .cr-mcard-icon {
//       width:50px; height:50px; border-radius:12px; background:var(--teal-light);
//       display:flex; align-items:center; justify-content:center; margin-bottom:16px;
//       transition:background .3s;
//     }
//     .cr-mcard:hover .cr-mcard-icon { background:var(--teal); }
//     .cr-mcard:hover .cr-mcard-icon svg { stroke:#fff !important; }
//     .cr-mcard h3 { font-family:'Poppins',sans-serif; font-size:15px; font-weight:700; margin-bottom:8px; color:var(--dark); }
//     .cr-mcard p  { font-size:13.5px; color:var(--text); line-height:1.65; }

//     /* ── timeline ── */
//     .cr-timeline-wrap {
//       max-width:800px; margin:0 auto; position:relative;
//       padding:0 0 8px;
//     }
//     /* the continuous vertical teal line */
//     .cr-timeline-line {
//       position:absolute;
//       left:50%; top:0; bottom:0;
//       width:2px;
//       background:var(--teal);
//       transform:translateX(-50%);
//       z-index:0;
//     }

//     /* one row = left-card + center-dot + right-card (one side is always empty) */
//     .cr-step {
//       display:grid;
//       grid-template-columns:1fr 56px 1fr;
//       align-items:flex-start;
//       position:relative;
//       margin-bottom:40px;
//       z-index:1;
//     }
//     .cr-step:last-child { margin-bottom:0; }

//     /* the circular dot on the line */
//     .cr-step-dot {
//       width:36px; height:36px; border-radius:50%;
//       background:var(--teal); color:#fff;
//       font-family:'Poppins',sans-serif; font-weight:700; font-size:11px;
//       display:flex; align-items:center; justify-content:center;
//       margin:0 auto;
//       position:relative; z-index:2;
//       box-shadow:0 0 0 5px var(--teal-light), 0 0 0 7px rgba(43,191,191,.18);
//       animation:cr-pulse 2.8s ease-in-out infinite;
//       flex-shrink:0;
//     }

//     /* white card — no coloured border, exactly like the image */
//     .cr-step-card {
//       background:var(--white);
//       border-radius:12px;
//       padding:20px 20px 20px 18px;
//       box-shadow:0 2px 18px rgba(0,0,0,.07);
//       border:1px solid #eaf2f2;
//       transition:box-shadow .3s, transform .3s;
//       position:relative;
//     }
//     .cr-step-card:hover {
//       box-shadow:0 6px 28px rgba(43,191,191,.15);
//       transform:translateY(-3px);
//     }

//     /* small coloured icon badge top-left inside card */
//     .cr-step-icon {
//       width:32px; height:32px; border-radius:8px;
//       background:var(--teal-light);
//       display:flex; align-items:center; justify-content:center;
//       margin-bottom:10px;
//     }
//     .cr-step-icon svg { width:16px; height:16px; }

//     .cr-step-label {
//       font-size:10.5px; font-weight:700; text-transform:uppercase;
//       letter-spacing:.07em; color:var(--teal); margin-bottom:4px;
//     }
//     .cr-step-card h3 {
//       font-family:'Poppins',sans-serif;
//       font-size:15px; font-weight:700; margin-bottom:6px; color:var(--dark);
//     }
//     .cr-step-card p { font-size:13px; color:var(--text); line-height:1.65; }

//     /* empty cell on the opposite side */
//     .cr-step-empty { /* just occupies grid column */ }

//     /* card sits on LEFT  → col 1, dot col 2, empty col 3 */
//     .cr-step-card-left  { grid-column:1; margin-right:16px; }
//     .cr-step-dot-col    { grid-column:2; display:flex; align-items:flex-start; padding-top:14px; }
//     .cr-step-empty-right{ grid-column:3; }

//     /* card sits on RIGHT → empty col 1, dot col 2, card col 3 */
//     .cr-step-empty-left { grid-column:1; }
//     .cr-step-card-right { grid-column:3; margin-left:16px; }

//     /* responsive */
//     @media(max-width:640px){
//       .cr-timeline-line { left:18px; }
//       .cr-step { grid-template-columns:36px 1fr; grid-template-rows:auto; }
//       .cr-step-dot-col    { grid-column:1; grid-row:1; padding-top:12px; }
//       .cr-step-card-left,
//       .cr-step-card-right { grid-column:2; grid-row:1; margin:0 0 0 12px; }
//       .cr-step-empty-left,
//       .cr-step-empty-right{ display:none; }
//     }

//     /* ── testimonials slider ── */
//     .cr-testi-wrap { position:relative; }
//     .cr-testi-slider { overflow:hidden; }
//     .cr-testi-track {
//       display:flex; transition:transform .45s cubic-bezier(.4,0,.2,1);
//     }
//     .cr-testi-slide { flex:0 0 50%; padding:0 14px; box-sizing:border-box; }
//     .cr-testi-card {
//       border:1.5px solid var(--border); border-radius:var(--radius);
//       padding:32px 26px; background:var(--white); position:relative;
//       transition:box-shadow .3s,transform .3s;
//     }
//     .cr-testi-card:hover { box-shadow:var(--shadow); transform:translateY(-3px); }
//     .cr-quote { position:absolute; top:14px; left:20px; font-size:60px; line-height:1; font-family:'Georgia',serif; color:var(--teal); opacity:.14; }
//     .cr-testi-card > p { font-size:14px; color:var(--text); line-height:1.78; margin-bottom:20px; }
//     .cr-testi-author { display:flex; align-items:center; gap:12px; }
//     .cr-avatar { width:46px; height:46px; border-radius:50%; object-fit:cover; border:2.5px solid var(--teal); }
//     .cr-author-name { font-weight:700; font-size:14px; color:var(--dark); }
//     .cr-author-role { font-size:12px; color:var(--teal); }
//     .cr-slider-btn {
//       position:absolute; top:50%; transform:translateY(-50%);
//       width:40px; height:40px; border-radius:50%; border:2px solid var(--border);
//       background:var(--white); cursor:pointer; display:flex; align-items:center; justify-content:center;
//       font-size:18px; color:var(--dark); transition:border-color .2s,background .2s,color .2s;
//       z-index:2;
//     }
//     .cr-slider-btn:hover { border-color:var(--teal); background:var(--teal); color:#fff; }
//     .cr-slider-prev { left:-22px; }
//     .cr-slider-next { right:-22px; }
//     .cr-slider-dots { display:flex; justify-content:center; gap:8px; margin-top:20px; }
//     .cr-dot {
//       width:8px; height:8px; border-radius:50%; background:var(--border);
//       cursor:pointer; transition:background .2s,transform .2s;
//     }
//     .cr-dot.active { background:var(--teal); transform:scale(1.3); }

//     /* ── FAQ ── */
//     .cr-faq-list { max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:10px; }
//     .cr-faq-item {
//       background:var(--green); border-radius:8px; overflow:hidden;
//       transition:background .25s;
//     }
//     .cr-faq-item.open { background:var(--green2); }
//     .cr-faq-q {
//       display:flex; justify-content:space-between; align-items:center;
//       padding:17px 22px; cursor:pointer;
//       font-weight:700; font-size:13px; color:#fff;
//       text-transform:uppercase; letter-spacing:.04em; user-select:none;
//     }
//     .cr-faq-icon {
//       width:26px; height:26px; border-radius:50%;
//       background:rgba(255,255,255,.25);
//       display:flex; align-items:center; justify-content:center;
//       font-size:16px; color:#fff; flex-shrink:0;
//       transition:transform .3s;
//     }
//     .cr-faq-item.open .cr-faq-icon { transform:rotate(45deg); }
//     .cr-faq-body {
//       max-height:0; overflow:hidden;
//       transition:max-height .4s ease,padding .3s;
//       font-size:14px; color:rgba(255,255,255,.9); line-height:1.7; padding:0 22px;
//     }
//     .cr-faq-item.open .cr-faq-body { max-height:160px; padding-bottom:18px; }

//     /* ── apply form ── */
//     .cr-apply-wrap {
//       display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:center;
//     }
//     .cr-apply-left h2 {
//       font-family:'Poppins',sans-serif;
//       font-size:clamp(24px,3vw,38px); font-weight:800; color:var(--dark); margin-bottom:12px;
//     }
//     .cr-apply-left h2 em { color:var(--teal); font-style:normal; }
//     .cr-apply-left p { font-size:15px; color:var(--text); line-height:1.7; }
//     .cr-blob-decor {
//       width:140px; height:140px; margin-top:32px;
//       background:linear-gradient(135deg,var(--teal-light) 0%,var(--teal) 100%);
//       animation:cr-blob 6s ease-in-out infinite;
//       opacity:.55;
//     }
//     .cr-apply-right {
//       background:var(--white); border-radius:var(--radius);
//       padding:32px 28px; box-shadow:0 4px 28px rgba(43,191,191,.10);
//       border:1.5px solid var(--border);
//     }
//     .cr-apply-right h3 {
//       font-family:'Poppins',sans-serif; font-size:20px; font-weight:700;
//       color:var(--dark); margin-bottom:6px;
//     }
//     .cr-apply-right > p { font-size:13.5px; color:var(--text); margin-bottom:22px; }
//     .cr-form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
//     .cr-field label {
//       display:block; font-size:12px; font-weight:700; color:var(--dark);
//       text-transform:uppercase; letter-spacing:.04em; margin-bottom:5px;
//     }
//     .cr-field label span { color:var(--green); }
//     .cr-field input, .cr-field select, .cr-field textarea {
//       width:100%; padding:11px 14px; border:1.5px solid var(--border);
//       border-radius:8px; font-family:'Nunito',sans-serif; font-size:14px;
//       color:var(--dark); outline:none; background:var(--light);
//       transition:border-color .25s,box-shadow .25s;
//     }
//     .cr-field input:focus, .cr-field select:focus, .cr-field textarea:focus {
//       border-color:var(--teal); box-shadow:0 0 0 3px rgba(43,191,191,.12); background:#fff;
//     }
//     .cr-field textarea { resize:vertical; min-height:80px; }
//     .cr-upload-area {
//       border:2px dashed var(--border); border-radius:8px;
//       padding:18px; text-align:center; cursor:pointer;
//       transition:border-color .25s,background .25s; background:var(--light);
//     }
//     .cr-upload-area:hover { border-color:var(--teal); background:var(--teal-light); }
//     .cr-upload-icon { font-size:22px; margin-bottom:5px; color:var(--teal); }
//     .cr-upload-area p { font-size:12.5px; color:var(--text); }
//     .cr-upload-area span { color:var(--teal); font-weight:700; }
//     .cr-calendar {
//       border:1.5px solid var(--border); border-radius:8px;
//       overflow:hidden; margin-bottom:14px;
//     }
//     .cr-cal-header {
//       background:var(--green); color:#fff; padding:10px 14px;
//       display:flex; justify-content:space-between; align-items:center;
//       font-weight:700; font-size:13px;
//     }
//     .cr-cal-grid {
//       display:grid; grid-template-columns:repeat(7,1fr);
//       gap:1px; background:var(--border); font-size:12px;
//     }
//     .cr-cal-cell {
//       background:var(--white); text-align:center; padding:6px 0;
//       cursor:pointer; transition:background .2s,color .2s;
//     }
//     .cr-cal-cell:hover { background:var(--teal-light); }
//     .cr-cal-cell.active { background:var(--green); color:#fff; font-weight:700; }
//     .cr-cal-cell.head { background:var(--light); font-weight:700; color:var(--text); font-size:11px; }
//     .cr-submit { width:100%; margin-top:16px; justify-content:center; font-size:15px; padding:14px; }

//     /* ── responsive ── */
//     @media(max-width:820px){
//       .cr-hero-inner { flex-direction:column; text-align:center; }
//       .cr-hero-img { display:none; }
//       .cr-timeline-line { left:20px; }
//       .cr-step,.cr-step.cr-right { flex-direction:column; padding-left:52px; }
//       .cr-step-dot { left:20px; }
//       .cr-step-spacer { display:none; }
//       .cr-step-card,.cr-right .cr-step-card { flex:1; border-right:none; border-left:4px solid var(--teal); }
//       .cr-testi-slide { flex:0 0 100%; }
//       .cr-apply-wrap { grid-template-columns:1fr; }
//       .cr-blob-decor { display:none; }
//       .cr-form-row { grid-template-columns:1fr; }
//     }
//   `}</style>
// );

// /* ─────────────────────────────────────────────────────────────
//    REVEAL HOOK
// ───────────────────────────────────────────────────────────── */
// function useReveal(delay = 0) {
//   const ref = useRef(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     el.style.transitionDelay = `${delay}s`;
//     const obs = new IntersectionObserver(
//       ([e]) => { if (e.isIntersecting) { el.classList.add("cr-visible"); obs.disconnect(); } },
//       { threshold: 0.1 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [delay]);
//   return ref;
// }

// /* ─────────────────────────────────────────────────────────────
//    FAQ ITEM
// ───────────────────────────────────────────────────────────── */
// function FaqItem({ q, a, delay }) {
//   const [open, setOpen] = useState(false);
//   const ref = useReveal(delay);
//   return (
//     <div ref={ref} className={`cr-faq-item cr-reveal${open ? " open" : ""}`}>
//       <div className="cr-faq-q" onClick={() => setOpen(p => !p)}>
//         {q}
//         <span className="cr-faq-icon">+</span>
//       </div>
//       <div className="cr-faq-body">{a}</div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────
//    TESTIMONIAL SLIDER
// ───────────────────────────────────────────────────────────── */
// const TESTIMONIALS = [
//   {
//     quote: "Knowing that my work directly contributes to improving healthcare access for thousands of people in Odisha is incredibly motivating. This is the most purpose-driven role I have ever had.",
//     name: "Ritesh Behera",
//     role: "Marketing Specialist, Kolkata",
//     img: "https://randomuser.me/api/portraits/men/45.jpg",
//   },
//   {
//     quote: "Working at L1 Way to Healthcare has been a fantastic experience. The company is committed to continuous learning, and I've been able to grow my skills faster than anywhere else in my career.",
//     name: "Ankita Das",
//     role: "Software Engineer, Bhubaneswar",
//     img: "https://randomuser.me/api/portraits/women/68.jpg",
//   },
//   {
//     quote: "The team culture here is unlike anywhere I've worked. Everyone supports each other and there's a genuine drive to do meaningful work in healthcare technology.",
//     name: "Suresh Mohanty",
//     role: "Product Manager, Odisha",
//     img: "https://randomuser.me/api/portraits/men/33.jpg",
//   },
//   {
//     quote: "The flexible work environment and continuous learning programs have allowed me to develop new skills while making a real impact in patient outcomes across the region.",
//     name: "Priya Nayak",
//     role: "UX Designer, Bhubaneswar",
//     img: "https://randomuser.me/api/portraits/women/29.jpg",
//   },
// ];

// function TestiSlider() {
//   const [idx, setIdx] = useState(0);
//   const perPage = typeof window !== "undefined" && window.innerWidth < 820 ? 1 : 2;
//   const pages = Math.ceil(TESTIMONIALS.length / perPage);
//   const prev = () => setIdx(p => (p - 1 + pages) % pages);
//   const next = () => setIdx(p => (p + 1) % pages);
//   return (
//     <div className="cr-testi-wrap">
//       <button className="cr-slider-btn cr-slider-prev" onClick={prev}>‹</button>
//       <div className="cr-testi-slider">
//         <div className="cr-testi-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
//           {Array.from({ length: pages }).map((_, pi) => (
//             <React.Fragment key={pi}>
//               {TESTIMONIALS.slice(pi * perPage, pi * perPage + perPage).map((t, ti) => (
//                 <div key={ti} className="cr-testi-slide">
//                   <div className="cr-testi-card">
//                     <div className="cr-quote">"</div>
//                     <p>{t.quote}</p>
//                     <div className="cr-testi-author">
//                       <img className="cr-avatar" src={t.img} alt={t.name} />
//                       <div>
//                         <div className="cr-author-name">{t.name}</div>
//                         <div className="cr-author-role">{t.role}</div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </React.Fragment>
//           ))}
//         </div>
//       </div>
//       <button className="cr-slider-btn cr-slider-next" onClick={next}>›</button>
//       <div className="cr-slider-dots">
//         {Array.from({ length: pages }).map((_, i) => (
//           <div key={i} className={`cr-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────
//    MINI CALENDAR
// ───────────────────────────────────────────────────────────── */
// function MiniCalendar() {
//   const [selected, setSelected] = useState(14);
//   const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
//   const dates = [
//     null,null,null,1,2,3,4,
//     5,6,7,8,9,10,11,
//     12,13,14,15,16,17,18,
//     19,20,21,22,23,24,25,
//     26,27,28,29,30,null,null,
//   ];
//   return (
//     <div className="cr-calendar">
//       <div className="cr-cal-header">
//         <span aria-hidden><i className="fas fa-chevron-left" /></span><span>May 2026</span><span aria-hidden><i className="fas fa-chevron-right" /></span>
//       </div>
//       <div className="cr-cal-grid">
//         {days.map(d => <div key={d} className="cr-cal-cell head">{d}</div>)}
//         {dates.map((d, i) => (
//           <div
//             key={i}
//             className={`cr-cal-cell${d === selected ? " active" : ""}${!d ? " head" : ""}`}
//             onClick={() => d && setSelected(d)}
//           >
//             {d || ""}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────
//    APPLY FORM
// ───────────────────────────────────────────────────────────── */
// function ApplyForm() {
//   const [fileName, setFileName] = useState(null);
//   return (
//     <div className="cr-apply-right">
//       <h3>Apply Now</h3>
//       <p>Fill out the form below to get in touch with our team.</p>

//       <div className="cr-form-row">
//         <div className="cr-field">
//           <label>Full Name <span>*</span></label>
//           <input type="text" placeholder="Your name" />
//         </div>
//         <div className="cr-field">
//           <label>Phone <span>*</span></label>
//           <input type="tel" placeholder="+91 00000 00000" />
//         </div>
//       </div>

//       <div className="cr-form-row">
//         <div className="cr-field">
//           <label>Role <span>*</span></label>
//           <input type="text" placeholder="Position applied for" />
//         </div>
//         <div className="cr-field">
//           <label>Category <span>*</span></label>
//           <select defaultValue="">
//             <option value="" disabled>Select one</option>
//             <option>Engineering</option>
//             <option>Marketing</option>
//             <option>Clinical</option>
//             <option>Operations</option>
//             <option>Design</option>
//           </select>
//         </div>
//       </div>

//       <div className="cr-field" style={{ marginBottom:14 }}>
//         <label>Brief About Yourself <span>*</span></label>
//         <textarea placeholder="Tell us about your experience and why you want to join..." />
//       </div>

//       <div className="cr-field" style={{ marginBottom:14 }}>
//         <label>Upload Resume <span>*</span></label>
//         <div className="cr-upload-area" onClick={() => document.getElementById("cr-file-input").click()}>
//           <input id="cr-file-input" type="file" style={{ display:"none" }} accept=".pdf,.doc,.docx"
//             onChange={e => setFileName(e.target.files[0]?.name)} />
//           <div className="cr-upload-icon"><i className="fas fa-file-alt" aria-hidden /></div>
//           {fileName
//             ? <p><span>{fileName}</span></p>
//             : <p>Drop your file here or <span>browse</span><br/><small>PDF, DOC, DOCX – Max 5MB</small></p>
//           }
//         </div>
//       </div>

//       <div className="cr-field" style={{ marginBottom:14 }}>
//         <label>Preferred Interview Date</label>
//         <MiniCalendar />
//       </div>

//       <div className="cr-field" style={{ marginBottom:0 }}>
//         <label>Email <span>*</span></label>
//         <input type="email" placeholder="you@example.com" />
//       </div>

//       <button className="cr-btn cr-btn-teal cr-submit">Submit Application</button>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────
//    SVG ICONS
// ───────────────────────────────────────────────────────────── */
// const IconTarget = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
// const IconBook   = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
// const IconUsers  = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;

// /* ─────────────────────────────────────────────────────────────
//    DATA
// ───────────────────────────────────────────────────────────── */
// const MISSION_CARDS = [
//   { icon:<IconTarget/>, title:"Real Impact",       desc:"Your work directly contributes to improving healthcare outcomes and making a tangible difference in people's lives." },
//   { icon:<IconBook/>,   title:"Growth & Learning", desc:"We invest in our team with continuous learning opportunities, mentorship programs, and a clear path to career advancement." },
//   { icon:<IconUsers/>,  title:"Vibrant Culture",   desc:"Join a diverse team of passionate professionals who support each other, share ideas and celebrate success together." },
// ];

// const STEPS = [
//   {
//     n:"01", label:"Step 1", title:"Apply Online",
//     desc:"Submit your resume and details through our simple application portal. It only takes a few minutes.",
//     right:false,
//     icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
//   },
//   {
//     n:"02", label:"Step 2", title:"Initial Screening",
//     desc:"Our talent acquisition team will review your application and conduct a short screening call to learn more about you.",
//     right:true,
//     icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
//   },
//   {
//     n:"03", label:"Step 3", title:"Interview & Assessment",
//     desc:"You will have interviews with the hiring manager and relevant team members, along with a technical or skills-based assessment.",
//     right:false,
//     icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
//   },
//   {
//     n:"04", label:"Step 4", title:"Offer & Onboarding",
//     desc:"If you're a good fit, we'll extend an offer and guide you through a smooth, welcoming onboarding process.",
//     right:true,
//     icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
//   },
// ];

// const FAQS = [
//   { q:"What does the hiring process look like?",       a:"Our process has four stages: application, initial screening call, interview & assessment, and finally an offer with onboarding support. Most processes complete within 3–4 weeks." },
//   { q:"What is the company culture like?",             a:"We foster a collaborative, inclusive environment where innovation is encouraged. We celebrate wins, support each other through challenges, and believe in work-life balance." },
//   { q:"Do you offer remote work or flexible hours?",   a:"Yes — many roles offer hybrid or fully remote arrangements. Flexible hours are available for most positions depending on team needs and role requirements." },
//   { q:"What are the opportunities for career growth?", a:"We offer structured growth paths, regular performance reviews, internal promotions, mentorship programs, and a dedicated learning & development budget for every employee." },
// ];

// /* ─────────────────────────────────────────────────────────────
//    MAIN COMPONENT
// ───────────────────────────────────────────────────────────── */
// export const Careers = () => {
//   const rHero   = useReveal(0);
//   const rMiss   = useReveal(0);
//   const rPath   = useReveal(0);
//   const rTesti  = useReveal(0);
//   const rFaq    = useReveal(0);
//   const rApply  = useReveal(0);

//   return (
//     <>
//       <CustomCursor />
//       <CareersStyles />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="lt-home-type">

//         {/* ══ HERO ══════════════════════════════════════════════════ */}
//         <section className="cr-hero">
//           <div className="cr-hero-inner">
//             <div className="cr-hero-copy">
//               <h1>
//                 Build Your Career,<br />
//                 Transform <em>Healthcare</em>
//               </h1>
//               <p>
//                 Join the L1 Way to Healthcare team and work on solutions that are
//                 making a real difference in Odisha.
//               </p>
//               <a href="#open-positions" className="cr-btn">
//                 <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M8 6l6 6-6 6"/></svg>
//                 View Open Positions
//               </a>
//             </div>
//             <div className="cr-hero-img">
//               <img
//                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80"
//                 alt="Healthcare team smiling"
//               />
//             </div>
//           </div>
//         </section>

//         {/* ══ MISSION — MORE THAN A JOB ═══════════════════════════ */}
//         <section className="cr-sec" style={{ background:"var(--white)" }}>
//           <div className="cr-sec-inner">
//             <div ref={rMiss} className="cr-sec-head cr-reveal">
//               <h2>More Than a Job, It's a Mission.</h2>
//               <p>We're committed to fostering a culture of growth, innovation, and impact.</p>
//             </div>
//             <div className="cr-mission-grid">
//               {MISSION_CARDS.map((c, i) => {
//                 const r = useReveal(i * 0.1);
//                 return (
//                   <div key={i} ref={r} className="cr-mcard cr-reveal">
//                     <div className="cr-mcard-icon">{c.icon}</div>
//                     <h3>{c.title}</h3>
//                     <p>{c.desc}</p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ══ OPEN POSITIONS PLACEHOLDER ════════════════════════════ */}
//         <section id="open-positions" className="cr-sec" style={{ background:"var(--teal-light)", padding:"56px 28px" }}>
//           <div className="cr-sec-inner">
//             <div className="cr-sec-head" style={{ marginBottom:32 }}>
//               <h2>Open Positions</h2>
//               <p>Explore current openings and find a role where you can thrive.</p>
//             </div>
//             <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:20 }}>
//               {[
//                 { role:"Software Engineer",       dept:"Engineering",  type:"Full-time · Remote" },
//                 { role:"Product Manager",         dept:"Product",      type:"Full-time · Hybrid" },
//                 { role:"UX/UI Designer",          dept:"Design",       type:"Full-time · Bhubaneswar" },
//                 { role:"Marketing Specialist",    dept:"Marketing",    type:"Full-time · Hybrid" },
//                 { role:"Clinical Coordinator",    dept:"Clinical",     type:"Full-time · Odisha" },
//                 { role:"Data Analyst",            dept:"Analytics",    type:"Full-time · Remote" },
//               ].map((job, i) => {
//                 const r = useReveal(i * 0.07);
//                 return (
//                   <div key={i} ref={r} className="cr-mcard cr-reveal" style={{ display:"flex", flexDirection:"column", gap:8 }}>
//                     <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
//                       <h3 style={{ marginBottom:0 }}>{job.role}</h3>
//                       <span style={{ background:"var(--teal-light)", color:"var(--teal)", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:50, whiteSpace:"nowrap", border:"1px solid var(--teal)" }}>{job.dept}</span>
//                     </div>
//                     <p style={{ fontSize:12.5, color:"var(--text)" }}>{job.type}</p>
//                     <a href="#apply" className="cr-btn cr-btn-teal" style={{ marginTop:8, fontSize:13, padding:"9px 20px", alignSelf:"flex-start" }}>Apply →</a>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ══ HIRING PATH ══════════════════════════════════════════ */}
//         <section className="cr-sec" style={{ background:"var(--light)" }}>
//           <div className="cr-sec-inner">
//             <div ref={rPath} className="cr-sec-head cr-reveal">
//               <h2>Your Path to Joining Our Team</h2>
//               <p>Our recruitment process is designed to be clear and transparent.</p>
//             </div>
//             <div className="cr-timeline-wrap">
//               {/* continuous vertical line */}
//               <div className="cr-timeline-line" />

//               {STEPS.map((s, i) => {
//                 const r = useReveal(i * 0.13);
//                 return (
//                   <div key={i} ref={r} className="cr-step cr-reveal">

//                     {/* ── LEFT side ── */}
//                     {!s.right ? (
//                       <div className="cr-step-card cr-step-card-left">
//                         <div className="cr-step-icon">{s.icon}</div>
//                         <div className="cr-step-label">{s.label}</div>
//                         <h3>{s.title}</h3>
//                         <p>{s.desc}</p>
//                       </div>
//                     ) : (
//                       <div className="cr-step-empty-left" />
//                     )}

//                     {/* ── centre dot ── */}
//                     <div className="cr-step-dot-col">
//                       <div className="cr-step-dot">{s.n}</div>
//                     </div>

//                     {/* ── RIGHT side ── */}
//                     {s.right ? (
//                       <div className="cr-step-card cr-step-card-right">
//                         <div className="cr-step-icon">{s.icon}</div>
//                         <div className="cr-step-label">{s.label}</div>
//                         <h3>{s.title}</h3>
//                         <p>{s.desc}</p>
//                       </div>
//                     ) : (
//                       <div className="cr-step-empty-right" />
//                     )}

//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* ══ TEAM TESTIMONIALS ════════════════════════════════════ */}
//         <section className="cr-sec" style={{ background:"var(--white)" }}>
//           <div className="cr-sec-inner">
//             <div ref={rTesti} className="cr-sec-head cr-reveal">
//               <h2>Hear from Our Team</h2>
//               <p>Our employees love the culture of growth, innovation, and impact.</p>
//             </div>
//             <TestiSlider />
//           </div>
//         </section>

//         {/* ══ FAQ ══════════════════════════════════════════════════ */}
//         <section className="cr-sec" style={{ background:"var(--light)" }}>
//           <div className="cr-sec-inner">
//             <div ref={rFaq} className="cr-sec-head cr-reveal">
//               <h2>Questions About Your Career with Us?</h2>
//               <p>We've got answers to help you with your application.</p>
//             </div>
//             <div className="cr-faq-list">
//               {FAQS.map((f, i) => (
//                 <FaqItem key={i} q={f.q} a={f.a} delay={i * 0.07} />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ APPLY NOW ════════════════════════════════════════════ */}
//         <section id="apply" className="cr-sec" style={{ background:"var(--white)" }}>
//           <div className="cr-sec-inner">
//             <div ref={rApply} className="cr-apply-wrap cr-reveal">
//               <div className="cr-apply-left">
//                 <h2>Ready to Make a <em>Difference?</em></h2>
//                 <p>Join a team that's building the future of healthcare in Odisha. We'd love to hear from you.</p>
//                 <div className="cr-blob-decor" />
//               </div>
//               <ApplyForm />
//             </div>
//           </div>
//         </section>

//         </div>
//         {/* ══ NEWSLETTER + FOOTER ══════════════════════════════════ */}
//         <NewsletterSection
//           title="Ready to Begin Your Journey to Wellness?"
//           text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//         />
//         <SiteFooter />
//       </div>
//     </>
//   );
// };

// export default Careers;

import React, { useEffect, useRef, useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

/* ─────────────────────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────────────────────── */
export const CareersStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

    :root {
      --teal:        #2bbfbf;
      --teal2:       #1a9e9e;
      --teal-light:  #e8f9f9;
      --green:       #6dc04b;
      --green2:      #55a337;
      --dark:        #1a2e35;
      --text:        #4a5568;
      --light:       #f7fbfb;
      --white:       #ffffff;
      --border:      #e2ecec;
      --shadow:      0 4px 24px rgba(43,191,191,.13);
      --radius:      14px;
      --grad1: linear-gradient(135deg,#2bbfbf 0%,#6dc04b 100%);
      --grad2: linear-gradient(135deg,#1a2e35 0%,#2bbfbf 100%);
      --grad3: linear-gradient(140deg,#e8f9f9 0%,#cef3f3 55%,#b8ebeb 100%);
      --grad4: linear-gradient(135deg,#f7fbfb 0%,#e8f9f9 60%,#d0f0f0 100%);
      --grad5: linear-gradient(120deg,#6dc04b 0%,#2bbfbf 100%);
    }

    @keyframes cr-fadeUp {
      from { opacity:0; transform:translateY(28px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes cr-float {
      0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)}
    }
    @keyframes cr-pulse {
      0%  {box-shadow:0 0 0 0 rgba(43,191,191,.45)}
      70% {box-shadow:0 0 0 14px rgba(43,191,191,0)}
      100%{box-shadow:0 0 0 0 rgba(43,191,191,0)}
    }
    @keyframes cr-blob {
      0%,100%{border-radius:60% 40% 50% 60%/60% 50% 60% 40%}
      33%    {border-radius:50% 60% 40% 50%/40% 60% 50% 60%}
      66%    {border-radius:40% 50% 60% 40%/50% 40% 60% 50%}
    }
    @keyframes cr-shimmer {
      0%{background-position:200% center}
      100%{background-position:-200% center}
    }
    @keyframes cr-spin {
      from{transform:rotate(0deg)} to{transform:rotate(360deg)}
    }
    @keyframes cr-countUp {
      from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)}
    }

    .cr-reveal { opacity:0; transform:translateY(26px); transition:opacity .6s ease,transform .6s ease; }
    .cr-visible { opacity:1 !important; transform:translateY(0) !important; }

    /* ══ HERO ══ */
    .cr-hero {
      background: linear-gradient(140deg,#0d2a32 0%,#1a4a4a 40%,#1f5f5a 70%,#2bbfbf 100%);
      min-height:520px; overflow:hidden; position:relative;
    }
    .cr-hero::before {
      content:''; position:absolute; right:-80px; top:-80px;
      width:420px; height:420px; border-radius:50%;
      background:radial-gradient(circle,rgba(43,191,191,.18) 0%,transparent 70%);
      pointer-events:none;
    }
    .cr-hero::after {
      content:''; position:absolute; left:-60px; bottom:-60px;
      width:300px; height:300px; border-radius:50%;
      background:radial-gradient(circle,rgba(109,192,75,.12) 0%,transparent 70%);
      pointer-events:none;
    }
    /* floating particles */
    .cr-particle {
      position:absolute; border-radius:50%; pointer-events:none; opacity:.18;
      animation:cr-float linear infinite;
    }
    .cr-hero-inner {
      max-width:1180px; margin:0 auto; padding:80px 28px;
      display:flex; align-items:center; gap:56px; position:relative; z-index:1;
    }
    .cr-hero-copy { flex:1; animation:cr-fadeUp .7s ease both; }
    .cr-hero-eyebrow {
      display:inline-flex; align-items:center; gap:8px;
      background:rgba(43,191,191,.18); border:1px solid rgba(43,191,191,.35);
      color:var(--teal); font-size:12px; font-weight:700;
      text-transform:uppercase; letter-spacing:.1em;
      padding:6px 16px; border-radius:50px; margin-bottom:20px;
    }
    .cr-hero-eyebrow span { width:6px;height:6px;border-radius:50%;background:var(--teal);animation:cr-pulse 2s infinite; }
    .cr-hero-copy h1 {
      font-family:'Poppins',sans-serif;
      font-size:clamp(30px,4.5vw,54px); font-weight:800;
      line-height:1.1; color:#fff; margin-bottom:20px;
    }
    .cr-hero-copy h1 em {
      font-style:normal;
      background:var(--grad1);
      -webkit-background-clip:text; -webkit-text-fill-color:transparent;
      background-clip:text;
    }
    .cr-hero-copy p { font-size:15.5px; color:rgba(255,255,255,.78); line-height:1.78; max-width:460px; margin-bottom:32px; }
    .cr-hero-btns { display:flex; gap:14px; flex-wrap:wrap; }
    .cr-hero-stats {
      display:flex; gap:32px; margin-top:40px; flex-wrap:wrap;
    }
    .cr-hstat { display:flex; flex-direction:column; align-items:center; }
    .cr-hstat-num {
      font-family:'Poppins',sans-serif; font-size:28px; font-weight:800; color:#fff; line-height:1;
      background:var(--grad1); -webkit-background-clip:text;
      -webkit-text-fill-color:transparent; background-clip:text;
    }
    .cr-hstat-num-row {
      display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap;
    }
    .cr-hstat-num-row .cr-star-row {
      color:#f5a623; -webkit-text-fill-color:initial; background:none;
    }
    .cr-hstat-label { font-size:12px; color:rgba(255,255,255,.6); margin-top:4px; }
    .cr-hero-img {
      flex:0 0 420px;
      animation:cr-float 4.5s ease-in-out infinite, cr-fadeUp .9s ease both .15s;
      position:relative;
    }
    .cr-hero-img::before {
      content:''; position:absolute; inset:-10px;
      background:var(--grad1); border-radius:24px 24px 24px 70px;
      opacity:.3; z-index:0;
    }
    .cr-hero-img img {
      width:100%; border-radius:20px 20px 20px 60px;
      object-fit:cover; height:340px;
      box-shadow:0 24px 56px rgba(0,0,0,.35);
      position:relative; z-index:1;
    }
    .cr-hero-badge {
      position:absolute; bottom:-18px; left:-18px; z-index:2;
      background:#fff; border-radius:14px; padding:14px 18px;
      box-shadow:0 8px 32px rgba(0,0,0,.18);
      display:flex; align-items:center; gap:10px;
    }
    .cr-hero-badge-icon {
      width:40px;height:40px;border-radius:10px;
      background:var(--grad1); display:flex;align-items:center;justify-content:center;
    }
    .cr-hero-badge-text strong { display:block;font-size:14px;color:var(--dark);font-family:'Poppins',sans-serif;font-weight:700; }
    .cr-hero-badge-text span { font-size:11px;color:var(--text); }

    /* ══ BUTTONS ══ */
    .cr-btn {
      display:inline-flex; align-items:center; gap:8px;
      background:var(--green); color:#fff; border:none;
      padding:13px 28px; border-radius:50px;
      font-family:'Poppins',sans-serif; font-weight:600; font-size:14px;
      cursor:pointer; text-decoration:none;
      transition:background .25s,transform .2s,box-shadow .25s;
    }
    .cr-btn:hover { background:var(--green2); transform:translateY(-2px); box-shadow:0 8px 24px rgba(109,192,75,.32); }
    .cr-btn-teal { background:var(--teal); }
    .cr-btn-teal:hover { background:var(--teal2); box-shadow:0 8px 24px rgba(43,191,191,.32); }
    .cr-btn-outline {
      background:transparent; border:2px solid rgba(255,255,255,.4); color:#fff;
    }
    .cr-btn-outline:hover { background:rgba(255,255,255,.1); border-color:#fff; box-shadow:none; transform:translateY(-2px); }
    .cr-btn-grad {
      background:var(--grad1);
    }
    .cr-btn-grad:hover { opacity:.9; box-shadow:0 8px 28px rgba(43,191,191,.4); }

    /* ══ SECTION COMMONS ══ */
    .cr-sec { padding:80px 28px; }
    .cr-sec-inner { max-width:1180px; margin:0 auto; }
    .cr-sec-head { text-align:center; margin-bottom:52px; }
    .cr-sec-head .cr-label {
      display:inline-block;
      background:var(--grad1); -webkit-background-clip:text;
      -webkit-text-fill-color:transparent; background-clip:text;
      font-size:12px; font-weight:800; text-transform:uppercase;
      letter-spacing:.1em; margin-bottom:10px;
    }
    .cr-sec-head h2 {
      font-family:'Poppins',sans-serif;
      font-size:clamp(22px,2.8vw,36px); font-weight:700; color:var(--dark); margin-bottom:12px;
    }
    .cr-sec-head p { color:var(--text); font-size:15px; max-width:520px; margin:0 auto; line-height:1.75; }

    /* ══ MARQUEE STRIP ══ */
    .cr-marquee-strip {
      background:var(--grad1); padding:14px 0; overflow:hidden;
      display:flex; white-space:nowrap;
    }
    .cr-marquee-track {
      display:inline-flex; gap:48px; animation:cr-marq 28s linear infinite;
    }
    @keyframes cr-marq {
      from{transform:translateX(0)} to{transform:translateX(-50%)}
    }
    .cr-marquee-item {
      display:flex; align-items:center; gap:10px;
      font-family:'Poppins',sans-serif; font-size:13px; font-weight:700;
      color:#fff; text-transform:uppercase; letter-spacing:.07em; flex-shrink:0;
    }
    .cr-marquee-dot { width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.5); }

    /* ══ MISSION CARDS ══ */
    .cr-mission-grid {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(210px,1fr)); gap:26px;
    }
    .cr-mcard {
      background:var(--white); border:1.5px solid var(--border);
      border-radius:var(--radius); padding:30px 24px 26px;
      transition:box-shadow .3s,transform .3s,border-color .3s;
      position:relative; overflow:hidden;
    }
    .cr-mcard::before {
      content:''; position:absolute; bottom:0; left:0; right:0;
      height:3px; background:var(--grad1);
      transform:scaleX(0); transform-origin:left;
      transition:transform .35s ease;
    }
    .cr-mcard:hover { box-shadow:var(--shadow); transform:translateY(-6px); border-color:var(--teal); }
    .cr-mcard:hover::before { transform:scaleX(1); }
    .cr-mcard-icon {
      width:52px; height:52px; border-radius:14px;
      background:var(--teal-light);
      display:flex; align-items:center; justify-content:center; margin-bottom:16px;
      transition:background .3s;
    }
    .cr-mcard:hover .cr-mcard-icon { background:var(--grad1); }
    .cr-mcard:hover .cr-mcard-icon svg { stroke:#fff !important; }
    .cr-mcard h3 { font-family:'Poppins',sans-serif; font-size:15px; font-weight:700; margin-bottom:8px; color:var(--dark); }
    .cr-mcard p  { font-size:13.5px; color:var(--text); line-height:1.65; }

    /* ══ STATS BAND ══ */
    .cr-stats-band {
      background:var(--grad2); padding:64px 28px;
    }
    .cr-stats-grid {
      max-width:1180px; margin:0 auto;
      display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:32px;
    }
    .cr-stat-card { text-align:center; }
    .cr-stat-num {
      font-family:'Poppins',sans-serif; font-size:48px; font-weight:800; color:#fff; line-height:1;
      background:var(--grad1); -webkit-background-clip:text;
      -webkit-text-fill-color:transparent; background-clip:text;
    }
    .cr-stat-num-row {
      display:flex; align-items:center; justify-content:center; gap:10px; flex-wrap:wrap;
    }
    .cr-stat-num-row .cr-star-row {
      color:#f5a623; -webkit-text-fill-color:initial; background:none;
    }
    .cr-stat-label { font-size:14px; color:rgba(255,255,255,.65); margin-top:8px; }
    .cr-stat-divider {
      width:40px; height:3px; margin:12px auto 0;
      background:var(--grad1); border-radius:2px;
    }

    /* ══ PERKS SECTION ══ */
    .cr-perks-grid {
      display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:22px;
    }
    .cr-perk {
      background:var(--white); border-radius:var(--radius);
      padding:26px 22px; border:1.5px solid var(--border);
      display:flex; gap:16px; align-items:flex-start;
      transition:box-shadow .3s,transform .3s;
    }
    .cr-perk:hover { box-shadow:0 8px 32px rgba(43,191,191,.14); transform:translateY(-4px); }
    .cr-perk-icon {
      width:48px; height:48px; border-radius:12px; flex-shrink:0;
      display:flex; align-items:center; justify-content:center;
    }
    .cr-perk h4 { font-family:'Poppins',sans-serif; font-size:14px; font-weight:700; color:var(--dark); margin-bottom:5px; }
    .cr-perk p  { font-size:13px; color:var(--text); line-height:1.6; }

    /* ══ DEPARTMENTS ══ */
    .cr-dept-wrap {
      display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:center;
    }
    .cr-dept-list { display:flex; flex-direction:column; gap:14px; }
    .cr-dept-item {
      display:flex; align-items:center; gap:16px;
      background:var(--white); border:1.5px solid var(--border);
      border-radius:12px; padding:16px 20px;
      cursor:pointer; transition:all .3s;
    }
    .cr-dept-item.active,
    .cr-dept-item:hover { border-color:var(--teal); box-shadow:0 4px 20px rgba(43,191,191,.14); }
    .cr-dept-item.active { background:var(--teal-light); }
    .cr-dept-icon-wrap {
      width:44px; height:44px; border-radius:10px; flex-shrink:0;
      background:var(--grad1); display:flex; align-items:center; justify-content:center;
    }
    .cr-dept-info h4 { font-family:'Poppins',sans-serif; font-size:14px; font-weight:700; color:var(--dark); margin-bottom:2px; }
    .cr-dept-info span { font-size:12px; color:var(--text); }
    .cr-dept-arrow { margin-left:auto; color:var(--teal); opacity:0; transition:opacity .2s; display:flex; align-items:center; }
    .cr-dept-arrow svg { width:18px; height:18px; }
    .cr-dept-item:hover .cr-dept-arrow,
    .cr-dept-item.active .cr-dept-arrow { opacity:1; }
    .cr-dept-visual {
      background:var(--grad2); border-radius:20px; padding:36px;
      color:#fff; position:relative; overflow:hidden;
    }
    .cr-dept-visual::before {
      content:''; position:absolute; right:-40px; top:-40px;
      width:200px; height:200px; border-radius:50%;
      background:rgba(43,191,191,.15);
    }
    .cr-dept-visual h3 { font-family:'Poppins',sans-serif; font-size:22px; font-weight:700; margin-bottom:12px; }
    .cr-dept-visual p  { font-size:14px; line-height:1.7; color:rgba(255,255,255,.8); margin-bottom:20px; }
    .cr-dept-tags { display:flex; flex-wrap:wrap; gap:8px; }
    .cr-dept-tag {
      background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.2);
      color:#fff; font-size:12px; padding:5px 14px; border-radius:50px;
    }
    .cr-dept-openings {
      margin-top:24px; padding-top:20px;
      border-top:1px solid rgba(255,255,255,.15);
      display:flex; align-items:center; gap:10px;
    }
    .cr-dept-openings span { font-size:13px; color:rgba(255,255,255,.7); }
    .cr-dept-openings strong { color:#fff; }

    /* ══ TIMELINE ══ */
    .cr-timeline-wrap {
      max-width:800px; margin:0 auto; position:relative; padding:0 0 8px;
    }
    .cr-timeline-line {
      position:absolute; left:50%; top:0; bottom:0;
      width:3px;
      background:linear-gradient(to bottom,var(--teal),var(--green));
      transform:translateX(-50%); z-index:0; border-radius:2px;
    }
    .cr-step {
      display:grid; grid-template-columns:1fr 56px 1fr;
      align-items:flex-start; position:relative; margin-bottom:40px; z-index:1;
    }
    .cr-step:last-child { margin-bottom:0; }
    .cr-step-dot {
      width:38px; height:38px; border-radius:50%;
      background:var(--grad1); color:#fff;
      font-family:'Poppins',sans-serif; font-weight:700; font-size:11px;
      display:flex; align-items:center; justify-content:center; margin:0 auto;
      position:relative; z-index:2;
      box-shadow:0 0 0 5px var(--teal-light), 0 0 0 8px rgba(43,191,191,.15);
      animation:cr-pulse 2.8s ease-in-out infinite; flex-shrink:0;
    }
    .cr-step-card {
      background:var(--white); border-radius:14px; padding:22px 20px;
      box-shadow:0 2px 20px rgba(0,0,0,.07); border:1.5px solid #eaf2f2;
      transition:box-shadow .3s,transform .3s;
    }
    .cr-step-card:hover { box-shadow:0 8px 32px rgba(43,191,191,.18); transform:translateY(-4px); border-color:var(--teal); }
    .cr-step-icon {
      width:34px; height:34px; border-radius:9px;
      background:var(--grad1); display:flex; align-items:center; justify-content:center; margin-bottom:10px;
    }
    .cr-step-icon svg { stroke:#fff !important; }
    .cr-step-label { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.07em; color:var(--teal); margin-bottom:4px; }
    .cr-step-card h3 { font-family:'Poppins',sans-serif; font-size:15px; font-weight:700; margin-bottom:6px; color:var(--dark); }
    .cr-step-card p  { font-size:13px; color:var(--text); line-height:1.65; }
    .cr-step-card-left  { grid-column:1; margin-right:16px; }
    .cr-step-dot-col    { grid-column:2; display:flex; align-items:flex-start; padding-top:14px; }
    .cr-step-empty-right{ grid-column:3; }
    .cr-step-empty-left { grid-column:1; }
    .cr-step-card-right { grid-column:3; margin-left:16px; }

    /* ══ LIFE AT COMPANY – PHOTO GRID ══ */
    .cr-life-grid {
      display:grid;
      grid-template-columns:2fr 1fr 1fr;
      grid-template-rows:200px 200px;
      gap:12px; border-radius:var(--radius); overflow:hidden;
    }
    .cr-life-img {
      overflow:hidden; position:relative;
      animation:cr-fadeUp .8s ease both;
    }
    .cr-life-img:nth-child(1){ animation-delay:.05s; }
    .cr-life-img:nth-child(2){ animation-delay:.12s; }
    .cr-life-img:nth-child(3){ animation-delay:.18s; }
    .cr-life-img:nth-child(4){ animation-delay:.24s; }
    .cr-life-img:nth-child(5){ animation-delay:.3s; }
    .cr-life-img:nth-child(6){ animation-delay:.36s; }
    .cr-life-img:nth-child(7){ animation-delay:.42s; }
    .cr-life-img img {
      width:100%; height:100%; object-fit:cover;
      transition:transform .5s ease;
    }
    .cr-life-img:hover img { transform:scale(1.07); }
    .cr-life-img:first-child { grid-row:1/3; }
    .cr-life-overlay {
      position:absolute; inset:0;
      background:linear-gradient(to top,rgba(26,46,53,.65) 0%,transparent 60%);
      display:flex; align-items:flex-end; padding:16px;
      opacity:0; transition:opacity .3s;
    }
    .cr-life-img:hover .cr-life-overlay { opacity:1; }
    .cr-life-overlay span { color:#fff; font-size:13px; font-weight:600; }
    .cr-life-subrow {
      display:grid; grid-template-columns:repeat(3,1fr); gap:12px;
      margin-top:12px; border-radius:var(--radius); overflow:hidden;
    }
    .cr-life-subrow .cr-life-img { height:180px; }

    /* ══ CLINICAL / DOCTORS STRIP (interactive) ══ */
    .cr-doc-grid {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
      gap:22px;
    }
    .cr-doc-card {
      background:var(--white);
      border:1.5px solid var(--border);
      border-radius:var(--radius);
      overflow:hidden;
      cursor:pointer;
      text-align:left;
      transition:border-color .25s, box-shadow .3s, transform .3s;
    }
    .cr-doc-card:hover { transform:translateY(-5px); box-shadow:var(--shadow); border-color:var(--teal); }
    .cr-doc-card:focus { outline:none; }
    .cr-doc-card.cr-doc-active {
      border-color:var(--teal);
      box-shadow:0 10px 36px rgba(43,191,191,.2);
    }
    .cr-doc-photo {
      height:210px;
      overflow:hidden;
      position:relative;
    }
    .cr-doc-photo img {
      width:100%; height:100%; object-fit:cover;
      transition:transform .55s ease;
    }
    .cr-doc-card:hover .cr-doc-photo img,
    .cr-doc-card.cr-doc-active .cr-doc-photo img { transform:scale(1.06); }
    .cr-doc-photo::after {
      content:''; position:absolute; inset:0;
      background:linear-gradient(to top,rgba(26,46,53,.45) 0%,transparent 55%);
      pointer-events:none; opacity:.85;
    }
    .cr-doc-cap { padding:18px 18px 16px; position:relative; }
    .cr-doc-cap h4 {
      font-family:'Poppins',sans-serif; font-size:15px; font-weight:700; color:var(--dark); margin-bottom:4px;
    }
    .cr-doc-role { font-size:12px; color:var(--teal); font-weight:600; margin-bottom:8px; }
    .cr-doc-snippet { font-size:13px; color:var(--text); line-height:1.55; margin:0; }
    .cr-doc-pill {
      display:inline-flex; align-items:center; gap:6px;
      font-size:11px; font-weight:700; text-transform:uppercase;
      letter-spacing:.06em; color:var(--teal);
      background:var(--teal-light); border-radius:50px; padding:4px 12px; margin-bottom:10px;
    }
    .cr-doc-pill svg { width:14px; height:14px; stroke:var(--teal); fill:none; }
    .cr-doc-detail {
      margin-top:22px;
      padding:22px 24px;
      border-radius:var(--radius);
      background:linear-gradient(135deg,var(--teal-light) 0%,#fff 70%);
      border:1.5px solid var(--border);
      animation:cr-fadeUp .45s ease both;
    }
    .cr-doc-detail p { font-size:14px; color:var(--text); line-height:1.75; margin:0; }
    .cr-doc-detail strong { color:var(--dark); }
    .cr-hiring-live { display:inline-flex; align-items:center; gap:8px; }
    .cr-hiring-dot {
      width:8px; height:8px; border-radius:50%; background:var(--green);
      box-shadow:0 0 0 3px rgba(109,192,75,.35);
      animation:cr-pulse 2.4s ease-in-out infinite;
    }
    .cr-job-tags { display:flex; flex-wrap:wrap; gap:6px; align-items:center; }
    .cr-job-tag {
      display:inline-flex; align-items:center; gap:4px;
      font-size:10px; font-weight:800; text-transform:uppercase;
      letter-spacing:.04em; padding:4px 8px; border-radius:6px;
    }
    .cr-job-tag svg { width:12px; height:12px; flex-shrink:0; }
    .cr-job-tag-hot { background:rgba(239,68,68,.1); color:#b91c1c; border:1px solid rgba(239,68,68,.25); }
    .cr-job-tag-new { background:rgba(43,191,191,.12); color:var(--teal2); border:1px solid rgba(43,191,191,.35); }
    .cr-hero-badge-icon svg { width:22px; height:22px; stroke:#fff; fill:none; }

    /* ══ TESTIMONIALS SLIDER ══ */
    .cr-testi-wrap { position:relative; }
    .cr-testi-slider { overflow:hidden; }
    .cr-testi-track { display:flex; transition:transform .45s cubic-bezier(.4,0,.2,1); }
    .cr-testi-slide { flex:0 0 50%; padding:0 14px; box-sizing:border-box; }
    .cr-testi-card {
      border:1.5px solid var(--border); border-radius:var(--radius);
      padding:32px 26px; background:var(--white); position:relative;
      transition:box-shadow .3s,transform .3s;
    }
    .cr-testi-card:hover { box-shadow:var(--shadow); transform:translateY(-3px); }
    .cr-testi-card::before {
      content:''; position:absolute; top:0; left:0; right:0; height:4px;
      background:var(--grad1); border-radius:var(--radius) var(--radius) 0 0;
    }
    .cr-quote { position:absolute; top:14px; left:20px; font-size:60px; line-height:1; font-family:'Georgia',serif; color:var(--teal); opacity:.1; }
    .cr-stars { display:flex; align-items:center; gap:3px; margin-bottom:12px; color:#f5a623; }
    .cr-stars svg { width:15px; height:15px; flex-shrink:0; }
    .cr-star-row { display:inline-flex; align-items:center; gap:2px; vertical-align:middle; margin-left:4px; }
    .cr-star-row svg { width:13px; height:13px; fill:#f5a623; }
    .cr-testi-card > p { font-size:14px; color:var(--text); line-height:1.78; margin-bottom:20px; }
    .cr-testi-author { display:flex; align-items:center; gap:12px; }
    .cr-avatar { width:48px; height:48px; border-radius:50%; object-fit:cover; border:2.5px solid var(--teal); }
    .cr-author-name { font-weight:700; font-size:14px; color:var(--dark); }
    .cr-author-role { font-size:12px; color:var(--teal); }
    .cr-slider-btn {
      position:absolute; top:50%; transform:translateY(-50%);
      width:42px; height:42px; border-radius:50%; border:2px solid var(--border);
      background:var(--white); cursor:pointer; display:flex; align-items:center; justify-content:center;
      font-size:18px; color:var(--dark); transition:all .2s; z-index:2;
    }
    .cr-slider-btn:hover { border-color:var(--teal); background:var(--grad1); color:#fff; }
    .cr-slider-prev { left:-22px; }
    .cr-slider-next { right:-22px; }
    .cr-slider-dots { display:flex; justify-content:center; gap:8px; margin-top:22px; }
    .cr-dot { width:8px; height:8px; border-radius:50%; background:var(--border); cursor:pointer; transition:background .2s,transform .2s,width .2s; }
    .cr-dot.active { background:var(--teal); transform:scale(1.3); width:24px; border-radius:4px; }

    /* ══ FAQ ══ */
    .cr-faq-list { max-width:800px; margin:0 auto; display:flex; flex-direction:column; gap:12px; }
    .cr-faq-item {
      background:var(--white); border-radius:10px; overflow:hidden;
      border:1.5px solid var(--border); transition:border-color .25s,box-shadow .25s;
    }
    .cr-faq-item.open { border-color:var(--teal); box-shadow:0 4px 20px rgba(43,191,191,.12); }
    .cr-faq-q {
      display:flex; justify-content:space-between; align-items:center;
      padding:18px 22px; cursor:pointer;
      font-weight:700; font-size:14px; color:var(--dark); user-select:none;
    }
    .cr-faq-item.open .cr-faq-q { color:var(--teal); }
    .cr-faq-icon {
      width:28px; height:28px; border-radius:50%;
      background:var(--teal-light); border:1.5px solid var(--border);
      display:flex; align-items:center; justify-content:center;
      font-size:16px; color:var(--teal); flex-shrink:0;
      transition:transform .3s,background .25s,color .25s;
    }
    .cr-faq-item.open .cr-faq-icon { transform:rotate(45deg); background:var(--grad1); color:#fff; border-color:transparent; }
    .cr-faq-body {
      max-height:0; overflow:hidden;
      transition:max-height .4s ease,padding .3s;
      font-size:14px; color:var(--text); line-height:1.75; padding:0 22px;
    }
    .cr-faq-item.open .cr-faq-body { max-height:180px; padding-bottom:20px; }

    /* ══ VALUES SECTION ══ */
    .cr-values-wrap {
      background:var(--grad1); border-radius:20px; padding:56px 48px;
      position:relative; overflow:hidden;
    }
    .cr-values-wrap::before {
      content:''; position:absolute; right:-60px; bottom:-60px;
      width:300px; height:300px; border-radius:50%;
      background:rgba(255,255,255,.08);
    }
    .cr-values-wrap::after {
      content:''; position:absolute; left:-40px; top:-40px;
      width:200px; height:200px; border-radius:50%;
      background:rgba(255,255,255,.06);
    }
    .cr-values-head { margin-bottom:40px; }
    .cr-values-head h2 {
      font-family:'Poppins',sans-serif; font-size:clamp(22px,3vw,36px); font-weight:800;
      color:#fff; margin-bottom:10px;
    }
    .cr-values-head p { font-size:15px; color:rgba(255,255,255,.8); line-height:1.7; max-width:480px; }
    .cr-values-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; position:relative; z-index:1; }
    .cr-value-card {
      background:rgba(255,255,255,.12); backdrop-filter:blur(8px);
      border:1px solid rgba(255,255,255,.2); border-radius:14px;
      padding:24px 20px; text-align:center;
      transition:background .3s,transform .3s;
    }
    .cr-value-card:hover { background:rgba(255,255,255,.2); transform:translateY(-4px); }
    .cr-value-icon {
      width:48px; height:48px; margin:0 auto 12px;
      display:flex; align-items:center; justify-content:center;
      border-radius:12px; background:rgba(255,255,255,.15);
      border:1px solid rgba(255,255,255,.25);
    }
    .cr-value-icon svg { width:26px; height:26px; stroke:#fff; fill:none; }
    .cr-value-card h4 { font-family:'Poppins',sans-serif; font-size:15px; font-weight:700; color:#fff; margin-bottom:6px; }
    .cr-value-card p  { font-size:13px; color:rgba(255,255,255,.78); line-height:1.6; }

    /* ══ APPLY FORM ══ */
    .cr-apply-wrap {
      display:grid; grid-template-columns:1fr 1fr; gap:56px; align-items:center;
    }
    .cr-apply-left h2 {
      font-family:'Poppins',sans-serif;
      font-size:clamp(24px,3vw,40px); font-weight:800; color:var(--dark); margin-bottom:14px;
    }
    .cr-apply-left h2 em {
      font-style:normal;
      background:var(--grad1); -webkit-background-clip:text;
      -webkit-text-fill-color:transparent; background-clip:text;
    }
    .cr-apply-left p { font-size:15px; color:var(--text); line-height:1.75; margin-bottom:24px; }
    .cr-apply-checklist { display:flex; flex-direction:column; gap:10px; }
    .cr-check-item { display:flex; align-items:center; gap:10px; font-size:14px; color:var(--dark); }
    .cr-check-dot {
      width:22px; height:22px; border-radius:50%; flex-shrink:0;
      background:var(--grad1); display:flex; align-items:center; justify-content:center;
    }
    .cr-check-dot svg { width:11px; height:11px; stroke:#fff; }
    .cr-blob-decor {
      width:150px; height:150px; margin-top:36px;
      background:var(--grad1);
      animation:cr-blob 6s ease-in-out infinite; opacity:.45;
    }
    .cr-apply-right {
      background:var(--white); border-radius:var(--radius);
      padding:36px 30px; box-shadow:0 8px 40px rgba(43,191,191,.14);
      border:1.5px solid var(--border);
    }
    .cr-apply-right h3 { font-family:'Poppins',sans-serif; font-size:20px; font-weight:700; color:var(--dark); margin-bottom:6px; }
    .cr-apply-right > p { font-size:13.5px; color:var(--text); margin-bottom:22px; }
    .cr-form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:14px; }
    .cr-field label {
      display:block; font-size:12px; font-weight:700; color:var(--dark);
      text-transform:uppercase; letter-spacing:.04em; margin-bottom:5px;
    }
    .cr-field label span { color:var(--green); }
    .cr-field input, .cr-field select, .cr-field textarea {
      width:100%; padding:11px 14px; border:1.5px solid var(--border);
      border-radius:8px; font-family:'Nunito',sans-serif; font-size:14px;
      color:var(--dark); outline:none; background:var(--light);
      transition:border-color .25s,box-shadow .25s;
    }
    .cr-field input:focus, .cr-field select:focus, .cr-field textarea:focus {
      border-color:var(--teal); box-shadow:0 0 0 3px rgba(43,191,191,.12); background:#fff;
    }
    .cr-field textarea { resize:vertical; min-height:80px; }
    .cr-upload-area {
      border:2px dashed var(--border); border-radius:8px;
      padding:20px; text-align:center; cursor:pointer;
      transition:border-color .25s,background .25s; background:var(--light);
    }
    .cr-upload-area:hover { border-color:var(--teal); background:var(--teal-light); }
    .cr-upload-icon { margin-bottom:8px; color:var(--teal); display:flex; justify-content:center; }
    .cr-upload-icon svg { width:36px; height:36px; stroke:var(--teal); fill:none; }
    .cr-upload-area p { font-size:12.5px; color:var(--text); }
    .cr-upload-area span { color:var(--teal); font-weight:700; }
    .cr-calendar { border:1.5px solid var(--border); border-radius:8px; overflow:hidden; margin-bottom:14px; }
    .cr-cal-header {
      background:var(--grad1); color:#fff; padding:10px 14px;
      display:flex; justify-content:space-between; align-items:center;
      font-weight:700; font-size:13px;
    }
    .cr-cal-grid {
      display:grid; grid-template-columns:repeat(7,1fr);
      gap:1px; background:var(--border); font-size:12px;
    }
    .cr-cal-cell {
      background:var(--white); text-align:center; padding:6px 0;
      cursor:pointer; transition:background .2s,color .2s;
    }
    .cr-cal-cell:hover { background:var(--teal-light); }
    .cr-cal-cell.active { background:var(--grad1); color:#fff; font-weight:700; }
    .cr-cal-cell.head { background:var(--light); font-weight:700; color:var(--text); font-size:11px; }
    .cr-submit { width:100%; margin-top:16px; justify-content:center; font-size:15px; padding:14px; }

    /* ══ CTA BAND ══ */
    .cr-cta-band {
      background:var(--grad2); padding:80px 28px; text-align:center; position:relative; overflow:hidden;
    }
    .cr-cta-band::before {
      content:''; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%);
      width:600px; height:600px; border-radius:50%;
      background:radial-gradient(circle,rgba(43,191,191,.12) 0%,transparent 65%);
    }
    .cr-cta-band h2 {
      font-family:'Poppins',sans-serif; font-size:clamp(26px,3.5vw,44px); font-weight:800;
      color:#fff; margin-bottom:14px; position:relative;
    }
    .cr-cta-band p { font-size:16px; color:rgba(255,255,255,.75); margin-bottom:32px; position:relative; }
    .cr-cta-btns { display:flex; justify-content:center; gap:16px; flex-wrap:wrap; position:relative; }

    /* ══ RESPONSIVE ══ */
    @media(max-width:900px){
      .cr-dept-wrap { grid-template-columns:1fr; }
      .cr-life-grid { grid-template-columns:1fr 1fr; grid-template-rows:auto; }
      .cr-life-img:first-child { grid-row:auto; }
      .cr-life-subrow { grid-template-columns:1fr; }
    }
    @media(max-width:820px){
      .cr-hero-inner { flex-direction:column; text-align:center; }
      .cr-hero-img { display:none; }
      .cr-hero-stats { justify-content:center; }
      .cr-hero-btns { justify-content:center; }
      .cr-testi-slide { flex:0 0 100%; }
      .cr-apply-wrap { grid-template-columns:1fr; }
      .cr-blob-decor { display:none; }
      .cr-form-row { grid-template-columns:1fr; }
      .cr-timeline-line { left:18px; }
      .cr-step { grid-template-columns:36px 1fr; }
      .cr-step-dot-col { grid-column:1; grid-row:1; padding-top:12px; }
      .cr-step-card-left,
      .cr-step-card-right { grid-column:2; grid-row:1; margin:0 0 0 12px; }
      .cr-step-empty-left,
      .cr-step-empty-right { display:none; }
      .cr-values-wrap { padding:36px 24px; }
      .cr-life-grid { grid-template-columns:1fr 1fr; height:auto; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────────────────────
   REVEAL HOOK
───────────────────────────────────────────────────────────── */
function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}s`;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("cr-visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

/* ─────────────────────────────────────────────────────────────
   FAQ ITEM
───────────────────────────────────────────────────────────── */
function FaqItem({ q, a, delay }) {
  const [open, setOpen] = useState(false);
  const ref = useReveal(delay);
  return (
    <div ref={ref} className={`cr-faq-item cr-reveal${open ? " open" : ""}`}>
      <div className="cr-faq-q" onClick={() => setOpen(p => !p)}>
        {q}
        <span className="cr-faq-icon">+</span>
      </div>
      <div className="cr-faq-body">{a}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   TESTIMONIAL SLIDER
───────────────────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    quote: "Knowing that my work directly contributes to improving healthcare access for thousands of people in Odisha is incredibly motivating. This is the most purpose-driven role I have ever had.",
    name: "Yash Bal", role: "Marketing Specialist, Kolkata",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    quote: "Working at L1 Way to Healthcare has been a fantastic experience. The company is committed to continuous learning, and I've been able to grow my skills faster than anywhere else in my career.",
    name: "Ankita Bas", role: "Software Engineer, Bhubaneswar",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    quote: "The team culture here is unlike anywhere I've worked. Everyone supports each other and there's a genuine drive to do meaningful work in healthcare technology.",
    name: "Suresh Mohanty", role: "Product Manager, Odisha",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
  },
  {
    quote: "The flexible work environment and continuous learning programs have allowed me to develop new skills while making a real impact in patient outcomes across the region.",
    name: "Priya Nayak", role: "UX Designer, Bhubaneswar",
    img: "https://randomuser.me/api/portraits/women/29.jpg",
  },
];

function TestiSlider() {
  const [idx, setIdx] = useState(0);
  const perPage = typeof window !== "undefined" && window.innerWidth < 820 ? 1 : 2;
  const pages = Math.ceil(TESTIMONIALS.length / perPage);
  const prev = () => setIdx(p => (p - 1 + pages) % pages);
  const next = () => setIdx(p => (p + 1) % pages);
  return (
    <div className="cr-testi-wrap">
      <button type="button" className="cr-slider-btn cr-slider-prev" onClick={prev} aria-label="Previous testimonials"><IconChevL /></button>
      <div className="cr-testi-slider">
        <div className="cr-testi-track" style={{ transform:`translateX(-${idx * 100}%)` }}>
          {Array.from({ length: pages }).map((_, pi) => (
            <React.Fragment key={pi}>
              {TESTIMONIALS.slice(pi * perPage, pi * perPage + perPage).map((t, ti) => (
                <div key={ti} className="cr-testi-slide">
                  <div className="cr-testi-card">
                    <div className="cr-quote">"</div>
                    <div className="cr-stars" aria-label="5 out of 5 stars"><CrStarRow n={5} size={15} /></div>
                    <p>{t.quote}</p>
                    <div className="cr-testi-author">
                      <img className="cr-avatar" src={t.img} alt={t.name} />
                      <div>
                        <div className="cr-author-name">{t.name}</div>
                        <div className="cr-author-role">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
      <button type="button" className="cr-slider-btn cr-slider-next" onClick={next} aria-label="Next testimonials"><IconChevR /></button>
      <div className="cr-slider-dots">
        {Array.from({ length: pages }).map((_, i) => (
          <div key={i} className={`cr-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MINI CALENDAR
───────────────────────────────────────────────────────────── */
function MiniCalendar() {
  const [selected, setSelected] = useState(14);
  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];
  const dates = [
    null,null,null,1,2,3,4,5,6,7,8,9,10,11,
    12,13,14,15,16,17,18,19,20,21,22,23,24,25,
    26,27,28,29,30,null,null,
  ];
  return (
    <div className="cr-calendar">
      <div className="cr-cal-header">
        <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, display: "flex" }} aria-label="Previous month"><IconChevL /></button>
        <span>May 2026</span>
        <button type="button" style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", padding: 0, display: "flex" }} aria-label="Next month"><IconChevR /></button>
      </div>
      <div className="cr-cal-grid">
        {days.map(d => <div key={d} className="cr-cal-cell head">{d}</div>)}
        {dates.map((d, i) => (
          <div key={i}
            className={`cr-cal-cell${d === selected ? " active" : ""}${!d ? " head" : ""}`}
            onClick={() => d && setSelected(d)}>
            {d || ""}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   APPLY FORM
───────────────────────────────────────────────────────────── */
function ApplyForm() {
  const [fileName, setFileName] = useState(null);
  return (
    <div className="cr-apply-right">
      <h3>Apply Now</h3>
      <p>Fill out the form below to get in touch with our team.</p>
      <div className="cr-form-row">
        <div className="cr-field">
          <label>Full Name <span>*</span></label>
          <input type="text" placeholder="Your name" />
        </div>
        <div className="cr-field">
          <label>Phone <span>*</span></label>
          <input type="tel" placeholder="+91 00000 00000" />
        </div>
      </div>
      <div className="cr-form-row">
        <div className="cr-field">
          <label>Role <span>*</span></label>
          <input type="text" placeholder="Position applied for" />
        </div>
        <div className="cr-field">
          <label>Category <span>*</span></label>
          <select defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Clinical</option>
            <option>Operations</option>
            <option>Design</option>
            <option>Data & Analytics</option>
          </select>
        </div>
      </div>
      <div className="cr-field" style={{ marginBottom:14 }}>
        <label>Brief About Yourself <span>*</span></label>
        <textarea placeholder="Tell us about your experience and why you want to join..." />
      </div>
      <div className="cr-field" style={{ marginBottom:14 }}>
        <label>Upload Resume <span>*</span></label>
        <div className="cr-upload-area" onClick={() => document.getElementById("cr-file-input").click()}>
          <input id="cr-file-input" type="file" style={{ display:"none" }} accept=".pdf,.doc,.docx"
            onChange={e => setFileName(e.target.files[0]?.name)} />
          <div className="cr-upload-icon"><IconDocument /></div>
          {fileName
            ? <p><span>{fileName}</span></p>
            : <p>Drop your file here or <span>browse</span><br/><small>PDF, DOC, DOCX – Max 5MB</small></p>}
        </div>
      </div>
      <div className="cr-field" style={{ marginBottom:14 }}>
        <label>Preferred Interview Date</label>
        <MiniCalendar />
      </div>
      <div className="cr-field" style={{ marginBottom:0 }}>
        <label>Email <span>*</span></label>
        <input type="email" placeholder="you@example.com" />
      </div>
      <button type="button" className="cr-btn cr-btn-grad cr-submit">Submit Application <IconArrowRight /></button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────────────────────────── */
const IconTarget = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
const IconBook   = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
const IconUsers  = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconHeart  = () => <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#2bbfbf" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const CheckIcon  = () => <svg width="11" height="11" fill="none" viewBox="0 0 24 24" strokeWidth="3"><polyline points="20 6 9 17 4 12" stroke="#fff" strokeLinecap="round" strokeLinejoin="round"/></svg>;

/** Line-style SVGs (Flaticon-style outline packs). Attribution: https://www.flaticon.com/ */
const CrStarRow = ({ n = 5, size = 15 }) => (
  <span className="cr-star-row" aria-hidden>
    {Array.from({ length: n }).map((_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    ))}
  </span>
);
const IconChevL = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="15 18 9 12 15 6"/></svg>
);
const IconChevR = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="9 18 15 12 9 6"/></svg>
);
const IconArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M12 5l7 7-7 7"/></svg>
);
const IconTrophy = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);
const IconLaptop = ({ stroke = "#fff", s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="4" width="20" height="12" rx="2"/><path d="M6 20h12"/><path d="M12 16v4"/>
  </svg>
);
const IconLayers = ({ stroke = "#fff", s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>
);
const IconMegaphone = ({ stroke = "#fff", s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>
  </svg>
);
const IconHospital = ({ stroke = "#fff", s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 6v4"/><path d="M14 8h-4"/><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M9 22v-4h6v4"/>
  </svg>
);
const IconBarChart = ({ stroke = "#fff", s = 22 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>
  </svg>
);
const IconStethoscope = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4.8 2.3A.5.5 0 1 1 5 3v1"/><path d="M6 3a2 2 0 0 0-2 2v5a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2"/><path d="M10 2v2"/><path d="M14 2v2"/><path d="M19.5 12.5a3.5 3.5 0 1 1-5 5L14 16"/>
  </svg>
);
const IconBooks = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/>
  </svg>
);
const IconHomeSm = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const IconPlane = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>
  </svg>
);
const IconCoins = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16 16 2 2 4-4"/>
  </svg>
);
const IconLotus = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 3c-2 3-6 4-6 9a6 6 0 0 0 12 0c0-5-4-6-6-9Z"/><path d="M12 12v9"/><path d="M8 21h8"/>
  </svg>
);
const IconBaby = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16h4"/><path d="M12 3a7 7 0 1 0 7 7c0-2-1-3-2-3h-1l-1-1"/><path d="M12 3v1"/>
  </svg>
);
const IconGradCap = ({ stroke = "#1a2e35", s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);
const IconDocument = ({ stroke = "var(--teal)", s = 36 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
);
const IconFlame = ({ stroke = "currentColor", s = 12 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 20c0 2-1.5 3-3.5 3S4 22 4 20a2.5 2.5 0 0 1 2.45-2.5"/><path d="M12 2c.5 3.5 4 6.5 4 10a4 4 0 1 1-8 0c0-2 1-3.5 2.5-5.5C9 8 10 6 12 2z"/>
  </svg>
);
const IconSpark = ({ stroke = "currentColor", s = 12 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m12 3-1.9 5.8-6.1.1 4.9 3.6-1.9 5.9 4.9-3.6 4.9 3.6-1.9-5.9 4.9-3.6-6.1-.1z"/>
  </svg>
);
const IconMedCross = ({ stroke = "var(--teal)", s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <path d="M12 2v20M5 9h14"/>
  </svg>
);
const ValHeart = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const ValSprout = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 20h10"/><path d="M12 20V10"/><path d="M12 10c-2-4-8-4-8 2a6 6 0 0 0 8 0"/><path d="M12 10c2-4 8-4 8 2a6 6 0 0 1-8 0"/></svg>;
const ValFlask = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 2v7.76a8 8 0 0 1-1.79 4.24L4 22h16l-4.21-7.99A8 8 0 0 1 14 9.76V2"/><line x1="8" y1="2" x2="16" y2="2"/></svg>;
const ValGlobe = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
const ValRocket = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>;
const ValHandshake = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m11 17 2 2a1.74 1.74 0 1 0 3-3l-3-3"/><path d="m14 14 2.41 2.41a1.74 1.74 0 1 0 3-3L16 10"/><path d="m3 11 3 3"/><path d="m6 8 3-3 3 3"/><path d="m9 11 3-3 3 3"/><path d="M12 8v13"/><path d="M8 8H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1"/></svg>;

function perkIconEl(key) {
  const p = { stroke: "#1a2e35", s: 22 };
  switch (key) {
    case "health": return <IconStethoscope {...p} />;
    case "books": return <IconBooks {...p} />;
    case "home": return <IconHomeSm {...p} />;
    case "plane": return <IconPlane {...p} />;
    case "coins": return <IconCoins {...p} />;
    case "lotus": return <IconLotus {...p} />;
    case "baby": return <IconBaby {...p} />;
    case "grad": return <IconGradCap {...p} />;
    default: return <IconStethoscope {...p} />;
  }
}

function deptIconEl(key) {
  const w = { stroke: "#fff", s: 22 };
  switch (key) {
    case "laptop": return <IconLaptop {...w} />;
    case "layers": return <IconLayers {...w} />;
    case "megaphone": return <IconMegaphone {...w} />;
    case "hospital": return <IconHospital {...w} />;
    case "chart": return <IconBarChart {...w} />;
    default: return <IconLaptop {...w} />;
  }
}

const DEPARTMENTS = [
  {
    iconKey: "laptop", name: "Engineering & Tech", count: "8 openings",
    desc: "Build the digital infrastructure that powers healthcare delivery across Odisha. Work on cutting-edge telemedicine platforms, data pipelines, and mobile-first patient apps.",
    tags: ["React", "Node.js", "Python", "AWS", "ML/AI"],
  },
  {
    iconKey: "layers", name: "Product & Design", count: "4 openings",
    desc: "Shape how patients and providers interact with our platform. Drive product strategy and design experiences that are intuitive, accessible, and genuinely life-improving.",
    tags: ["Product Strategy", "UX Research", "Figma", "Prototyping"],
  },
  {
    iconKey: "megaphone", name: "Marketing & Growth", count: "3 openings",
    desc: "Tell the story of healthcare transformation in Odisha. Drive awareness, build communities, and create campaigns that connect people with the care they need.",
    tags: ["Content", "SEO", "Performance Marketing", "Social Media"],
  },
  {
    iconKey: "hospital", name: "Clinical Operations", count: "6 openings",
    desc: "Bring healthcare expertise to the ground. Coordinate with providers, manage clinical workflows, and ensure patients across rural Odisha receive quality care.",
    tags: ["Care Coordination", "Telemedicine", "EHR", "Patient Relations"],
  },
  {
    iconKey: "chart", name: "Data & Analytics", count: "3 openings",
    desc: "Turn healthcare data into actionable insights. Help us improve patient outcomes, optimise operations, and make evidence-driven decisions at every level.",
    tags: ["SQL", "Python", "Tableau", "Statistics", "Healthcare Data"],
  },
];

function DeptPanel() {
  const [active, setActive] = useState(0);
  const d = DEPARTMENTS[active];
  return (
    <div className="cr-dept-wrap">
      <div className="cr-dept-list">
        {DEPARTMENTS.map((dep, i) => (
          <div key={i}
            className={`cr-dept-item${i === active ? " active" : ""}`}
            onClick={() => setActive(i)}>
            <div className="cr-dept-icon-wrap">
              {deptIconEl(dep.iconKey)}
            </div>
            <div className="cr-dept-info">
              <h4>{dep.name}</h4>
              <span>{dep.count}</span>
            </div>
            <span className="cr-dept-arrow" aria-hidden><IconChevR /></span>
          </div>
        ))}
      </div>
      <div className="cr-dept-visual">
        <h3>{d.name}</h3>
        <p>{d.desc}</p>
        <div className="cr-dept-tags">
          {d.tags.map((t, i) => <span key={i} className="cr-dept-tag">{t}</span>)}
        </div>
        <div className="cr-dept-openings">
          <span className="cr-hiring-live"><span className="cr-hiring-dot" aria-hidden />Currently hiring:</span>
          <strong>{d.count}</strong>
        </div>
        <a href="#apply" className="cr-btn" style={{ marginTop: 20, display: "inline-flex", alignItems: "center", gap: 8 }}>
          View Roles <IconArrowRight />
        </a>
      </div>
    </div>
  );
}

const CLINICAL_TEAM = [
  {
    name: "Dr. Ananya Mishra",
    role: "Chief Medical Advisor",
    spec: "Internal medicine",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=640&q=80",
    snippet: "Guides clinical safety reviews and telehealth protocols for rural outreach.",
    detail: "Dr. Mishra chairs our clinical governance forum, ensuring every product release is reviewed against NABH-aligned standards and ground realities in Odisha’s PHCs.",
  },
  {
    name: "Dr. Rohan Varma",
    role: "Lead, Telemedicine",
    spec: "Family physician",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=640&q=80",
    snippet: "Pairs frontline experience with product feedback loops from district hospitals.",
    detail: "He runs monthly “doctor office hours” with our engineering teams so roadmap priorities stay tied to real consultation workflows and patient wait times.",
  },
  {
    name: "Dr. Sneha Patnaik",
    role: "Women & child health",
    spec: "Pediatrics",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=640&q=80",
    snippet: "Shapes maternal and newborn care pathways on the platform.",
    detail: "Her team co-designs care plans with community health workers so families in remote blocks get consistent follow-ups after discharge.",
  },
  {
    name: "Dr. Vikram Das",
    role: "Clinical informatics",
    spec: "EHR & quality",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=640&q=80",
    snippet: "Bridges data quality, audits, and clinician tooling for safer decisions.",
    detail: "Vikram leads interoperability checks with partner hospitals and mentors analysts on how to read clinical signals without losing the human story behind the chart.",
  },
];

function DoctorsStrip() {
  const [sel, setSel] = useState(0);
  const active = CLINICAL_TEAM[sel];
  return (
    <div>
      <div className="cr-doc-grid">
        {CLINICAL_TEAM.map((doc, i) => (
          <button
            key={doc.name}
            type="button"
            className={`cr-doc-card${i === sel ? " cr-doc-active" : ""}`}
            onClick={() => setSel(i)}
            aria-pressed={i === sel}>
            <div className="cr-doc-photo">
              <img src={doc.img} alt={`Portrait of ${doc.name}`} loading="lazy" decoding="async" />
            </div>
            <div className="cr-doc-cap">
              <div className="cr-doc-pill"><IconMedCross stroke="var(--teal)" s={14} />Clinical</div>
              <h4>{doc.name}</h4>
              <div className="cr-doc-role">{doc.role} · {doc.spec}</div>
              <p className="cr-doc-snippet">{doc.snippet}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="cr-doc-detail" key={active.name}>
        <p><strong>Why this matters for candidates:</strong> {active.detail} Select another card to explore how each advisor influences our roadmap, culture, and patient outcomes.</p>
      </div>
      <p style={{ textAlign: "center", marginTop: 18, fontSize: 12, color: "var(--text)", opacity: 0.85 }}>
        Icons in line style inspired by{" "}
        <a href="https://www.flaticon.com/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", fontWeight: 700 }}>Flaticon</a> contributors — thank you for the design community&apos;s shared visual language.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const MISSION_CARDS = [
  { icon:<IconTarget/>, title:"Real Impact",       desc:"Your work directly contributes to improving healthcare outcomes and making a tangible difference in people's lives across Odisha." },
  { icon:<IconBook/>,   title:"Growth & Learning", desc:"We invest in our team with continuous learning opportunities, mentorship programs, and a clear path to career advancement." },
  { icon:<IconUsers/>,  title:"Vibrant Culture",   desc:"Join a diverse team of passionate professionals who support each other, share ideas and celebrate success together." },
  { icon:<IconHeart/>,  title:"Purpose-Driven",    desc:"Every role here — from engineering to clinical — plays a direct part in making quality healthcare accessible to all." },
];

const STEPS = [
  {
    n:"01", label:"Step 1", title:"Apply Online",
    desc:"Submit your resume and details through our simple application portal. It only takes a few minutes.",
    right:false,
    icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  },
  {
    n:"02", label:"Step 2", title:"Initial Screening",
    desc:"Our talent team will review your application and conduct a short screening call to learn more about you — typically within 5 business days.",
    right:true,
    icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.79a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  },
  {
    n:"03", label:"Step 3", title:"Interview & Assessment",
    desc:"You'll have interviews with the hiring manager and team members, along with a skills-based assessment relevant to your role.",
    right:false,
    icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  },
  {
    n:"04", label:"Step 4", title:"Offer & Onboarding",
    desc:"If you're a great fit, we'll extend a competitive offer and guide you through a warm, structured onboarding experience.",
    right:true,
    icon:<svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  },
];

const FAQS = [
  { q:"What does the hiring process look like?",        a:"Our process has four stages: application, initial screening call, interview & assessment, and an offer with onboarding support. Most processes complete within 3–4 weeks. We keep every candidate informed at each stage." },
  { q:"What is the company culture like?",              a:"We foster a collaborative, inclusive environment where innovation is encouraged. We celebrate wins, support each other through challenges, and believe deeply in work-life balance. We host quarterly team events and monthly learning sessions." },
  { q:"Do you offer remote work or flexible hours?",    a:"Yes — many roles offer hybrid or fully remote arrangements. Flexible hours are available for most positions depending on team needs and role requirements. We trust our team to manage their time responsibly." },
  { q:"What are the opportunities for career growth?",  a:"We offer structured growth paths, regular performance reviews, internal promotions, mentorship programs, and a dedicated learning & development budget for every employee. Many of our senior leaders started in junior roles." },
  { q:"Do you sponsor visas or relocations?",           a:"Yes, for certain senior or specialised roles we do offer relocation assistance within India. Visa sponsorship is evaluated on a case-by-case basis depending on the role and candidate profile." },
  { q:"What benefits and perks do employees get?",      a:"We offer competitive salaries, health insurance for you and your family, flexible PTO, annual wellness allowance, learning & certification budget, home office stipend for remote roles, and regular team outings." },
];

const PERKS = [
  { iconKey: "health", bg: "linear-gradient(135deg,#e8f9f9,#cef3f3)", title: "Health Insurance", desc: "Comprehensive health coverage for you and your family including dental and vision." },
  { iconKey: "books", bg: "linear-gradient(135deg,#f0fff4,#c6f6d5)", title: "L&D Budget", desc: "Annual budget for courses, certifications, books, and conferences of your choice." },
  { iconKey: "home", bg: "linear-gradient(135deg,#fef3e2,#fde8b7)", title: "Flexible Working", desc: "Hybrid and remote options with flexible hours to support your best work." },
  { iconKey: "plane", bg: "linear-gradient(135deg,#ede9fe,#ddd6fe)", title: "Annual Retreats", desc: "Company-wide retreats and team-building events to connect and celebrate." },
  { iconKey: "coins", bg: "linear-gradient(135deg,#fce7f3,#fbcfe8)", title: "Competitive Pay", desc: "Market-leading salaries with performance bonuses and equity participation." },
  { iconKey: "lotus", bg: "linear-gradient(135deg,#e0f2fe,#bae6fd)", title: "Wellness Allowance", desc: "Monthly wellness stipend for gym, meditation, or any activity that keeps you well." },
  { iconKey: "baby", bg: "linear-gradient(135deg,#f0fff4,#dcfce7)", title: "Parental Leave", desc: "Generous paid parental leave for all new parents, regardless of gender." },
  { iconKey: "grad", bg: "linear-gradient(135deg,#fef9c3,#fef08a)", title: "Mentorship Program", desc: "Structured mentorship pairing with senior leaders across the organisation." },
];

const VALUES = [
  { Icon: ValHeart, title: "Patient First", desc: "Every decision we make starts with asking: how does this help the patient?" },
  { Icon: ValSprout, title: "Grow Together", desc: "We invest in each other's growth as much as we invest in the product." },
  { Icon: ValFlask, title: "Evidence-Based", desc: "We make decisions grounded in data, research, and clinical expertise." },
  { Icon: ValGlobe, title: "Inclusive Access", desc: "Quality healthcare should be available to every person in every district." },
  { Icon: ValRocket, title: "Move Fast", desc: "We ship, learn, and iterate quickly while maintaining quality and safety." },
  { Icon: ValHandshake, title: "Radical Honesty", desc: "We communicate openly, give direct feedback, and build real trust." },
];

const MARQUEE_ITEMS = [
  "Healthcare Innovation","Purpose-Driven Work","Remote-Friendly","Competitive Pay",
  "Learning & Growth","Inclusive Culture","Odisha Impact","Work-Life Balance",
  "Healthcare Innovation","Purpose-Driven Work","Remote-Friendly","Competitive Pay",
  "Learning & Growth","Inclusive Culture","Odisha Impact","Work-Life Balance",
];

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
export const Careers = () => {
  const rMiss  = useReveal(0);
  const rStats = useReveal(0);
  const rDocs  = useReveal(0);
  const rPerks = useReveal(0);
  const rDept  = useReveal(0);
  const rPath  = useReveal(0);
  const rLife  = useReveal(0);
  const rTesti = useReveal(0);
  const rFaq   = useReveal(0);
  const rApply = useReveal(0);

  return (
    <>
      <CustomCursor />
      <CareersStyles />
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="lt-home-type">

        {/* ══ HERO ════════════════════════════════════════════════ */}
        <section className="cr-hero">
          <div className="cr-hero-inner">
            <div className="cr-hero-copy">
              <div className="cr-hero-eyebrow">
                <span />&nbsp;We're hiring across Odisha
              </div>
              <h1>
                Build Your Career,<br />
                Transform <em>Healthcare</em>
              </h1>
              <p>
                Join the L1 Way to Healthcare team and work on solutions that are
                making a real, lasting difference in Odisha and beyond.
              </p>
              <div className="cr-hero-btns">
                <a href="#open-positions" className="cr-btn cr-btn-grad" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  View Open Positions <IconArrowRight />
                </a>
                <a href="#about-culture" className="cr-btn cr-btn-outline">
                  Our Culture
                </a>
              </div>
              <div className="cr-hero-stats">
                {[
                  { num: "200+", label: "Team Members" },
                  { num: "28", label: "Open Roles" },
                  { num: "4.8", label: "Glassdoor Rating", rating: true },
                  { num: "96%", label: "Retention Rate" },
                ].map((s, i) => (
                  <div key={i} className="cr-hstat">
                    {s.rating ? (
                      <div className="cr-hstat-num-row">
                        <div className="cr-hstat-num">{s.num}</div>
                        <CrStarRow n={5} size={13} />
                      </div>
                    ) : (
                      <div className="cr-hstat-num">{s.num}</div>
                    )}
                    <div className="cr-hstat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="cr-hero-img">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80"
                alt="Healthcare team smiling"
              />
              <div className="cr-hero-badge">
                <div className="cr-hero-badge-icon"><IconTrophy /></div>
                <div className="cr-hero-badge-text">
                  <strong>Best Place to Work</strong>
                  <span>Healthcare Sector 2025</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ MARQUEE STRIP ══════════════════════════════════════ */}
        <div className="cr-marquee-strip">
          <div className="cr-marquee-track">
            {MARQUEE_ITEMS.map((item, i) => (
              <div key={i} className="cr-marquee-item">
                <span className="cr-marquee-dot" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* ══ MORE THAN A JOB ════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--white)" }} id="about-culture">
          <div className="cr-sec-inner">
            <div ref={rMiss} className="cr-sec-head cr-reveal">
              <div className="cr-label">Why Join Us</div>
              <h2>More Than a Job, It's a Mission.</h2>
              <p>We're committed to fostering a culture of growth, innovation, and genuine human impact across Odisha.</p>
            </div>
            <div className="cr-mission-grid">
              {MISSION_CARDS.map((c, i) => {
                const r = useReveal(i * 0.1);
                return (
                  <div key={i} ref={r} className="cr-mcard cr-reveal">
                    <div className="cr-mcard-icon">{c.icon}</div>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </div>
                );
              })}
            </div>
            <p style={{ textAlign: "center", maxWidth: 720, margin: "36px auto 0", fontSize: 15, color: "var(--text)", lineHeight: 1.75 }}>
              Whether you write code, coordinate care, or craft campaigns, you will sit in reviews with clinicians, visit field sites, and see feedback loops close quickly — because healthcare products only work when doctors, nurses, and patients trust them.
            </p>
          </div>
        </section>

        {/* ══ STATS BAND ══════════════════════════════════════════ */}
        <div className="cr-stats-band">
          <div ref={rStats} className="cr-stats-grid cr-reveal">
            {[
              { num: "50K+", label: "Patients Served Monthly" },
              { num: "200+", label: "Team Members Across India" },
              { num: "12", label: "Districts Covered in Odisha" },
              { num: "4.8", label: "Employee Satisfaction Score", rating: true },
            ].map((s, i) => (
              <div key={i} className="cr-stat-card">
                {s.rating ? (
                  <div className="cr-stat-num-row">
                    <div className="cr-stat-num">{s.num}</div>
                    <CrStarRow n={5} size={14} />
                  </div>
                ) : (
                  <div className="cr-stat-num">{s.num}</div>
                )}
                <div className="cr-stat-label">{s.label}</div>
                <div className="cr-stat-divider" />
              </div>
            ))}
          </div>
        </div>

        {/* ══ CLINICAL LEADERSHIP (interactive) ═══════════════════ */}
        <section className="cr-sec" style={{ background: "var(--white)" }}>
          <div className="cr-sec-inner">
            <div ref={rDocs} className="cr-sec-head cr-reveal">
              <div className="cr-label">Clinical voices</div>
              <h2>Doctors & advisors shaping our roadmap</h2>
              <p>
                Meet a few of the physicians who work alongside product, data, and operations — keeping patient safety and clinical credibility at the centre of everything we ship.
              </p>
            </div>
            <DoctorsStrip />
          </div>
        </section>

        {/* ══ PERKS & BENEFITS ════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--light)" }}>
          <div className="cr-sec-inner">
            <div ref={rPerks} className="cr-sec-head cr-reveal">
              <div className="cr-label">Benefits</div>
              <h2>Perks That Make a Difference</h2>
              <p>We take care of our team so our team can take care of patients. Here's what we offer every employee.</p>
            </div>
            <div className="cr-perks-grid">
              {PERKS.map((p, i) => {
                const r = useReveal(i * 0.06);
                return (
                  <div key={i} ref={r} className="cr-perk cr-reveal">
                    <div className="cr-perk-icon" style={{ background: p.bg }}>
                      {perkIconEl(p.iconKey)}
                    </div>
                    <div>
                      <h4>{p.title}</h4>
                      <p>{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══ OUR VALUES ══════════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--white)" }}>
          <div className="cr-sec-inner">
            <div className="cr-values-wrap">
              <div className="cr-values-head">
                <h2>The Values We Live By</h2>
                <p>These aren't words on a wall — they're the principles that guide how we work, hire, and grow together every day.</p>
              </div>
              <div className="cr-values-grid">
                {VALUES.map((v, i) => {
                  const V = v.Icon;
                  return (
                  <div key={i} className="cr-value-card">
                    <div className="cr-value-icon"><V /></div>
                    <h4>{v.title}</h4>
                    <p>{v.desc}</p>
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ══ DEPARTMENTS ═════════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--light)" }}>
          <div className="cr-sec-inner">
            <div ref={rDept} className="cr-sec-head cr-reveal">
              <div className="cr-label">Teams</div>
              <h2>Find Your Team</h2>
              <p>We work across diverse disciplines to deliver healthcare at scale. Explore each department to find where you belong.</p>
            </div>
            <DeptPanel />
          </div>
        </section>

        {/* ══ OPEN POSITIONS ══════════════════════════════════════ */}
        <section id="open-positions" className="cr-sec" style={{ background:"var(--white)", padding:"56px 28px" }}>
          <div className="cr-sec-inner">
            <div className="cr-sec-head" style={{ marginBottom:36 }}>
              <div className="cr-label">Now Hiring</div>
              <h2>Open Positions</h2>
              <p>Explore current openings and find a role where you can thrive and make a difference.</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))", gap:20 }}>
              {[
                { role: "Software Engineer", dept: "Engineering", type: "Full-time · Remote", tag: "hot" },
                { role: "Product Manager", dept: "Product", type: "Full-time · Hybrid", tag: "" },
                { role: "UX/UI Designer", dept: "Design", type: "Full-time · Bhubaneswar", tag: "new" },
                { role: "Marketing Specialist", dept: "Marketing", type: "Full-time · Hybrid", tag: "" },
                { role: "Clinical Coordinator", dept: "Clinical", type: "Full-time · Odisha", tag: "hot" },
                { role: "Data Analyst", dept: "Analytics", type: "Full-time · Remote", tag: "new" },
                { role: "DevOps Engineer", dept: "Engineering", type: "Full-time · Remote", tag: "" },
                { role: "Telemedicine Specialist", dept: "Clinical", type: "Full-time · Bhubaneswar", tag: "" },
                { role: "Content Strategist", dept: "Marketing", type: "Part-time · Remote", tag: "" },
              ].map((job, i) => {
                const r = useReveal(i * 0.06);
                return (
                  <div key={i} ref={r} className="cr-mcard cr-reveal" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <h3 style={{ marginBottom: 0 }}>{job.role}</h3>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                        <span style={{ background: "var(--teal-light)", color: "var(--teal)", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 50, whiteSpace: "nowrap", border: "1px solid var(--teal)" }}>{job.dept}</span>
                        <div className="cr-job-tags">
                          {job.tag === "hot" && (
                            <span className="cr-job-tag cr-job-tag-hot"><IconFlame />Hot</span>
                          )}
                          {job.tag === "new" && (
                            <span className="cr-job-tag cr-job-tag-new"><IconSpark />New</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: 12.5, color: "var(--text)" }}>{job.type}</p>
                    <a href="#apply" className="cr-btn cr-btn-teal" style={{ marginTop: 8, fontSize: 13, padding: "9px 20px", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 6 }}>
                      Apply <IconArrowRight />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══ LIFE AT L1 – PHOTO GRID ═════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--light)" }}>
          <div className="cr-sec-inner">
            <div ref={rLife} className="cr-sec-head cr-reveal">
              <div className="cr-label">Life at L1</div>
              <h2>See What It's Like to Work Here</h2>
              <p>From team offsites to patient impact moments — here's a glimpse into life at L1 Way to Healthcare.</p>
            </div>
            <div className="cr-life-grid">
              {[
                { src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80", label: "Clinical rounds" },
                { src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80", label: "Innovation workshops" },
                { src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80", label: "Inclusive culture" },
                { src: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&q=80", label: "Healthcare impact" },
                { src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700&q=80", label: "Team collaboration" },
              ].map((img, i) => (
                <div key={i} className="cr-life-img">
                  <img src={img.src} alt={img.label} loading="lazy" decoding="async" />
                  <div className="cr-life-overlay"><span>{img.label}</span></div>
                </div>
              ))}
            </div>
            <div className="cr-life-subrow">
              {[
                { src: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80", label: "Hospital partners" },
                { src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&q=80", label: "Doctor-led design reviews" },
                { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80", label: "Women & child health" },
              ].map((img, i) => (
                <div key={`sub-${i}`} className="cr-life-img">
                  <img src={img.src} alt={img.label} loading="lazy" decoding="async" />
                  <div className="cr-life-overlay"><span>{img.label}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ HIRING PATH ════════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--white)" }}>
          <div className="cr-sec-inner">
            <div ref={rPath} className="cr-sec-head cr-reveal">
              <div className="cr-label">Recruitment</div>
              <h2>Your Path to Joining Our Team</h2>
              <p>Our recruitment process is designed to be clear, transparent, and respectful of your time.</p>
            </div>
            <div className="cr-timeline-wrap">
              <div className="cr-timeline-line" />
              {STEPS.map((s, i) => {
                const r = useReveal(i * 0.13);
                return (
                  <div key={i} ref={r} className="cr-step cr-reveal">
                    {!s.right ? (
                      <div className="cr-step-card cr-step-card-left">
                        <div className="cr-step-icon">{s.icon}</div>
                        <div className="cr-step-label">{s.label}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                      </div>
                    ) : <div className="cr-step-empty-left" />}
                    <div className="cr-step-dot-col">
                      <div className="cr-step-dot">{s.n}</div>
                    </div>
                    {s.right ? (
                      <div className="cr-step-card cr-step-card-right">
                        <div className="cr-step-icon">{s.icon}</div>
                        <div className="cr-step-label">{s.label}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                      </div>
                    ) : <div className="cr-step-empty-right" />}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIALS ════════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--light)" }}>
          <div className="cr-sec-inner">
            <div ref={rTesti} className="cr-sec-head cr-reveal">
              <div className="cr-label">Testimonials</div>
              <h2>Hear from Our Team</h2>
              <p>Our employees love the culture of growth, innovation, and meaningful impact.</p>
            </div>
            <TestiSlider />
          </div>
        </section>

        {/* ══ FAQ ════════════════════════════════════════════════ */}
        <section className="cr-sec" style={{ background:"var(--white)" }}>
          <div className="cr-sec-inner">
            <div ref={rFaq} className="cr-sec-head cr-reveal">
              <div className="cr-label">FAQs</div>
              <h2>Questions About Your Career with Us?</h2>
              <p>We've got answers to the most common questions to help you with your application.</p>
            </div>
            <div className="cr-faq-list">
              {FAQS.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} delay={i * 0.07} />
              ))}
            </div>
          </div>
        </section>

        {/* ══ APPLY NOW ══════════════════════════════════════════ */}
        <section id="apply" className="cr-sec" style={{ background:"var(--light)" }}>
          <div className="cr-sec-inner">
            <div ref={rApply} className="cr-apply-wrap cr-reveal">
              <div className="cr-apply-left">
                <h2>Ready to Make a <em>Difference?</em></h2>
                <p>Join a team that's building the future of healthcare in Odisha. We'd love to hear from you — no matter where you are in your career journey.</p>
                <div className="cr-apply-checklist">
                  {[
                    "Competitive salary & benefits package",
                    "Flexible remote and hybrid work options",
                    "Mentorship from industry leaders",
                    "Real impact on patient outcomes",
                    "Clear career growth pathways",
                  ].map((item, i) => (
                    <div key={i} className="cr-check-item">
                      <div className="cr-check-dot"><CheckIcon /></div>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="cr-blob-decor" />
              </div>
              <ApplyForm />
            </div>
          </div>
        </section>

        {/* ══ CTA BAND ═══════════════════════════════════════════ */}
        <section className="cr-cta-band">
          <h2>Don't See the Right Role Yet?</h2>
          <p>Send us your CV anyway. We're always growing and love meeting talented people who care about healthcare.</p>
          <div className="cr-cta-btns">
            <a href="#apply" className="cr-btn cr-btn-grad">Send Open Application</a>
            <a href="mailto:careers@l1healthcare.com" className="cr-btn cr-btn-outline">Email Our Team</a>
          </div>
        </section>

        </div>
        {/* ══ NEWSLETTER + FOOTER ════════════════════════════════ */}
        <NewsletterSection
          title="Ready to Begin Your Journey to Wellness?"
          text="Whether you are a patient, partner, or future team member, we are here to support your next step."
        />
        <SiteFooter />
      </div>
    </>
  );
};

export default Careers;