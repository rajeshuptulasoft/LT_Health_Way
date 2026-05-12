// import React, { useState } from "react";
// import { SiteFooter } from "../components/SiteFooter";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// const S = {
//   teal: "#00b5c8",
//   tealDark: "#0097aa",
//   tealLight: "#e6f9fb",
//   blue: "#1a3c6e",
//   gray: "#666",
//   lightGray: "#f4f8fb",
// };

// export const NeuroIpd = () => {
//   const [active, setActive] = useState(0);
//   const [openFaq, setOpenFaq] = useState(null);

//   const testimonials = [
//     {
//       initials: "S.M.",
//       name: "S. Mishra",
//       role: "Patient, Bhubaneswar",
//       text: "After my stroke I was terrified about recovery. The neurology IPD team monitored me around the clock and designed a personalised rehabilitation plan. Their dedication and expertise made a life-changing difference to my recovery.",
//     },
//     {
//       initials: "P.D.",
//       name: "P. Das",
//       role: "Family Member, Cuttack",
//       text: "My mother was admitted for epilepsy management. The neurologists were incredibly thorough — they reviewed her full history, adjusted her medications, and ensured she was stable before discharge. We felt truly cared for.",
//     },
//     {
//       initials: "R.N.",
//       name: "R. Nanda",
//       role: "Patient, Puri",
//       text: "I was diagnosed with Parkinson's disease and admitted for a comprehensive assessment. The multidisciplinary team — neurologists, physiotherapists, and speech therapists — worked together seamlessly. I left with a clear, manageable care plan.",
//     },
//   ];

//   const faqs = [
//     {
//       q: "What conditions does the Neuro IPD treat?",
//       a: "Our Neuro IPD treats a comprehensive range of neurological conditions including stroke and post-stroke rehabilitation, epilepsy and seizure management, Parkinson's disease, multiple sclerosis, Guillain-Barré syndrome, meningitis, encephalitis, brain and spinal cord injuries, movement disorders, and neuro-rehabilitation following surgery or trauma.",
//     },
//     {
//       q: "What diagnostic technology is available in the department?",
//       a: "Our department is equipped with advanced diagnostic tools including EEG (Electroencephalography) for brain activity monitoring, NCV (Nerve Conduction Velocity) studies, EMG (Electromyography), CT and MRI brain imaging, lumbar puncture facilities, and continuous cardiac and neurological monitoring systems for admitted patients.",
//     },
//     {
//       q: "How is my treatment plan created?",
//       a: "Every patient admitted to our Neuro IPD receives a personalised, multidisciplinary treatment plan. Our team of neurologists, neuro-physiotherapists, speech therapists, nutritionists, and nursing staff collaborate to assess your condition and design a care pathway tailored specifically to your diagnosis, recovery goals, and overall health.",
//     },
//     {
//       q: "What happens after I am discharged?",
//       a: "Discharge from our Neuro IPD is carefully planned to ensure continuity of care. You will receive a detailed discharge summary, a personalised follow-up schedule, physiotherapy and rehabilitation guidance, medication plan, and direct contact details for your neurologist. Our team remains available for post-discharge queries and home-care coordination.",
//     },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="nip-page lt-home-type">

//         {/* ══ HERO ══ */}
//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//           <div className="container">
//             <div className="oip-hero-inner">
//               <div className="oip-hero-text">
//                 <div className="oip-hero-kicker">Neuro IPD</div>
//                 <h1 style={{ marginBottom: 18 }}>
//                   Specialized <span>Neurological Care,</span><br />In a Healing Environment
//                 </h1>
//                 <p style={{ maxWidth: 560, marginBottom: 32 }}>
//                   Our dedicated indoor patient department provides advanced diagnostics and expert treatment for a wide range of neurological conditions, ensuring compassionate and professional care for every patient.
//                 </p>
//                 <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//                   <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>Book a Consultation</a>
//                   <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>Learn More</a>
//                 </div>
//               </div>
//               <div className="oip-hero-media">
//               <div className="oip-hero-img">
//                 <img
//                   src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80"
//                   alt="Neurology department"
//                   style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   onError={(e) => { e.target.style.display = "none"; }}
//                 />
//               </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 2 — Advanced Diagnostics + 2×2 Services ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//               {/* Left */}
//               <div>
//                 <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//                   Advanced Diagnostics & Expert Treatment
//                 </h2>
//                 <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//                   Our neurology department is equipped with state-of-the-art facilities and staffed by a highly experienced team of neurologists and medical professionals, dedicated to diagnosing and treating a broad spectrum of neurological disorders.
//                 </p>
//                 {[
//                   { label: "Specialized Medical Staff", desc: "Our team includes board-certified neurologists, neurosurgeons, and highly trained nurses." },
//                   { label: "Advanced Diagnostics", desc: "We utilise modern technologies like EEG and NCV to ensure accurate diagnosis." },
//                   { label: "Comprehensive Treatment Plans", desc: "Each patient receives a personalised, multidisciplinary plan for effective care and recovery." },
//                 ].map((f, i) => (
//                   <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//                     <i className="fas fa-check" style={{ color: S.teal, flexShrink: 0, marginTop: 2, fontSize: 13 }} aria-hidden />
//                     <div>
//                       <strong style={{ color: S.blue }}>{f.label}: </strong>
//                       <span style={{ color: S.gray }}>{f.desc}</span>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Right 2×2 */}
//               <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//                 {[
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M3 12h4l2-5 3 10 2-7 2 4 2-2h3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//                       </svg>
//                     ),
//                     title: "Stroke Rehabilitation",
//                     desc: "Dedicated care and therapy to regain strength and mobility after a stroke.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//                       </svg>
//                     ),
//                     title: "Epilepsy Management",
//                     desc: "Precise diagnosis and ongoing management of epilepsy with advanced EEG monitoring.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <circle cx="12" cy="6" r="3.5" fill={S.teal} opacity=".8" />
//                         <path d="M7 21v-2a5 5 0 0 1 10 0v2" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinecap="round" />
//                         <path d="M10 14l-2 4M14 14l2 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Movement Disorders",
//                     desc: "Specialised care for conditions like Parkinson's disease and balance disorders.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M9 3C6 3 4 5.5 4 8c0 2 1 3.5 2.5 4.5C5 13.5 4 15 4 17c0 2.5 2 4 5 4h6c3 0 5-1.5 5-4 0-2-1-3.5-2.5-4.5C19 11.5 20 10 20 8c0-2.5-2-5-5-5-1 0-2 .5-3 1.5C11 3.5 10 3 9 3z" fill={S.teal} opacity=".7" />
//                         <path d="M12 8v4M10 10h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Neuro-Rehabilitation",
//                     desc: "Physical, occupational, and speech therapy tailored for neurological recovery.",
//                   },
//                 ].map((s, i) => (
//                   <div
//                     key={i}
//                     style={{ background: S.lightGray, borderRadius: 12, padding: "26px 18px", textAlign: "center", transition: "box-shadow 0.2s" }}
//                     onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 28px rgba(0,181,200,0.18)`)}
//                     onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
//                   >
//                     <div style={{ width: 54, height: 54, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
//                       {s.icon}
//                     </div>
//                     <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.title}</h4>
//                     <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 3 — The Advantages of Our Neurology Department ══ */}
//         <section style={{ padding: "80px 0", background: S.lightGray }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>The Advantages of Our Neurology Department</h2>
//               <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//                 We provide a comprehensive, dedicated environment for neurological care, ensuring the best possible outcomes for our patients.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//               {[
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//                       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//                     </svg>
//                   ),
//                   title: "24/7 Expert Medical Monitoring",
//                   desc: "Our in-house team of neurologists and specialised nurses provides continuous monitoring and immediate response to any changes in a patient's condition.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <circle cx="9" cy="7" r="3" fill={S.teal} />
//                       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
//                       <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill={S.teal} />
//                       <path d="M17 15c2.2 0 4 1.5 4 4" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//                     </svg>
//                   ),
//                   title: "Collaborative Specialist Care",
//                   desc: "Patients benefit from a multidisciplinary team, including neurologists, neuro-physiotherapists, and nurses working together on a single, comprehensive treatment plan.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none" />
//                       <path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8" />
//                     </svg>
//                   ),
//                   title: "A Dedicated Healing Environment",
//                   desc: "Our department provides a structured and supportive environment designed specifically for the care and recovery of neurological patients, ensuring safety and comfort.",
//                 },
//               ].map((b, i) => (
//                 <div
//                   key={i}
//                   style={{ background: "#fff", borderRadius: 14, padding: "36px 28px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
//                   onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,181,200,0.18)`; }}
//                   onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
//                 >
//                   <div style={{ width: 60, height: 60, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
//                     {b.icon}
//                   </div>
//                   <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{b.title}</h3>
//                   <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{b.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 4 — Your Path to Specialized Neurological Care (4-step) ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Your Path to Specialized Neurological Care</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 We've designed a clear and supportive process to ensure a smooth transition for patients.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//               <div style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right,${S.teal},${S.tealDark})`, opacity: 0.22, zIndex: 0 }} />
//               {[
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} /></svg>),
//                   title: "Initial Consultation",
//                   desc: "A comprehensive discussion to understand the patient's symptoms, history, and specific needs.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
//                   title: "Admission & Evaluation",
//                   desc: "Our team reviews medical history and performs an in-depth neurological evaluation to create a personalised treatment plan.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2" /><path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Dedicated Treatment",
//                   desc: "The patient is admitted to our treatment room department where specialists directly care, manage, and monitoring.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Recovery & Discharge",
//                   desc: "We work closely with the patient and family to ensure a smooth transition to home care or follow-up visits.",
//                 },
//               ].map((s, i) => (
//                 <div key={i} style={{ textAlign: "center", position: "relative", zIndex: 1, padding: "0 8px" }}>
//                   <div style={{ width: 54, height: 54, borderRadius: "50%", background: S.tealLight, border: `2px solid ${S.teal}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
//                     {s.icon}
//                   </div>
//                   <div style={{ width: 22, height: 22, borderRadius: "50%", background: S.teal, color: "#fff", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "-10px auto 16px" }}>
//                     {i + 1}
//                   </div>
//                   <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{s.title}</h4>
//                   <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 5 — Testimonials ══ */}
//         <section style={{ padding: "80px 0", background: S.lightGray }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Patient Stories of Recovery</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 Hear from patients and families who have experienced expert neurological care in our dedicated department.
//               </p>
//             </div>
//             <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
//               <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
//                 {[active, (active + 1) % testimonials.length].map((idx) => {
//                   const t = testimonials[idx];
//                   return (
//                     <div key={idx} style={{ background: "#fff", borderRadius: 14, padding: "32px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//                       <div style={{ fontSize: 40, color: S.teal, lineHeight: 1, marginBottom: 12, fontFamily: "Georgia,serif" }}>"</div>
//                       <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>{t.text}</p>
//                       <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                         <div style={{ width: 40, height: 40, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: S.teal, fontSize: 12 }}>{t.initials}</div>
//                         <div>
//                           <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{t.name}</div>
//                           <div style={{ color: S.teal, fontSize: 12 }}>{t.role}</div>
//                         </div>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//               {[-1, 1].map((dir, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setActive((p) => (p + dir + testimonials.length) % testimonials.length)}
//                   style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -52, transform: "translateY(-50%)", background: S.teal, border: "none", color: "#fff", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}
//                 >
//                   {dir === -1 ? "‹" : "›"}
//                 </button>
//               ))}
//               <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
//                 {testimonials.map((_, i) => (
//                   <button key={i} onClick={() => setActive(i)} style={{ width: 10, height: 10, borderRadius: "50%", border: "none", background: i === active ? S.teal : "#ccc", cursor: "pointer", padding: 0 }} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 6 — FAQ ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Your Questions, Answered</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our Neuro IPD.
//               </p>
//             </div>
//             <div style={{ maxWidth: 720, margin: "0 auto" }}>
//               {faqs.map((f, i) => (
//                 <div key={i} style={{ borderBottom: "1px solid #e8eef3" }}>
//                   <button
//                     onClick={() => setOpenFaq(openFaq === i ? null : i)}
//                     style={{ width: "100%", background: "none", border: "none", padding: "20px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}
//                   >
//                     <span style={{ fontWeight: 600, color: S.blue, fontSize: 16 }}>{f.q}</span>
//                     <span style={{ color: S.teal, fontSize: 22, transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
//                   </button>
//                   {openFaq === i && <div style={{ paddingBottom: 20, color: S.gray, lineHeight: 1.8, fontSize: 14 }}>{f.a}</div>}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 7 — CTA ══ */}
//         <section style={{ padding: "80px 0", background: "linear-gradient(135deg,#f0fbfd 0%,#e8f7fa 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
//           <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: S.teal, opacity: 0.07, pointerEvents: "none" }} />
//           <div style={{ position: "absolute", bottom: -60, left: -40, width: 240, height: 240, borderRadius: "50%", background: S.teal, opacity: 0.06, pointerEvents: "none" }} />
//           <div className="container" style={{ position: "relative", zIndex: 1 }}>
//             <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//               Need Expert <span style={{ color: S.teal }}>Neurological Care?</span>
//             </h2>
//             <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//               Our specialist neurology team is ready to provide advanced diagnosis and compassionate inpatient care. Contact us today to arrange a consultation.
//             </p>
//             <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//               <a
//                 href="#"
//                 className="oip-cta-btn"
//                 style={{ display: "inline-block", padding: "15px 40px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s" }}
//                 onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//               >
//                 Book a Consultation
//               </a>
//               <a
//                 href="tel:+918080000000"
//                 style={{ display: "inline-block", border: `2px solid ${S.teal}`, color: S.teal, padding: "15px 40px", borderRadius: 7, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
//                 onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
//               >
//                 Call Us Now
//               </a>
//             </div>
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

/* ── Intersection Observer hook for scroll animations ── */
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

/* ── Animated section wrapper ── */
function AnimatedSection({ children, style, className }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── Slide-in from direction ── */
function SlideIn({ children, from = "left", delay = 0, style }) {
  const [ref, inView] = useInView();
  const translateX = from === "left" ? "-60px" : "60px";
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : `translateX(${translateX})`,
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export const NeuroIpd = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      initials: "S.M.",
      name: "S. Mishra",
      role: "Patient, Bhubaneswar",
      text: "After my stroke I was terrified about recovery. The neurology IPD team monitored me around the clock and designed a personalised rehabilitation plan. Their dedication and expertise made a life-changing difference to my recovery.",
    },
    {
      initials: "P.D.",
      name: "P. Das",
      role: "Family Member, Cuttack",
      text: "My mother was admitted for epilepsy management. The neurologists were incredibly thorough — they reviewed her full history, adjusted her medications, and ensured she was stable before discharge. We felt truly cared for.",
    },
    {
      initials: "R.N.",
      name: "R. Nanda",
      role: "Patient, Puri",
      text: "I was diagnosed with Parkinson's disease and admitted for a comprehensive assessment. The multidisciplinary team — neurologists, physiotherapists, and speech therapists — worked together seamlessly. I left with a clear, manageable care plan.",
    },
  ];

  const faqs = [
    {
      q: "What conditions does the Neuro IPD treat?",
      a: "Our Neuro IPD treats a comprehensive range of neurological conditions including stroke and post-stroke rehabilitation, epilepsy and seizure management, Parkinson's disease, multiple sclerosis, Guillain-Barré syndrome, meningitis, encephalitis, brain and spinal cord injuries, movement disorders, and neuro-rehabilitation following surgery or trauma.",
    },
    {
      q: "What diagnostic technology is available in the department?",
      a: "Our department is equipped with advanced diagnostic tools including EEG (Electroencephalography) for brain activity monitoring, NCV (Nerve Conduction Velocity) studies, EMG (Electromyography), CT and MRI brain imaging, lumbar puncture facilities, and continuous cardiac and neurological monitoring systems for admitted patients.",
    },
    {
      q: "How is my treatment plan created?",
      a: "Every patient admitted to our Neuro IPD receives a personalised, multidisciplinary treatment plan. Our team of neurologists, neuro-physiotherapists, speech therapists, nutritionists, and nursing staff collaborate to assess your condition and design a care pathway tailored specifically to your diagnosis, recovery goals, and overall health.",
    },
    {
      q: "What happens after I am discharged?",
      a: "Discharge from our Neuro IPD is carefully planned to ensure continuity of care. You will receive a detailed discharge summary, a personalised follow-up schedule, physiotherapy and rehabilitation guidance, medication plan, and direct contact details for your neurologist. Our team remains available for post-discharge queries and home-care coordination.",
    },
  ];

  /* ── inline keyframes injected once ── */
  const extraCss = `
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

    @keyframes heroFloat {
      0%,100% { transform: translateY(0px) rotate(-1deg); }
      50% { transform: translateY(-14px) rotate(1deg); }
    }
    @keyframes pulseBorder {
      0%,100% { box-shadow: 0 0 0 0 rgba(0,181,200,0.4); }
      50% { box-shadow: 0 0 0 16px rgba(0,181,200,0); }
    }
    @keyframes rotateSlow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes fadeUp {
      from { opacity:0; transform:translateY(30px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes dotPulse {
      0%,100% { transform: scale(1); opacity:1; }
      50%      { transform: scale(1.4); opacity:0.7; }
    }

    .nip-hero-img-wrap {
      animation: heroFloat 5s ease-in-out infinite;
    }
    .nip-cta-primary {
      background: linear-gradient(135deg,#00b5c8,#0097aa);
      color:#fff;
      border:none;
      padding:14px 34px;
      border-radius:10px;
      font-weight:700;
      font-size:15px;
      cursor:pointer;
      text-decoration:none;
      display:inline-block;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 6px 20px rgba(0,181,200,0.35);
    }
    .nip-cta-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 28px rgba(0,181,200,0.5);
    }
    .nip-cta-outline {
      border: 2px solid #00b5c8;
      color: #00b5c8;
      padding:12px 30px;
      border-radius:8px;
      font-weight:600;
      font-size:15px;
      text-decoration:none;
      display:inline-block;
      transition: background 0.25s, color 0.25s, transform 0.2s;
    }
    .nip-cta-outline:hover {
      background:#00b5c8; color:#fff; transform:translateY(-2px);
    }
    .nip-service-card {
      background:#fff;
      border-radius:16px;
      padding:30px 22px;
      text-align:center;
      box-shadow: 0 4px 24px rgba(0,0,0,0.07);
      transition: transform 0.3s, box-shadow 0.3s;
      border-top: 3px solid transparent;
      background-clip: padding-box;
    }
    .nip-service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 40px rgba(0,181,200,0.2);
      border-top-color: #00b5c8;
    }
    .nip-adv-card {
      background:#fff;
      border-radius:16px;
      padding:36px 28px;
      text-align:center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
      transition: transform 0.3s, box-shadow 0.3s;
    }
    .nip-adv-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 36px rgba(0,181,200,0.22);
    }
    .nip-faq-btn {
      width:100%; background:none; border:none; padding:20px 0;
      cursor:pointer; display:flex; justify-content:space-between;
      align-items:center; text-align:left;
    }
    .nip-faq-btn:hover span.q-label {
      color: #00b5c8;
    }
    .nip-step-card {
      transition: transform 0.3s;
    }
    .nip-step-card:hover {
      transform: translateY(-6px);
    }
    .nip-img-shape-circle {
      border-radius: 50%;
      overflow: hidden;
      animation: pulseBorder 3s ease-in-out infinite;
    }
    .nip-img-shape-square {
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
    }
    .nip-img-shape-blob {
      border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,181,200,0.25);
    }
    .nip-stat-badge {
      position:absolute;
      background:#fff;
      border-radius:14px;
      padding:12px 18px;
      box-shadow: 0 8px 28px rgba(0,0,0,0.12);
      display:flex; align-items:center; gap:10px;
      animation: fadeUp 0.8s ease forwards;
    }
    .nip-feature-check {
      display:flex; gap:14px; align-items:flex-start; margin-bottom:18px;
    }
    .nip-feature-check i {
      color:#00b5c8; margin-top:3px; font-size:14px; flex-shrink:0;
    }
  `;

  return (
    <>
      <CustomCursor />
      <style>{subpagesHomeAlignCss}</style>
      <style>{extraCss}</style>

      <div className="page-wrapper">
        <SiteHeader />
        <div className="nip-page lt-home-type">

          {/* ══════════════════════════════════════════
              HERO
          ══════════════════════════════════════════ */}
          <section
            style={{
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(135deg,#0a2a52 0%,#1a3c6e 45%,#006e80 100%)",
              padding: "100px 0 80px",
            }}
          >
            {/* Decorative blobs */}
            <div style={{ position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-80,left:-40,width:280,height:280,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",top:"30%",left:"40%",width:180,height:180,borderRadius:"50%",background:"rgba(255,255,255,0.04)",pointerEvents:"none" }} />

            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>

                {/* LEFT — text */}
                <div style={{ animation:"fadeUp 0.9s ease both" }}>
                  <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 16px",marginBottom:20 }}>
                    <i className="fas fa-brain" style={{ color:S.teal,fontSize:13 }} />
                    <span style={{ color:S.teal,fontWeight:600,fontSize:13,letterSpacing:"0.05em" }}>Neuro IPD</span>
                  </div>
                  <h1 style={{ color:"#fff",fontSize:"clamp(28px,4vw,52px)",fontWeight:800,lineHeight:1.18,marginBottom:18 }}>
                    Specialized{" "}
                    <span style={{
                      background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",
                      WebkitBackgroundClip:"text",
                      WebkitTextFillColor:"transparent",
                      backgroundClip:"text",
                    }}>
                      Neurological Care,
                    </span>
                    <br />In a Healing Environment
                  </h1>
                  <p style={{ color:"rgba(255,255,255,0.75)",maxWidth:520,marginBottom:36,lineHeight:1.8,fontSize:16 }}>
                    Our dedicated indoor patient department provides advanced diagnostics and expert treatment for a wide range of neurological conditions, ensuring compassionate and professional care for every patient.
                  </p>
                  <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
                    <a href="#" className="nip-cta-primary"><i className="fas fa-calendar-check" style={{ marginRight:8 }} />Book a Consultation</a>
                    <a href="#" className="nip-cta-outline" style={{ color:"rgba(255,255,255,0.9)",borderColor:"rgba(255,255,255,0.4)" }}>
                      <i className="fas fa-info-circle" style={{ marginRight:8 }} />Learn More
                    </a>
                  </div>

                  {/* Mini stats row */}
                  <div style={{ display:"flex",gap:28,marginTop:44,flexWrap:"wrap" }}>
                    {[
                      { icon:"fa-user-md", val:"30+", label:"Neurologists" },
                      { icon:"fa-bed", val:"24/7", label:"IPD Monitoring" },
                      { icon:"fa-heartbeat", val:"5000+", label:"Patients Treated" },
                    ].map((s,i) => (
                      <div key={i} style={{ textAlign:"center",animation:`fadeUp 0.9s ease ${0.2+i*0.15}s both` }}>
                        <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:20,marginBottom:6,display:"block" }} />
                        <div style={{ color:"#fff",fontWeight:800,fontSize:20 }}>{s.val}</div>
                        <div style={{ color:"rgba(255,255,255,0.55)",fontSize:12 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT — image */}
                <div style={{ display:"flex",justifyContent:"center",position:"relative" }}>
                  <div className="nip-hero-img-wrap" style={{ width:420,height:420,position:"relative" }}>
                    {/* Rotating ring */}
                    <div style={{ position:"absolute",inset:-16,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.3)",animation:"rotateSlow 20s linear infinite" }} />
                    <div className="nip-img-shape-circle" style={{ width:"100%",height:"100%",border:`4px solid rgba(0,181,200,0.5)` }}>
                      <img
                        src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80"
                        alt="Neurology department"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e) => { e.target.style.display="none"; }}
                      />
                    </div>
                    {/* Float badge */}
                    <div className="nip-stat-badge" style={{ bottom:30,left:-30 }}>
                      <i className="fas fa-shield-heart" style={{ color:S.teal,fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Expert Care</div>
                        <div style={{ fontSize:11,color:S.gray }}>Multidisciplinary Team</div>
                      </div>
                    </div>
                    <div className="nip-stat-badge" style={{ top:30,right:-30 }}>
                      <i className="fas fa-award" style={{ color:"#f59e0b",fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Accredited</div>
                        <div style={{ fontSize:11,color:S.gray }}>NABH Certified</div>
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

                {/* LEFT image */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="nip-img-shape-square" style={{ width:"100%",maxWidth:460,aspectRatio:"4/3" }}>
                      <img
                        src="https://images.unsplash.com/photo-1530026405186-ed1f139313f4?w=700&q=80"
                        alt="Advanced diagnostics"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    {/* decorative square accent */}
                    <div style={{ position:"absolute",bottom:-20,left:-20,width:120,height:120,borderRadius:16,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.15,zIndex:0 }} />
                    <div style={{ position:"absolute",top:-16,right:-16,width:80,height:80,borderRadius:12,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2 }}>
                      <i className="fas fa-microscope" style={{ color:S.teal,fontSize:28 }} />
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT text */}
                <SlideIn from="right" delay={0.1}>
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-flask" style={{ marginRight:6 }} />Expert Diagnostics
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16,lineHeight:1.25 }}>
                      Advanced Diagnostics &amp; Expert Treatment
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:28,fontSize:15 }}>
                      Our neurology department is equipped with state-of-the-art facilities and staffed by a highly experienced team of neurologists and medical professionals, dedicated to diagnosing and treating a broad spectrum of neurological disorders.
                    </p>
                    {[
                      { icon:"fa-user-doctor", label:"Specialized Medical Staff", desc:"Our team includes board-certified neurologists, neurosurgeons, and highly trained nurses." },
                      { icon:"fa-wave-square", label:"Advanced Diagnostics", desc:"We utilise modern technologies like EEG and NCV to ensure accurate diagnosis." },
                      { icon:"fa-clipboard-list", label:"Comprehensive Treatment Plans", desc:"Each patient receives a personalised, multidisciplinary plan for effective care and recovery." },
                    ].map((f,i) => (
                      <div key={i} className="nip-feature-check">
                        <div style={{ width:36,height:36,borderRadius:10,background:S.tealLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                          <i className={`fas ${f.icon}`} style={{ color:S.teal,fontSize:14 }} />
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
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 2b — 4-service cards
          ══════════════════════════════════════════ */}
          <section style={{ padding:"0 0 90px",background:"#fff" }}>
            <div className="container">
              <AnimatedSection>
                <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:22 }}>
                  {[
                    { icon:"fa-person-walking-with-cane", title:"Stroke Rehabilitation", desc:"Dedicated care and therapy to regain strength and mobility after a stroke.", grad:"linear-gradient(135deg,#e6f9fb,#b8f0f7)" },
                    { icon:"fa-bolt", title:"Epilepsy Management", desc:"Precise diagnosis and ongoing management of epilepsy with advanced EEG monitoring.", grad:"linear-gradient(135deg,#fff3e0,#ffe0b2)" },
                    { icon:"fa-person-dots-from-line", title:"Movement Disorders", desc:"Specialised care for conditions like Parkinson's disease and balance disorders.", grad:"linear-gradient(135deg,#f3e5f5,#e1bee7)" },
                    { icon:"fa-hand-holding-heart", title:"Neuro-Rehabilitation", desc:"Physical, occupational, and speech therapy tailored for neurological recovery.", grad:"linear-gradient(135deg,#e8f5e9,#c8e6c9)" },
                  ].map((s,i) => (
                    <AnimatedSection key={i} style={{ transitionDelay:`${i*0.1}s` }}>
                      <div className="nip-service-card">
                        <div style={{ width:60,height:60,borderRadius:"50%",background:s.grad,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
                          <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:22 }} />
                        </div>
                        <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8 }}>{s.title}</h4>
                        <p style={{ color:S.gray,fontSize:13,lineHeight:1.6 }}>{s.desc}</p>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </AnimatedSection>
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
                      <i className="fas fa-star" style={{ marginRight:6 }} />Why Choose Us
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16 }}>
                      The Advantages of Our Neurology Department
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:36,fontSize:15 }}>
                      We provide a comprehensive, dedicated environment for neurological care, ensuring the best possible outcomes for our patients.
                    </p>
                    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                      {[
                        { icon:"fa-clock", title:"24/7 Expert Medical Monitoring", desc:"Our in-house team of neurologists and specialised nurses provides continuous monitoring and immediate response to any changes in a patient's condition." },
                        { icon:"fa-people-group", title:"Collaborative Specialist Care", desc:"Patients benefit from a multidisciplinary team, including neurologists, neuro-physiotherapists, and nurses working together on a single, comprehensive treatment plan." },
                        { icon:"fa-house-medical", title:"A Dedicated Healing Environment", desc:"Our department provides a structured and supportive environment designed specifically for the care and recovery of neurological patients." },
                      ].map((b,i) => (
                        <div key={i} style={{ display:"flex",gap:16,alignItems:"flex-start",background:"#fff",borderRadius:14,padding:"20px 22px",boxShadow:"0 4px 18px rgba(0,0,0,0.06)",transition:"transform 0.2s",cursor:"default" }}
                          onMouseEnter={e=>e.currentTarget.style.transform="translateX(6px)"}
                          onMouseLeave={e=>e.currentTarget.style.transform="translateX(0)"}
                        >
                          <div style={{ width:46,height:46,borderRadius:12,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                            <i className={`fas ${b.icon}`} style={{ color:"#fff",fontSize:18 }} />
                          </div>
                          <div>
                            <h4 style={{ color:S.blue,fontWeight:700,fontSize:15,marginBottom:5 }}>{b.title}</h4>
                            <p style={{ color:S.gray,fontSize:13,lineHeight:1.7,margin:0 }}>{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT image — blob shape */}
                <SlideIn from="right" delay={0.1}>
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="nip-img-shape-blob" style={{ width:440,height:440 }}>
                      <img
                        src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=700&q=80"
                        alt="Collaborative specialist care"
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
                    Your Path to Specialized Neurological Care
                  </h2>
                  <p style={{ color:S.gray,maxWidth:480,margin:"0 auto",lineHeight:1.8 }}>
                    We've designed a clear and supportive process to ensure a smooth transition for patients.
                  </p>
                </div>
              </AnimatedSection>

              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative" }}>
                {/* connector line */}
                <div style={{ position:"absolute",top:80,left:"12%",right:"12%",height:3,background:`linear-gradient(to right,${S.teal},${S.tealDark})`,opacity:0.2,zIndex:0,borderRadius:2 }} />

                {[
                  {
                    icon:"fa-phone-volume",
                    title:"Initial Consultation",
                    desc:"A comprehensive discussion to understand the patient's symptoms, history, and specific needs.",
                    img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80",
                    color:"#e6f9fb",
                  },
                  {
                    icon:"fa-clipboard-user",
                    title:"Admission & Evaluation",
                    desc:"Our team reviews medical history and performs an in-depth neurological evaluation to create a personalised treatment plan.",
                    img:"https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=400&q=80",
                    color:"#fff3e0",
                  },
                  {
                    icon:"fa-stethoscope",
                    title:"Dedicated Treatment",
                    desc:"The patient is admitted to our department where specialists directly care, manage, and monitor.",
                    img:"https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&q=80",
                    color:"#f3e5f5",
                  },
                  {
                    icon:"fa-house-circle-check",
                    title:"Recovery & Discharge",
                    desc:"We work closely with the patient and family to ensure a smooth transition to home care or follow-up visits.",
                    img:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
                    color:"#e8f5e9",
                  },
                ].map((s,i) => (
                  <AnimatedSection key={i} style={{ transitionDelay:`${i*0.12}s` }}>
                    <div className="nip-step-card" style={{ textAlign:"center",position:"relative",zIndex:1,background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,0.08)" }}>
                      {/* image top */}
                      <div style={{ width:"100%",height:140,overflow:"hidden",position:"relative" }}>
                        <img
                          src={s.img}
                          alt={s.title}
                          style={{ width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.4s" }}
                          onMouseEnter={e=>e.target.style.transform="scale(1.08)"}
                          onMouseLeave={e=>e.target.style.transform="scale(1)"}
                          onError={(e)=>{ e.target.style.display="none"; }}
                        />
                        {/* step number badge */}
                        <div style={{ position:"absolute",top:10,left:10,width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,color:"#fff",fontSize:13,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center" }}>
                          {i+1}
                        </div>
                      </div>
                      <div style={{ padding:"22px 18px 26px",background:s.color }}>
                        <div style={{ width:48,height:48,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",margin:"-36px auto 14px",boxShadow:"0 4px 16px rgba(0,181,200,0.2)" }}>
                          <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:18 }} />
                        </div>
                        <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8 }}>{s.title}</h4>
                        <p style={{ color:S.gray,fontSize:13,lineHeight:1.6,margin:0 }}>{s.desc}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 5 — Testimonials
              LEFT image · RIGHT testimonials
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#0a2a52 0%,#1a3c6e 60%,#006e80 100%)`,position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(0,181,200,0.1)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-60,width:260,height:260,borderRadius:"50%",background:"rgba(0,181,200,0.07)",pointerEvents:"none" }} />

            <div className="container" style={{ position:"relative",zIndex:1 }}>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT image */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="nip-img-shape-circle" style={{ width:400,height:400,border:"4px solid rgba(0,181,200,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80"
                        alt="Patient stories"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",inset:-12,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.25)",animation:"rotateSlow 25s linear infinite reverse" }} />
                  </div>
                </SlideIn>

                {/* RIGHT testimonials */}
                <SlideIn from="right" delay={0.1}>
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-quote-left" style={{ marginRight:6 }} />Patient Stories
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:"#fff",marginBottom:14 }}>
                      Stories of Recovery
                    </h2>
                    <p style={{ color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:36 }}>
                      Hear from patients and families who have experienced expert neurological care in our dedicated department.
                    </p>

                    {/* Active testimonial */}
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

                    {/* Dots + arrows */}
                    <div style={{ display:"flex",alignItems:"center",gap:20,marginTop:22 }}>
                      <div style={{ display:"flex",gap:8 }}>
                        {testimonials.map((_,i) => (
                          <button key={i} onClick={() => setActive(i)}
                            style={{ width:10,height:10,borderRadius:"50%",border:"none",background:i===active?S.teal:"rgba(255,255,255,0.3)",cursor:"pointer",padding:0,animation:i===active?"dotPulse 1.5s infinite":"none" }}
                          />
                        ))}
                      </div>
                      <div style={{ display:"flex",gap:10,marginLeft:"auto" }}>
                        {[-1,1].map((dir,i) => (
                          <button key={i}
                            onClick={() => setActive(p=>(p+dir+testimonials.length)%testimonials.length)}
                            style={{ width:40,height:40,borderRadius:"50%",background:dir===1?`linear-gradient(135deg,${S.teal},${S.tealDark})`:"rgba(255,255,255,0.1)",border:dir===1?"none":"1px solid rgba(255,255,255,0.2)",color:"#fff",cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center" }}
                          >
                            <i className={`fas fa-chevron-${dir===-1?"left":"right"}`} style={{ fontSize:13 }} />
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
                      We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our Neuro IPD.
                    </p>
                    <div>
                      {faqs.map((f,i) => (
                        <div key={i} style={{ borderBottom:"1px solid #e8eef3",marginBottom:2 }}>
                          <button className="nip-faq-btn"
                            onClick={() => setOpenFaq(openFaq===i?null:i)}
                          >
                            <span className="q-label" style={{ fontWeight:600,color:openFaq===i?S.teal:S.blue,fontSize:15,transition:"color 0.2s" }}>{f.q}</span>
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
                    <div className="nip-img-shape-square" style={{ width:"100%",maxWidth:440,aspectRatio:"3/4" }}>
                      <img
                        src="https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=600&q=80"
                        alt="FAQ neurology"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",top:-16,left:-16,width:90,height:90,borderRadius:20,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.15 }} />
                    <div style={{ position:"absolute",bottom:-16,right:-16,width:70,height:70,borderRadius:16,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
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
                  <span style={{ color:S.teal,fontWeight:600,fontSize:13 }}>Get Expert Care Today</span>
                </div>
                <h2 style={{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,color:"#fff",marginBottom:14,lineHeight:1.2 }}>
                  Need Expert{" "}
                  <span style={{ background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
                    Neurological Care?
                  </span>
                </h2>
                <p style={{ color:"rgba(255,255,255,0.65)",maxWidth:520,margin:"0 auto 40px",lineHeight:1.8,fontSize:16 }}>
                  Our specialist neurology team is ready to provide advanced diagnosis and compassionate inpatient care. Contact us today to arrange a consultation.
                </p>
                <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap" }}>
                  <a href="#" className="nip-cta-primary" style={{ fontSize:16,padding:"15px 42px" }}>
                    <i className="fas fa-calendar-check" style={{ marginRight:10 }} />Book a Consultation
                  </a>
                  <a href="tel:+918080000000"
                    style={{ display:"inline-block",border:"2px solid rgba(255,255,255,0.4)",color:"#fff",padding:"15px 42px",borderRadius:10,fontWeight:700,fontSize:16,textDecoration:"none",transition:"background 0.25s,border-color 0.25s,transform 0.2s" }}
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