// import React from "react";
// import { SiteFooter } from "../components/SiteFooter";
// import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const General_Ipd = () => {
//   return (
//     <>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>General Ipd</h1>
//             <p>This page is under development.</p>
//           </div>
//         </section>
//         <NewsletterSection
//             title="Ready to Begin Your Journey to Wellness?"
//             text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//         />
//         <SiteFooter />
//       </div>
//     </>
//   );
// };


// import React, { useState } from "react";
// import { SiteFooter } from "../components/SiteFooter";
// import { SiteHeader } from "../components/SiteHeader";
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

// export const General_Ipd = () => {
//   const [active, setActive] = useState(0);
//   const [openFaq, setOpenFaq] = useState(null);

//   const testimonials = [
//     {
//       initials: "R.P.",
//       name: "R. Panda",
//       role: "Inpatient Care Patient, Puri",
//       text: "My experience in the inpatient department was fantastic. The staff was compassionate, and I felt safe and well-cared for 24/7. It made a huge difference in my recovery journey.",
//     },
//     {
//       initials: "V.S.",
//       name: "V. Sahoo",
//       role: "Post-Surgery Patient, Bhubaneswar",
//       text: "The care and monitoring after my surgery in Bhubaneswar were exceptional. The nurses were attentive, and the dedicated environment helped me recover much faster than I expected.",
//     },
//     {
//       initials: "A.M.",
//       name: "A. Mishra",
//       role: "Patient, Cuttack",
//       text: "From admission to discharge, everything was handled with professionalism and warmth. The rehabilitation team was incredibly supportive, and the post-operative care was truly outstanding.",
//     },
//   ];

//   const faqs = [
//     {
//       q: "What services are included in inpatient care?",
//       a: "Our General IPD provides a comprehensive range of inpatient services including post-operative care, continuous medical monitoring, vital signs assessment, medication management, wound care, IV therapy, physiotherapy and rehabilitation, pain and symptom management, dietary support, and 24/7 nursing care. Each patient receives a personalised care plan developed by our multidisciplinary team.",
//     },
//     {
//       q: "Do you offer specialised rehabilitation after surgery?",
//       a: "Yes, rehabilitation is a central part of our inpatient care. Our dedicated physiotherapists and occupational therapists work with patients from the first day post-surgery. Rehabilitation programmes are fully tailored to each patient's procedure and recovery goals, covering mobility, strength restoration, pain management, and preparation for a safe discharge home.",
//     },
//     {
//       q: "What is the admission process for the Inpatient department?",
//       a: "Admission to our General IPD begins with a doctor's consultation or referral. Our admissions team will guide you through pre-admission paperwork, medical assessments, and any required pre-operative investigations. Emergency admissions are accepted 24/7. Once admitted, you will be assigned a dedicated nursing team and a personalised inpatient care plan.",
//     },
//     {
//       q: "Can family members visit during the inpatient stay?",
//       a: "Yes, we have structured visiting hours to ensure patients can rest while also being supported by loved ones. Our team will communicate visiting guidelines clearly at the time of admission. In certain situations such as critical care or post-operative recovery, visiting hours may be adjusted to support the patient's wellbeing and recovery progress.",
//     },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="gip-page lt-home-type">

//         {/* ══ HERO ══ */}
//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//           <div className="container">
//             <div className="oip-hero-inner">
//               <div className="oip-hero-text">
//                 <div className="oip-hero-kicker">General IPD</div>
//                 <h1 style={{ marginBottom: 18 }}>
//                   Compassionate Inpatient Care &{" "}
//                   <span>Post-Surgery Recovery</span>
//                 </h1>
//                 <p style={{ maxWidth: 560, marginBottom: 32 }}>
//                   Our dedicated indoor department provides a safe, monitored, and supportive environment for patients requiring post-surgery rehabilitation and continuous medical care for a full recovery.
//                 </p>
//                 <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//                   <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>Request Admission Information</a>
//                   <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>Learn More</a>
//                 </div>
//               </div>
//               <div className="oip-hero-media">
//               <div className="oip-hero-img">
//                 <img
//                   src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=600&q=80"
//                   alt="Inpatient care and surgery recovery"
//                   style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   onError={(e) => { e.target.style.display = "none"; }}
//                 />
//               </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 2 — Expert Care + 2×2 Services ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//               {/* Left */}
//               <div>
//                 <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//                   Expert Care for a Full Recovery
//                 </h2>
//                 <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//                   Our inpatient department is designed to support your recovery every step of the way. From post-operative monitoring to dedicated rehabilitation, we provide a safe and supportive environment for you to heal.
//                 </p>
//                 {[
//                   { label: "Specialized Medical Staff", desc: "Our team includes experienced doctors and nurses who specialise in post-operative and inpatient care." },
//                   { label: "Continuous Monitoring", desc: "Patients receive 24/7 monitoring and care to ensure a stable and swift recovery." },
//                   { label: "In-House Rehabilitation", desc: "We provide expert physical and occupational therapy as a part of our comprehensive care plans." },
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
//                         <path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//                         <circle cx="12" cy="12" r="5" stroke={S.teal} strokeWidth="2" fill="none" />
//                         <path d="M10 12l2 2 3-3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                       </svg>
//                     ),
//                     title: "Post-Operative Care",
//                     desc: "Dedicated care and monitoring immediately following surgery for a safe recovery.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//                         <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Continuous Inpatient Monitoring",
//                     desc: "24/7 observation of vital signs and patient condition to prevent complications.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <circle cx="12" cy="8" r="4" fill={S.teal} opacity=".8" />
//                         <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".5" />
//                         <path d="M10 14l-2 4M14 14l2 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Rehabilitation & Therapy",
//                     desc: "Personalised post-admission therapy programmes to regain strength and mobility after an operation.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" />
//                         <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
//                       </svg>
//                     ),
//                     title: "Pain & Symptom Management",
//                     desc: "Effective management of post-surgery pain and other symptoms for a comfortable recovery.",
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

//         {/* ══ SECTION 3 — Advantages of Inpatient & Post-Surgery Care ══ */}
//         <section style={{ padding: "80px 0", background: S.lightGray }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>The Advantages of Inpatient & Post-Surgery Care</h2>
//               <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//                 We provide a comprehensive, dedicated environment for healing, ensuring the best possible outcomes for our patients.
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
//                   desc: "Our in-house team of doctors and specialised nurses provides continuous monitoring and immediate response to any changes in a patient's condition.",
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
//                   title: "Specialised Post-Op Team",
//                   desc: "Patients benefit from a multidisciplinary team, including surgeons, physiotherapists, and rehabilitation specialists, all working together for a full recovery.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//                     </svg>
//                   ),
//                   title: "Accelerated Recovery",
//                   desc: "Our integrated physical therapy and rehabilitation programmes are designed to get you back on your feet quickly and safely after surgery.",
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

//         {/* ══ SECTION 4 — Your Path to Expert Inpatient Care (4-step) ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Your Path to Expert Inpatient Care</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 We've designed a clear and supportive process to ensure a smooth transition for patients needing inpatient and post-surgery care.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//               <div style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right,${S.teal},${S.tealDark})`, opacity: 0.22, zIndex: 0 }} />
//               {[
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} /></svg>),
//                   title: "Initial Consultation",
//                   desc: "A comprehensive discussion to understand the patient's condition, medical history, and specific care needs.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
//                   title: "Admission & Evaluation",
//                   desc: "Our team reviews medical records and performs a thorough evaluation to create a personalised treatment plan.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2" /><path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Dedicated Treatment & Care",
//                   desc: "The patient is admitted to our treatment room where they receive continuous care, monitoring, and post-surgery support.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Recovery & Discharge",
//                   desc: "We ensure expert rehabilitation and work closely with the family to prepare for a safe and successful discharge.",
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
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Stories of Safe & Speedy Recovery</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 Hear from patients who have experienced the difference our inpatient and post-surgery care has made.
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
//                 We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our department.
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
//               Ready to Take the Next Step Towards<br />
//               <span style={{ color: S.teal }}>Recovery?</span>
//             </h2>
//             <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//               Our expert medical team is here to provide the compassionate and specialised care you need. Contact us today to discuss your treatment or admission options.
//             </p>
//             <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//               <a
//                 href="#"
//                 className="oip-cta-btn"
//                 style={{ display: "inline-block", padding: "15px 40px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s" }}
//                 onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//               >
//                 Request Admission Information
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
  accent1: "#22c97a",
  accent2: "#f97040",
  accent3: "#7c3aed",
};

const SECTION_IMG_FALLBACK =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop";

const SECTION_IMG = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop",
  expert: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80&auto=format&fit=crop",
  advantages: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&q=80&auto=format&fit=crop",
  process: "https://images.unsplash.com/photo-1579165466949-5f78ee8d96f9?w=900&q=80&auto=format&fit=crop",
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
  .gip-hero-photo {
    width: 100%;
    min-height: 380px;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 20px 56px rgba(0, 151, 170, 0.2);
  }
  .gip-hero-photo img {
    width: 100%;
    height: 100%;
    min-height: 380px;
    object-fit: cover;
    display: block;
    animation: gipHeroFloat 5.5s ease-in-out infinite;
  }
  @keyframes gipHeroFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .gip-hero-photo img { animation: none !important; }
  }
`;

/* ─── Keyframe + utility CSS ────────────────────────────────── */
const animCss = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,700;1,400&display=swap');

  .gip-page * { box-sizing: border-box; }
  .gip-page { font-family: 'Plus Jakarta Sans', sans-serif; color: ${S.blue}; }

  /* ── fade-up on scroll with staggered timing ── */
  .fade-up {
    opacity: 0;
    transform: translateY(42px);
    transition: opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    will-change: opacity, transform;
  }
  .fade-up.visible { 
    opacity: 1; 
    transform: translateY(0); 
  }

  /* ── staggered children animation ── */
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
  .stagger.visible > *:nth-child(5) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.45s; }
  .stagger.visible > *:nth-child(6) { opacity: 1; transform: translateY(0) scale(1); transition-delay: 0.55s; }

  /* ── hero text animation with cascade ── */
  @keyframes heroSlideIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hero-line1 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.12s both; }
  .hero-line2 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.28s both; }
  .hero-line3 { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.42s both; }
  .hero-btns { animation: heroSlideIn 0.75s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.58s both; }

  /* ── floating animation with depth ── */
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

  /* ── pulse ring on icons with intensity ── */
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

  /* ── card hover lift with shadow depth ── */
  .card-lift {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    will-change: transform, box-shadow;
  }
  .card-lift:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 181, 200, 0.22) !important;
  }

  /* ── gradient text animation ── */
  .grad-text {
    background: linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 60%, ${S.blue} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── CTA button with enhanced effect ── */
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

  /* ── stat counter animation ── */
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.8) translateY(20px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  .stat-val { animation: countUp 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both; }

  /* ── faq smooth expand ── */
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

  /* ── testimonial slide animation ── */
  @keyframes fadeSlide {
    from { opacity: 0; transform: translateX(25px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .testi-card { animation: fadeSlide 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both; }

  /* ── shimmer effect on stat cards ── */
  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 200%; }
  }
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
  .stat-card { position: relative; overflow: hidden; }

  /* ── smooth gradient shift animation ── */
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

  /* ── scroll indicator bounce ── */
  @keyframes scrollBounce {
    0%, 100% { transform: translateY(0); opacity: 1; }
    50% { transform: translateY(12px); opacity: 0.6; }
  }
  .scroll-ind { animation: scrollBounce 2s ease-in-out infinite; }

  /* ── border accent animation ── */
  @keyframes borderPulse {
    0%, 100% { border-color: ${S.teal}; box-shadow: 0 0 0 2px rgba(0, 181, 200, 0.1); }
    50% { border-color: ${S.tealDark}; box-shadow: 0 0 0 4px rgba(0, 181, 200, 0.2); }
  }
  .border-pulse { animation: borderPulse 3s ease infinite; }

  /* ── title underline animation ── */
  @keyframes underlineGrow {
    from { width: 0; }
    to { width: 100%; }
  }
  .title-underline::after {
    content: '';
    display: block;
    height: 4px;
    background: linear-gradient(90deg, ${S.teal}, ${S.tealDark});
    margin-top: 12px;
    border-radius: 2px;
    animation: underlineGrow 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  /* ── responsive animation adjustments ── */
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

/* ─── Scroll-animate hook ────────────────────────────────────── */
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

/* ─── Stat Bar ────────────────────────────────────────────────── */
const stats = [
  { val: "500+", label: "Patients Recovered" },
  { val: "24/7", label: "Round-the-Clock Care" },
  { val: "98%", label: "Satisfaction Rate" },
  { val: "15+", label: "Specialist Doctors" },
];

/* ─── Main Component ─────────────────────────────────────────── */
export const General_Ipd = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  useScrollReveal();

  const testimonials = [
    { initials: "R.P.", name: "R. Panda", role: "Inpatient Care Patient, Puri", text: "My experience in the inpatient department was fantastic. The staff was compassionate, and I felt safe and well-cared for 24/7. It made a huge difference in my recovery journey." },
    { initials: "V.S.", name: "V. Sahoo", role: "Post-Surgery Patient, Bhubaneswar", text: "The care and monitoring after my surgery in Bhubaneswar were exceptional. The nurses were attentive, and the dedicated environment helped me recover much faster than I expected." },
    { initials: "A.M.", name: "A. Mishra", role: "Patient, Cuttack", text: "From admission to discharge, everything was handled with professionalism and warmth. The rehabilitation team was incredibly supportive, and the post-operative care was truly outstanding." },
  ];

  const faqs = [
    { q: "What services are included in inpatient care?", a: "Our General IPD provides a comprehensive range of inpatient services including post-operative care, continuous medical monitoring, vital signs assessment, medication management, wound care, IV therapy, physiotherapy and rehabilitation, pain and symptom management, dietary support, and 24/7 nursing care. Each patient receives a personalised care plan developed by our multidisciplinary team." },
    { q: "Do you offer specialised rehabilitation after surgery?", a: "Yes, rehabilitation is a central part of our inpatient care. Our dedicated physiotherapists and occupational therapists work with patients from the first day post-surgery. Rehabilitation programmes are fully tailored to each patient's procedure and recovery goals, covering mobility, strength restoration, pain management, and preparation for a safe discharge home." },
    { q: "What is the admission process for the Inpatient department?", a: "Admission to our General IPD begins with a doctor's consultation or referral. Our admissions team will guide you through pre-admission paperwork, medical assessments, and any required pre-operative investigations. Emergency admissions are accepted 24/7. Once admitted, you will be assigned a dedicated nursing team and a personalised inpatient care plan." },
    { q: "Can family members visit during the inpatient stay?", a: "Yes, we have structured visiting hours to ensure patients can rest while also being supported by loved ones. Our team will communicate visiting guidelines clearly at the time of admission. In certain situations such as critical care or post-operative recovery, visiting hours may be adjusted to support the patient's wellbeing and recovery progress." },
  ];

  return (
    <>
      <style>{animCss}</style>
      <style>{splitImageCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="gip-page lt-home-type">

          {/* ══════════════════════════════════════════════
              HERO
          ══════════════════════════════════════════════ */}
          <section
            className="oip-hero"
            style={{
              position: "relative",
              overflow: "hidden",
              background: `linear-gradient(145deg, ${S.tealExtraLight} 0%, #e0f4f8 35%, #d0eff5 70%, #e6fbfd 100%)`,
              paddingBottom: 0,
              paddingTop: "80px",
            }}
          >
            {/* animated background blobs with different gradients */}
            <div className="blob1" style={{ 
              position: "absolute", 
              top: -100, 
              right: -50, 
              width: 400, 
              height: 400, 
              borderRadius: "50%", 
              background: `radial-gradient(circle, rgba(0,181,200,0.15) 0%, rgba(0,181,200,0.02) 70%, transparent 100%)`,
              pointerEvents: "none",
              zIndex: 0,
            }} />
            <div className="blob2" style={{ 
              position: "absolute", 
              bottom: -80, 
              left: -100, 
              width: 380, 
              height: 380, 
              borderRadius: "50%", 
              background: `radial-gradient(circle, rgba(0,151,170,0.12) 0%, transparent 70%)`,
              pointerEvents: "none",
              zIndex: 0,
            }} />
            <div className="blob3" style={{
              position: "absolute",
              top: "30%",
              right: "15%",
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(26,60,110,0.08) 0%, transparent 70%)`,
              pointerEvents: "none",
              zIndex: 0,
            }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
              <div className="oip-hero-inner">
                <div className="oip-hero-text">
                  <div className="hero-line1 oip-hero-kicker" style={{ display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 14, letterSpacing: 1, textTransform: "uppercase", color: S.teal }}>
                    <LineIconHospital size={20} stroke={S.teal} />
                    <span>General IPD Excellence</span>
                  </div>
                  <h1 className="hero-line2 title-underline" style={{ marginBottom: 18, fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.2 }}>
                    Compassionate Inpatient Care &{" "}
                    <span className="grad-text">Post-Surgery Recovery</span>
                  </h1>
                  <p className="hero-line3" style={{ maxWidth: 580, marginBottom: 40, color: S.gray, lineHeight: 1.85, fontSize: "1rem" }}>
                    Our dedicated indoor department provides a safe, monitored, and supportive environment for patients requiring post-surgery rehabilitation and continuous medical care for a full recovery.
                  </p>
                  <div className="hero-btns" style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
                    <a href="#" className="oip-cta-btn" style={{ padding: "14px 32px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15, display: "inline-flex", alignItems: "center", gap: 10 }}>
                      Request Admission Information
                      <LineIconArrowRight size={17} stroke="#fff" />
                    </a>
                    <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "14px 32px", borderRadius: 8, fontWeight: 700, textDecoration: "none", fontSize: 15, transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)", background: "transparent" }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = S.teal;
                        e.currentTarget.style.color = "#fff";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = `0 8px 24px ${S.teal}40`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = S.teal;
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      Learn More
                    </a>
                  </div>
                </div>

                <div className="oip-hero-media">
                  <div className="gip-hero-photo oip-hero-img" style={{ position: "relative", boxShadow: "0 25px 60px rgba(0,181,200,0.3)" }}>
                    <img
                      src={SECTION_IMG.hero}
                      alt="Inpatient care and hospital recovery"
                      loading="eager"
                      onError={(e) => {
                        if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* scroll indicator */}
            <div className="scroll-ind" style={{ textAlign: "center", paddingBottom: 28, paddingTop: 24 }}>
              <LineIconChevronDown size={26} stroke={S.teal} />
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              STATS STRIP with gradient background
          ══════════════════════════════════════════════ */}
          <section style={{ background: `linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 50%, #0086a1 100%)`, padding: "40px 0", position: "relative", overflow: "hidden" }}>
            {/* decorative accent */}
            <div style={{ position: "absolute", top: 0, right: 0, width: 150, height: 150, background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -40, left: -40, width: 200, height: 200, background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            
            <div className="container" style={{ position: "relative", zIndex: 1 }}>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
                {stats.map((s, i) => (
                  <div key={i} className="stat-card" style={{ textAlign: "center", color: "#fff", padding: "24px 16px", borderRadius: 12, background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)" }}>
                    <div className="stat-val" style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, letterSpacing: -1.5, animationDelay: `${i * 0.1}s`, marginBottom: 8 }}>{s.val}</div>
                    <div style={{ fontSize: 13, opacity: 0.92, fontWeight: 600, letterSpacing: 0.5 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 2 — Expert Care with Enhanced Styling
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: "#fff" }}>
            <div className="container">
              <SplitImageText
                imageSrc={SECTION_IMG.expert}
                imageAlt="Expert doctors and nurses providing inpatient care"
                imageLeft
                frame="square"
                marginBottom={64}
              >
                <div className="fade-up">
                  <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${S.tealLight}, #d0f8fb)`, color: S.teal, padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 0.8, marginBottom: 16, textTransform: "uppercase" }}>Excellence in Care</div>
                  <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: S.blue, marginBottom: 18, fontFamily: "'Fraunces', serif", lineHeight: 1.25 }}>
                    Expert Care for a Full Recovery
                  </h2>
                  <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 32, fontSize: "1rem" }}>
                    Our inpatient department is designed to support your recovery every step of the way. From post-operative monitoring to dedicated rehabilitation, we provide a safe and supportive environment for you to heal.
                  </p>
                  {[
                    { label: "Specialized Medical Staff", desc: "Our team includes experienced doctors and nurses who specialise in post-operative and inpatient care." },
                    { label: "Continuous Monitoring", desc: "Patients receive 24/7 monitoring and care to ensure a stable and swift recovery." },
                    { label: "In-House Rehabilitation", desc: "We provide expert physical and occupational therapy as a part of our comprehensive care plans." },
                  ].map((f, i) => (
                    <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, padding: "16px 18px", borderRadius: 12, background: `linear-gradient(135deg, ${S.tealLight} 0%, rgba(0,181,200,0.08) 100%)`, border: `1.5px solid rgba(0,181,200,0.18)`, transition: "transform 0.25s, box-shadow 0.25s" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,181,200,0.12)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 0 }}>
                        <LineIconCheck size={16} stroke="#fff" />
                      </div>
                      <div>
                        <strong style={{ color: S.blue, display: "block", marginBottom: 3 }}>{f.label}</strong>
                        <span style={{ color: S.gray, fontSize: 14, lineHeight: 1.6 }}>{f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </SplitImageText>

              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24 }}>
                {[
                  {
                    grad: "linear-gradient(160deg, #e6f9fb 0%, #cff5fa 100%)",
                    accentGrad: "linear-gradient(135deg, #00b5c8 0%, #0097aa 100%)",
                    icon: <LineIconStethoscope size={28} stroke={S.teal} />,
                    title: "Post-Operative Care",
                    desc: "Dedicated care and monitoring immediately following surgery for a safe recovery.",
                  },
                  {
                    grad: "linear-gradient(160deg, #e8edf8 0%, #d6dfef 100%)",
                    accentGrad: "linear-gradient(135deg, #1a3c6e 0%, #2d5a9e 100%)",
                    icon: <LineIconClockLine size={28} stroke={S.blue} />,
                    title: "Continuous Inpatient Monitoring",
                    desc: "24/7 observation of vital signs and patient condition to prevent complications.",
                  },
                  {
                    grad: "linear-gradient(160deg, #f0fbf6 0%, #d6f5e8 100%)",
                    accentGrad: "linear-gradient(135deg, #22c97a 0%, #16a34a 100%)",
                    icon: <LineIconUsers size={28} stroke={S.accent1} />,
                    title: "Rehabilitation & Therapy",
                    desc: "Personalised post-admission therapy programmes to regain strength and mobility after an operation.",
                  },
                  {
                    grad: "linear-gradient(160deg, #fdf3f0 0%, #fae4dd 100%)",
                    accentGrad: "linear-gradient(135deg, #f97040 0%, #e85d2a 100%)",
                    icon: <LineIconHeart size={28} stroke={S.accent2} />,
                    title: "Pain & Symptom Management",
                    desc: "Effective management of post-surgery pain and other symptoms for a comfortable recovery.",
                  },
                ].map((s, i) => (
                  <div key={i} className="card-lift" style={{ background: s.grad, borderRadius: 16, padding: "32px 24px", textAlign: "center", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", border: "1.5px solid rgba(255,255,255,0.9)", position: "relative", overflow: "hidden" }}>
                    {/* accent bar */}
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: s.accentGrad }} />
                    <div className="pulse-icon" style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", boxShadow: "0 6px 20px rgba(0,181,200,0.18)" }}>
                      {s.icon}
                    </div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{s.title}</h4>
                    <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 3 — Advantages with Enhanced Visuals
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: `linear-gradient(160deg, #f4f8fb 0%, #eaf6f9 45%, #f0fbfd 85%, #e8f6f9 100%)`, position: "relative", overflow: "hidden" }}>
            {/* animated background elements */}
            <div style={{ position: "absolute", top: -60, left: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -80, right: "15%", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,151,170,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
              <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
                <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>Why Choose Us</div>
                <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: S.blue, marginBottom: 16, fontFamily: "'Fraunces', serif", lineHeight: 1.25 }}>The Advantages of Inpatient & Post-Surgery Care</h2>
                <p style={{ color: S.gray, maxWidth: 540, margin: "0 auto", lineHeight: 1.85, fontSize: "1rem" }}>
                  We provide a comprehensive, dedicated environment for healing, ensuring the best possible outcomes for our patients.
                </p>
              </div>

              <SplitImageText
                imageSrc={SECTION_IMG.advantages}
                imageAlt="Nursing care at the bedside during inpatient recovery"
                imageLeft={false}
                frame="circle"
                marginBottom={56}
              >
                <div className="fade-up" style={{ maxWidth: 540 }}>
                  <p style={{ color: S.gray, lineHeight: 1.9, fontSize: 15, marginBottom: 20 }}>
                    Heal in a structured ward environment with continuous nursing oversight, coordinated rehabilitation, and clear communication from admission through discharge.
                  </p>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <LineIconCheck size={20} stroke="#fff" />
                    </div>
                    <div>
                      <strong style={{ color: S.blue, display: "block", marginBottom: 4 }}>Comprehensive Care Coordination</strong>
                      <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>Our multidisciplinary teams coordinate your care across all departments for seamless recovery.</p>
                    </div>
                  </div>
                </div>
              </SplitImageText>

              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
                {[
                  {
                    grad: "linear-gradient(160deg, #ffffff 0%, #e6f9fb 100%)",
                    accent: S.teal,
                    icon: <LineIconClockLine size={32} stroke={S.teal} />,
                    title: "24/7 Expert Medical Monitoring",
                    desc: "Our in-house team of doctors and specialised nurses provides continuous monitoring and immediate response to any changes in a patient's condition.",
                  },
                  {
                    grad: "linear-gradient(160deg, #ffffff 0%, #e8edf8 100%)",
                    accent: S.blue,
                    icon: <LineIconUsers size={32} stroke={S.blue} />,
                    title: "Specialised Post-Op Team",
                    desc: "Patients benefit from a multidisciplinary team, including surgeons, physiotherapists, and rehabilitation specialists, all working together for a full recovery.",
                  },
                  {
                    grad: "linear-gradient(160deg, #ffffff 0%, #f0fbf6 100%)",
                    accent: S.accent1,
                    icon: <LineIconTrendUp size={32} stroke={S.accent1} />,
                    title: "Accelerated Recovery",
                    desc: "Our integrated physical therapy and rehabilitation programmes are designed to get you back on your feet quickly and safely after surgery.",
                  },
                ].map((b, i) => (
                  <div key={i} className="card-lift" style={{ background: b.grad, borderRadius: 18, padding: "44px 32px", textAlign: "center", boxShadow: "0 8px 28px rgba(0,0,0,0.07)", border: `1.5px solid rgba(0,0,0,0.04)`, position: "relative", overflow: "hidden" }}>
                    {/* top accent stripe */}
                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: `linear-gradient(90deg, ${b.accent}, ${b.accent}88)`, borderRadius: "18px 18px 0 0" }} />
                    <div className="pulse-icon-alt" style={{ width: 72, height: 72, borderRadius: "50%", background: "#fff", boxShadow: `0 8px 28px ${b.accent}28`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 22px" }}>
                      {b.icon}
                    </div>
                    <h3 style={{ color: S.blue, fontWeight: 800, fontSize: 18, marginBottom: 14 }}>{b.title}</h3>
                    <p style={{ color: S.gray, fontSize: 15, lineHeight: 1.8 }}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 4 — 4-Step Journey with Timeline
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: "#fff", position: "relative" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
                <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>The Process</div>
                <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: S.blue, marginBottom: 16, fontFamily: "'Fraunces', serif", lineHeight: 1.25 }}>Your Path to Expert Inpatient Care</h2>
                <p style={{ color: S.gray, maxWidth: 540, margin: "0 auto", lineHeight: 1.85, fontSize: "1rem" }}>
                  We've designed a clear and supportive process to ensure a smooth transition for patients needing inpatient and post-surgery care.
                </p>
              </div>

              <SplitImageText
                imageSrc={SECTION_IMG.process}
                imageAlt="Hospital corridor and clinical care pathway"
                imageLeft
                frame="square"
                marginBottom={52}
              >
                <div className="fade-up">
                  <p style={{ color: S.gray, lineHeight: 1.9, fontSize: 15 }}>
                    From first consultation through discharge planning, our team coordinates admissions, daily rounds, and therapy so your recovery stays on track.
                  </p>
                </div>
              </SplitImageText>

              {/* gradient timeline band */}
              <div style={{ background: `linear-gradient(135deg, rgba(0,181,200,0.06) 0%, rgba(0,151,170,0.08) 50%, rgba(26,60,110,0.04) 100%)`, borderRadius: 24, padding: "52px 40px", marginBottom: 0, border: `1.5px solid rgba(0,181,200,0.12)` }}>
                <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28, position: "relative" }}>
                  {/* decorative connector line */}
                  <div style={{ position: "absolute", top: 29, left: "12%", right: "12%", height: 3, background: `linear-gradient(90deg, ${S.teal} 0%, ${S.tealDark} 50%, ${S.teal} 100%)`, opacity: 0.3, borderRadius: 2, zIndex: 0 }} />

                  {[
                    {
                      icon: <LineIconPhone size={28} stroke={S.teal} />,
                      title: "Initial Consultation",
                      desc: "A comprehensive discussion to understand the patient's condition, medical history, and specific care needs.",
                    },
                    {
                      icon: <LineIconClipboard size={28} stroke={S.teal} />,
                      title: "Admission & Evaluation",
                      desc: "Our team reviews medical records and performs a thorough evaluation to create a personalised treatment plan.",
                    },
                    {
                      icon: <LineIconHospital size={28} stroke={S.teal} />,
                      title: "Dedicated Treatment & Care",
                      desc: "The patient is admitted to our treatment room where they receive continuous care, monitoring, and post-surgery support.",
                    },
                    {
                      icon: <LineIconTrendUp size={28} stroke={S.teal} />,
                      title: "Recovery & Discharge",
                      desc: "We ensure expert rehabilitation and work closely with the family to prepare for a safe and successful discharge.",
                    },
                  ].map((s, i) => (
                    <div key={i} style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
                      <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#fff", border: `3px solid ${S.teal}`, boxShadow: `0 8px 28px rgba(0,181,200,0.28)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)", cursor: "pointer" }} onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,181,200,0.4)`; }} onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = `0 8px 28px rgba(0,181,200,0.28)`; }}>
                        {s.icon}
                      </div>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", fontSize: 13, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", margin: "-14px auto 20px", boxShadow: `0 4px 12px rgba(0,181,200,0.5)`, border: "3px solid #fff" }}>
                        {i + 1}
                      </div>
                      <h4 style={{ color: S.blue, fontWeight: 800, fontSize: 16, marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h4>
                      <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.7 }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 5 — Testimonials with Enhanced Design
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: `linear-gradient(160deg, #f4f8fb 0%, #eaf6f9 40%, #f0fbfd 100%)`, position: "relative", overflow: "hidden" }}>
            {/* animated background blobs */}
            <div style={{ position: "absolute", top: -40, right: "10%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -60, left: "5%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,151,170,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div className="container" style={{ position: "relative", zIndex: 1 }}>
              <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
                <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>Patient Stories</div>
                <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: S.blue, marginBottom: 16, fontFamily: "'Fraunces', serif", lineHeight: 1.25 }}>Stories of Safe & Speedy Recovery</h2>
                <p style={{ color: S.gray, maxWidth: 540, margin: "0 auto", lineHeight: 1.85, fontSize: "1rem" }}>
                  Hear from patients who have experienced the difference our inpatient and post-surgery care has made.
                </p>
              </div>

              <SplitImageText
                imageSrc={SECTION_IMG.testimonials}
                imageAlt="Comfortable inpatient recovery and ward care"
                imageLeft={false}
                frame="circle"
                marginBottom={52}
              >
                <div className="fade-up">
                  <p style={{ color: S.gray, lineHeight: 1.9, fontSize: 15 }}>
                    Families value attentive nursing, timely updates, and rehabilitation plans tailored to each procedure—so recovery feels supported, not rushed.
                  </p>
                </div>
              </SplitImageText>

              <div style={{ maxWidth: 920, margin: "0 auto", position: "relative" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
                  {[active, (active + 1) % testimonials.length].map((idx, ci) => {
                    const t = testimonials[idx];
                    return (
                      <div key={`${idx}-${ci}`} className="testi-card card-lift" style={{ background: "#fff", borderRadius: 18, padding: "40px 32px", boxShadow: "0 10px 36px rgba(0,0,0,0.09)", position: "relative", overflow: "hidden", border: "1.5px solid rgba(0,181,200,0.08)", animationDelay: `${ci * 0.15}s` }}>
                        {/* top gradient bar */}
                        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: `linear-gradient(90deg, ${S.teal} 0%, ${S.tealDark} 100%)`, borderRadius: "18px 18px 0 0" }} />
                        <div style={{ marginBottom: 14, opacity: 0.7 }}>
                          <LineIconQuote size={48} stroke="rgba(0,181,200,0.25)" />
                        </div>
                        <p style={{ color: S.gray, fontSize: 15, lineHeight: 1.85, marginBottom: 28, fontStyle: "italic" }}>"{t.text}"</p>
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                          <div style={{ width: 50, height: 50, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 14, flexShrink: 0, boxShadow: `0 4px 12px rgba(0,181,200,0.3)` }}>
                            {t.initials}
                          </div>
                          <div>
                            <div style={{ fontWeight: 800, color: S.blue, fontSize: 15 }}>{t.name}</div>
                            <div style={{ color: S.teal, fontSize: 12, marginTop: 3, fontWeight: 600 }}>{t.role}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {[-1, 1].map((dir, i) => (
                  <button key={i} onClick={() => setActive(p => (p + dir + testimonials.length) % testimonials.length)}
                    style={{ position: "absolute", top: "45%", [dir === -1 ? "left" : "right"]: -68, transform: "translateY(-50%)", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, border: "none", color: "#fff", width: 48, height: 48, borderRadius: "50%", cursor: "pointer", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 24px rgba(0,181,200,0.4)`, transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-50%) scale(1.15)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,181,200,0.55)`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(-50%) scale(1)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,181,200,0.4)`; }}
                  >
                    {dir === -1 ? <LineIconArrowLeft size={24} stroke="#fff" /> : <LineIconArrowRight size={24} stroke="#fff" />}
                  </button>
                ))}

                <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 40 }}>
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setActive(i)}
                      style={{ width: i === active ? 32 : 12, height: 12, borderRadius: i === active ? 6 : 6, border: "none", background: i === active ? S.teal : "rgba(0,181,200,0.3)", cursor: "pointer", padding: 0, transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)", boxShadow: i === active ? `0 4px 12px rgba(0,181,200,0.4)` : "none" }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 6 — FAQ with Better Design
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: "#fff" }}>
            <div className="container">
              <div className="fade-up" style={{ textAlign: "center", marginBottom: 60 }}>
                <div style={{ display: "inline-block", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 16, textTransform: "uppercase" }}>FAQ</div>
                <h2 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800, color: S.blue, marginBottom: 16, fontFamily: "'Fraunces', serif", lineHeight: 1.25 }}>Your Questions, Answered</h2>
                <p style={{ color: S.gray, maxWidth: 540, margin: "0 auto", lineHeight: 1.85, fontSize: "1rem" }}>
                  We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our department.
                </p>
              </div>

              <SplitImageText
                imageSrc={SECTION_IMG.faq}
                imageAlt="Clinical discussion and patient questions"
                imageLeft
                frame="square"
                marginBottom={48}
              >
                <div className="fade-up">
                  <p style={{ color: S.gray, lineHeight: 1.9, fontSize: 15 }}>
                    Browse common topics below or contact admissions for guidance on stays, visiting, rehabilitation, and what to bring for your inpatient stay.
                  </p>
                </div>
              </SplitImageText>

              <div className="fade-up" style={{ maxWidth: 780, margin: "0 auto" }}>
                {faqs.map((f, i) => (
                  <div key={i} style={{ borderBottom: "1.5px solid #e8eef3", borderRadius: openFaq === i ? "12px 12px 0 0" : 0, overflow: "hidden", transition: "background 0.3s, box-shadow 0.3s", background: openFaq === i ? `linear-gradient(135deg, rgba(0,181,200,0.04), rgba(0,151,170,0.08))` : "transparent", boxShadow: openFaq === i ? "0 4px 16px rgba(0,181,200,0.08)" : "none" }}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      style={{ width: "100%", background: "none", border: "none", padding: "24px 20px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left", transition: "all 0.25s" }}
                    >
                      <span style={{ fontWeight: 700, color: S.blue, fontSize: 16, lineHeight: 1.4 }}>{f.q}</span>
                      <span style={{ width: 36, height: 36, borderRadius: "50%", background: openFaq === i ? `linear-gradient(135deg, ${S.teal}, ${S.tealDark})` : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)", flexShrink: 0, marginLeft: 18, boxShadow: openFaq === i ? `0 4px 12px rgba(0,181,200,0.3)` : "none" }}>
                        {openFaq === i ? <LineIconX size={20} stroke="#fff" /> : <LineIconPlus size={20} stroke={S.teal} />}
                      </span>
                    </button>
                    <div className={`faq-body ${openFaq === i ? "open" : ""}`} style={{ paddingLeft: 20, paddingRight: 20, color: S.gray, lineHeight: 1.85, fontSize: 15 }}>
                      {f.a}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════
              SECTION 7 — CTA with Premium Design
          ══════════════════════════════════════════════ */}
          <section style={{ padding: "100px 0", background: `linear-gradient(135deg, ${S.teal} 0%, ${S.tealDark} 40%, #0086a1 70%, #1a3c6e 100%)`, textAlign: "center", position: "relative", overflow: "hidden" }}>
            {/* decorative animated blobs */}
            <div style={{ position: "absolute", top: -80, right: -40, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -100, left: -60, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: "20%", right: "10%", width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div className="container fade-up" style={{ position: "relative", zIndex: 2 }}>
              <SplitImageText
                imageSrc={SECTION_IMG.cta}
                imageAlt="Medical team supporting inpatient admission"
                imageLeft={false}
                frame="circle"
                marginBottom={0}
              >
                <div style={{ textAlign: "center", maxWidth: 660, margin: "0 auto" }}>
                  <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", color: "#fff", padding: "6px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1, marginBottom: 20, textTransform: "uppercase", border: "1.5px solid rgba(255,255,255,0.3)" }}>Get Started</div>
                  <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#fff", marginBottom: 18, fontFamily: "'Fraunces', serif", lineHeight: 1.3 }}>
                    Ready to Take the Next Step Towards
                    <br />
                    <span style={{ opacity: 0.88, fontStyle: "italic" }}>Recovery?</span>
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.85)", maxWidth: 560, margin: "0 auto 44px", lineHeight: 1.9, fontSize: 15 }}>
                    Our expert medical team is here to provide the compassionate and specialised care you need. Contact us today to discuss your treatment or admission options.
                  </p>
                  <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
                    <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#fff", color: S.teal, padding: "16px 42px", borderRadius: 10, fontWeight: 800, fontSize: 16, textDecoration: "none", boxShadow: "0 12px 36px rgba(0,0,0,0.22)", transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 18px 48px rgba(0,0,0,0.32)"; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(0,0,0,0.22)"; }}
                    >
                      Request Admission Information
                      <LineIconArrowRight size={20} stroke={S.teal} />
                    </a>
                    <a href="tel:+918080000000" style={{ display: "inline-flex", alignItems: "center", gap: 12, border: "2.5px solid rgba(255,255,255,0.8)", color: "#fff", padding: "16px 42px", borderRadius: 10, fontWeight: 800, fontSize: 16, textDecoration: "none", transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)", background: "transparent" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; e.currentTarget.style.borderColor = "#fff"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.8)"; e.currentTarget.style.transform = "translateY(0)"; }}
                    >
                      <LineIconPhone size={20} stroke="#fff" />
                      Call Us Now
                    </a>
                  </div>
                </div>
              </SplitImageText>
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