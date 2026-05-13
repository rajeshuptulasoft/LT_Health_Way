// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomeICUSupport = () => {
//   return (
//     <>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home ICU Setup</h1>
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
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteHeader } from "../components/SiteHeader";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* ── Design tokens ── */
// const S = {
//   teal: "#00b5c8",
//   tealDark: "#0097aa",
//   tealLight: "#e6f9fb",
//   blue: "#1a3c6e",
//   gray: "#666",
//   lightGray: "#f4f8fb",
//   white: "#ffffff",
// };

// /* ── Small reusable icon circle ── */
// const IconCircle = ({ children, size = 54, bg = S.tealLight }) => (
//   <div
//     style={{
//       width: size,
//       height: size,
//       borderRadius: "50%",
//       background: bg,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       margin: "0 auto 14px",
//       flexShrink: 0,
//     }}
//   >
//     {children}
//   </div>
// );

// /* ── SVG Icons ── */
// const Icon = {
//   ventilator: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="6" width="18" height="12" rx="3" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M7 12h2l2-3 2 6 2-3h2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//     </svg>
//   ),
//   monitor: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="2" y="3" width="20" height="14" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 21h8M12 17v4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <path d="M6 10l2-3 2 5 2-2 2 2 2-4" stroke={S.teal} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//     </svg>
//   ),
//   infusion: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v4M9 5h6" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <rect x="8" y="7" width="8" height="10" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 17v4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <circle cx="12" cy="21" r="1" fill={S.teal} />
//     </svg>
//   ),
//   oxygen: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="8" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M9 12h6M12 9v6" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="3" fill={S.tealLight} />
//     </svg>
//   ),
//   comfort: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 12h18" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <path d="M3 12c0 5 9 9 9 9s9-4 9-9" fill={S.tealLight} stroke={S.teal} strokeWidth="1.5" />
//       <path d="M3 12c0-5 9-9 9-9s9 4 9 9" fill="none" stroke={S.teal} strokeWidth="1.5" strokeDasharray="3 2" />
//     </svg>
//   ),
//   family: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={S.teal} />
//       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
//       <path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal} />
//       <path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//     </svg>
//   ),
//   savings: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 7v1.5M12 15.5V17M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.5-1 2-2.5 2.5S9.5 13.5 9.5 15H15" stroke={S.teal} strokeWidth="1.4" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   consultation: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} />
//     </svg>
//   ),
//   assessment: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   setup: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="3" fill={S.teal} />
//       <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" />
//       <path d="M16.24 7.76a6 6 0 0 1 0 8.48M7.76 7.76a6 6 0 0 0 0 8.48" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity=".5" />
//     </svg>
//   ),
//   monitoring247: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   ),
// };

// /* ═══════════════════════════════════════════
//    SECTION 1 — Hero
// ═══════════════════════════════════════════ */
// const HeroSection = () => (
//   <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//     <div className="container">
//       <div className="oip-hero-inner">
//         <div className="oip-hero-text">
//           <div className="oip-hero-kicker">Home ICU</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Hospital-Level Care, <span>In the Comfort of Home</span>
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             We bring a complete Intensive Care Unit (ICU) setup to your home with professional nurses and medical equipment, providing critical care when it&apos;s needed most.
//           </p>
//           <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//             <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
//               Request an Urgent Consultation
//             </a>
//             <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
//               Learn More
//             </a>
//           </div>
//         </div>
//         <div className="oip-hero-media">
//           <div className="oip-hero-img">
//             <img
//               src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80"
//               alt="Home ICU Setup"
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//               onError={(e) => { e.target.style.display = "none"; }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    SECTION 2 — Expert Care & Equipment + Services 2×2
// ═══════════════════════════════════════════ */
// const ExpertCareSection = () => {
//   const services = [
//     { icon: Icon.ventilator, title: "Ventilator Support", desc: "Professional management and care of life-sustaining ventilators with state-of-the-art equipment." },
//     { icon: Icon.monitor, title: "Patient Monitoring", desc: "Continuous vital sign monitoring with alerts and rapid response equipment for immediate response." },
//     { icon: Icon.infusion, title: "Infusion Pumps", desc: "Precise and reliable administration of medications and fluids as prescribed by your physician." },
//     { icon: Icon.oxygen, title: "Oxygen Support", desc: "High-flow oxygen concentrators and other respiratory devices to maintain healthy blood oxygen." },
//   ];

//   const features = [
//     { label: "Specialized Medical Staff", desc: "Our team includes certified doctors, nurses, and technicians trained in critical care." },
//     { label: "24/7 Monitoring", desc: "We provide continuous monitoring and rapid response to ensure patient safety and stability." },
//     { label: "Advanced Medical Equipment", desc: "We supply and set up all necessary equipment, from ventilators to infusion pumps." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Expert Care & Advanced Equipment, At Home
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               We bring a complete Intensive Care Unit (ICU) to your home, ensuring your loved one receives hospital-level medical attention with the comfort and support of family nearby.
//             </p>
//             {features.map((f, i) => (
//               <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//                 <i className="fas fa-check" style={{ color: S.teal, flexShrink: 0, marginTop: 2, fontSize: 13 }} aria-hidden />
//                 <div>
//                   <strong style={{ color: S.blue }}>{f.label}: </strong>
//                   <span style={{ color: S.gray }}>{f.desc}</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Right — 2×2 grid */}
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//             {services.map((s, i) => (
//               <div
//                 key={i}
//                 style={{ background: S.lightGray, borderRadius: 12, padding: "26px 18px", textAlign: "center", transition: "box-shadow 0.2s" }}
//                 onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 28px rgba(0,181,200,0.18)`)}
//                 onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
//               >
//                 <IconCircle>{s.icon}</IconCircle>
//                 <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.title}</h4>
//                 <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 3 — Benefits of At-Home ICU Care
// ═══════════════════════════════════════════ */
// const BenefitsSection = () => {
//   const benefits = [
//     { icon: Icon.comfort, title: "Unmatched Comfort and Familiarity", desc: "Patients heal and recover better in a comfortable, familiar environment surrounded by their loved ones, which can reduce stress and anxiety." },
//     { icon: Icon.family, title: "Closer Family Involvement", desc: "Family members can stay close to the patient at all times, providing invaluable emotional support and staying updated on their condition without hospital restrictions." },
//     { icon: Icon.savings, title: "Significant Cost Savings", desc: "Home ICU care can be a more affordable alternative to long-term hospitalisation, reducing expenses while maintaining a high standard of medical care." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The Benefits of At-Home ICU Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Receive a higher level of care and support without the stress and inconvenience of a hospital stay.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//           {benefits.map((b, i) => (
//             <div
//               key={i}
//               style={{ background: "#fff", borderRadius: 14, padding: "36px 28px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
//               onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,181,200,0.18)`; }}
//               onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
//             >
//               <IconCircle size={60}>{b.icon}</IconCircle>
//               <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{b.title}</h3>
//               <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{b.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 4 — Your Path to At-Home ICU Care (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.consultation, title: "Urgent Consultation", desc: "A quick and compassionate call to understand your needs and begin the process of setting up care." },
//     { icon: Icon.assessment, title: "Medical Assessment", desc: "Our medical team conducts a swift evaluation to determine the specific ICU equipment and staff required." },
//     { icon: Icon.setup, title: "Rapid Setup", desc: "We promptly procure and set up all necessary equipment at your home, turning it into a fully functional ICU." },
//     { icon: Icon.monitoring247, title: "24/7 Monitoring & Care", desc: "Our dedicated medical team begins round-the-clock monitoring and care, ensuring a stable and safe environment." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Your Path to At-Home ICU Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 460, margin: "0 auto", lineHeight: 1.8 }}>
//             We've designed a simple and rapid process to set up critical care for your loved one in the comfort of your home.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//           {/* connecting line */}
//           <div style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right, ${S.teal}, ${S.tealDark})`, opacity: 0.22, zIndex: 0 }} />
//           {steps.map((s, i) => (
//             <div key={i} style={{ textAlign: "center", position: "relative", zIndex: 1, padding: "0 8px" }}>
//               <div style={{ width: 54, height: 54, borderRadius: "50%", background: S.tealLight, border: `2px solid ${S.teal}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
//                 {s.icon}
//               </div>
//               <div style={{ width: 22, height: 22, borderRadius: "50%", background: S.teal, color: "#fff", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "-10px auto 16px" }}>
//                 {i + 1}
//               </div>
//               <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{s.title}</h4>
//               <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 5 — Testimonials (Families' Stories of Recovery)
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     { initials: "A.R.", name: "A. Rout", role: "Family Member, Puri", text: "The care team was incredible. They set everything up within hours and we never felt alone through the process. Our father's recovery was remarkable." },
//     { initials: "S.S.", name: "S. Singh", role: "Family Member, Bhubaneswar", text: "Having the ICU at home meant my mother was surrounded by her family. The nurses and doctors were highly professional and gave us constant updates. We couldn't have asked for better care for our family." },
//     { initials: "P.N.", name: "P. Nanda", role: "Family Member, Cuttack", text: "After my husband's surgery, the home ICU team made the transition from hospital seamless. The monitoring equipment and expert nurses gave us complete peace of mind around the clock." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Families' Stories of Recovery
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from those who found professional, compassionate critical care for their loved ones in the comfort of their own homes.
//           </p>
//         </div>

//         <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
//           {/* Cards row */}
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
//             {[active, (active + 1) % testimonials.length].map((idx) => {
//               const t = testimonials[idx];
//               return (
//                 <div key={idx} style={{ background: "#fff", borderRadius: 14, padding: "32px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//                   <div style={{ fontSize: 40, color: S.teal, lineHeight: 1, marginBottom: 12, fontFamily: "Georgia, serif" }}>"</div>
//                   <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>{t.text}</p>
//                   <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                     <div style={{ width: 40, height: 40, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: S.teal, fontSize: 13 }}>
//                       {t.initials}
//                     </div>
//                     <div>
//                       <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{t.name}</div>
//                       <div style={{ color: S.teal, fontSize: 12 }}>{t.role}</div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Arrow buttons */}
//           {[-1, 1].map((dir, i) => (
//             <button
//               key={i}
//               onClick={() => setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)}
//               style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -52, transform: "translateY(-50%)", background: S.teal, border: "none", color: "#fff", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}
//             >
//               {dir === -1 ? "‹" : "›"}
//             </button>
//           ))}

//           {/* Dots */}
//           <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
//             {testimonials.map((_, i) => (
//               <button key={i} onClick={() => setActive(i)} style={{ width: 10, height: 10, borderRadius: "50%", border: "none", background: i === active ? S.teal : "#ccc", cursor: "pointer", padding: 0 }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 6 — FAQ (Your Questions, Answered)
// ═══════════════════════════════════════════ */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);

//   const faqs = [
//     { q: "What is included in a Home ICU setup?", a: "Our Home ICU setup includes all essential critical care equipment such as ventilators, patient monitoring systems, infusion pumps, oxygen concentrators, suction machines, and hospital-grade beds. We also provide a dedicated team of trained ICU nurses and doctors for round-the-clock care." },
//     { q: "Are the medical staff experienced in critical care?", a: "Yes, all our medical professionals are highly trained and experienced in critical and intensive care. Our nurses hold ICU-specific certifications and our doctors specialise in critical care medicine, ensuring your loved one receives the highest quality of medical attention." },
//     { q: "How long does it take to set up a Home ICU?", a: "We understand that critical care situations are urgent. Our team is committed to rapid deployment and can typically complete a full Home ICU setup within a few hours of your initial consultation, depending on your location and specific equipment requirements." },
//     { q: "Is a Home ICU a viable alternative to a hospital?", a: "For many patients requiring post-operative care, recovery from critical illness, or palliative ICU care, a Home ICU is an excellent alternative. It offers hospital-level care in a familiar, comfortable environment, often with significant cost savings. Our medical team will assess your loved one's condition to determine if Home ICU care is the right choice." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Your Questions, Answered
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Here are answers to some of the most critical questions about our Home ICU Setup services.
//           </p>
//         </div>

//         <div style={{ maxWidth: 720, margin: "0 auto" }}>
//           {faqs.map((f, i) => (
//             <div key={i} style={{ borderBottom: "1px solid #e8eef3", overflow: "hidden" }}>
//               <button
//                 onClick={() => setOpenIdx(openIdx === i ? null : i)}
//                 style={{ width: "100%", background: "none", border: "none", padding: "20px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}
//               >
//                 <span style={{ fontWeight: 600, color: S.blue, fontSize: 16 }}>{f.q}</span>
//                 <span style={{ color: S.teal, fontSize: 22, transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
//               </button>
//               {openIdx === i && (
//                 <div style={{ paddingBottom: 20, color: S.gray, lineHeight: 1.8, fontSize: 14 }}>
//                   {f.a}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 7 — Bottom CTA
// ═══════════════════════════════════════════ */
// const CTASection = () => (
//   <section
//     style={{
//       padding: "80px 0",
//       background: "linear-gradient(135deg, #f0fbfd 0%, #e8f7fa 100%)",
//       textAlign: "center",
//       position: "relative",
//       overflow: "hidden",
//     }}
//   >
//     <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: S.teal, opacity: 0.07, pointerEvents: "none" }} />
//     <div style={{ position: "absolute", bottom: -60, left: -40, width: 240, height: 240, borderRadius: "50%", background: S.teal, opacity: 0.06, pointerEvents: "none" }} />

//     <div className="container" style={{ position: "relative", zIndex: 1 }}>
//       <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//         Ready to Bring{" "}
//         <span style={{ color: S.teal }}>Critical Care Home?</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         When every moment counts, we are here to help. Contact us immediately to arrange a Home ICU setup and give your loved one the care they need.
//       </p>
//       <a
//         href="#"
//         className="oip-cta-btn"
//         style={{
//           display: "inline-block",
//           padding: "15px 40px",
//           borderRadius: 10,
//           fontWeight: 700,
//           fontSize: 16,
//           textDecoration: "none",
//           transition: "transform 0.2s, box-shadow 0.2s",
//         }}
//         onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//         onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//       >
//         Request an Urgent Consultation
//       </a>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const HomeICUSupport = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />

//         <div className="hh-page lt-home-type">
//         <HeroSection />
//         <ExpertCareSection />
//         <BenefitsSection />
//         <ProcessSection />
//         <TestimonialsSection />
//         <FAQSection />
//         <CTASection />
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
import { FloatingSupport } from "../components/FloatingSupport";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

/* ── Design tokens ── */
const S = {
  teal: "#00b5c8",
  tealDark: "#0097aa",
  tealLight: "#e6f9fb",
  tealMid: "#00cfe3",
  blue: "#1a3c6e",
  blueDark: "#112a52",
  blueMid: "#2a5298",
  gray: "#5a6a7a",
  lightGray: "#f4f8fb",
  white: "#ffffff",
};

/* ── Global CSS ── */
const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');

  * { box-sizing: border-box; }

  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeInRight {
    from { opacity: 0; transform: translateX(60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-14px); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes rotateSlowReverse {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes pulseRing {
    0%   { transform: scale(1);   opacity: 0.6; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  @keyframes gradientFlow {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes blobMorph {
    0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50%      { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  }
  @keyframes countUp {
    from { opacity:0; transform:scale(0.5); }
    to   { opacity:1; transform:scale(1); }
  }
  @keyframes shimmerBg {
    0%   { background-position: -600px 0; }
    100% { background-position: 600px 0; }
  }

  .icu-reveal-left {
    opacity: 0;
    transform: translateX(-60px);
    transition: opacity 0.85s cubic-bezier(.22,1,.36,1), transform 0.85s cubic-bezier(.22,1,.36,1);
  }
  .icu-reveal-right {
    opacity: 0;
    transform: translateX(60px);
    transition: opacity 0.85s cubic-bezier(.22,1,.36,1), transform 0.85s cubic-bezier(.22,1,.36,1);
  }
  .icu-reveal-up {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
  }
  .icu-reveal-left.visible,
  .icu-reveal-right.visible,
  .icu-reveal-up.visible {
    opacity: 1;
    transform: translate(0,0);
  }

  .icu-btn-primary {
    background: linear-gradient(135deg, #00b5c8 0%, #0097aa 50%, #1a3c6e 100%);
    background-size: 200% 200%;
    animation: gradientFlow 4s ease infinite;
    color: #fff !important;
    border: none;
    padding: 15px 38px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    text-decoration: none !important;
    display: inline-block;
    box-shadow: 0 8px 28px rgba(0,181,200,0.42);
    transition: box-shadow 0.3s, transform 0.25s;
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.2px;
  }
  .icu-btn-primary:hover {
    box-shadow: 0 14px 40px rgba(0,181,200,0.58);
    transform: translateY(-3px);
  }
  .icu-btn-outline {
    border: 2.5px solid #00b5c8;
    color: #00b5c8 !important;
    padding: 13px 36px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    text-decoration: none !important;
    display: inline-block;
    background: transparent;
    transition: background 0.3s, color 0.3s, transform 0.25s, box-shadow 0.3s;
    font-family: 'DM Sans', sans-serif;
  }
  .icu-btn-outline:hover {
    background: #00b5c8;
    color: #fff !important;
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0,181,200,0.32);
  }
  .icu-kicker {
    display: inline-block;
    background: linear-gradient(135deg, #e6f9fb, #c5f0f8);
    color: #00b5c8;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    padding: 6px 20px;
    border-radius: 50px;
    margin-bottom: 16px;
    border: 1px solid rgba(0,181,200,0.28);
    font-family: 'DM Sans', sans-serif;
  }
  .icu-card-hover {
    transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), box-shadow 0.35s ease !important;
  }
  .icu-card-hover:hover {
    transform: translateY(-10px) scale(1.02) !important;
    box-shadow: 0 22px 52px rgba(0,181,200,0.22) !important;
  }
  .icu-img-circle {
    border-radius: 50%;
    overflow: hidden;
    position: relative;
  }
  .icu-img-square {
    border-radius: 24px;
    overflow: hidden;
    position: relative;
  }
  .icu-step-img {
    border-radius: 20px;
    overflow: hidden;
  }
  .icu-fa-icon {
    font-family: 'Font Awesome 6 Free', 'Font Awesome 6 Brands';
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .icu-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .icu-img-animate.delay-1 { animation-delay: 0.2s; }
  .icu-img-animate.delay-2 { animation-delay: 0.4s; }
  .icu-img-animate.delay-3 { animation-delay: 0.6s; }
  .icu-img-animate.delay-4 { animation-delay: 0.8s; }

  @keyframes imageReveal {
    from {
      opacity: 0;
      transform: scale(0.85) translateY(40px);
      filter: blur(10px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
      filter: blur(0);
    }
  }

  /* Image hover effects */
  img[class*="icu-img"],
  img[data-icu-animated] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  img[class*="icu-img"]:hover,
  img[data-icu-animated]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(0, 181, 200, 0.3));
  }

  /* Image container glow effects */
  .icu-img-glow {
    position: relative;
    overflow: hidden;
  }

  .icu-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(0, 181, 200, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }
`;

/* ── Scroll reveal hook ── */
const useReveal = (className = "icu-reveal-up", delay = 0) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add(className);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [className, delay]);
  return ref;
};

/* ── Animated counter ── */
const Counter = ({ target, suffix = "" }) => {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let n = 0;
        const step = target / 55;
        const t = setInterval(() => {
          n += step;
          if (n >= target) { setVal(target); clearInterval(t); }
          else setVal(Math.floor(n));
        }, 22);
        obs.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{val}{suffix}</span>;
};

/* ── Decorative image frame: circle ── */
const CircleFrame = ({ src, alt, size = 380, delay = 0 }) => {
  const ref = useReveal("icu-reveal-left", delay);
  return (
    <div ref={ref} style={{ position: "relative", width: size, height: size, flexShrink: 0, margin: "0 auto" }}>
      {/* rotating dashed ring */}
      <div style={{ position: "absolute", inset: -18, borderRadius: "50%", border: "2px dashed rgba(0,181,200,0.28)", animation: "rotateSlow 20s linear infinite", zIndex: 0 }} />
      <div style={{ position: "absolute", inset: -36, borderRadius: "50%", border: "1px dashed rgba(0,181,200,0.14)", animation: "rotateSlowReverse 28s linear infinite", zIndex: 0 }} />
      {/* pulse rings */}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${S.teal}`, opacity: 0.18, animation: "pulseRing 3s ease-out infinite", zIndex: 0 }} />
      {/* image */}
      <div className="icu-img-circle" style={{ width: "100%", height: "100%", boxShadow: `0 24px 64px rgba(0,181,200,0.30), 0 6px 20px rgba(26,60,110,0.18)`, zIndex: 1, position: "relative", animation: "float 6s ease-in-out infinite" }}>
        <img src={src} alt={alt} className="icu-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 55%,rgba(0,151,170,0.18) 100%)" }} />
      </div>
      {/* corner accent dot */}
      <div style={{ position: "absolute", bottom: 20, right: -10, width: 20, height: 20, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, boxShadow: "0 4px 12px rgba(0,181,200,0.5)", zIndex: 2 }} />
    </div>
  );
};

/* ── Decorative image frame: square/rounded ── */
const SquareFrame = ({ src, alt, width = 420, height = 340, delay = 0, fromRight = false }) => {
  const ref = useReveal(fromRight ? "icu-reveal-right" : "icu-reveal-left", delay);
  return (
    <div ref={ref} style={{ position: "relative", width, height, flexShrink: 0, margin: "0 auto" }}>
      {/* Background blob */}
      <div style={{ position: "absolute", inset: -24, background: `linear-gradient(135deg, rgba(0,181,200,0.12), rgba(26,60,110,0.08))`, borderRadius: "30px", animation: "blobMorph 10s ease-in-out infinite", zIndex: 0 }} />
      {/* corner squares decoration */}
      <div style={{ position: "absolute", top: -12, left: -12, width: 40, height: 40, borderRadius: 8, background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, opacity: 0.7, zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: -12, right: -12, width: 30, height: 30, borderRadius: 6, background: `linear-gradient(135deg,${S.blue},${S.blueMid})`, opacity: 0.5, zIndex: 0 }} />
      <div className="icu-img-square" style={{ width: "100%", height: "100%", boxShadow: `0 20px 56px rgba(0,181,200,0.24), 0 4px 16px rgba(26,60,110,0.16)`, zIndex: 1, position: "relative" }}>
        <img src={src} alt={alt} className="icu-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,transparent 60%,rgba(0,151,170,0.12) 100%)" }} />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 1 — Hero
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section className="oip-hero" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(145deg,#eaf7fb 0%,#ddf0f5 35%,#eaf2ff 70%,#f4f8fb 100%)", minHeight: "90vh", display: "flex", alignItems: "center" }}>
    {/* Animated blobs */}
    <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, background: "linear-gradient(135deg,rgba(0,181,200,0.16),rgba(26,60,110,0.09))", borderRadius: "60% 40% 30% 70%/60% 30% 70% 40%", animation: "blobMorph 9s ease-in-out infinite", zIndex: 0 }} />
    <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, background: "linear-gradient(135deg,rgba(0,151,170,0.13),rgba(0,207,227,0.09))", borderRadius: "40% 60% 70% 30%/40% 50% 60% 50%", animation: "blobMorph 12s ease-in-out infinite reverse", zIndex: 0 }} />
    {/* Floating dots */}
    {[{t:"15%",l:"8%",s:10},{t:"70%",l:"5%",s:7},{t:"30%",r:"6%",s:13},{t:"75%",r:"9%",s:8}].map((d,i)=>(
      <div key={i} style={{ position:"absolute", top:d.t, left:d.l, right:d.r, width:d.s, height:d.s, borderRadius:"50%", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, animation:`float ${3+i*0.6}s ease-in-out infinite ${i*0.4}s`, opacity:0.5, zIndex:0 }} />
    ))}

    <div className="container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
      <div className="oip-hero-inner" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        {/* Text — left */}
        <div className="oip-hero-text" style={{ animation: "fadeInLeft 0.9s ease both" }}>
          <div className="icu-kicker">Home ICU</div>
          <h1 style={{ marginBottom: 18, fontFamily: "'DM Serif Display', serif", fontSize: "clamp(28px,3.8vw,52px)", lineHeight: 1.18, color: S.blue }}>
            Hospital-Level Care,{" "}
            <span style={{ background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
              In the Comfort of Home
            </span>
          </h1>
          <p style={{ maxWidth: 520, marginBottom: 36, color: S.gray, lineHeight: 1.85, fontSize: 15.5 }}>
            We bring a complete Intensive Care Unit (ICU) setup to your home with professional nurses and medical equipment, providing critical care when it&apos;s needed most.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 44 }}>
            <a href="#" className="icu-btn-primary">
              <i className="fa-solid fa-phone-volume" style={{ marginRight: 8 }}></i>
              Request an Urgent Consultation
            </a>
            <a href="#" className="icu-btn-outline">
              <i className="fa-solid fa-circle-info" style={{ marginRight: 8 }}></i>
              Learn More
            </a>
          </div>
          {/* Quick trust row */}
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[
              { icon: "fa-solid fa-clock", num: "2–4", label: "Hour Setup" },
              { icon: "fa-solid fa-user-nurse", num: "24/7", label: "ICU Nurses" },
              { icon: "fa-solid fa-star", num: "4.9★", label: "Family Rating" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <i className={b.icon} style={{ color: "#fff", fontSize: 14 }}></i>
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: S.teal, fontSize: 15, fontFamily: "'DM Sans',sans-serif" }}>{b.num}</div>
                  <div style={{ fontSize: 11, color: S.gray, fontWeight: 600 }}>{b.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image — right */}
        <div style={{ animation: "fadeInRight 0.9s ease 0.2s both", position: "relative", display: "flex", justifyContent: "center" }}>
          <CircleFrame
            src="/assets/images/Home ICU Setup/home icu.jpg"
            alt="Home ICU Setup"
            size={380}
            delay={200}
          />
          {/* Floating confirmation card */}
          <div style={{ position: "absolute", bottom: 24, left: -10, background: "#fff", borderRadius: 14, padding: "12px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.13)", display: "flex", alignItems: "center", gap: 10, zIndex: 10, animation: "fadeInUp 1s ease 0.7s both" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <i className="fa-solid fa-check" style={{ color: "#fff", fontSize: 14 }}></i>
            </div>
            <div>
              <div style={{ fontWeight: 800, color: S.blue, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>ICU Team Dispatched</div>
              <div style={{ color: S.gray, fontSize: 11 }}>Setup begins within 2 hours</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   STATS BAND
═══════════════════════════════════════════ */
const StatsBand = () => {
  const ref = useReveal("icu-reveal-up", 0);
  const stats = [
    { icon: "fa-solid fa-hospital-user", num: 3000, suffix: "+", label: "Patients Cared For" },
    { icon: "fa-solid fa-user-doctor", num: 80, suffix: "+", label: "ICU Specialists" },
    { icon: "fa-solid fa-clock", num: 24, suffix: "/7", label: "Round-the-Clock Care" },
    { icon: "fa-solid fa-shield-heart", num: 98, suffix: "%", label: "Family Satisfaction" },
  ];
  return (
    <section ref={ref} style={{ background: `linear-gradient(135deg,${S.blue} 0%,${S.blueMid} 55%,#008fa0 100%)`, padding: "52px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 25% 75%,rgba(0,181,200,0.14) 0%,transparent 55%), radial-gradient(circle at 75% 25%,rgba(0,181,200,0.10) 0%,transparent 55%)", pointerEvents: "none" }} />
      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(8px)", borderRadius: 16, padding: "28px 20px", textAlign: "center" }}>
              <i className={s.icon} style={{ fontSize: 26, color: S.tealMid, marginBottom: 10, display: "block" }}></i>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#fff", fontFamily: "'DM Sans',sans-serif", lineHeight: 1 }}>
                <Counter target={s.num} suffix={s.suffix} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.72)", fontSize: 12, marginTop: 6, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 2 — Expert Care (Image LEFT, Text RIGHT)
═══════════════════════════════════════════ */
const ExpertCareSection = () => {
  const textRef = useReveal("icu-reveal-right", 100);

  const services = [
    { icon: "fa-solid fa-lungs", title: "Ventilator Support", desc: "Professional management and care of life-sustaining ventilators with state-of-the-art equipment.", grad: "linear-gradient(135deg,#e6f9fb,#c8f0f5)" },
    { icon: "fa-solid fa-heart-pulse", title: "Patient Monitoring", desc: "Continuous vital sign monitoring with alerts and rapid response equipment for immediate response.", grad: "linear-gradient(135deg,#eaf4ff,#d0e8f8)" },
    { icon: "fa-solid fa-syringe", title: "Infusion Pumps", desc: "Precise and reliable administration of medications and fluids as prescribed by your physician.", grad: "linear-gradient(135deg,#e6f9fb,#c8f0f5)" },
    { icon: "fa-solid fa-wind", title: "Oxygen Support", desc: "High-flow oxygen concentrators and other respiratory devices to maintain healthy blood oxygen.", grad: "linear-gradient(135deg,#eaf4ff,#d0e8f8)" },
  ];

  const features = [
    { icon: "fa-solid fa-user-nurse", label: "Specialized Medical Staff", desc: "Our team includes certified doctors, nurses, and technicians trained in critical care." },
    { icon: "fa-solid fa-clock", label: "24/7 Monitoring", desc: "We provide continuous monitoring and rapid response to ensure patient safety and stability." },
    { icon: "fa-solid fa-stethoscope", label: "Advanced Medical Equipment", desc: "We supply and set up all necessary equipment, from ventilators to infusion pumps." },
  ];

  return (
    <section style={{ padding: "100px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: `linear-gradient(90deg,${S.teal},${S.blueMid},${S.tealDark})` }} />
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          {/* LEFT — Image (circle) */}
          <CircleFrame
            src="/assets/images/Home ICU Setup/home icu1.jpg"
            alt="Expert ICU Care"
            size={360}
            delay={0}
          />

          {/* RIGHT — Text */}
          <div ref={textRef}>
            <div className="icu-kicker">Our Capabilities</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 16, fontFamily: "'DM Serif Display',serif" }}>
              Expert Care &amp; Advanced Equipment, At Home
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
              We bring a complete Intensive Care Unit (ICU) to your home, ensuring your loved one receives hospital-level medical attention with the comfort and support of family nearby.
            </p>
            {features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 14px rgba(0,181,200,0.38)" }}>
                  <i className={f.icon} style={{ color: "#fff", fontSize: 14 }}></i>
                </div>
                <div>
                  <strong style={{ color: S.blue, fontFamily: "'DM Sans',sans-serif" }}>{f.label}: </strong>
                  <span style={{ color: S.gray }}>{f.desc}</span>
                </div>
              </div>
            ))}
            {/* 2×2 mini service grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 28 }}>
              {services.map((s, i) => (
                <div key={i} className="icu-card-hover" style={{ background: s.grad, borderRadius: 14, padding: "18px 14px", textAlign: "center", border: "1px solid rgba(0,181,200,0.12)" }}>
                  <i className={s.icon} style={{ fontSize: 22, color: S.teal, marginBottom: 8, display: "block" }}></i>
                  <div style={{ fontWeight: 700, color: S.blue, fontSize: 12, marginBottom: 4, fontFamily: "'DM Sans',sans-serif" }}>{s.title}</div>
                  <div style={{ color: S.gray, fontSize: 11, lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 3 — Benefits (Text LEFT, Image RIGHT)
═══════════════════════════════════════════ */
const BenefitsSection = () => {
  const textRef = useReveal("icu-reveal-left", 0);
  const imgRef  = useReveal("icu-reveal-right", 150);

  const benefits = [
    { icon: "fa-solid fa-house-medical", title: "Unmatched Comfort and Familiarity", desc: "Patients heal and recover better in a comfortable, familiar environment surrounded by their loved ones, which can reduce stress and anxiety.", grad: "linear-gradient(135deg,#e6f9fb,#c8f0f5)" },
    { icon: "fa-solid fa-people-roof", title: "Closer Family Involvement", desc: "Family members can stay close to the patient at all times, providing invaluable emotional support and staying updated on their condition without hospital restrictions.", grad: "linear-gradient(135deg,#eaf4ff,#d0e8f8)" },
    { icon: "fa-solid fa-coins", title: "Significant Cost Savings", desc: "Home ICU care can be a more affordable alternative to long-term hospitalisation, reducing expenses while maintaining a high standard of medical care.", grad: "linear-gradient(135deg,#e6f9fb,#c8f0f5)" },
  ];

  return (
    <section style={{ padding: "100px 0", background: `linear-gradient(160deg,${S.lightGray} 0%,#e8f7fc 50%,#eaf3ff 100%)`, position: "relative", overflow: "hidden" }}>
      {/* Subtle pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 10% 90%,rgba(0,181,200,0.06) 0%,transparent 50%), radial-gradient(circle at 90% 10%,rgba(0,181,200,0.05) 0%,transparent 50%)`, pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          {/* LEFT — Text */}
          <div ref={textRef}>
            <div className="icu-kicker">Why Choose Us</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 16, fontFamily: "'DM Serif Display',serif" }}>
              The Benefits of At-Home ICU Care
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 32, fontSize: 15 }}>
              Receive a higher level of care and support without the stress and inconvenience of a hospital stay.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {benefits.map((b, i) => (
                <div key={i} className="icu-card-hover" style={{ background: b.grad, borderRadius: 16, padding: "20px 22px", display: "flex", gap: 16, alignItems: "flex-start", border: "1px solid rgba(0,181,200,0.12)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 6px 18px rgba(0,181,200,0.32)" }}>
                    <i className={b.icon} style={{ color: "#fff", fontSize: 17 }}></i>
                  </div>
                  <div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 5, fontFamily: "'DM Sans',sans-serif" }}>{b.title}</h4>
                    <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.65, margin: 0 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image (square) */}
          <div ref={imgRef}>
            <SquareFrame
              src="/assets/images/Home ICU Setup/home icu2.jpeg"
              alt="Home ICU Benefits"
              width={440}
              height={360}
              fromRight
              delay={150}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Process Steps (each step alternates image side)
═══════════════════════════════════════════ */
const ProcessSection = () => {
  const titleRef = useReveal("icu-reveal-up", 0);

  const steps = [
    {
      icon: "fa-solid fa-headset",
      num: 1,
      title: "Urgent Consultation",
      desc: "A quick and compassionate call to understand your needs and begin the process of setting up care.",
      img: "/assets/images/Home ICU Setup/Urgent Consultation.jpeg",
      alt: "Consultation call",
      imgLeft: false,
    },
    {
      icon: "fa-solid fa-clipboard-list",
      num: 2,
      title: "Medical Assessment",
      desc: "Our medical team conducts a swift evaluation to determine the specific ICU equipment and staff required.",
      img: "/assets/images/Home ICU Setup/Medical Assessment.jpeg",
      alt: "Medical assessment",
      imgLeft: true,
    },
    {
      icon: "fa-solid fa-truck-medical",
      num: 3,
      title: "Rapid Setup",
      desc: "We promptly procure and set up all necessary equipment at your home, turning it into a fully functional ICU.",
      img: "/assets/images/Home ICU Setup/Rapid Setup.jpeg",
      alt: "ICU setup at home",
      imgLeft: false,
    },
    {
      icon: "fa-solid fa-monitor-waveform",
      num: 4,
      title: "24/7 Monitoring & Care",
      desc: "Our dedicated medical team begins round-the-clock monitoring and care, ensuring a stable and safe environment.",
      img: "/assets/images/Home ICU Setup/247 Monitoring & Care.jpeg",
      alt: "24/7 monitoring",
      imgLeft: true,
    },
  ];

  return (
    <section style={{ padding: "100px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 5, background: `linear-gradient(180deg,${S.teal},${S.blue},${S.tealDark})` }} />
      <div className="container">
        <div ref={titleRef} style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="icu-kicker">How It Works</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14, fontFamily: "'DM Serif Display',serif" }}>
            Your Path to At-Home ICU Care
          </h2>
          <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            We've designed a simple and rapid process to set up critical care for your loved one in the comfort of your home.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
          {steps.map((step, i) => (
            <ProcessStep key={i} step={step} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessStep = ({ step, idx }) => {
  const textRef = useReveal(step.imgLeft ? "icu-reveal-right" : "icu-reveal-left", 0);
  const imgRef  = useReveal(step.imgLeft ? "icu-reveal-left" : "icu-reveal-right", 150);

  const textBlock = (
    <div ref={textRef} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      {/* Step badge */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
        <div style={{ width: 50, height: 50, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 24px rgba(0,181,200,0.42)` }}>
          <i className={step.icon} style={{ color: "#fff", fontSize: 18 }}></i>
        </div>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg,${S.blue},${S.blueMid})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}>
          {step.num}
        </div>
      </div>
      <h3 style={{ fontSize: "clamp(18px,2.4vw,26px)", fontWeight: 700, color: S.blue, marginBottom: 12, fontFamily: "'DM Serif Display',serif" }}>{step.title}</h3>
      <p style={{ color: S.gray, fontSize: 15, lineHeight: 1.85 }}>{step.desc}</p>
    </div>
  );

  const imgBlock = (
    <div ref={imgRef} style={{ position: "relative", borderRadius: 22, overflow: "hidden", boxShadow: `0 18px 50px rgba(0,181,200,0.22), 0 4px 16px rgba(26,60,110,0.14)` }}>
      {/* Corner accent */}
      <div style={{ position: "absolute", top: 0, [step.imgLeft ? "right" : "left"]: 0, width: 80, height: 6, background: `linear-gradient(90deg,${S.teal},${S.tealDark})`, borderRadius: "0 0 6px 6px", zIndex: 2 }} />
      <img
        src={step.img}
        alt={step.alt}
        className="icu-img-animate"
        style={{ width: "100%", height: 280, objectFit: "cover", display: "block" }}
        onError={e => e.target.style.display = "none"}
      />
      {/* Overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 55%,rgba(0,60,110,0.14) 100%)" }} />
    </div>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
      {step.imgLeft ? <>{imgBlock}{textBlock}</> : <>{textBlock}{imgBlock}</>}
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 5 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const titleRef = useReveal("icu-reveal-up", 0);

  const testimonials = [
    { initials: "A.R.", name: "A. Rout", role: "Family Member, Puri", text: "The care team was incredible. They set everything up within hours and we never felt alone through the process. Our father's recovery was remarkable." },
    { initials: "S.S.", name: "S. Singh", role: "Family Member, Bhubaneswar", text: "Having the ICU at home meant my mother was surrounded by her family. The nurses and doctors were highly professional and gave us constant updates. We couldn't have asked for better care for our family." },
    { initials: "P.N.", name: "P. Nanda", role: "Family Member, Cuttack", text: "After my husband's surgery, the home ICU team made the transition from hospital seamless. The monitoring equipment and expert nurses gave us complete peace of mind around the clock." },
  ];

  return (
    <section style={{ padding: "100px 0", background: `linear-gradient(135deg,${S.blue} 0%,#1e4d8c 45%,#0e3060 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%,rgba(0,181,200,0.16) 0%,transparent 50%), radial-gradient(circle at 80% 20%,rgba(0,181,200,0.12) 0%,transparent 50%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "8%", right: "4%", width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(0,181,200,0.22)", animation: "rotateSlow 22s linear infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "8%", left: "4%", width: 150, height: 150, borderRadius: "50%", border: "1px solid rgba(0,181,200,0.16)", animation: "rotateSlowReverse 16s linear infinite", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div ref={titleRef} style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="icu-kicker" style={{ background: "rgba(0,181,200,0.18)", borderColor: "rgba(0,181,200,0.35)", color: "#7de8f3" }}>Patient Stories</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: "#fff", marginBottom: 14, fontFamily: "'DM Serif Display',serif" }}>
            Families' Stories of Recovery
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            Hear from those who found professional, compassionate critical care for their loved ones in the comfort of their own homes.
          </p>
        </div>

        <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
            {[active, (active + 1) % testimonials.length].map((idx) => {
              const t = testimonials[idx];
              return (
                <div key={idx} style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(12px)", borderRadius: 20, padding: "36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.12)" }}>
                  <i className="fa-solid fa-quote-left" style={{ fontSize: 32, color: S.teal, marginBottom: 16, display: "block", opacity: 0.8 }}></i>
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 1.85, marginBottom: 28 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: "50%", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 13, boxShadow: "0 4px 16px rgba(0,181,200,0.45)", fontFamily: "'DM Sans',sans-serif" }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#fff", fontSize: 14, fontFamily: "'DM Sans',sans-serif" }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12 }}>{t.role}</div>
                    </div>
                    <div style={{ marginLeft: "auto", display: "flex", gap: 3 }}>
                      {[...Array(5)].map((_, si) => (
                        <i key={si} className="fa-solid fa-star" style={{ color: "#ffc107", fontSize: 12 }}></i>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {[-1, 1].map((dir, i) => (
            <button key={i} onClick={() => setActive(p => (p + dir + testimonials.length) % testimonials.length)}
              style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -54, transform: "translateY(-50%)", background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, border: "none", color: "#fff", width: 42, height: 42, borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 22px rgba(0,181,200,0.5)", transition: "transform 0.25s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-50%) scale(1.12)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(-50%) scale(1)"}
            >
              <i className={`fa-solid fa-chevron-${dir === -1 ? "left" : "right"}`} style={{ fontSize: 14 }}></i>
            </button>
          ))}

          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 32 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                style={{ width: i === active ? 28 : 10, height: 10, borderRadius: 5, border: "none", background: i === active ? S.teal : "rgba(255,255,255,0.3)", cursor: "pointer", padding: 0, transition: "width 0.3s, background 0.3s" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   FAQ ITEM WRAPPER COMPONENT
═══════════════════════════════════════════ */
const FAQItemCard = ({ faq: f, index: i, isOpen, onToggle, delay }) => {
  const itemRef = useReveal("icu-reveal-up", delay);
  return (
    <div ref={itemRef} style={{ borderBottom: "1px solid #dceaf2" }}>
      <button onClick={onToggle}
        style={{ width: "100%", background: "none", border: "none", padding: "22px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}>
        <span style={{ fontWeight: 700, color: isOpen ? S.teal : S.blue, fontSize: 16, fontFamily: "'DM Sans',sans-serif", transition: "color 0.2s" }}>{f.q}</span>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: isOpen ? `linear-gradient(135deg,${S.teal},${S.tealDark})` : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 16, transition: "background 0.3s, transform 0.3s", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}>
          <i className="fa-solid fa-plus" style={{ color: isOpen ? "#fff" : S.teal, fontSize: 13 }}></i>
        </div>
      </button>
      <div style={{ maxHeight: isOpen ? 220 : 0, overflow: "hidden", transition: "max-height 0.45s cubic-bezier(0.4,0,0.2,1)", paddingBottom: isOpen ? 22 : 0 }}>
        <p style={{ color: S.gray, lineHeight: 1.85, fontSize: 14, borderLeft: `3px solid ${S.teal}`, paddingLeft: 16, margin: 0 }}>{f.a}</p>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 6 — FAQ
═══════════════════════════════════════════ */
const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const titleRef = useReveal("icu-reveal-up", 0);

  const faqs = [
    { q: "What is included in a Home ICU setup?", a: "Our Home ICU setup includes all essential critical care equipment such as ventilators, patient monitoring systems, infusion pumps, oxygen concentrators, suction machines, and hospital-grade beds. We also provide a dedicated team of trained ICU nurses and doctors for round-the-clock care." },
    { q: "Are the medical staff experienced in critical care?", a: "Yes, all our medical professionals are highly trained and experienced in critical and intensive care. Our nurses hold ICU-specific certifications and our doctors specialise in critical care medicine, ensuring your loved one receives the highest quality of medical attention." },
    { q: "How long does it take to set up a Home ICU?", a: "We understand that critical care situations are urgent. Our team is committed to rapid deployment and can typically complete a full Home ICU setup within a few hours of your initial consultation, depending on your location and specific equipment requirements." },
    { q: "Is a Home ICU a viable alternative to a hospital?", a: "For many patients requiring post-operative care, recovery from critical illness, or palliative ICU care, a Home ICU is an excellent alternative. It offers hospital-level care in a familiar, comfortable environment, often with significant cost savings. Our medical team will assess your loved one's condition to determine if Home ICU care is the right choice." },
  ];

  return (
    <section style={{ padding: "100px 0", background: `linear-gradient(160deg,#fff 0%,#f0fbfd 55%,#eaf3ff 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,181,200,0.07),transparent 70%)", pointerEvents: "none" }} />
      <div className="container">
        <div ref={titleRef} style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="icu-kicker">FAQs</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14, fontFamily: "'DM Serif Display',serif" }}>
            Your Questions, Answered
          </h2>
          <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            Here are answers to some of the most critical questions about our Home ICU Setup services.
          </p>
        </div>
        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          {faqs.map((f, i) => (
            <FAQItemCard key={i} faq={f} index={i} isOpen={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 7 — CTA
═══════════════════════════════════════════ */
const CTASection = () => {
  const ref = useReveal("icu-reveal-up", 0);
  return (
    <section style={{ padding: "100px 0", background: `linear-gradient(135deg,#e6f9fb 0%,#d0edf8 35%,#e8f4ff 70%,#f0fbfd 100%)`, textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle,rgba(0,181,200,0.18),transparent 70%)`, animation: "float 7s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -70, width: 340, height: 340, borderRadius: "50%", background: `radial-gradient(circle,rgba(26,60,110,0.10),transparent 70%)`, animation: "float 9s ease-in-out infinite reverse", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 520, height: 520, borderRadius: "50%", border: "1px dashed rgba(0,181,200,0.14)", pointerEvents: "none" }} />

      <div ref={ref} className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="icu-kicker">Act Now</div>
        <h2 style={{ fontSize: "clamp(24px,3.5vw,44px)", fontWeight: 700, color: S.blue, marginBottom: 16, fontFamily: "'DM Serif Display',serif" }}>
          Ready to Bring{" "}
          <span style={{ background: `linear-gradient(135deg,${S.teal},${S.tealDark})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Critical Care Home?
          </span>
        </h2>
        <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.85, fontSize: 16 }}>
          When every moment counts, we are here to help. Contact us immediately to arrange a Home ICU setup and give your loved one the care they need.
        </p>
        <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#" className="icu-btn-primary" style={{ padding: "17px 46px", fontSize: 16 }}>
            <i className="fa-solid fa-phone-volume" style={{ marginRight: 9 }}></i>
            Request an Urgent Consultation
          </a>
          <a href="tel:+918080000000" className="icu-btn-outline" style={{ padding: "15px 44px", fontSize: 16 }}>
            <i className="fa-solid fa-phone" style={{ marginRight: 9 }}></i>
            Call Us Now
          </a>
        </div>
        {/* Reassurance tags */}
        <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap", marginTop: 44 }}>
          {[
            { icon: "fa-solid fa-truck-fast",      text: "2–4 Hour Setup" },
            { icon: "fa-solid fa-user-nurse",       text: "Certified ICU Nurses" },
            { icon: "fa-solid fa-clock",            text: "24/7 Monitoring" },
            { icon: "fa-solid fa-shield-halved",    text: "Safe & Reliable" },
          ].map((item, i) => (
            <span key={i} style={{ color: S.teal, fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <i className={item.icon} style={{ fontSize: 13 }}></i>
              {item.text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const HomeICUSupport = () => {
  return (
    <>
      <style>{globalCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <FloatingSupport />
      <div className="page-wrapper" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <SiteHeader />
        <div className="hh-page lt-home-type">
          <HeroSection />
          <StatsBand />
          <ExpertCareSection />
          <BenefitsSection />
          <ProcessSection />
          <TestimonialsSection />
          <FAQSection />
          <CTASection />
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