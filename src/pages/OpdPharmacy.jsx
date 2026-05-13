// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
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
//     <path d="M11 19a8 5 0 008 5" stroke="#2ab4d6" strokeWidth="1.8" fill="#d0f0f8" />
//   </svg>
// );

// const IconCounseling = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <circle cx="19" cy="16" r="4" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <path d="M11 29c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//   </svg>
// );

// const IconLocation = () => (
//   <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
//     <circle cx="19" cy="19" r="19" fill="#e6f7fb" />
//     <path d="M19 10a6 6 0 016 6c0 5-6 12-6 12s-6-7-6-12a6 6 0 016-6z" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <circle cx="19" cy="16" r="2" fill="#2ab4d6" />
//   </svg>
// );

// const IconClock = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <circle cx="22" cy="22" r="10" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <line x1="22" y1="15" x2="22" y2="22" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//     <line x1="22" y1="22" x2="27" y2="22" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//   </svg>
// );

// const IconShield = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <path d="M22 12l9 4v6c0 5-4 9-9 10-5-1-9-5-9-10v-6l9-4z" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <polyline points="17,22 20,25 27,18" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//   </svg>
// );

// const IconProfessional = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <circle cx="22" cy="18" r="5" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <path d="M12 36c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//   </svg>
// );

// const IconDoctor = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <path d="M15 14h14a2 2 0 012 2v12a2 2 0 01-2 2H15a2 2 0 01-2-2V16a2 2 0 012-2z" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="22" y1="19" x2="22" y2="25" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//     <line x1="19" y1="22" x2="25" y2="22" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// );

// const IconPharmacist = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <rect x="15" y="15" width="14" height="16" rx="3" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <line x1="19" y1="20" x2="25" y2="20" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//     <line x1="19" y1="24" x2="22" y2="24" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// );

// const IconPatient = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <circle cx="22" cy="17" r="5" stroke="#2ab4d6" strokeWidth="1.8" fill="none" />
//     <path d="M13 34c0-5 4-9 9-9s9 4 9 9" stroke="#2ab4d6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//   </svg>
// );

// const IconExpert = ({ size = 44 }) => (
//   <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
//     <circle cx="22" cy="22" r="22" fill="#e6f7fb" />
//     <path d="M22 13l2.5 5 5.5.8-4 3.9.9 5.5L22 25.5l-4.9 2.7.9-5.5-4-3.9 5.5-.8z" stroke="#2ab4d6" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
//   </svg>
// );

// const IconQuote = () => (
//   <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
//     <path d="M0 22V13C0 5.5 4.2 1.4 12.6 0L14 3C9.1 4.4 7 7 6.3 11H11V22H0zm16 0V13C16 5.5 20.2 1.4 28.6 0L30 3C25.1 4.4 23 7 22.3 11H27V22H16z" fill="#2ab4d6" opacity="0.25" />
//   </svg>
// );

// /* ─── Hover card wrapper ─── */
// function HoverCard({ children, style = {} }) {
//   const [hovered, setHovered] = useState(false);
//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         background: "#fff",
//         borderRadius: 16,
//         padding: "28px 22px",
//         boxShadow: hovered ? "0 16px 48px rgba(42,180,214,.18)" : "0 4px 20px rgba(42,180,214,.07)",
//         border: "1px solid #e6f2f6",
//         transform: hovered ? "translateY(-7px)" : "translateY(0)",
//         transition: "all .3s ease",
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─── FAQ ─── */
// const faqData = [
//   { q: "How do I get my prescription filled?", a: "Simply visit our in-house OPD pharmacy with your doctor's prescription after your consultation. Our pharmacists will verify and dispense your medications promptly." },
//   { q: "Do I need to carry a physical copy of my prescription?", a: "Yes, a valid doctor's prescription is required. However, if your prescription is from our in-house doctors, it will be available digitally at the pharmacy counter." },
//   { q: "How long is the waiting time at the pharmacy?", a: "We aim to keep waiting times minimal, typically 5–10 minutes for standard prescriptions. Our team ensures efficient service for all outpatients." },
//   { q: "What are the pharmacy's operating hours?", a: "Our OPD pharmacy is open Monday to Saturday, 9:00 AM to 8:00 PM, and Sundays 10:00 AM to 4:00 PM." },
// ];

// function FaqItem({ question, answer }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div
//       style={{ borderBottom: "1px solid #e5eef2", padding: "18px 0", cursor: "pointer" }}
//       onClick={() => setOpen(o => !o)}
//     >
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
//         <span style={{ fontWeight: 600, color: "#1a2e3b", fontSize: "1rem" }}>{question}</span>
//         <span style={{
//           fontSize: "1.4rem", color: "#2ab4d6", flexShrink: 0,
//           transition: "transform .3s", transform: open ? "rotate(45deg)" : "rotate(0)",
//           lineHeight: 1
//         }}>+</span>
//       </div>
//       <div style={{
//         maxHeight: open ? 200 : 0, overflow: "hidden",
//         transition: "max-height .35s ease",
//       }}>
//         <p style={{ marginTop: 10, color: "#5a7080", lineHeight: 1.75, fontSize: ".93rem" }}>{answer}</p>
//       </div>
//     </div>
//   );
// }

// /* ─── Testimonial Slider ─── */
// const testimonials = [
//   {
//     text: "I needed a specialised medication, and I was so relieved that the pharmacy had it fully in stock. The service was excellent and a huge time-saver.",
//     name: "R. Panda",
//     role: "OPD Patient, Puri",
//     initials: "RP",
//   },
//   {
//     text: "After my consultation, getting my prescription filled at the on-site pharmacy in Bhubaneswar was quick and easy. The pharmacist was very helpful and answered all my questions.",
//     name: "V. Sahu",
//     role: "OPD Patient, Bhubaneswar",
//     initials: "VS",
//   },
// ];

// function Testimonials() {
//   const [idx, setIdx] = useState(0);
//   return (
//     <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "0 52px" }}>
//       <button onClick={() => setIdx(i => (i - 1 + testimonials.length) % testimonials.length)}
//         style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "2rem", color: "#2ab4d6", cursor: "pointer", lineHeight: 1 }}>
//         ‹
//       </button>
//       <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
//         {testimonials.map((t, i) => (
//           <div key={i} style={{
//             background: "#fff", borderRadius: 16, padding: "32px 28px",
//             flex: "1 1 280px", maxWidth: 380,
//             boxShadow: "0 4px 24px rgba(42,180,214,.08)",
//             border: "1px solid #e6f2f6",
//             opacity: 1, transition: "opacity .4s",
//           }}>
//             <IconQuote />
//             <p style={{ color: "#3a5060", lineHeight: 1.75, margin: "16px 0 24px", fontSize: ".93rem", fontStyle: "italic" }}>
//               "{t.text}"
//             </p>
//             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//               <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#2ab4d6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: ".9rem" }}>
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
//         style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "2rem", color: "#2ab4d6", cursor: "pointer", lineHeight: 1 }}>
//         ›
//       </button>
//       <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
//         {testimonials.map((_, i) => (
//           <div key={i} onClick={() => setIdx(i)}
//             style={{ width: 10, height: 10, borderRadius: "50%", background: i === idx ? "#2ab4d6" : "#cde8f0", cursor: "pointer", transition: "background .3s" }} />
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─── Shared styles ─── */
// const C = {
//   container: { maxWidth: 1100, margin: "0 auto", padding: "0 24px" },
//   title: { fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "#1a2e3b", marginBottom: 12, lineHeight: 1.2 },
//   sub: { color: "#5a7080", lineHeight: 1.75, maxWidth: 520, marginBottom: 44 },
//   accent: { color: "#2ab4d6" },
// };

// /* ─── Main Component ─── */
// export const OpdPharmacy = () => {

//   const services = [
//     { icon: <IconRx />, title: "Prescription Verification", desc: "We carefully verify each prescription with a doctor to ensure patient safety and accuracy." },
//     { icon: <IconPill />, title: "Medication Dispensing", desc: "Accurate and timely dispensing of all medications as prescribed by the patient's physician." },
//     { icon: <IconCounseling />, title: "Patient Counseling", desc: "A pharmacist is available for counseling on medication use, side effects, and proper dosage." },
//     { icon: <IconLocation />, title: "Convenient Location", desc: "Our pharmacy is conveniently located within the department, making it easy to fill prescriptions after your visit." },
//   ];

//   const advantages = [
//     { icon: <IconClock />, title: "24/7 Availability", desc: "Our in-house pharmacy ensures that all medicines are available around the clock, so our medical staff can act immediately when needed." },
//     { icon: <IconShield />, title: "Guaranteed Accuracy & Safety", desc: "Our pharmacists follow strict protocols to minimise the risk of dispensing errors, ensuring each patient receives the correct medication and dosage." },
//     { icon: <IconProfessional />, title: "Immediate Access to Professionals", desc: "Patients and their families can easily consult with the pharmacists for questions or concerns about their medications without any delay." },
//   ];

//   const steps = [
//     { icon: <IconDoctor />, title: "Doctor Prescribes", desc: "Your doctor's prescription is sent to our in-house pharmacy immediately after your consultation." },
//     { icon: <IconPharmacist />, title: "Pharmacist Dispenses", desc: "Our expert pharmacist verifies and accurately dispenses the prescribed medications." },
//     { icon: <IconPatient />, title: "Patient Collects", desc: "You receive a notification that your prescription is ready and can collect it from the pharmacy desk." },
//     { icon: <IconExpert />, title: "Expert Counseling", desc: "Our pharmacists provide expert guidance on medication use and any potential side effects." },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="opp-page lt-home-type">

//       {/* ── HERO (Home-aligned banner) ── */}
//       <section className="opp-hero" style={{ position: "relative", overflow: "hidden" }}>
//         <div className="opp-hero-inner" style={C.container}>
//           <div className="opp-hero-text">
//             <RevealSection>
//               <div className="opp-hero-kicker">OPD Pharmacy</div>
//               <h1 style={{ marginBottom: 18 }}>
//                 Quick & Reliable <span>OPD</span><br />
//                 <span>Pharmacy</span> Services
//               </h1>
//               <p style={{ maxWidth: 440, marginBottom: 28 }}>
//                 Our in-house pharmacy ensures you get your medications efficiently and accurately after your consultation, with expert guidance from our pharmacists.
//               </p>
//               <a
//                 href="#"
//                 className="opp-cta-btn"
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
//                 Visit Our Pharmacy Today
//               </a>
//             </RevealSection>
//           </div>
//           <RevealSection delay={180} className="opp-hero-media">
//             <div className="opp-hero-img">
//               <img
//                 src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&auto=format&fit=crop&q=80"
//                 alt="In-house OPD pharmacy and medication care"
//                 onError={(e) => {
//                   e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80";
//                 }}
//               />
//             </div>
//           </RevealSection>
//         </div>
//       </section>

//       {/* ── SEAMLESS SERVICES ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={{ ...C.container, display: "flex", gap: 56, flexWrap: "wrap", alignItems: "flex-start" }}>
//           <RevealSection style={{ flex: "1 1 300px" }}>
//             <h2 style={C.title}>Seamless Pharmacy Services for Outpatient Care</h2>
//             <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 22 }}>
//               Our on-site pharmacy is an integral part of our patient care, ensuring all medications are available immediately after your consultation. We guarantee accurate dispensing, secure handling, and expert guidance for all our patients.
//             </p>
//             {[
//               { label: "Expert Pharmacist Support:", text: "Our certified pharmacists are available to provide expert advice and counseling." },
//               { label: "Accurate & Secure Dispensing:", text: "We use strict protocols to ensure the right medication is dispensed accurately every time." },
//               { label: "Minimal Waiting Time:", text: "Get your prescriptions filled quickly and efficiently, so you can get home sooner." },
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
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 700, fontSize: ".97rem", marginBottom: 8 }}>{s.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".86rem", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
//                 </HoverCard>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── ADVANTAGES ── */}
//       <section style={{ padding: "84px 0", background: "#f4fbfd" }}>
//         <div style={C.container}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={C.title}>The Advantages of Our In-House Pharmacy</h2>
//               <p style={{ color: "#5a7080", maxWidth: 500, margin: "0 auto" }}>
//                 We provide a comprehensive, dedicated environment for medication management, ensuring the best possible outcomes for our patients.
//               </p>
//             </div>
//           </RevealSection>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 26 }}>
//             {advantages.map((a, i) => (
//               <RevealSection key={i} delay={i * 110}>
//                 <HoverCard>
//                   <div style={{ marginBottom: 18 }}>{a.icon}</div>
//                   <h3 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: "1.07rem", marginBottom: 10 }}>{a.title}</h3>
//                   <p style={{ color: "#5a7080", lineHeight: 1.75, margin: 0, fontSize: ".93rem" }}>{a.desc}</p>
//                 </HoverCard>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── PATH / STEPS ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={C.container}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={C.title}>Your Path to Seamless Medication Access</h2>
//               <p style={{ color: "#5a7080", maxWidth: 480, margin: "0 auto" }}>
//                 Getting your medications is simple and secure. Here is our straightforward process for a seamless experience.
//               </p>
//             </div>
//           </RevealSection>

//           {/* Steps row */}
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20, position: "relative" }}>
//             {/* connector bar */}
//             <div style={{
//               position: "absolute", top: 36, left: "12%", right: "12%", height: 2,
//               background: "linear-gradient(90deg,#d0eef6,#2ab4d6,#d0eef6)", borderRadius: 2, zIndex: 0,
//             }} />
//             {steps.map((s, i) => (
//               <RevealSection key={i} delay={i * 100} style={{ position: "relative", zIndex: 1 }}>
//                 <div style={{ textAlign: "center" }}>
//                   <div style={{
//                     width: 72, height: 72, borderRadius: "50%",
//                     background: "#fff", border: "2px solid #d0eef6",
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     margin: "0 auto 18px",
//                     boxShadow: "0 4px 20px rgba(42,180,214,.12)",
//                     transition: "transform .3s, box-shadow .3s",
//                     cursor: "default",
//                   }}
//                     onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(42,180,214,.22)"; }}
//                     onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 20px rgba(42,180,214,.12)"; }}
//                   >
//                     {s.icon}
//                   </div>
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: ".97rem", marginBottom: 8 }}>{s.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".86rem", lineHeight: 1.65, maxWidth: 185, margin: "0 auto" }}>{s.desc}</p>
//                 </div>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── TESTIMONIALS ── */}
//       <section style={{ padding: "84px 0", background: "#f4fbfd" }}>
//         <div style={C.container}>
//           <RevealSection>
//             <p style={{ textAlign: "center", color: "#7a9aaa", letterSpacing: 2, textTransform: "uppercase", fontSize: ".8rem", marginBottom: 32 }}>
//               Hear from patients about our in-house pharmacy
//             </p>
//           </RevealSection>
//           <RevealSection delay={100}>
//             <Testimonials />
//           </RevealSection>
//         </div>
//       </section>

//       {/* ── FAQ ── */}
//       <section style={{ padding: "84px 0", background: "#fff" }}>
//         <div style={{ ...C.container, maxWidth: 760 }}>
//           <RevealSection>
//             <h2 style={{ ...C.title, textAlign: "center" }}>Your Questions, Answered</h2>
//             <p style={{ color: "#5a7080", textAlign: "center", marginBottom: 44 }}>
//               We are here to provide clarity and reassurance. Here are some of the most common questions about our services.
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
//             Ready to Experience <span style={C.accent}>Hassle-Free</span><br />Pharmacy ?
//           </h2>
//           <p style={{ color: "#5a7080", maxWidth: 460, margin: "0 auto 32px", lineHeight: 1.8 }}>
//             Get your medications quickly and with expert guidance. Our dedicated OPD pharmacy is here to serve you.
//           </p>
//           <a
//             href="#"
//             className="opp-cta-btn"
//             style={{
//               display: "inline-block",
//               padding: "14px 36px",
//               fontWeight: 700,
//               fontSize: "1rem",
//               textDecoration: "none",
//               transition: "transform .2s, box-shadow .2s",
//             }}
//             onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; }}
//             onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
//           >
//             Visit Our Pharmacy Today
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
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

/* ─── Flaticon CDN stylesheet + animations ─── */
const flaticonCss = `
  @import url('https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css');
  @import url('https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css');
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Merriweather:wght@700&display=swap');

  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-70px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(70px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes floatY {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-12px); }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes rotateBg {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  .slide-left-visible  { animation: slideInLeft  0.7s cubic-bezier(.22,.68,0,1.2) both; }
  .slide-right-visible { animation: slideInRight 0.7s cubic-bezier(.22,.68,0,1.2) both; }
  .fade-up-visible     { animation: fadeUp       0.65s ease both; }
  .float-anim          { animation: floatY 4.5s ease-in-out infinite; }

  .gradient-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 18px;
    border-radius: 20px;
    font-size: .78rem;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    background: linear-gradient(90deg, #2ab4d6, #1de0c6);
    color: #fff;
    margin-bottom: 14px;
  }

  .icon-box-grad {
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem; color: #fff; flex-shrink: 0;
    box-shadow: 0 6px 20px rgba(42,180,214,.3);
  }
  .icon-box-grad.teal   { background: linear-gradient(135deg,#2ab4d6,#1de0c6); }
  .icon-box-grad.blue   { background: linear-gradient(135deg,#2979ff,#2ab4d6); }
  .icon-box-grad.mint   { background: linear-gradient(135deg,#1de0c6,#43e97b); }
  .icon-box-grad.purple { background: linear-gradient(135deg,#7c3aed,#2ab4d6); }

  .service-card-hover {
    background: #fff; border-radius: 20px; padding: 26px 20px;
    border: 1.5px solid #e6f2f6; box-shadow: 0 4px 18px rgba(42,180,214,.07);
    transition: transform .3s, box-shadow .3s, border-color .3s;
  }
  .service-card-hover:hover {
    transform: translateY(-8px); box-shadow: 0 20px 52px rgba(42,180,214,.18);
    border-color: #2ab4d6;
  }

  .adv-card {
    border-radius: 22px; padding: 34px 26px; position: relative; overflow: hidden;
    transition: transform .3s, box-shadow .3s;
  }
  .adv-card:hover { transform: translateY(-8px); box-shadow: 0 24px 56px rgba(0,0,0,.12); }
  .adv-card::before {
    content:''; position:absolute; inset:0;
    background: linear-gradient(135deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,0) 60%);
    border-radius:inherit;
  }

  .step-img-circle {
    border-radius: 50%; overflow: hidden;
    border: 6px solid #fff; box-shadow: 0 10px 36px rgba(42,180,214,.22);
    transition: transform .35s, box-shadow .35s;
  }
  .step-img-circle:hover { transform: scale(1.06) rotate(-2deg); box-shadow: 0 18px 52px rgba(42,180,214,.32); }

  .step-img-square {
    border-radius: 24px; overflow: hidden;
    border: 6px solid #fff; box-shadow: 0 10px 36px rgba(42,180,214,.18);
    transition: transform .35s, box-shadow .35s;
  }
  .step-img-square:hover { transform: scale(1.06) rotate(2deg); box-shadow: 0 18px 52px rgba(42,180,214,.3); }

  .img-frame-circle {
    border-radius: 50%; overflow: hidden;
    box-shadow: 0 12px 48px rgba(42,180,214,.22); border: 6px solid #fff;
  }
  .img-frame-rounded-lg {
    border-radius: 32px; overflow: hidden;
    box-shadow: 0 12px 48px rgba(42,180,214,.2); border: 6px solid #fff;
  }
  .img-frame-leaf {
    border-radius: 60% 40% 55% 45% / 50% 50% 50% 50%;
    overflow: hidden; box-shadow: 0 12px 48px rgba(42,180,214,.2); border: 6px solid #fff;
  }

  .img-deco-ring {
    position: absolute; border: 2.5px dashed rgba(42,180,214,.3);
    border-radius: 50%; animation: rotateBg 18s linear infinite; pointer-events: none;
  }
  .img-deco-dot {
    position: absolute; border-radius: 50%;
    background: #2ab4d6; opacity: .55;
  }

  .faq-item {
    border-bottom: 1.5px solid #e5eef2; padding: 20px 0;
    cursor: pointer; transition: padding-left .2s;
  }
  .faq-item:hover { padding-left: 6px; }

  .testimonial-card {
    background: #fff; border-radius: 20px; padding: 34px 28px;
    box-shadow: 0 6px 30px rgba(42,180,214,.09); border: 1.5px solid #e6f2f6;
    transition: transform .3s, box-shadow .3s;
  }
  .testimonial-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(42,180,214,.16); }

  .trust-chip {
    display:flex; align-items:center; gap:12px; padding:16px 14px;
    border-radius:14px; background:#fff; border:1.5px solid #e6f2f6;
    box-shadow:0 3px 14px rgba(42,180,214,.06); cursor:default;
    transition:transform .25s, box-shadow .25s;
  }
  .trust-chip:hover { transform:translateY(-4px); box-shadow:0 10px 30px rgba(42,180,214,.15); }

  .stats-strip {
    background: linear-gradient(135deg,#2ab4d6 0%,#1de0c6 55%,#43e97b 100%);
    background-size:200% 200%; animation:gradientShift 6s ease infinite;
  }
`;

/* ─── Scroll reveal hooks ─── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function SlideSection({ children, direction = "left", delay = 0, className = "", style = {} }) {
  const [ref, visible] = useReveal();
  const cls = visible ? (direction === "left" ? "slide-left-visible" : "slide-right-visible") : "";
  return (
    <div ref={ref} className={`${cls} ${className}`}
      style={{ opacity: visible ? 1 : 0, animationDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

function RevealSection({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`${visible ? "fade-up-visible" : ""} ${className}`}
      style={{ opacity: visible ? 1 : 0, animationDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ─── Section heading helper ─── */
function SectionHead({ badge, title, sub, center = true, badgeIcon = "fi-rr-star" }) {
  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: 48 }}>
      {badge && (
        <div className="gradient-badge">
          <i className={`fi ${badgeIcon}`} />{badge}
        </div>
      )}
      <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.25rem)", fontWeight: 900, color: "#1a2e3b", marginBottom: 14, lineHeight: 1.22, fontFamily: "Merriweather, serif" }}>
        {title}
      </h2>
      {sub && <p style={{ color: "#5a7080", maxWidth: center ? 520 : "none", margin: center ? "0 auto" : 0, lineHeight: 1.8, fontFamily: "Nunito, sans-serif" }}>{sub}</p>}
    </div>
  );
}

/* ─── FAQ ─── */
const faqData = [
  { q: "How do I get my prescription filled?", a: "Simply visit our in-house OPD pharmacy with your doctor's prescription after your consultation. Our pharmacists will verify and dispense your medications promptly." },
  { q: "Do I need to carry a physical copy of my prescription?", a: "Yes, a valid doctor's prescription is required. However, if your prescription is from our in-house doctors, it will be available digitally at the pharmacy counter." },
  { q: "How long is the waiting time at the pharmacy?", a: "We aim to keep waiting times minimal, typically 5–10 minutes for standard prescriptions. Our team ensures efficient service for all outpatients." },
  { q: "What are the pharmacy's operating hours?", a: "Our OPD pharmacy is open Monday to Saturday, 9:00 AM to 8:00 PM, and Sundays 10:00 AM to 4:00 PM." },
];

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item" onClick={() => setOpen(o => !o)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <i className="fi fi-rr-question" style={{ color: "#2ab4d6", fontSize: "1.05rem", flexShrink: 0 }} />
          <span style={{ fontWeight: 700, color: "#1a2e3b", fontSize: "1rem", fontFamily: "Nunito, sans-serif" }}>{question}</span>
        </div>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: open ? "linear-gradient(135deg,#2ab4d6,#1de0c6)" : "#f0fafd", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background .3s" }}>
          <i className={`fi fi-rr-${open ? "minus" : "plus"}`} style={{ color: open ? "#fff" : "#2ab4d6", fontSize: ".85rem" }} />
        </div>
      </div>
      <div style={{ maxHeight: open ? 220 : 0, overflow: "hidden", transition: "max-height .38s ease" }}>
        <p style={{ marginTop: 12, marginLeft: 34, color: "#5a7080", lineHeight: 1.78, fontSize: ".93rem", fontFamily: "Nunito, sans-serif" }}>{answer}</p>
      </div>
    </div>
  );
}

/* ─── Testimonials ─── */
const testimonials = [
  { text: "I needed a specialised medication, and I was so relieved that the pharmacy had it fully in stock. The service was excellent and a huge time-saver.", name: "R. Panda", role: "OPD Patient, Puri", initials: "RP" },
  { text: "After my consultation, getting my prescription filled at the on-site pharmacy in Bhubaneswar was quick and easy. The pharmacist was very helpful and answered all my questions.", name: "V. Sahu", role: "OPD Patient, Bhubaneswar", initials: "VS" },
];

function Testimonials() {
  const [idx, setIdx] = useState(0);
  const btnStyle = {
    background: "linear-gradient(135deg,#2ab4d6,#1de0c6)", border: "none", borderRadius: "50%",
    width: 42, height: 42, color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
    position: "absolute", top: "50%", transform: "translateY(-50%)",
  };
  return (
    <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "0 52px" }}>
      <button onClick={() => setIdx(i => (i - 1 + testimonials.length) % testimonials.length)} style={{ ...btnStyle, left: 0 }}>
        <i className="fi fi-rr-angle-left" style={{ lineHeight: 1 }} />
      </button>
      <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card" style={{ flex: "1 1 280px", maxWidth: 390 }}>
            <div style={{ display: "flex", gap: 3, marginBottom: 14 }}>
              {[...Array(5)].map((_, s) => <i key={s} className="fi fi-sr-star" style={{ color: "#f7b731", fontSize: ".85rem" }} />)}
            </div>
            <i className="fi fi-rr-quote-right" style={{ color: "#2ab4d6", opacity: .22, fontSize: "2rem" }} />
            <p style={{ color: "#3a5060", lineHeight: 1.8, margin: "12px 0 22px", fontSize: ".93rem", fontStyle: "italic", fontFamily: "Nunito, sans-serif" }}>"{t.text}"</p>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#2ab4d6,#1de0c6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: ".9rem" }}>{t.initials}</div>
              <div>
                <div style={{ fontWeight: 800, color: "#1a2e3b", fontSize: ".9rem" }}>{t.name}</div>
                <div style={{ color: "#7a9aaa", fontSize: ".8rem" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={() => setIdx(i => (i + 1) % testimonials.length)} style={{ ...btnStyle, right: 0 }}>
        <i className="fi fi-rr-angle-right" style={{ lineHeight: 1 }} />
      </button>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
        {testimonials.map((_, i) => (
          <div key={i} onClick={() => setIdx(i)}
            style={{ width: i === idx ? 28 : 10, height: 10, borderRadius: 6, background: i === idx ? "#2ab4d6" : "#cde8f0", cursor: "pointer", transition: "all .3s" }} />
        ))}
      </div>
    </div>
  );
}

const C = { container: { maxWidth: 1140, margin: "0 auto", padding: "0 24px" } };

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
export const OpdPharmacy = () => {

  const services = [
    { icon: "fi-rr-file-prescription", grad: "teal",   title: "Prescription Verification", desc: "We carefully verify each prescription with a doctor to ensure patient safety and accuracy." },
    { icon: "fi-rr-pills",             grad: "blue",   title: "Medication Dispensing",      desc: "Accurate and timely dispensing of all medications as prescribed by the patient's physician." },
    { icon: "fi-rr-user-md",           grad: "mint",   title: "Patient Counseling",         desc: "A pharmacist is available for counseling on medication use, side effects, and proper dosage." },
    { icon: "fi-rr-marker",            grad: "purple", title: "Convenient Location",        desc: "Our pharmacy is conveniently located within the department, making it easy to fill prescriptions." },
  ];

  const advantages = [
    { icon: "fi-sr-clock",        grad: "linear-gradient(135deg,#2ab4d6,#1de0c6)", title: "24/7 Availability",                 desc: "Our in-house pharmacy ensures that all medicines are available around the clock, so our medical staff can act immediately when needed." },
    { icon: "fi-sr-shield-check", grad: "linear-gradient(135deg,#2979ff,#2ab4d6)", title: "Guaranteed Accuracy & Safety",       desc: "Our pharmacists follow strict protocols to minimise the risk of dispensing errors, ensuring each patient receives the correct medication and dosage." },
    { icon: "fi-sr-user-md",      grad: "linear-gradient(135deg,#7c3aed,#2ab4d6)", title: "Immediate Access to Professionals",  desc: "Patients and their families can easily consult with the pharmacists for questions or concerns about their medications without any delay." },
  ];

  const steps = [
    { icon: "fi-rr-stethoscope",      title: "Doctor Prescribes",     desc: "Your doctor's prescription is sent to our in-house pharmacy immediately after your consultation.",                img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80", shape: "circle", grad: "linear-gradient(135deg,#2ab4d6,#1de0c6)" },
    { icon: "fi-rr-capsules",         title: "Pharmacist Dispenses",  desc: "Our expert pharmacist verifies and accurately dispenses the prescribed medications.",                           img: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=500&auto=format&fit=crop&q=80", shape: "square", grad: "linear-gradient(135deg,#2979ff,#2ab4d6)" },
    { icon: "fi-rr-person-walking",   title: "Patient Collects",       desc: "You receive a notification that your prescription is ready and can collect it from the pharmacy desk.",          img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80", shape: "circle", grad: "linear-gradient(135deg,#1de0c6,#43e97b)" },
    { icon: "fi-rr-chat-arrow-grow",  title: "Expert Counseling",      desc: "Our pharmacists provide expert guidance on medication use and any potential side effects.",                       img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&auto=format&fit=crop&q=80", shape: "square", grad: "linear-gradient(135deg,#7c3aed,#2ab4d6)" },
  ];

  return (
    <>
      <CustomCursor />
      <style>{flaticonCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <style>{`body,p,span,a,button,li { font-family:'Nunito',sans-serif; }`}</style>

      <div className="page-wrapper">
        <SiteHeader />
        <div className="opp-page lt-home-type">

          {/* ══ HERO ══ */}
          <section className="opp-hero" style={{ position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -120, right: -120, width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle,rgba(42,180,214,.14),transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -80, left: -80, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(29,224,198,.12),transparent 70%)", pointerEvents: "none" }} />

            <div className="opp-hero-inner" style={C.container}>
              <div className="opp-hero-text">
                <SlideSection direction="left">
                  <div className="gradient-badge">
                    <i className="fi fi-rr-hospital" />OPD Pharmacy
                  </div>
                  <h1 style={{ marginBottom: 18, fontFamily: "Merriweather, serif" }}>
                    Quick & Reliable <span>OPD</span><br />
                    <span>Pharmacy</span> Services
                  </h1>
                  <p style={{ maxWidth: 440, marginBottom: 28, color: "#5a7080", lineHeight: 1.8 }}>
                    Our in-house pharmacy ensures you get your medications efficiently and accurately after your consultation, with expert guidance from our pharmacists.
                  </p>
                  {/* trust pills */}
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 30 }}>
                    {[{ icon: "fi-rr-shield-check", label: "Verified Meds" }, { icon: "fi-rr-time-fast", label: "Fast Service" }, { icon: "fi-rr-user-md", label: "Expert Advice" }].map((b, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 16px", borderRadius: 30, background: "rgba(42,180,214,.1)", border: "1px solid rgba(42,180,214,.2)" }}>
                        <i className={`fi ${b.icon}`} style={{ color: "#2ab4d6", fontSize: ".92rem" }} />
                        <span style={{ color: "#1a2e3b", fontSize: ".82rem", fontWeight: 700 }}>{b.label}</span>
                      </div>
                    ))}
                  </div>
                  <a href="#" className="opp-cta-btn"
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 32px", fontWeight: 800, fontSize: "0.95rem", textDecoration: "none", transition: "transform .2s" }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>
                    <i className="fi fi-rr-arrow-right" />Visit Our Pharmacy Today
                  </a>
                </SlideSection>
              </div>

              <SlideSection direction="right" delay={160} className="opp-hero-media">
                <div className="opp-hero-img" style={{ position: "relative" }}>
                  <div className="img-deco-ring" style={{ width: "116%", height: "116%", top: "-8%", left: "-8%" }} />
                  <div className="img-deco-ring" style={{ width: "132%", height: "132%", top: "-16%", left: "-16%", opacity: .35, animationDirection: "reverse", animationDuration: "28s" }} />
                  <div className="img-deco-dot" style={{ top: "8%", right: "-12px", width: 14, height: 14 }} />
                  <div className="img-deco-dot" style={{ bottom: "10%", left: "-16px", width: 10, height: 10, opacity: .4 }} />
                  <img
                    src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&auto=format&fit=crop&q=80"
                    alt="In-house OPD pharmacy"
                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80"; }}
                  />
                </div>
              </SlideSection>
            </div>
          </section>

          {/* ══ SEAMLESS SERVICES  – image LEFT, text RIGHT ══ */}
          <section style={{ padding: "96px 0", background: "#fff" }}>
            <div style={{ ...C.container, display: "flex", gap: 64, flexWrap: "wrap", alignItems: "center" }}>

              {/* LEFT image */}
              <SlideSection direction="left" style={{ flex: "1 1 340px" }}>
                <div style={{ position: "relative", maxWidth: 450 }}>
                  <div style={{ position: "absolute", top: -22, left: -22, width: "88%", height: "88%", borderRadius: 32, background: "linear-gradient(135deg,#e6f7fb,#d0faf4)", zIndex: 0 }} />
                  <div className="img-frame-rounded-lg float-anim" style={{ position: "relative", zIndex: 1 }}>
                    <img src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=700&auto=format&fit=crop&q=80"
                      alt="Pharmacist at counter" style={{ width: "100%", height: 360, objectFit: "cover" }} />
                  </div>
                  <div style={{ position: "absolute", bottom: -18, right: -14, zIndex: 2, background: "linear-gradient(135deg,#2ab4d6,#1de0c6)", borderRadius: 16, padding: "14px 20px", color: "#fff", boxShadow: "0 8px 28px rgba(42,180,214,.3)" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 900 }}>500+</div>
                    <div style={{ fontSize: ".74rem", opacity: .9, fontWeight: 600 }}>Medicines In Stock</div>
                  </div>
                </div>
              </SlideSection>

              {/* RIGHT text */}
              <SlideSection direction="right" style={{ flex: "1 1 340px" }}>
                <SectionHead badge="Our Services" badgeIcon="fi-rr-capsules"
                  title="Seamless Pharmacy Services for Outpatient Care" center={false}
                  sub="Our on-site pharmacy is an integral part of our patient care, ensuring all medications are available immediately after your consultation. We guarantee accurate dispensing, secure handling, and expert guidance for all our patients." />
                {[
                  { icon: "fi-rr-user-md",            label: "Expert Pharmacist Support:",    text: "Our certified pharmacists are available to provide expert advice and counseling." },
                  { icon: "fi-rr-shield-exclamation", label: "Accurate & Secure Dispensing:", text: "We use strict protocols to ensure the right medication is dispensed accurately every time." },
                  { icon: "fi-rr-time-fast",          label: "Minimal Waiting Time:",         text: "Get your prescriptions filled quickly and efficiently, so you can get home sooner." },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg,#e6f7fb,#d0faf4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <i className={`fi ${item.icon}`} style={{ color: "#2ab4d6", fontSize: "1rem" }} />
                    </div>
                    <p style={{ color: "#5a7080", margin: 0, lineHeight: 1.75 }}>
                      <strong style={{ color: "#1a2e3b" }}>{item.label}</strong> {item.text}
                    </p>
                  </div>
                ))}

                {/* 2×2 service cards */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 28 }}>
                  {services.map((s, i) => (
                    <RevealSection key={i} delay={i * 90}>
                      <div className="service-card-hover">
                        <div className={`icon-box-grad ${s.grad}`} style={{ width: 48, height: 48, borderRadius: 12, marginBottom: 12 }}>
                          <i className={`fi ${s.icon}`} />
                        </div>
                        <h4 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: ".92rem", marginBottom: 7 }}>{s.title}</h4>
                        <p style={{ color: "#7a9aaa", fontSize: ".82rem", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                      </div>
                    </RevealSection>
                  ))}
                </div>
              </SlideSection>
            </div>
          </section>

          {/* ══ ADVANTAGES  – text LEFT, image RIGHT ══ */}
          <section style={{ padding: "96px 0", background: "linear-gradient(135deg,#f4fbfd 0%,#eaf9f6 100%)" }}>
            <div style={{ ...C.container, display: "flex", gap: 64, flexWrap: "wrap", alignItems: "center" }}>

              {/* LEFT cards */}
              <SlideSection direction="left" style={{ flex: "1 1 340px" }}>
                <SectionHead badge="Why Choose Us" badgeIcon="fi-rr-trophy"
                  title="The Advantages of Our In-House Pharmacy" center={false}
                  sub="We provide a comprehensive, dedicated environment for medication management, ensuring the best possible outcomes for our patients." />
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {advantages.map((a, i) => (
                    <RevealSection key={i} delay={i * 100}>
                      <div className="adv-card" style={{ background: a.grad }}>
                        <div style={{ display: "flex", gap: 18, alignItems: "flex-start", position: "relative", zIndex: 1 }}>
                          <div style={{ width: 54, height: 54, borderRadius: 16, background: "rgba(255,255,255,.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <i className={`fi ${a.icon}`} style={{ fontSize: "1.5rem", color: "#fff" }} />
                          </div>
                          <div>
                            <h3 style={{ fontWeight: 900, fontSize: "1.04rem", marginBottom: 8, color: "#fff" }}>{a.title}</h3>
                            <p style={{ color: "rgba(255,255,255,.88)", lineHeight: 1.75, margin: 0, fontSize: ".9rem" }}>{a.desc}</p>
                          </div>
                        </div>
                      </div>
                    </RevealSection>
                  ))}
                </div>
              </SlideSection>

              {/* RIGHT image – circle */}
              <SlideSection direction="right" style={{ flex: "1 1 320px", display: "flex", justifyContent: "center" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", top: 30, right: -30, width: 260, height: 260, borderRadius: "50%", background: "linear-gradient(135deg,rgba(42,180,214,.18),rgba(29,224,198,.14))", zIndex: 0 }} />
                  <div className="img-frame-circle float-anim" style={{ width: 360, height: 360, position: "relative", zIndex: 1 }}>
                    <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&auto=format&fit=crop&q=80"
                      alt="Pharmacist and patient" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ position: "absolute", top: -10, left: -24, zIndex: 2, background: "#fff", borderRadius: 16, padding: "12px 18px", boxShadow: "0 6px 24px rgba(42,180,214,.18)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <i className="fi fi-sr-shield-check" style={{ color: "#2ab4d6", fontSize: "1.3rem" }} />
                      <div>
                        <div style={{ fontSize: ".73rem", color: "#7a9aaa", fontWeight: 600 }}>Accuracy Rate</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "#1a2e3b" }}>99.8%</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ position: "absolute", bottom: 20, right: -28, zIndex: 2, background: "#fff", borderRadius: 16, padding: "12px 18px", boxShadow: "0 6px 24px rgba(42,180,214,.18)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <i className="fi fi-sr-clock" style={{ color: "#1de0c6", fontSize: "1.3rem" }} />
                      <div>
                        <div style={{ fontSize: ".73rem", color: "#7a9aaa", fontWeight: 600 }}>Avg Wait</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 900, color: "#1a2e3b" }}>≤ 8 Min</div>
                      </div>
                    </div>
                  </div>
                </div>
              </SlideSection>
            </div>
          </section>

          {/* ══ STEPS – alternating image L / R ══ */}
          <section style={{ padding: "96px 0", background: "#fff" }}>
            <div style={C.container}>
              <RevealSection>
                <div style={{ textAlign: "center", marginBottom: 64 }}>
                  <div className="gradient-badge"><i className="fi fi-rr-route" />How It Works</div>
                  <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.25rem)", fontWeight: 900, color: "#1a2e3b", marginBottom: 14, fontFamily: "Merriweather, serif" }}>
                    Your Path to Seamless Medication Access
                  </h2>
                  <p style={{ color: "#5a7080", maxWidth: 480, margin: "0 auto", lineHeight: 1.78 }}>
                    Getting your medications is simple and secure. Here is our straightforward process for a seamless experience.
                  </p>
                </div>
              </RevealSection>

              <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
                {steps.map((s, i) => {
                  const imgLeft = i % 2 === 0; /* even = image LEFT; odd = image RIGHT */
                  return (
                    <div key={i} style={{ display: "flex", gap: 60, flexWrap: "wrap", alignItems: "center", flexDirection: imgLeft ? "row" : "row-reverse" }}>

                      {/* Image */}
                      <SlideSection direction={imgLeft ? "left" : "right"} style={{ flex: "1 1 280px", display: "flex", justifyContent: "center" }}>
                        <div style={{ position: "relative" }}>
                          {/* step number */}
                          <div style={{ position: "absolute", top: -16, zIndex: 3, [imgLeft ? "left" : "right"]: -16, width: 44, height: 44, borderRadius: "50%", background: s.grad, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: "1rem", boxShadow: "0 6px 20px rgba(42,180,214,.3)", fontFamily: "Nunito, sans-serif" }}>
                            {i + 1}
                          </div>

                          {s.shape === "circle" ? (
                            <div className="step-img-circle" style={{ width: 290, height: 290 }}>
                              <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                          ) : (
                            <div className="step-img-square" style={{ width: 310, height: 270 }}>
                              <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </div>
                          )}

                          {/* deco orbit ring */}
                          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: s.shape === "circle" ? 330 : 360, height: s.shape === "circle" ? 330 : 310, border: "2px dashed rgba(42,180,214,.22)", borderRadius: s.shape === "circle" ? "50%" : 28, pointerEvents: "none", animation: "rotateBg 24s linear infinite" }} />
                        </div>
                      </SlideSection>

                      {/* Text */}
                      <SlideSection direction={imgLeft ? "right" : "left"} style={{ flex: "1 1 280px" }}>
                        <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 20 }}>
                          <div style={{ width: 60, height: 60, borderRadius: 18, background: s.grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 8px 24px rgba(42,180,214,.28)" }}>
                            <i className={`fi ${s.icon}`} style={{ fontSize: "1.5rem", color: "#fff" }} />
                          </div>
                          <div>
                            <p style={{ color: "#2ab4d6", fontWeight: 700, fontSize: ".78rem", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>Step {i + 1}</p>
                            <h3 style={{ fontWeight: 900, color: "#1a2e3b", fontSize: "1.3rem", fontFamily: "Merriweather, serif" }}>{s.title}</h3>
                          </div>
                        </div>
                        <p style={{ color: "#5a7080", lineHeight: 1.82, fontSize: ".95rem", marginLeft: 76 }}>{s.desc}</p>
                        <div style={{ marginLeft: 76, marginTop: 18, display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 36, height: 3, borderRadius: 2, background: s.grad }} />
                          <div style={{ width: 20, height: 3, borderRadius: 2, background: "rgba(42,180,214,.2)" }} />
                        </div>
                      </SlideSection>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* ══ TRUST SECTION – text LEFT, image RIGHT ══ */}
          <section style={{ padding: "96px 0", background: "linear-gradient(135deg,#f4fbfd 0%,#eaf9f6 100%)" }}>
            <div style={{ ...C.container, display: "flex", gap: 64, flexWrap: "wrap", alignItems: "center" }}>

              {/* LEFT */}
              <SlideSection direction="left" style={{ flex: "1 1 340px" }}>
                <SectionHead badge="Why Trust Us" badgeIcon="fi-rr-badge-check"
                  title="Trusted by Thousands of Patients" center={false}
                  sub="From the moment you hand over your prescription to the moment you collect your medications, every step is handled with care, precision, and compassion." />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { icon: "fi-rr-diploma",           color: "#2ab4d6", label: "Certified Pharmacists" },
                    { icon: "fi-rr-temperature-high",  color: "#1de0c6", label: "Cold Chain Storage"    },
                    { icon: "fi-rr-boxes",             color: "#2979ff", label: "Wide Medicine Range"   },
                    { icon: "fi-rr-file-prescription", color: "#7c3aed", label: "Digital Prescriptions" },
                    { icon: "fi-rr-badge-check",       color: "#43e97b", label: "Quality Assured"       },
                    { icon: "fi-rr-headset",           color: "#f77062", label: "Patient Helpdesk"      },
                  ].map((t, i) => (
                    <RevealSection key={i} delay={i * 70}>
                      <div className="trust-chip">
                        <i className={`fi ${t.icon}`} style={{ fontSize: "1.25rem", color: t.color, flexShrink: 0 }} />
                        <span style={{ fontWeight: 700, color: "#1a2e3b", fontSize: ".86rem" }}>{t.label}</span>
                      </div>
                    </RevealSection>
                  ))}
                </div>
              </SlideSection>

              {/* RIGHT – leaf/organic shaped image */}
              <SlideSection direction="right" style={{ flex: "1 1 320px", display: "flex", justifyContent: "center" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", bottom: -24, left: -24, width: 200, height: 200, borderRadius: 28, background: "linear-gradient(135deg,rgba(42,180,214,.15),rgba(29,224,198,.12))", zIndex: 0 }} />
                  <div className="img-frame-leaf float-anim" style={{ width: 350, height: 390, position: "relative", zIndex: 1 }}>
                    <img src="https://images.unsplash.com/photo-1585435557343-3b092031a831?w=700&auto=format&fit=crop&q=80"
                      alt="Medicine shelves" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ position: "absolute", top: -18, right: -20, zIndex: 2, background: "linear-gradient(135deg,#7c3aed,#2ab4d6)", borderRadius: 18, padding: "14px 20px", color: "#fff", boxShadow: "0 8px 28px rgba(124,58,237,.3)" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 900 }}>10K+</div>
                    <div style={{ fontSize: ".73rem", opacity: .9, fontWeight: 600 }}>Happy Patients</div>
                  </div>
                </div>
              </SlideSection>
            </div>
          </section>

          {/* ══ STATS STRIP ══ */}
          <section className="stats-strip" style={{ padding: "60px 0" }}>
            <div style={{ ...C.container, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 32 }}>
              {[
                { icon: "fi-sr-pills",        val: "500+",   label: "Medicines Available"  },
                { icon: "fi-sr-clock",        val: "≤8 Min", label: "Average Wait Time"    },
                { icon: "fi-sr-user-md",      val: "10+",    label: "Expert Pharmacists"   },
                { icon: "fi-sr-shield-check", val: "99.8%",  label: "Dispensing Accuracy"  },
              ].map((s, i) => (
                <RevealSection key={i} delay={i * 80}>
                  <div style={{ textAlign: "center", color: "#fff" }}>
                    <i className={`fi ${s.icon}`} style={{ fontSize: "2.2rem", opacity: .9, display: "block", marginBottom: 12 }} />
                    <div style={{ fontSize: "2rem", fontWeight: 900, marginBottom: 4 }}>{s.val}</div>
                    <div style={{ fontSize: ".85rem", opacity: .88, fontWeight: 600 }}>{s.label}</div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </section>

          {/* ══ TESTIMONIALS ══ */}
          <section style={{ padding: "96px 0", background: "#f4fbfd" }}>
            <div style={C.container}>
              <RevealSection>
                <SectionHead badge="Patient Stories" badgeIcon="fi-rr-comment-alt"
                  title="Hear From Patients About Our In-House Pharmacy"
                  sub="Real words from real patients who experienced our seamless, compassionate pharmacy service." />
              </RevealSection>
              <RevealSection delay={120}><Testimonials /></RevealSection>
            </div>
          </section>

          {/* ══ FAQ ══ */}
          <section style={{ padding: "96px 0", background: "#fff" }}>
            <div style={{ ...C.container, maxWidth: 780 }}>
              <RevealSection>
                <SectionHead badge="FAQ" badgeIcon="fi-rr-question"
                  title="Your Questions, Answered"
                  sub="We are here to provide clarity and reassurance. Here are some of the most common questions about our services." />
              </RevealSection>
              <div style={{ background: "#f9fdfe", borderRadius: 24, padding: "12px 32px 24px", border: "1.5px solid #e6f2f6" }}>
                {faqData.map(item => (
                  <RevealSection key={item.q}>
                    <FaqItem question={item.q} answer={item.a} />
                  </RevealSection>
                ))}
              </div>
            </div>
          </section>

          {/* ══ CTA ══ */}
          <section style={{ padding: "100px 24px", background: "linear-gradient(135deg,#1a2e3b 0%,#1a3a4a 50%,#1a2e3b 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(42,180,214,.2),transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: -60, left: -60, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(29,224,198,.18),transparent 70%)", pointerEvents: "none" }} />
            <RevealSection>
              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="gradient-badge" style={{ marginBottom: 22 }}>
                  <i className="fi fi-rr-hospital" />Get Started
                </div>
                <h2 style={{ fontSize: "clamp(1.7rem,3.5vw,2.6rem)", fontWeight: 900, color: "#fff", marginBottom: 18, fontFamily: "Merriweather, serif", lineHeight: 1.22 }}>
                  Ready to Experience{" "}
                  <span style={{ background: "linear-gradient(90deg,#2ab4d6,#1de0c6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Hassle-Free
                  </span>
                  <br />Pharmacy Services?
                </h2>
                <p style={{ color: "rgba(255,255,255,.7)", maxWidth: 460, margin: "0 auto 36px", lineHeight: 1.82 }}>
                  Get your medications quickly and with expert guidance. Our dedicated OPD pharmacy is here to serve you.
                </p>
                <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
                  <a href="#" className="opp-cta-btn"
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "15px 36px", fontWeight: 800, fontSize: "1rem", textDecoration: "none", transition: "transform .2s" }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ""; }}>
                    <i className="fi fi-rr-arrow-right" />Visit Our Pharmacy Today
                  </a>
                  <a href="#"
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "15px 36px", fontWeight: 800, fontSize: "1rem", textDecoration: "none", background: "rgba(255,255,255,.1)", border: "2px solid rgba(255,255,255,.25)", borderRadius: 50, color: "#fff", transition: "all .25s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.18)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.1)"; }}>
                    <i className="fi fi-rr-phone-call" />Call Us Now
                  </a>
                </div>
              </div>
            </RevealSection>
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