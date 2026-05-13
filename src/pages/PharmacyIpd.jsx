// // import React from "react";
// // import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// // import { SiteFooter } from "../components/SiteFooter";
// // import { NewsletterSection } from "../components/NewsletterSection";

// // export const PharmacyIpd = () => {
// //   return (
// //     <>
// //       <div className="page-wrapper">
// //         <SiteHeader />
// //         <section className="section" style={{ padding: "80px 0" }}>
// //           <div className="container">
// //             <h1>Pharmacy Ipd</h1>
// //             <p>This page is under development.</p>
// //           </div>
// //         </section>
// //         <NewsletterSection
// //             title="Ready to Begin Your Journey to Wellness?"
// //             text="Whether you are a patient, partner, or future team member, we are here to support your next step."
// //         />
// //         <SiteFooter />
// //       </div>
// //     </>
// //   );
// // };



// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* ─── Scroll-reveal hook ─── */
// function useReveal() {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
//       { threshold: 0.12 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);
//   return [ref, visible];
// }

// function RevealSection({ children, delay = 0, className = "", style = {} }) {
//   const [ref, visible] = useReveal();
//   return (
//     <div
//       ref={ref}
//       className={className}
//       style={{
//         opacity: visible ? 1 : 0,
//         transform: visible ? "translateY(0)" : "translateY(32px)",
//         transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─── Hover card ─── */
// function HoverCard({ children, style = {} }) {
//   const [hov, setHov] = useState(false);
//   return (
//     <div
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         background: "#fff",
//         borderRadius: 16,
//         padding: "28px 22px",
//         border: "1px solid #e6f2f6",
//         boxShadow: hov ? "0 16px 48px rgba(42,180,214,.18)" : "0 4px 20px rgba(42,180,214,.07)",
//         transform: hov ? "translateY(-7px)" : "translateY(0)",
//         transition: "all .3s ease",
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─── SVG Icons ─── */
// const IconRx = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <path d="M13 10h12a2 2 0 012 2v14a2 2 0 01-2 2H13a2 2 0 01-2-2V12a2 2 0 012-2z" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="15" y1="16" x2="23" y2="16" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//     <line x1="15" y1="20" x2="23" y2="20" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//     <line x1="15" y1="24" x2="19" y2="24" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// );
// const IconPill = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <ellipse cx="19" cy="19" rx="8" ry="5" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="11" y1="19" x2="27" y2="19" stroke="#2ab4d6" strokeWidth="1.8" />
//     <path d="M11 19a8 5 0 008 5V14a8 5 0 00-8 5z" fill="#d0f0f8" />
//   </svg>
// );
// const IconInventory = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <rect x="11" y="13" width="16" height="14" rx="2" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="15" y1="18" x2="23" y2="18" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="19" y1="15" x2="19" y2="21" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="15" y1="22" x2="22" y2="22" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );
// const IconEducation = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <circle cx="19" cy="15" r="4" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <path d="M11 28c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     <line x1="24" y1="12" x2="27" y2="9" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//     <circle cx="27" cy="9" r="2" fill="#2ab4d6" />
//   </svg>
// );

// const IconClock = () => (
//   <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <circle cx="22" cy="22" r="10" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <line x1="22" y1="15" x2="22" y2="22" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//     <line x1="22" y1="22" x2="27" y2="22" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//   </svg>
// );
// const IconShield = () => (
//   <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <path d="M22 12l9 4v6c0 5-4 9-9 10-5-1-9-5-9-10v-6l9-4z" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <polyline points="17,22 20,25 27,18" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//   </svg>
// );
// const IconPeople = () => (
//   <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <circle cx="18" cy="18" r="4" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <path d="M10 34c0-4.4 3.6-8 8-8" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//     <circle cx="27" cy="17" r="3.5" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <path d="M24 34c0-3.5 2.7-6.5 6-7" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//   </svg>
// );

// /* Step icons */
// const IconDoctor = () => (
//   <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
//     <path d="M10 11h16a2 2 0 012 2v13a2 2 0 01-2 2H10a2 2 0 01-2-2V13a2 2 0 012-2z" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="18" y1="16" x2="18" y2="22" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//     <line x1="15" y1="19" x2="21" y2="19" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// );
// const IconPharmacist = () => (
//   <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
//     <rect x="11" y="10" width="14" height="18" rx="3" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="15" y1="16" x2="21" y2="16" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="15" y1="20" x2="19" y2="20" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );
// const IconNurse = () => (
//   <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
//     <circle cx="18" cy="14" r="5" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <path d="M9 30c0-5 4-9 9-9s9 4 9 9" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     <line x1="18" y1="9" x2="18" y2="8" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//     <path d="M16 8h4" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );
// const IconRefill = () => (
//   <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
//     <path d="M18 8c5.5 0 10 4.5 10 10S23.5 28 18 28 8 23.5 8 18" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     <polyline points="8,18 8,12 14,12" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//     <line x1="18" y1="14" x2="18" y2="19" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="18" y1="19" x2="21" y2="19" stroke="#2ab4d6" strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// );

// const IconQuote = () => (
//   <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
//     <path d="M0 22V13C0 5.5 4.2 1.4 12.6 0L14 3C9.1 4.4 7 7 6.3 11H11V22H0zm16 0V13C16 5.5 20.2 1.4 28.6 0L30 3C25.1 4.4 23 7 22.3 11H27V22H16z" fill="#2ab4d6" opacity="0.25" />
//   </svg>
// );

// /* ─── Testimonials ─── */
// const testimonials = [
//   {
//     text: "The entire experience, from surgery to recovery for my knee replacement, was fantastic. The orthopaedic team in Bhubaneswar was professional and supportive, and the rehabilitation program got me back on my feet quickly.",
//     name: "V. Sahoo",
//     role: "Joint Replacement Patient, Bhubaneswar",
//     initials: "VS",
//   },
//   {
//     text: "We were so worried about my son's sports injury, but the orthopaedic consultation in Cuttack was quick and easy. They gave us a clear plan and the recovery has been remarkable. We are so thankful for their expertise.",
//     name: "A. Kumar",
//     role: "Parent of Patient, Cuttack",
//     initials: "AK",
//   },
// ];

// function Testimonials() {
//   const [idx, setIdx] = useState(0);
//   return (
//     <div style={{ position: "relative", maxWidth: 920, margin: "0 auto", padding: "0 52px" }}>
//       <button onClick={() => setIdx(i => (i - 1 + testimonials.length) % testimonials.length)}
//         style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "2rem", color: "#2ab4d6", cursor: "pointer" }}>‹</button>
//       <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
//         {testimonials.map((t, i) => (
//           <div key={i} style={{
//             background: "#fff", borderRadius: 16, padding: "32px 28px",
//             flex: "1 1 280px", maxWidth: 390,
//             boxShadow: "0 4px 24px rgba(42,180,214,.08)", border: "1px solid #e6f2f6",
//           }}>
//             <IconQuote />
//             <p style={{ color: "#3a5060", lineHeight: 1.75, margin: "16px 0 24px", fontSize: ".93rem", fontStyle: "italic" }}>
//               "{t.text}"
//             </p>
//             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//               <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#2ab4d6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: ".88rem", flexShrink: 0 }}>
//                 {t.initials}
//               </div>
//               <div>
//                 <div style={{ fontWeight: 700, color: "#1a2e3b", fontSize: ".9rem" }}>{t.name}</div>
//                 <div style={{ color: "#7a9aaa", fontSize: ".8rem" }}>{t.role}</div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       <button onClick={() => setIdx(i => (i + 1) % testimonials.length)}
//         style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "2rem", color: "#2ab4d6", cursor: "pointer" }}>›</button>
//       <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
//         {testimonials.map((_, i) => (
//           <div key={i} onClick={() => setIdx(i)}
//             style={{ width: 10, height: 10, borderRadius: "50%", background: i === idx ? "#2ab4d6" : "#cde8f0", cursor: "pointer", transition: "background .3s" }} />
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─── FAQ ─── */
// const faqData = [
//   { q: "How do patients receive medications from the pharmacy?", a: "Medications are dispensed directly to the patient's ward or room. For IPD patients, nurses collect prescriptions and administer them as per the doctor's orders." },
//   { q: "Is a valid prescription required for all medicines?", a: "Yes, a valid prescription from a registered doctor is mandatory for all medications dispensed from our in-house pharmacy." },
//   { q: "How is billing for medications handled?", a: "Medication costs are added to the patient's consolidated hospital bill. Patients or their families can review itemised billing at the pharmacy or billing counter." },
//   { q: "Is the pharmacy open 24/7?", a: "Yes, our in-house IPD pharmacy operates 24 hours a day, 7 days a week to ensure continuous medication supply for all indoor patients." },
// ];

// function FaqItem({ question, answer }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div style={{ borderBottom: "1px solid #e5eef2", padding: "18px 0", cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
//         <span style={{ fontWeight: 600, color: "#1a2e3b", fontSize: "1rem" }}>{question}</span>
//         <span style={{ fontSize: "1.4rem", color: "#2ab4d6", flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(45deg)" : "rotate(0)", lineHeight: 1 }}>+</span>
//       </div>
//       <div style={{ maxHeight: open ? 200 : 0, overflow: "hidden", transition: "max-height .35s ease" }}>
//         <p style={{ marginTop: 10, color: "#5a7080", lineHeight: 1.75, fontSize: ".93rem" }}>{answer}</p>
//       </div>
//     </div>
//   );
// }

// /* ─── Shared constants ─── */
// const C = {
//   wrap: { maxWidth: 1100, margin: "0 auto", padding: "0 24px" },
//   title: { fontSize: "clamp(1.55rem,3vw,2.15rem)", fontWeight: 800, color: "#1a2e3b", marginBottom: 12, lineHeight: 1.2 },
//   accent: { color: "#2ab4d6" },
// };

// /* ─── Main Component ─── */
// export const PharmacyIpd = () => {

//   const services = [
//     { icon: <IconRx />, title: "Prescription Verification", desc: "We carefully verify each prescription with a doctor to ensure patient safety and accuracy." },
//     { icon: <IconPill />, title: "Medication Dispensing", desc: "Accurate and timely dispensing of all medications as prescribed by the patient's physician." },
//     { icon: <IconInventory />, title: "Inventory & Supply Management", desc: "Efficient inventory management to ensure all critical and routine medications are always in stock." },
//     { icon: <IconEducation />, title: "Patient Education", desc: "Our pharmacists are available to counsel and educate patients about their medications and dosages." },
//   ];

//   const advantages = [
//     { icon: <IconClock />, title: "24/7 Availability", desc: "Our in-house pharmacy ensures that all medicines are available around the clock, so our medical staff can act immediately when needed." },
//     { icon: <IconShield />, title: "Guaranteed Accuracy & Safety", desc: "Our pharmacists follow strict protocols to minimise the risk of dispensing errors, ensuring each patient receives the correct medication and dosage." },
//     { icon: <IconPeople />, title: "Immediate Access to Professionals", desc: "Patients and their families can easily consult with our pharmacists for questions or concerns about their medications without any delay." },
//   ];

//   const steps = [
//     { icon: <IconDoctor />, title: "Doctor Prescribes", desc: "The doctor's prescription is digitally sent to our in-house pharmacy for immediate processing." },
//     { icon: <IconPharmacist />, title: "Pharmacist Dispenses", desc: "Our expert pharmacist verifies the prescription and dispenses the correct medication with care." },
//     { icon: <IconNurse />, title: "Nurse Administers", desc: "The floor nurse prepares medication and administers it to the patient at the correct time and dosage." },
//     { icon: <IconRefill />, title: "Monitoring & Refills", desc: "The patient's medication schedule is continuously monitored, and the pharmacy ensures timely refills for every shift." },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="ipp-page lt-home-type">

//       {/* ── HERO (Home-aligned banner) ── */}
//       <section className="ipp-hero" style={{ position: "relative", overflow: "hidden" }}>
//         <div className="ipp-hero-inner" style={C.wrap}>
//           <div className="ipp-hero-text">
//             <RevealSection>
//               <div className="ipp-hero-kicker">IPD Pharmacy</div>
//               <h1 style={{ marginBottom: 18 }}>
//                 Reliable <span>Pharmacy</span><br />
//                 <span>Services</span> for Indoor<br />Patients
//               </h1>
//               <p style={{ maxWidth: 430, marginBottom: 28 }}>
//                 Our in-house pharmacy ensures your medicines are accurately dispensed and readily available for our indoor patients, with expert support and continuous supply.
//               </p>
//               <a
//                 href="#"
//                 className="ipp-cta-btn"
//                 style={{
//                   display: "inline-block",
//                   padding: "14px 32px",
//                   fontWeight: 700,
//                   fontSize: "0.95rem",
//                   textDecoration: "none",
//                   transition: "transform .2s, box-shadow .2s",
//                 }}
//                 onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
//               >
//                 Inquire About Our Pharmacy Services
//               </a>
//             </RevealSection>
//           </div>
//           <RevealSection delay={180} className="ipp-hero-media">
//             <div className="ipp-hero-img">
//               <img
//                 src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&auto=format&fit=crop&q=80"
//                 alt="Inpatient pharmacy and hospital medication care"
//                 onError={(e) => {
//                   e.target.src = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80";
//                 }}
//               />
//             </div>
//           </RevealSection>
//         </div>
//       </section>

//       {/* ── SEAMLESS SERVICES ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={{ ...C.wrap, display: "flex", gap: 56, flexWrap: "wrap", alignItems: "flex-start" }}>
//           <RevealSection style={{ flex: "1 1 300px" }}>
//             <h2 style={C.title}>Seamless Pharmacy Services for Inpatient Care</h2>
//             <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 22 }}>
//               In-house pharmacy is an essential part of our patient care, ensuring all medications are available 24/7. We guarantee accurate dispensing, secure storage, and timely delivery for all indoor patients.
//             </p>
//             {[
//               { label: "24/7 Access to Medicines:", text: "Medications are always available, day or night, for all of our inpatients." },
//               { label: "Expert Pharmacist Support:", text: "Our certified pharmacists provide expert advice and oversight for every prescription." },
//               { label: "Secure & Accurate Dispensing:", text: "We use strict protocols to ensure the right medication is delivered to the right patient every time." },
//             ].map((item, i) => (
//               <div key={i} style={{ display: "flex", gap: 10, marginBottom: 14 }}>
//                 <span style={{ color: "#2ab4d6", marginTop: 3, flexShrink: 0 }}>●</span>
//                 <p style={{ color: "#5a7080", margin: 0, lineHeight: 1.7 }}>
//                   <strong style={{ color: "#1a2e3b" }}>{item.label}</strong> {item.text}
//                 </p>
//               </div>
//             ))}
//           </RevealSection>

//           {/* 2×2 service cards */}
//           <div style={{ flex: "1 1 320px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
//             {services.map((s, i) => (
//               <RevealSection key={i} delay={i * 80}>
//                 <HoverCard>
//                   <div style={{ marginBottom: 12 }}>{s.icon}</div>
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 700, fontSize: ".96rem", marginBottom: 8 }}>{s.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".85rem", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
//                 </HoverCard>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── ADVANTAGES ── */}
//       <section style={{ padding: "84px 0", background: "#f4fbfd" }}>
//         <div style={C.wrap}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={C.title}>The Advantages of Our In-House Pharmacy</h2>
//               <p style={{ color: "#5a7080", maxWidth: 500, margin: "0 auto" }}>
//                 We provide a comprehensive, dedicated environment for medication management, ensuring the best possible outcomes for our patients.
//               </p>
//             </div>
//           </RevealSection>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(265px,1fr))", gap: 26 }}>
//             {advantages.map((a, i) => (
//               <RevealSection key={i} delay={i * 110}>
//                 <HoverCard>
//                   <div style={{ marginBottom: 18 }}>{a.icon}</div>
//                   <h3 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: "1.06rem", marginBottom: 10 }}>{a.title}</h3>
//                   <p style={{ color: "#5a7080", lineHeight: 1.75, margin: 0, fontSize: ".93rem" }}>{a.desc}</p>
//                 </HoverCard>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── PROCESS STEPS ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={C.wrap}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={C.title}>Your Path to Seamless Medication Access</h2>
//               <p style={{ color: "#5a7080", maxWidth: 500, margin: "0 auto" }}>
//                 We've designed a straightforward process to ensure our indoor patients receive their medications quickly and accurately.
//               </p>
//             </div>
//           </RevealSection>

//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20, position: "relative" }}>
//             {/* horizontal connector */}
//             <div style={{
//               position: "absolute", top: 34, left: "10%", right: "10%", height: 2,
//               background: "linear-gradient(90deg,#d0eef6 0%,#2ab4d6 50%,#d0eef6 100%)",
//               borderRadius: 2, zIndex: 0,
//             }} />
//             {steps.map((s, i) => (
//               <RevealSection key={i} delay={i * 100} style={{ position: "relative", zIndex: 1 }}>
//                 <div style={{ textAlign: "center" }}>
//                   <div
//                     style={{
//                       width: 68, height: 68, borderRadius: "50%",
//                       background: "#fff", border: "2px solid #d0eef6",
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                       margin: "0 auto 18px",
//                       boxShadow: "0 4px 18px rgba(42,180,214,.13)",
//                       transition: "transform .3s, box-shadow .3s",
//                       cursor: "default",
//                     }}
//                     onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.13)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(42,180,214,.24)"; }}
//                     onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 18px rgba(42,180,214,.13)"; }}
//                   >
//                     {s.icon}
//                   </div>
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: ".96rem", marginBottom: 8 }}>{s.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".85rem", lineHeight: 1.65, maxWidth: 180, margin: "0 auto" }}>{s.desc}</p>
//                 </div>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── TESTIMONIALS ── */}
//       <section style={{ padding: "84px 0", background: "#f4fbfd" }}>
//         <div style={C.wrap}>
//           <RevealSection>
//             <h2 style={{ ...C.title, textAlign: "center", marginBottom: 8 }}>Stories of Successful Recovery</h2>
//             <p style={{ color: "#7a9aaa", textAlign: "center", fontSize: ".88rem", letterSpacing: 1, marginBottom: 40 }}>
//               Hear from patients and their families about our in-house pharmacy.
//             </p>
//           </RevealSection>
//           <RevealSection delay={100}>
//             <Testimonials />
//           </RevealSection>
//         </div>
//       </section>

//       {/* ── FAQ ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={{ ...C.wrap, maxWidth: 760 }}>
//           <RevealSection>
//             <h2 style={{ ...C.title, textAlign: "center" }}>Your Questions, Answered</h2>
//             <p style={{ color: "#5a7080", textAlign: "center", marginBottom: 44 }}>
//               We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our in-house pharmacy services.
//             </p>
//           </RevealSection>
//           {faqData.map(item => (
//             <RevealSection key={item.q}>
//               <FaqItem question={item.q} answer={item.a} />
//             </RevealSection>
//           ))}
//         </div>
//       </section>

//       {/* ── CTA ── */}
//       <section style={{ padding: "84px 24px", background: "#f4fbfd", textAlign: "center" }}>
//         <RevealSection>
//           <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 900, color: "#1a2e3b", marginBottom: 14 }}>
//             Ready for <span style={C.accent}>Seamless Medication<br />Support ?</span>
//           </h2>
//           <p style={{ color: "#5a7080", maxWidth: 460, margin: "0 auto 32px", lineHeight: 1.8 }}>
//             Our in-house pharmacy ensures your loved one's medication needs are met with accuracy and speed, so you can focus on their recovery.
//           </p>
//           <a
//             href="#"
//             className="ipp-cta-btn"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 10,
//               padding: "14px 36px",
//               fontWeight: 700,
//               fontSize: "1rem",
//               textDecoration: "none",
//               transition: "transform .2s, box-shadow .2s",
//             }}
//             onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; }}
//             onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
//           >
//             <i className="fas fa-hospital" aria-hidden />
//             Inquire About Our Pharmacy Services
//           </a>
//         </RevealSection>
//       </section>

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
import { SiteFooter } from "../components/SiteFooter";
import { CustomCursor } from "../components/CustomCursor";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

/* ─────────────────────────────────────────────
   SCROLL-REVEAL HOOK
───────────────────────────────────────────── */
function useReveal(threshold = 0.13) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* direction: 'left' | 'right' | 'up' | 'scale' */
function Reveal({ children, delay = 0, direction = "up", className = "", style = {} }) {
  const [ref, visible] = useReveal();
  const transforms = {
    left:  "translateX(-64px)",
    right: "translateX(64px)",
    up:    "translateY(40px)",
    scale: "scale(0.88)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction],
        transition: `opacity 0.75s cubic-bezier(.22,.68,0,1.2) ${delay}ms, transform 0.75s cubic-bezier(.22,.68,0,1.2) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   CSS STYLES
───────────────────────────────────────────── */
const CSS = `
  /* ── Keyframes ── */
  @keyframes ipp-float {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-12px); }
  }
  @keyframes ipp-pulse-ring {
    0%   { box-shadow: 0 0 0 0 rgba(42,180,214,0.45); }
    70%  { box-shadow: 0 0 0 18px rgba(42,180,214,0); }
    100% { box-shadow: 0 0 0 0 rgba(42,180,214,0); }
  }
  @keyframes ipp-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes ipp-grad-shift {
    0%,100% { background-position: 0% 50%; }
    50%      { background-position: 100% 50%; }
  }
  @keyframes ipp-rotate-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes ipp-icon-bounce {
    0%,100% { transform: scale(1) rotate(0deg); }
    40%      { transform: scale(1.15) rotate(-6deg); }
    60%      { transform: scale(1.15) rotate(6deg); }
  }
  @keyframes ipp-bar-fill {
    from { width: 0; }
  }

  /* ── Global ── */
  body { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }

  /* ── Hero ── */
  .ipp-hero {
    background: linear-gradient(135deg, #e0f7ff 0%, #f0fffc 50%, #e8f4ff 100%);
    padding: 82px 0 72px;
    border-bottom: 1px solid #c8e8f4;
    overflow: hidden;
    position: relative;
  }
  .ipp-hero::before {
    content: "";
    position: absolute; top: -100px; right: -120px;
    width: 440px; height: 440px; border-radius: 50%;
    background: radial-gradient(circle, rgba(42,180,214,0.13) 0%, rgba(42,180,214,0) 70%);
    pointer-events: none;
  }
  .ipp-hero::after {
    content: "";
    position: absolute; bottom: -80px; left: -80px;
    width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle, rgba(22,163,146,0.1) 0%, rgba(22,163,146,0) 70%);
    pointer-events: none;
  }
  .ipp-hero-inner {
    max-width: 1120px; margin: 0 auto; padding: 0 24px;
    display: grid; grid-template-columns: 1.1fr 0.9fr;
    gap: 48px; align-items: center; position: relative; z-index: 1;
  }
  .ipp-hero-kicker {
    display: inline-block; margin-bottom: 14px;
    padding: 6px 18px; border-radius: 999px;
    background: rgba(42,180,214,0.13); color: #1282a2;
    border: 1px solid rgba(42,180,214,0.28);
    font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
  }
  .ipp-hero-text h1 {
    font-size: clamp(32px, 4.5vw, 56px);
    font-weight: 800; line-height: 1.08; color: #0d2d3e; margin: 0 0 16px;
  }
  .ipp-hero-text h1 span { color: #2ab4d6; }
  .ipp-hero-text p { color: #4e6e7e; font-size: 17px; line-height: 1.78; }
  .ipp-cta-btn {
    display: inline-block;
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    color: #fff; padding: 14px 30px; border-radius: 10px;
    font-weight: 700; font-size: 15px; text-decoration: none;
    box-shadow: 0 10px 28px rgba(42,180,214,0.32);
    transition: transform .25s ease, box-shadow .25s ease;
    margin-top: 24px;
  }
  .ipp-cta-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 36px rgba(42,180,214,0.42); color: #fff; }
  .ipp-hero-img {
    width: 100%; height: 430px; border-radius: 24px; overflow: hidden;
    box-shadow: 0 28px 60px rgba(10,42,72,0.17);
    border: 3px solid rgba(255,255,255,0.85);
    animation: ipp-float 5.5s ease-in-out infinite;
  }
  .ipp-hero-img img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* ── Stats strip ── */
  .ipp-stats {
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    background-size: 200% 200%;
    animation: ipp-grad-shift 7s ease infinite;
    padding: 46px 0;
  }
  .ipp-stats-inner {
    max-width: 1120px; margin: 0 auto; padding: 0 24px;
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center;
  }
  .ipp-stat-num {
    font-size: clamp(30px, 4vw, 48px); font-weight: 800; color: #fff; line-height: 1;
    background: linear-gradient(90deg, #fff 30%, rgba(255,255,255,.65) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    animation: ipp-shimmer 3s linear infinite;
  }
  .ipp-stat-lbl { color: rgba(255,255,255,.85); font-size: 13px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; margin-top: 6px; }
  .ipp-stat-sep { border-right: 1px solid rgba(255,255,255,.22); }
  .ipp-stat-sep:last-child { border-right: none; }

  /* ── Section base ── */
  .ipp-section { padding: 90px 0; }
  .ipp-section-soft { background: #f2fafd; }
  .ipp-wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
  .ipp-eyebrow {
    display: inline-block; margin-bottom: 14px;
    padding: 6px 16px; border-radius: 999px;
    background: rgba(42,180,214,0.11); color: #1282a2;
    border: 1px solid rgba(42,180,214,0.24);
    font-size: 12px; font-weight: 800; letter-spacing: .09em; text-transform: uppercase;
  }
  .ipp-section-title {
    font-size: clamp(26px, 3.2vw, 42px);
    font-weight: 800; color: #0d2d3e; line-height: 1.12; margin: 0 0 14px;
  }
  .ipp-section-sub { color: #4e6e7e; font-size: 16px; line-height: 1.8; max-width: 680px; }

  /* ── Service cards (2×2) ── */
  .ipp-svc-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .ipp-svc-card {
    background: #fff; border: 1px solid #daedf5; border-radius: 18px;
    padding: 26px 22px; height: 100%;
    box-shadow: 0 8px 24px rgba(42,180,214,0.07);
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
  }
  .ipp-svc-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 44px rgba(42,180,214,0.16);
    border-color: rgba(42,180,214,0.4);
  }
  .ipp-svc-icon {
    width: 56px; height: 56px; border-radius: 16px; margin-bottom: 16px;
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    display: grid; place-items: center; font-size: 22px; color: #fff;
    box-shadow: 0 8px 20px rgba(42,180,214,0.3);
    transition: transform .3s ease;
  }
  .ipp-svc-card:hover .ipp-svc-icon { animation: ipp-icon-bounce 0.5s ease; }
  .ipp-svc-card h4 { color: #0d2d3e; font-weight: 700; font-size: 16px; margin: 0 0 8px; }
  .ipp-svc-card p { color: #7a9aaa; font-size: 14px; line-height: 1.65; margin: 0; }

  /* ── Alternating image-text rows ── */
  .ipp-alt-section { padding: 90px 0; }
  .ipp-alt-row {
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;
  }
  .ipp-alt-row.reverse { direction: rtl; }
  .ipp-alt-row.reverse > * { direction: ltr; }

  /* Circle image */
  .ipp-circle-wrap {
    position: relative; display: flex; align-items: center; justify-content: center; padding: 24px;
  }
  .ipp-circle-blob {
    position: absolute; border-radius: 50%;
    background: linear-gradient(135deg, rgba(42,180,214,0.14) 0%, rgba(22,163,146,0.14) 100%);
    animation: ipp-float 6s ease-in-out infinite;
  }
  .ipp-circle-blob-1 { width: 340px; height: 340px; top: -20px; left: -20px; }
  .ipp-circle-blob-2 { width: 260px; height: 260px; bottom: -10px; right: -10px; animation-delay: -3s; }
  .ipp-circle-img {
    width: 360px; height: 360px; border-radius: 50%; overflow: hidden; position: relative; z-index: 2;
    border: 5px solid #fff;
    box-shadow: 0 24px 56px rgba(42,180,214,0.22), 0 0 0 12px rgba(42,180,214,0.08);
    transition: box-shadow .4s ease;
  }
  .ipp-circle-img:hover { box-shadow: 0 32px 70px rgba(42,180,214,0.32), 0 0 0 18px rgba(42,180,214,0.12); }
  .ipp-circle-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
  .ipp-circle-img:hover img { transform: scale(1.06); }

  /* Square image */
  .ipp-square-wrap {
    position: relative; display: flex; align-items: center; justify-content: center; padding: 24px;
  }
  .ipp-square-img {
    width: 100%; max-width: 440px; border-radius: 24px; overflow: hidden; position: relative; z-index: 2;
    box-shadow: 0 24px 56px rgba(10,42,72,0.15); border: 3px solid rgba(255,255,255,0.9);
    transition: transform .4s ease, box-shadow .4s ease;
  }
  .ipp-square-img:hover { transform: translateY(-6px); box-shadow: 0 36px 70px rgba(10,42,72,0.22); }
  .ipp-square-img img { width: 100%; height: 360px; object-fit: cover; display: block; transition: transform .5s ease; }
  .ipp-square-img:hover img { transform: scale(1.05); }

  /* Alt text */
  .ipp-alt-text h2 {
    font-size: clamp(24px, 2.8vw, 38px); font-weight: 800; color: #0d2d3e;
    line-height: 1.15; margin: 12px 0 16px;
  }
  .ipp-alt-text p { color: #4e6e7e; font-size: 16px; line-height: 1.8; margin-bottom: 18px; }
  .ipp-alt-points { list-style: none; padding: 0; margin: 0 0 24px; display: grid; gap: 12px; }
  .ipp-alt-points li { display: flex; align-items: flex-start; gap: 12px; color: #1e3b4e; font-size: 15px; line-height: 1.6; font-weight: 500; }
  .ipp-alt-points li i { color: #2ab4d6; font-size: 16px; margin-top: 3px; flex-shrink: 0; }

  /* ── Advantage cards ── */
  .ipp-adv-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 24px; }
  .ipp-adv-card {
    background: #fff; border: 1px solid #daedf5; border-radius: 18px;
    padding: 30px 24px; height: 100%;
    box-shadow: 0 10px 28px rgba(42,180,214,0.07);
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    position: relative; overflow: hidden;
  }
  .ipp-adv-card::before {
    content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #2ab4d6, #16a392);
    transform: scaleX(0); transform-origin: left; transition: transform .4s ease;
  }
  .ipp-adv-card:hover { transform: translateY(-6px); box-shadow: 0 22px 48px rgba(42,180,214,0.16); border-color: rgba(42,180,214,0.38); }
  .ipp-adv-card:hover::before { transform: scaleX(1); }
  .ipp-adv-icon {
    width: 58px; height: 58px; border-radius: 16px; margin-bottom: 18px;
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    display: grid; place-items: center; font-size: 24px; color: #fff;
    box-shadow: 0 8px 20px rgba(42,180,214,0.3);
    transition: transform .3s ease, box-shadow .3s ease;
  }
  .ipp-adv-card:hover .ipp-adv-icon { transform: rotate(-6deg) scale(1.1); box-shadow: 0 12px 28px rgba(42,180,214,0.42); }
  .ipp-adv-card h3 { color: #0d2d3e; font-size: 18px; font-weight: 700; margin: 0 0 10px; }
  .ipp-adv-card p { color: #5a7a8a; font-size: 14px; line-height: 1.75; margin: 0; }

  /* ── Process steps ── */
  .ipp-steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; margin-top: 28px; position: relative; }
  .ipp-steps-connector {
    position: absolute; top: 76px; left: 12%; right: 12%; height: 2px;
    background: linear-gradient(90deg, #c8eaf4 0%, #2ab4d6 50%, #c8eaf4 100%);
    border-radius: 2px; z-index: 0;
  }
  .ipp-step-card {
    background: #fff; border: 1px solid #daedf5; border-radius: 18px;
    padding: 28px 20px 24px; text-align: center;
    box-shadow: 0 8px 24px rgba(42,180,214,0.07);
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    position: relative; z-index: 1; overflow: hidden;
  }
  .ipp-step-card::after {
    content: ""; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #2ab4d6, #16a392);
    transform: scaleX(0); transform-origin: left; transition: transform .4s ease;
  }
  .ipp-step-card:hover { transform: translateY(-6px); box-shadow: 0 20px 44px rgba(42,180,214,0.16); border-color: rgba(42,180,214,0.35); }
  .ipp-step-card:hover::after { transform: scaleX(1); }
  .ipp-step-thumb {
    width: 100%; height: 150px; border-radius: 12px; overflow: hidden; margin-bottom: 18px;
    border: 2px solid #e4f4f9;
  }
  .ipp-step-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .45s ease; }
  .ipp-step-card:hover .ipp-step-thumb img { transform: scale(1.08); }
  .ipp-step-icon {
    width: 60px; height: 60px; border-radius: 18px; margin: 0 auto 14px;
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    display: grid; place-items: center; font-size: 24px; color: #fff;
    box-shadow: 0 8px 20px rgba(42,180,214,0.32);
    transition: transform .3s ease;
    animation: ipp-pulse-ring 2.5s ease-in-out infinite;
  }
  .ipp-step-card:hover .ipp-step-icon { transform: scale(1.1) rotate(-5deg); }
  .ipp-step-num {
    width: 30px; height: 30px; border-radius: 50%; margin: 0 auto 12px;
    background: linear-gradient(135deg, #2ab4d6 0%, #16a392 100%);
    display: grid; place-items: center; color: #fff; font-weight: 800; font-size: 14px;
  }
  .ipp-step-card h3 { color: #0d2d3e; font-size: 16px; font-weight: 700; margin: 0 0 8px; }
  .ipp-step-card p { color: #7a9aaa; font-size: 13px; line-height: 1.7; margin: 0; }

  /* ── Testimonials ── */
  .ipp-testi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-top: 28px; }
  .ipp-testi-card {
    background: #fff; border: 1px solid #daedf5; border-radius: 18px;
    padding: 30px 26px; position: relative;
    box-shadow: 0 10px 28px rgba(42,180,214,0.07);
    transition: transform .25s ease, box-shadow .25s ease;
  }
  .ipp-testi-card::before {
    content: "\f10d"; font-family: "Font Awesome 5 Free"; font-weight: 900;
    position: absolute; top: 20px; right: 24px;
    font-size: 34px; color: rgba(42,180,214,0.1);
  }
  .ipp-testi-card:hover { transform: translateY(-5px); box-shadow: 0 22px 48px rgba(42,180,214,0.15); }
  .ipp-testi-stars { color: #f5a623; font-size: 14px; margin-bottom: 14px; }
  .ipp-testi-card p { color: #4a6070; font-size: 15px; line-height: 1.8; margin: 0 0 18px; font-style: italic; }
  .ipp-testi-author { display: flex; align-items: center; gap: 12px; }
  .ipp-testi-avatar {
    width: 46px; height: 46px; border-radius: 50%;
    background: linear-gradient(135deg, #2ab4d6, #16a392);
    display: grid; place-items: center; color: #fff; font-weight: 800; font-size: 15px; flex-shrink: 0;
  }
  .ipp-testi-name { font-weight: 800; color: #0d2d3e; font-size: 15px; }
  .ipp-testi-role { color: #7a9aaa; font-size: 13px; font-weight: 600; }

  /* ── FAQ ── */
  .ipp-faq-item {
    background: #fff; border: 1px solid #daedf5; border-radius: 14px;
    overflow: hidden; transition: border-color .3s ease;
    box-shadow: 0 6px 18px rgba(42,180,214,0.06);
  }
  .ipp-faq-item + .ipp-faq-item { margin-top: 14px; }
  .ipp-faq-item:hover { border-color: rgba(42,180,214,0.4); }
  .ipp-faq-item summary {
    list-style: none; cursor: pointer; padding: 20px 22px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    font-weight: 700; color: #0d2d3e; font-size: 17px;
  }
  .ipp-faq-item summary::-webkit-details-marker { display: none; }
  .ipp-faq-item summary::after {
    content: "\f067"; font-family: "Font Awesome 5 Free"; font-weight: 900;
    width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
    font-size: 13px; color: #2ab4d6; border: 1.5px solid rgba(42,180,214,0.35); flex: 0 0 auto;
    transition: transform .3s ease, background .3s ease, color .3s ease;
  }
  .ipp-faq-item[open] summary::after {
    content: "\f068"; background: #2ab4d6; color: #fff; border-color: #2ab4d6; transform: rotate(180deg);
  }
  .ipp-faq-answer { margin: 0; color: #5a7a8a; line-height: 1.8; padding: 0 22px 20px; font-size: 15px; }

  /* ── Seamless services text+bullet ── */
  .ipp-bullet { display: flex; gap: 10px; margin-bottom: 14px; align-items: flex-start; }
  .ipp-bullet-dot { color: #2ab4d6; margin-top: 4px; flex-shrink: 0; font-size: 16px; }

  /* ── CTA ── */
  .ipp-cta {
    background: linear-gradient(130deg, #0badd0 0%, #12a38b 100%);
    background-size: 200% 200%; animation: ipp-grad-shift 7s ease infinite;
    padding: 90px 24px; text-align: center; position: relative; overflow: hidden;
  }
  .ipp-cta::before {
    content: ""; position: absolute; top: -80px; left: 50%; transform: translateX(-50%);
    width: 520px; height: 520px; border-radius: 50%; background: rgba(255,255,255,.05); pointer-events: none;
  }
  .ipp-cta h2 { color: #fff; font-size: clamp(28px, 4vw, 46px); font-weight: 800; margin: 0 0 14px; position: relative; }
  .ipp-cta p { color: rgba(255,255,255,.9); max-width: 640px; margin: 0 auto 30px; font-size: 17px; line-height: 1.75; position: relative; }
  .ipp-cta-white {
    background: #fff; color: #12a38b; border: 0; border-radius: 12px;
    padding: 14px 32px; font-weight: 800; font-size: 16px;
    box-shadow: 0 14px 30px rgba(8,47,41,0.22); text-decoration: none;
    display: inline-flex; align-items: center; gap: 10px;
    transition: transform .25s ease, box-shadow .25s ease; position: relative;
  }
  .ipp-cta-white:hover { transform: translateY(-3px); box-shadow: 0 22px 38px rgba(8,47,41,0.3); color: #0f6a61; }

  /* ── Responsive ── */
  @media (max-width: 1100px) {
    .ipp-steps-grid { grid-template-columns: repeat(2, 1fr); }
    .ipp-steps-connector { display: none; }
  }
  @media (max-width: 991px) {
    .ipp-hero-inner, .ipp-alt-row, .ipp-adv-grid, .ipp-testi-grid { grid-template-columns: 1fr; }
    .ipp-alt-row.reverse { direction: ltr; }
    .ipp-circle-img { width: 280px; height: 280px; }
    .ipp-stats-inner { grid-template-columns: repeat(2, 1fr); }
    .ipp-svc-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 767px) {
    .ipp-section, .ipp-alt-section { padding: 60px 0; }
    .ipp-steps-grid { grid-template-columns: 1fr; }
    .ipp-stats-inner { grid-template-columns: 1fr 1fr; gap: 14px; }
    .ipp-svc-grid { grid-template-columns: 1fr; }
  }
`;

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const SERVICES = [
  { icon: "fas fa-file-prescription", title: "Prescription Verification", desc: "We carefully verify each prescription with a doctor to ensure patient safety and accuracy." },
  { icon: "fas fa-pills", title: "Medication Dispensing", desc: "Accurate and timely dispensing of all medications as prescribed by the patient's physician." },
  { icon: "fas fa-boxes", title: "Inventory & Supply Management", desc: "Efficient inventory management to ensure all critical and routine medications are always in stock." },
  { icon: "fas fa-chalkboard-teacher", title: "Patient Education", desc: "Our pharmacists are available to counsel and educate patients about their medications and dosages." },
];

const ADVANTAGES = [
  { icon: "fas fa-clock", title: "24/7 Availability", desc: "Our in-house pharmacy ensures that all medicines are available around the clock, so our medical staff can act immediately when needed." },
  { icon: "fas fa-shield-alt", title: "Guaranteed Accuracy & Safety", desc: "Our pharmacists follow strict protocols to minimise the risk of dispensing errors, ensuring each patient receives the correct medication and dosage." },
  { icon: "fas fa-user-md", title: "Immediate Access to Professionals", desc: "Patients and their families can easily consult with our pharmacists for questions or concerns about their medications without any delay." },
];

const STEPS = [
  {
    icon: "fas fa-stethoscope",
    img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80",
    num: 1, title: "Doctor Prescribes",
    desc: "The doctor's prescription is digitally sent to our in-house pharmacy for immediate processing.",
  },
  {
    icon: "fas fa-prescription-bottle-alt",
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&q=80",
    num: 2, title: "Pharmacist Dispenses",
    desc: "Our expert pharmacist verifies the prescription and dispenses the correct medication with care.",
  },
  {
    icon: "fas fa-syringe",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80",
    num: 3, title: "Nurse Administers",
    desc: "The floor nurse prepares medication and administers it to the patient at the correct time and dosage.",
  },
  {
    icon: "fas fa-sync-alt",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
    num: 4, title: "Monitoring & Refills",
    desc: "The patient's medication schedule is continuously monitored, and the pharmacy ensures timely refills.",
  },
];

const ALT_SECTIONS = [
  {
    imageLeft: true,
    imageType: "circle",
    img: "https://images.unsplash.com/photo-1576089172869-4f5f6f315620?w=700&q=80",
    imgAlt: "Pharmacist dispensing medication",
    eyebrow: "Expert Care",
    title: "Seamless Pharmacy Services for Inpatient Care",
    desc: "In-house pharmacy is an essential part of our patient care, ensuring all medications are available 24/7. We guarantee accurate dispensing, secure storage, and timely delivery for all indoor patients.",
    points: [
      { icon: "fas fa-clock", text: "24/7 Access to Medicines — available day or night for all inpatients" },
      { icon: "fas fa-user-tie", text: "Expert Pharmacist Support — certified professionals oversee every prescription" },
      { icon: "fas fa-check-double", text: "Secure & Accurate Dispensing — strict protocols for correct medication every time" },
    ],
    soft: false,
  },
  {
    imageLeft: false,
    imageType: "square",
    img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=700&q=80",
    imgAlt: "Hospital medication inventory management",
    eyebrow: "Inventory Control",
    title: "Always Stocked, Always Ready",
    desc: "Our robust inventory and supply management system ensures that all critical and routine medications are always available. We work proactively to prevent shortages and manage stock efficiently.",
    points: [
      { icon: "fas fa-boxes", text: "Real-time inventory tracking across all medication categories" },
      { icon: "fas fa-bell", text: "Automated low-stock alerts for immediate replenishment" },
      { icon: "fas fa-temperature-low", text: "Proper cold-chain and storage management for sensitive drugs" },
    ],
    soft: true,
  },
  {
    imageLeft: true,
    imageType: "circle",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&q=80",
    imgAlt: "Pharmacist counselling patient",
    eyebrow: "Patient Education",
    title: "Empowering Patients Through Knowledge",
    desc: "Our pharmacists go beyond dispensing medicines. They counsel patients and their families about proper medication use, potential side effects, and the importance of adherence to the prescribed regimen.",
    points: [
      { icon: "fas fa-comments", text: "One-on-one medication counselling sessions with certified pharmacists" },
      { icon: "fas fa-info-circle", text: "Clear instructions on dosage, timing, and potential interactions" },
      { icon: "fas fa-hands-helping", text: "Family guidance for post-discharge medication management" },
    ],
    soft: false,
  },
  {
    imageLeft: false,
    imageType: "square",
    img: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=700&q=80",
    imgAlt: "Doctor and pharmacist collaboration",
    eyebrow: "Integrated Team",
    title: "Collaboration at the Heart of Patient Safety",
    desc: "Our pharmacists work hand-in-hand with doctors and nurses in a fully integrated care team. This seamless coordination eliminates prescribing errors and ensures every patient receives safe, effective treatment.",
    points: [
      { icon: "fas fa-project-diagram", text: "Direct digital link between doctor prescriptions and pharmacy dispensing" },
      { icon: "fas fa-exclamation-triangle", text: "Drug interaction alerts reviewed in real time by our pharmacists" },
      { icon: "fas fa-clipboard-list", text: "Detailed medication administration records kept for every patient" },
    ],
    soft: true,
  },
];

const TESTIMONIALS = [
  {
    text: "The entire experience, from surgery to recovery for my knee replacement, was fantastic. The orthopaedic team in Bhubaneswar was professional and supportive, and the rehabilitation program got me back on my feet quickly.",
    name: "V. Sahoo",
    role: "Joint Replacement Patient, Bhubaneswar",
    initials: "VS",
  },
  {
    text: "We were so worried about my son's sports injury, but the orthopaedic consultation in Cuttack was quick and easy. They gave us a clear plan and the recovery has been remarkable. We are so thankful for their expertise.",
    name: "A. Kumar",
    role: "Parent of Patient, Cuttack",
    initials: "AK",
  },
];

const FAQ_DATA = [
  { q: "How do patients receive medications from the pharmacy?", a: "Medications are dispensed directly to the patient's ward or room. For IPD patients, nurses collect prescriptions and administer them as per the doctor's orders.", open: true },
  { q: "Is a valid prescription required for all medicines?", a: "Yes, a valid prescription from a registered doctor is mandatory for all medications dispensed from our in-house pharmacy." },
  { q: "How is billing for medications handled?", a: "Medication costs are added to the patient's consolidated hospital bill. Patients or their families can review itemised billing at the pharmacy or billing counter." },
  { q: "Is the pharmacy open 24/7?", a: "Yes, our in-house IPD pharmacy operates 24 hours a day, 7 days a week to ensure continuous medication supply for all indoor patients." },
  { q: "Can family members consult the pharmacist directly?", a: "Absolutely. Our pharmacists are always available to answer questions from patients and their families about medications, side effects, and proper usage." },
];

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export const PharmacyIpd = () => {
  useEffect(() => {
    document.title = "IPD Pharmacy | L.T Way to Healthcare";
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <style>{subpagesHomeAlignCss}</style>
      <CustomCursor />

      <div className="page-wrapper">
        <SiteHeader />

        <div className="ipp-page lt-home-type">

          {/* ── HERO ── */}
          <section className="ipp-hero">
            <div className="ipp-hero-inner">
              <Reveal direction="left">
                <div className="ipp-hero-text">
                  <div className="ipp-hero-kicker">IPD Pharmacy</div>
                  <h1>
                    Reliable <span>Pharmacy</span><br />
                    <span>Services</span> for Indoor<br />Patients
                  </h1>
                  <p style={{ maxWidth: 470, marginTop: 16 }}>
                    Our in-house pharmacy ensures your medicines are accurately dispensed and readily available for our indoor patients, with expert support and continuous supply.
                  </p>
                  <a className="ipp-cta-btn" href="#consultation">
                    Inquire About Our Pharmacy Services
                    <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
                  </a>
                </div>
              </Reveal>

              <Reveal direction="right" delay={160}>
                <div className="ipp-hero-img">
                  <img
                    src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&q=80"
                    alt="Inpatient pharmacy and hospital medication care"
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"; }}
                  />
                </div>
              </Reveal>
            </div>
          </section>

          {/* ── STATS STRIP ── */}
          <div className="ipp-stats">
            <div className="ipp-stats-inner">
              {[
                { num: "24/7", label: "Pharmacy Access" },
                { num: "99%", label: "Dispensing Accuracy" },
                { num: "5000+", label: "Patients Served" },
                { num: "2 Cities", label: "BBSR & Cuttack" },
              ].map((s, i) => (
                <Reveal key={i} direction="up" delay={i * 100}>
                  <div className="ipp-stat-sep">
                    <div className="ipp-stat-num">{s.num}</div>
                    <div className="ipp-stat-lbl">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ── SEAMLESS SERVICES (text left + 2×2 cards right) ── */}
          <section className="ipp-section">
            <div className="ipp-wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
              <Reveal direction="left">
                <span className="ipp-eyebrow">Our Services</span>
                <h2 className="ipp-section-title">Seamless Pharmacy Services for Inpatient Care</h2>
                <p className="ipp-section-sub">
                  In-house pharmacy is an essential part of our patient care, ensuring all medications are available 24/7. We guarantee accurate dispensing, secure storage, and timely delivery for all indoor patients.
                </p>
                {[
                  { label: "24/7 Access to Medicines:", text: "Medications are always available, day or night, for all of our inpatients." },
                  { label: "Expert Pharmacist Support:", text: "Our certified pharmacists provide expert advice and oversight for every prescription." },
                  { label: "Secure & Accurate Dispensing:", text: "We use strict protocols to ensure the right medication is delivered to the right patient every time." },
                ].map((b, i) => (
                  <div key={i} className="ipp-bullet">
                    <i className="fas fa-circle ipp-bullet-dot" style={{ fontSize: 8, marginTop: 6 }} />
                    <p style={{ margin: 0, color: "#5a7a8a", lineHeight: 1.75 }}>
                      <strong style={{ color: "#0d2d3e" }}>{b.label}</strong> {b.text}
                    </p>
                  </div>
                ))}
              </Reveal>

              <div className="ipp-svc-grid">
                {SERVICES.map((s, i) => (
                  <Reveal key={i} direction="right" delay={i * 90}>
                    <div className="ipp-svc-card">
                      <div className="ipp-svc-icon"><i className={s.icon} /></div>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── ALTERNATING IMAGE-TEXT SECTIONS ── */}
          {ALT_SECTIONS.map((sec, idx) => (
            <section key={idx} className="ipp-alt-section" style={{ background: sec.soft ? "#f2fafd" : "#fff" }}>
              <div className="ipp-wrap">
                <div className={`ipp-alt-row${!sec.imageLeft ? " reverse" : ""}`}>
                  {/* Image */}
                  <Reveal direction={sec.imageLeft ? "left" : "right"}>
                    {sec.imageType === "circle" ? (
                      <div className="ipp-circle-wrap">
                        <div className="ipp-circle-blob ipp-circle-blob-1" />
                        <div className="ipp-circle-blob ipp-circle-blob-2" />
                        <div className="ipp-circle-img">
                          <img src={sec.img} alt={sec.imgAlt} onError={(e) => { e.target.style.display = "none"; }} />
                        </div>
                      </div>
                    ) : (
                      <div className="ipp-square-wrap">
                        <div className="ipp-circle-blob" style={{ width: 300, height: 300, top: -20, left: -20 }} />
                        <div className="ipp-square-img">
                          <img src={sec.img} alt={sec.imgAlt} onError={(e) => { e.target.style.display = "none"; }} />
                        </div>
                      </div>
                    )}
                  </Reveal>

                  {/* Text */}
                  <Reveal direction={sec.imageLeft ? "right" : "left"} delay={120}>
                    <div className="ipp-alt-text">
                      <span className="ipp-eyebrow">{sec.eyebrow}</span>
                      <h2>{sec.title}</h2>
                      <p>{sec.desc}</p>
                      <ul className="ipp-alt-points">
                        {sec.points.map((pt, pi) => (
                          <li key={pi}>
                            <i className={pt.icon} />
                            {pt.text}
                          </li>
                        ))}
                      </ul>
                      <a className="ipp-cta-btn" href="#consultation" style={{ marginTop: 6, fontSize: 14, padding: "11px 24px" }}>
                        Learn More <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
                      </a>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          ))}

          {/* ── ADVANTAGES ── */}
          <section className="ipp-section" style={{ background: "linear-gradient(180deg,#e8f8fc 0%,#fff 100%)" }}>
            <div className="ipp-wrap">
              <Reveal direction="up" style={{ textAlign: "center", marginBottom: 10 }}>
                <span className="ipp-eyebrow">Why Choose Us</span>
                <h2 className="ipp-section-title" style={{ textAlign: "center" }}>The Advantages of Our In-House Pharmacy</h2>
                <p className="ipp-section-sub" style={{ margin: "0 auto" }}>
                  We provide a comprehensive, dedicated environment for medication management, ensuring the best possible outcomes for our patients.
                </p>
              </Reveal>
              <div className="ipp-adv-grid">
                {ADVANTAGES.map((a, i) => (
                  <Reveal key={i} direction="up" delay={i * 120}>
                    <div className="ipp-adv-card">
                      <div className="ipp-adv-icon"><i className={a.icon} /></div>
                      <h3>{a.title}</h3>
                      <p>{a.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── PROCESS STEPS ── */}
          <section className="ipp-section ipp-section-soft">
            <div className="ipp-wrap">
              <Reveal direction="up" style={{ textAlign: "center" }}>
                <span className="ipp-eyebrow">How It Works</span>
                <h2 className="ipp-section-title" style={{ textAlign: "center" }}>Your Path to Seamless Medication Access</h2>
                <p className="ipp-section-sub" style={{ margin: "0 auto" }}>
                  We've designed a straightforward process to ensure our indoor patients receive their medications quickly and accurately.
                </p>
              </Reveal>
              <div className="ipp-steps-grid">
                <div className="ipp-steps-connector" />
                {STEPS.map((s, i) => (
                  <Reveal key={i} direction="up" delay={i * 120}>
                    <div className="ipp-step-card">
                      <div className="ipp-step-thumb">
                        <img src={s.img} alt={s.title} onError={(e) => { e.target.style.display = "none"; }} />
                      </div>
                      <div className="ipp-step-icon"><i className={s.icon} /></div>
                      <div className="ipp-step-num">{s.num}</div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── TESTIMONIALS ── */}
          <section className="ipp-section">
            <div className="ipp-wrap">
              <Reveal direction="up" style={{ textAlign: "center" }}>
                <span className="ipp-eyebrow">Patient Stories</span>
                <h2 className="ipp-section-title" style={{ textAlign: "center" }}>Stories of Successful Recovery</h2>
                <p className="ipp-section-sub" style={{ margin: "0 auto" }}>
                  Hear from patients and their families about our in-house pharmacy.
                </p>
              </Reveal>
              <div className="ipp-testi-grid">
                {TESTIMONIALS.map((t, i) => (
                  <Reveal key={i} direction="up" delay={i * 130}>
                    <div className="ipp-testi-card">
                      <div className="ipp-testi-stars">
                        <i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" />
                      </div>
                      <p>"{t.text}"</p>
                      <div className="ipp-testi-author">
                        <div className="ipp-testi-avatar">{t.initials}</div>
                        <div>
                          <div className="ipp-testi-name">{t.name}</div>
                          <div className="ipp-testi-role">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ── FAQ ── */}
          <section className="ipp-section ipp-section-soft">
            <div className="ipp-wrap" style={{ maxWidth: 820 }}>
              <Reveal direction="up" style={{ textAlign: "center", marginBottom: 32 }}>
                <span className="ipp-eyebrow">FAQ</span>
                <h2 className="ipp-section-title" style={{ textAlign: "center" }}>Your Questions, Answered</h2>
                <p className="ipp-section-sub" style={{ margin: "0 auto" }}>
                  We are here to provide clarity and reassurance about our in-house pharmacy services.
                </p>
              </Reveal>
              {FAQ_DATA.map((f, i) => (
                <Reveal key={i} direction="up" delay={i * 80}>
                  <details className="ipp-faq-item" open={f.open}>
                    <summary>{f.q}</summary>
                    <p className="ipp-faq-answer">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ── CTA ── */}
          <section className="ipp-cta" id="consultation">
            <Reveal direction="up">
              <h2>Ready for Seamless Medication Support?</h2>
              <p>
                Our in-house pharmacy ensures your loved one's medication needs are met with accuracy and speed, so you can focus on their recovery.
              </p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <a className="ipp-cta-white" href="tel:+919090050151">
                  <i className="fas fa-phone-alt" /> Call +91 9090050151
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=919090050151"
                  target="_blank" rel="noreferrer"
                  style={{
                    background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.7)",
                    color: "#fff", borderRadius: 12, padding: "14px 28px",
                    fontWeight: 800, fontSize: 16, textDecoration: "none",
                    display: "inline-flex", alignItems: "center", gap: 8,
                    transition: "background .25s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.28)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; }}
                >
                  <i className="fab fa-whatsapp" /> WhatsApp Us
                </a>
              </div>
            </Reveal>
          </section>

        </div>{/* /.ipp-page */}

        <NewsletterSection
          title="Ready to Begin Your Journey to Wellness?"
          text="Whether you are a patient, partner, or future team member, we are here to support your next step."
        />
        <SiteFooter />
      </div>
    </>
  );
};