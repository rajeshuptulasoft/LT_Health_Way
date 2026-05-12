// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomeTechnicianSupport = () => {
//   return (
//     <>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home Technician Support</h1>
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

// /* ── Icon circle ── */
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
//       <path d="M3 12h4l2-5 3 10 2-7 2 4 2-2h3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//     </svg>
//   ),
//   monitor: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="2" y="4" width="20" height="13" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 21h8M12 17v4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <path d="M6 10l2-2 2 4 2-3 2 2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   oxygen: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="8" y="2" width="8" height="14" rx="3" fill={S.teal} opacity=".7" />
//       <path d="M10 16v4M14 16v4M8 20h8" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <path d="M10 8h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   equipment: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3l1.5 4h4l-3.5 2.5 1.5 4L12 11l-3.5 2.5 1.5-4L6.5 7h4z" fill={S.teal} />
//       <circle cx="12" cy="18" r="3" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 15v-4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   swift: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//     </svg>
//   ),
//   certified: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.2L12 14l-4.8 2.5.9-5.2L4.3 7.6l5.3-.8z" fill={S.teal} />
//       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   peace: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2" />
//       <path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2.2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   phone: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} />
//     </svg>
//   ),
//   diagnosis: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="11" cy="11" r="7" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M16.5 16.5l4 4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//       <path d="M8 11h6M11 8v6" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//   ),
//   visit: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8" />
//     </svg>
//   ),
//   verify: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.2L12 14l-4.8 2.5.9-5.2L4.3 7.6l5.3-.8z" fill={S.teal} opacity=".8" />
//       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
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
//           <div className="oip-hero-kicker">Technician Support</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Immediate Expert <span>Technical Support,</span>
//             <br />
//             At Your Service
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             When medical equipment fails, every second counts. Our certified technicians provide rapid, expert assistance right to your doorstep, ensuring your peace of mind.
//           </p>
//           <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//             <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
//               Request Emergency Support
//             </a>
//             <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
//               Learn More
//             </a>
//           </div>
//         </div>
//         <div className="oip-hero-media">
//           <div className="oip-hero-img">
//             <img
//               src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80"
//               alt="Home technician support"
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
//    SECTION 2 — Rapid, Reliable Support + Services 2×2
// ═══════════════════════════════════════════ */
// const ServicesSection = () => {
//   const services = [
//     { icon: Icon.ventilator, title: "Ventilator Service", desc: "Emergency repair and routine maintenance for respiratory support systems." },
//     { icon: Icon.monitor, title: "Patient Monitoring", desc: "Troubleshooting and calibration for vital sign monitors and other devices." },
//     { icon: Icon.oxygen, title: "Oxygen Concentrators", desc: "Emergency repair and replacement choices for oxygen therapy equipment." },
//     { icon: Icon.equipment, title: "Equipment Setup & Installation", desc: "Professional setup and testing of new home medical equipment in your home." },
//   ];

//   const features = [
//     { label: "Certified Technicians", desc: "Our team is highly skilled and trained to service complex medical devices." },
//     { label: "Fast Emergency Response", desc: "We prioritize urgent calls to get your equipment up and running as quickly as possible." },
//     { label: "Comprehensive Diagnostics", desc: "We provide thorough diagnostics and repairs to prevent future issues and ensure safety." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Rapid, Reliable Support for Your Equipment
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               Our certified technicians provide emergency support and routine maintenance for a wide range of medical devices, ensuring they function perfectly when you need them most.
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
//    SECTION 3 — Benefits of Emergency Technician Support
// ═══════════════════════════════════════════ */
// const BenefitsSection = () => {
//   const benefits = [
//     {
//       icon: Icon.swift,
//       title: "Swift Emergency Response",
//       desc: "Our team is on standby to respond quickly to critical equipment failures, minimising downtime and ensuring continuous patient care.",
//     },
//     {
//       icon: Icon.certified,
//       title: "Certified Technical Expertise",
//       desc: "Our technicians are certified and experienced in diagnosing and repairing a wide range of home medical equipment, ensuring a reliable and safe fix.",
//     },
//     {
//       icon: Icon.peace,
//       title: "Total Peace of Mind",
//       desc: "With our on-call support, you and your family can have the confidence that professional help is just a phone call away, 24/7.",
//     },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The Benefits of Emergency Technician Support
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Don't let equipment failure disrupt care. Our services provide rapid, expert assistance when you need it most.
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
//    SECTION 4 — Your Path to Emergency Technical Support (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.phone, title: "Emergency Call", desc: "Call us on our emergency line to report the issue. Our team is ready to respond immediately." },
//     { icon: Icon.diagnosis, title: "Remote Diagnosis", desc: "We attempt a remote diagnosis to understand the problem and prepare the right tools and parts for the on-site visit." },
//     { icon: Icon.visit, title: "On-Site Technician Visit", desc: "Our certified technician arrives at your home to fix the equipment quickly and efficiently." },
//     { icon: Icon.verify, title: "Verification & Follow-up", desc: "The technician verifies the equipment is running correctly and provides a follow-up to ensure your complete satisfaction." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Your Path to Emergency Technical Support
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We've designed a simple and rapid process to get you the help you need when every second counts.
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
//    SECTION 5 — Testimonials (Stories of Fast, Reliable Support)
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     {
//       initials: "R.K.",
//       name: "R. Kumar",
//       role: "Family Member, Bhubaneswar",
//       text: "My father's ventilator suddenly stopped working. Their technician arrived in less than an hour and had it fixed. Their quick response in Bhubaneswar was a lifesaver.",
//     },
//     {
//       initials: "D.M.",
//       name: "D. Mishra",
//       role: "Patient, Cuttack",
//       text: "I'm so grateful for their service. The technician was incredibly knowledgeable and resolved the issue with our infusion pump quickly and professionally. A fantastic service that brings peace of mind.",
//     },
//     {
//       initials: "S.P.",
//       name: "S. Patel",
//       role: "Caregiver, Puri",
//       text: "The oxygen concentrator for my mother broke down late at night. Their on-call team was at our home within the hour. Professional, efficient, and truly lifesaving.",
//     },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Stories of Fast, Reliable Support
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from those who have relied on our technicians when they needed help most.
//           </p>
//         </div>

//         <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
//             {[active, (active + 1) % testimonials.length].map((idx) => {
//               const t = testimonials[idx];
//               return (
//                 <div key={idx} style={{ background: "#fff", borderRadius: 14, padding: "32px 28px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
//                   <div style={{ fontSize: 40, color: S.teal, lineHeight: 1, marginBottom: 12, fontFamily: "Georgia, serif" }}>"</div>
//                   <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>{t.text}</p>
//                   <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                     <div style={{ width: 40, height: 40, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: S.teal, fontSize: 12 }}>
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

//           {/* Arrows */}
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
//    SECTION 6 — Bottom CTA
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
//         Equipment Failure?{" "}
//         <span style={{ color: S.teal }}>We're On Our Way.</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Don't wait when critical medical equipment breaks down. Our emergency technicians are available 24/7 and ready to respond immediately to your location.
//       </p>
//       <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//         <a
//           href="#"
//           className="oip-cta-btn"
//           style={{
//             display: "inline-block",
//             padding: "15px 40px",
//             borderRadius: 10,
//             fontWeight: 700,
//             fontSize: 16,
//             textDecoration: "none",
//             transition: "transform 0.2s, box-shadow 0.2s",
//           }}
//           onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//         >
//           Request Emergency Support
//         </a>
//         <a
//           href="tel:+918080000000"
//           style={{
//             display: "inline-block",
//             border: `2px solid ${S.teal}`,
//             color: S.teal,
//             padding: "15px 40px",
//             borderRadius: 7,
//             fontWeight: 700,
//             fontSize: 16,
//             textDecoration: "none",
//             transition: "background 0.2s, color 0.2s",
//           }}
//           onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
//         >
//           Call Us Now — 24/7
//         </a>
//       </div>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const HomeTechnicianSupport = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />

//         <div className="hh-page lt-home-type">
//         <HeroSection />
//         <ServicesSection />
//         <BenefitsSection />
//         <ProcessSection />
//         <TestimonialsSection />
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
import { CustomCursor } from "../components/CustomCursor";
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
  blue: "#1a3c6e",
  gray: "#666",
  lightGray: "#f4f8fb",
  white: "#ffffff",
};

/* ── Animation keyframes injected via <style> ── */
const animationStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
  @import url('https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css');
  @import url('https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css');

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
  @keyframes pulseRing {
    0%   { box-shadow: 0 0 0 0 rgba(0,181,200,0.45); }
    70%  { box-shadow: 0 0 0 18px rgba(0,181,200,0); }
    100% { box-shadow: 0 0 0 0 rgba(0,181,200,0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-10px); }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.85); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .animate-slide-left  { animation: slideInLeft  0.75s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-slide-right { animation: slideInRight 0.75s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-fade-up     { animation: fadeUp       0.7s  cubic-bezier(0.22,1,0.36,1) both; }
  .animate-scale-in    { animation: scaleIn      0.65s cubic-bezier(0.22,1,0.36,1) both; }

  .img-float { animation: float 4s ease-in-out infinite; }

  .card-hover {
    transition: transform 0.28s ease, box-shadow 0.28s ease;
  }
  .card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 48px rgba(0,181,200,0.22) !important;
  }

  .img-circle {
    border-radius: 50%;
    overflow: hidden;
  }
  .img-square {
    border-radius: 22px;
    overflow: hidden;
  }

  .step-card:hover .step-icon-wrap {
    animation: pulseRing 1s ease-out;
  }

  /* gradient hero background animation */
  .hero-gradient-bg {
    background: linear-gradient(135deg, #0a1e3d 0%, #0e3057 40%, #005f73 80%, #00b5c8 100%);
    background-size: 200% 200%;
    animation: gradientShift 8s ease infinite;
  }
`;

/* ── Intersection Observer hook ── */
const useInView = (threshold = 0.18) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

/* ── Animated wrapper ── */
const AnimatedSection = ({ children, className = "", delay = 0, style = {} }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={inView ? `${className}` : ""}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
};

/* ── Icon Circle ── */
const IconCircle = ({ children, size = 56, bg = S.tealLight }) => (
  <div
    style={{
      width: size, height: size, borderRadius: "50%",
      background: bg, display: "flex", alignItems: "center",
      justifyContent: "center", margin: "0 auto 16px", flexShrink: 0,
    }}
  >
    {children}
  </div>
);

/* ── Decorative shape blobs ── */
const Blob = ({ top, left, right, bottom, size = 260, color = S.teal, opacity = 0.07 }) => (
  <div style={{
    position: "absolute", top, left, right, bottom,
    width: size, height: size, borderRadius: "50%",
    background: color, opacity, pointerEvents: "none", zIndex: 0,
    filter: "blur(40px)",
  }} />
);

/* ═══════════════════════════════════════════
   SECTION 1 — Hero
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section
    className="hero-gradient-bg"
    style={{ position: "relative", overflow: "hidden", padding: "100px 0 80px" }}
  >
    {/* decorative circles */}
    <div style={{ position: "absolute", top: -60, right: -60, width: 320, height: 320, borderRadius: "50%", border: "2px solid rgba(0,181,200,0.18)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", border: "2px solid rgba(0,181,200,0.12)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", top: "30%", right: "10%", width: 120, height: 120, borderRadius: "50%", background: "rgba(0,181,200,0.12)", pointerEvents: "none" }} />

    <div className="container">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        {/* Left — text */}
        <AnimatedSection className="animate-slide-left">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,181,200,0.18)", borderRadius: 30, padding: "6px 16px", marginBottom: 20 }}>
            <i className="fi fi-rr-stethoscope" style={{ color: S.teal, fontSize: 14 }} />
            <span style={{ color: S.teal, fontWeight: 600, fontSize: 13, letterSpacing: 1 }}>Technician Support</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px,3.8vw,48px)", fontWeight: 800, color: "#fff", lineHeight: 1.18, marginBottom: 20 }}>
            Immediate Expert{" "}
            <span style={{ color: S.teal }}>Technical Support,</span>
            <br />At Your Service
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16, lineHeight: 1.8, maxWidth: 520, marginBottom: 36 }}>
            When medical equipment fails, every second counts. Our certified technicians provide rapid, expert assistance right to your doorstep, ensuring your peace of mind.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a
              href="#"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                color: "#fff", padding: "13px 30px", borderRadius: 10,
                fontWeight: 700, textDecoration: "none", fontSize: 15,
                boxShadow: "0 8px 28px rgba(0,181,200,0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,181,200,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,181,200,0.4)"; }}
            >
              <i className="fi fi-rr-bolt" style={{ fontSize: 15 }} />
              Request Emergency Support
            </a>
            <a
              href="#"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: `2px solid rgba(0,181,200,0.6)`, color: "#fff",
                padding: "13px 30px", borderRadius: 10, fontWeight: 600,
                textDecoration: "none", fontSize: 15,
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,181,200,0.15)"; e.currentTarget.style.borderColor = S.teal; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(0,181,200,0.6)"; }}
            >
              <i className="fi fi-rr-info" style={{ fontSize: 15 }} />
              Learn More
            </a>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 36, marginTop: 44, flexWrap: "wrap" }}>
            {[
              { value: "< 60", unit: "Min", label: "Response Time" },
              { value: "24/7", unit: "", label: "Availability" },
              { value: "500+", unit: "", label: "Devices Serviced" },
            ].map((s, i) => (
              <div key={i} style={{ borderLeft: `3px solid ${S.teal}`, paddingLeft: 14 }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>{s.value}<span style={{ color: S.teal, fontSize: 14, marginLeft: 2 }}>{s.unit}</span></div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Right — image */}
        <AnimatedSection className="animate-slide-right" delay={0.15}>
          <div style={{ position: "relative" }}>
            {/* Square frame with gradient border */}
            <div style={{
              position: "relative", borderRadius: 24, overflow: "hidden",
              background: "linear-gradient(135deg, rgba(0,181,200,0.3), rgba(0,151,170,0.15))",
              padding: 4,
            }}>
              <div className="img-square" style={{ width: "100%", height: 420, position: "relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=700&q=80"
                  alt="Home technician support"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 20 }}
                  onError={e => { e.target.src = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"; }}
                />
                {/* overlay gradient */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,30,61,0.5) 0%, transparent 60%)", borderRadius: 20 }} />
              </div>
            </div>
            {/* Floating badge */}
            <div style={{
              position: "absolute", bottom: -18, left: -22,
              background: "#fff", borderRadius: 14, padding: "14px 20px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.14)",
              display: "flex", alignItems: "center", gap: 12,
              animation: "float 4s ease-in-out infinite",
            }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fi fi-rr-shield-check" style={{ color: "#fff", fontSize: 20 }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Certified Technicians</div>
                <div style={{ color: S.gray, fontSize: 11 }}>On call 24/7</div>
              </div>
            </div>
            {/* Decorative circle */}
            <div style={{
              position: "absolute", top: -24, right: -24,
              width: 90, height: 90, borderRadius: "50%",
              background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
              opacity: 0.18,
            }} />
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 2 — Services (Image LEFT, Text RIGHT)
═══════════════════════════════════════════ */
const ServicesSection = () => {
  const services = [
    { icon: "fi fi-rr-heart-rate", title: "Ventilator Service", desc: "Emergency repair and routine maintenance for respiratory support systems." },
    { icon: "fi fi-rr-laptop-medical", title: "Patient Monitoring", desc: "Troubleshooting and calibration for vital sign monitors and other devices." },
    { icon: "fi fi-rr-wind", title: "Oxygen Concentrators", desc: "Emergency repair and replacement choices for oxygen therapy equipment." },
    { icon: "fi fi-rr-settings-sliders", title: "Equipment Setup & Installation", desc: "Professional setup and testing of new home medical equipment in your home." },
  ];

  const features = [
    { icon: "fi fi-rr-user-md", label: "Certified Technicians", desc: "Our team is highly skilled and trained to service complex medical devices." },
    { icon: "fi fi-rr-bolt", label: "Fast Emergency Response", desc: "We prioritize urgent calls to get your equipment up and running as quickly as possible." },
    { icon: "fi fi-rr-search-heart", label: "Comprehensive Diagnostics", desc: "We provide thorough diagnostics and repairs to prevent future issues and ensure safety." },
  ];

  const [ref, inView] = useInView();

  return (
    <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      <Blob top={-80} right={-80} size={300} />
      <div className="container" ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

          {/* LEFT — Image (circle shape) */}
          <div
            className={inView ? "animate-slide-left" : ""}
            style={{ opacity: inView ? undefined : 0, position: "relative" }}
          >
            <div style={{ position: "relative", display: "inline-block", width: "100%" }}>
              {/* Decorative square behind */}
              <div style={{
                position: "absolute", top: 24, left: 24, right: -24, bottom: -24,
                borderRadius: 24, background: `linear-gradient(135deg, ${S.tealLight}, rgba(0,181,200,0.12))`,
                zIndex: 0,
              }} />
              <div className="img-square" style={{ position: "relative", zIndex: 1, height: 460 }}>
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80"
                  alt="Certified technician at work"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22 }}
                  onError={e => { e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80"; }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom right, rgba(0,181,200,0.08), transparent)", borderRadius: 22 }} />
              </div>
              {/* Circle badge top-right */}
              <div style={{
                position: "absolute", top: -22, right: -22, zIndex: 2,
                width: 88, height: 88, borderRadius: "50%",
                background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexDirection: "column", boxShadow: "0 8px 28px rgba(0,181,200,0.4)",
                animation: "float 4s ease-in-out infinite",
              }}>
                <i className="fi fi-rr-shield-check" style={{ color: "#fff", fontSize: 22 }} />
                <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, marginTop: 3 }}>CERTIFIED</span>
              </div>
            </div>
          </div>

          {/* RIGHT — Text */}
          <div className={inView ? "animate-slide-right" : ""} style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: S.tealLight, borderRadius: 30, padding: "6px 16px", marginBottom: 18 }}>
              <i className="fi fi-rr-stethoscope" style={{ color: S.teal, fontSize: 13 }} />
              <span style={{ color: S.tealDark, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>Our Services</span>
            </div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              Rapid, Reliable Support for Your Equipment
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
              Our certified technicians provide emergency support and routine maintenance for a wide range of medical devices, ensuring they function perfectly when you need them most.
            </p>
            {features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 20, alignItems: "flex-start" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                  <i className={f.icon} style={{ color: S.teal, fontSize: 16 }} />
                </div>
                <div>
                  <strong style={{ color: S.blue, fontSize: 14 }}>{f.label}: </strong>
                  <span style={{ color: S.gray, fontSize: 14 }}>{f.desc}</span>
                </div>
              </div>
            ))}

            {/* 2×2 service mini-cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 10 }}>
              {services.map((s, i) => (
                <div
                  key={i}
                  className="card-hover"
                  style={{
                    background: S.lightGray, borderRadius: 14, padding: "18px 16px",
                    display: "flex", alignItems: "flex-start", gap: 12,
                    border: "1.5px solid transparent",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = S.teal; e.currentTarget.style.background = S.tealLight; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.background = S.lightGray; }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={s.icon} style={{ color: S.teal, fontSize: 16 }} />
                  </div>
                  <div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{s.title}</h4>
                    <p style={{ color: S.gray, fontSize: 12, lineHeight: 1.5, margin: 0 }}>{s.desc}</p>
                  </div>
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
  const benefits = [
    {
      icon: "fi fi-rr-bolt",
      title: "Swift Emergency Response",
      desc: "Our team is on standby to respond quickly to critical equipment failures, minimising downtime and ensuring continuous patient care.",
      gradient: "linear-gradient(135deg, #00b5c8, #0097aa)",
    },
    {
      icon: "fi fi-rr-diploma",
      title: "Certified Technical Expertise",
      desc: "Our technicians are certified and experienced in diagnosing and repairing a wide range of home medical equipment, ensuring a reliable and safe fix.",
      gradient: "linear-gradient(135deg, #1a3c6e, #2a5ca8)",
    },
    {
      icon: "fi fi-rr-peace",
      title: "Total Peace of Mind",
      desc: "With our on-call support, you and your family can have the confidence that professional help is just a phone call away, 24/7.",
      gradient: "linear-gradient(135deg, #00b5c8, #005f73)",
    },
  ];

  const [ref, inView] = useInView();

  return (
    <section
      style={{
        padding: "96px 0",
        background: "linear-gradient(160deg, #f0fbfd 0%, #e8f4f8 50%, #f4f8fb 100%)",
        position: "relative", overflow: "hidden",
      }}
    >
      <Blob bottom={-80} left={-80} size={320} />
      <div className="container" ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

          {/* LEFT — Benefits cards */}
          <div className={inView ? "animate-slide-left" : ""} style={{ opacity: inView ? undefined : 0 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: S.tealLight, borderRadius: 30, padding: "6px 16px", marginBottom: 18 }}>
              <i className="fi fi-rr-star" style={{ color: S.teal, fontSize: 13 }} />
              <span style={{ color: S.tealDark, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>Why Choose Us</span>
            </div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14, lineHeight: 1.25 }}>
              The Benefits of Emergency Technician Support
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 36, fontSize: 15 }}>
              Don't let equipment failure disrupt care. Our services provide rapid, expert assistance when you need it most.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="card-hover"
                  style={{
                    background: "#fff", borderRadius: 16, padding: "22px 24px",
                    display: "flex", alignItems: "flex-start", gap: 18,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                    borderLeft: `4px solid ${S.teal}`,
                  }}
                >
                  <div style={{ width: 50, height: 50, borderRadius: 14, background: b.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={b.icon} style={{ color: "#fff", fontSize: 22 }} />
                  </div>
                  <div>
                    <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{b.title}</h3>
                    <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7, margin: 0 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image (circle shape) */}
          <div
            className={inView ? "animate-slide-right" : ""}
            style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s", position: "relative" }}
          >
            {/* Circle image */}
            <div style={{ position: "relative", width: 400, height: 400, margin: "0 auto" }}>
              <div style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                padding: 6,
                boxShadow: "0 20px 60px rgba(0,181,200,0.3)",
              }}>
                <div className="img-circle img-float" style={{ width: "100%", height: "100%" }}>
                  <img
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80"
                    alt="Medical technician benefits"
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }}
                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80"; }}
                  />
                </div>
              </div>
              {/* Orbiting dots */}
              {[0, 120, 240].map((deg, i) => (
                <div key={i} style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  width: 16, height: 16, borderRadius: "50%",
                  background: i === 0 ? S.teal : i === 1 ? S.blue : "#fff",
                  border: `3px solid ${S.teal}`,
                  transform: `rotate(${deg}deg) translate(220px) rotate(-${deg}deg) translate(-8px, -8px)`,
                  boxShadow: "0 4px 14px rgba(0,181,200,0.4)",
                }} />
              ))}
            </div>

            {/* Stat badge */}
            <div style={{
              position: "absolute", bottom: 0, right: "5%",
              background: "#fff", borderRadius: 16, padding: "16px 22px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.13)",
              display: "flex", alignItems: "center", gap: 14,
              animation: "float 5s ease-in-out infinite",
            }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fi fi-rr-clock" style={{ color: "#fff", fontSize: 20 }} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: S.blue, fontSize: 18 }}>{"< 60"} <span style={{ color: S.teal, fontSize: 12 }}>Min</span></div>
                <div style={{ color: S.gray, fontSize: 11 }}>Avg. Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Process Steps (Image LEFT, Text RIGHT)
═══════════════════════════════════════════ */
const steps = [
  {
    icon: "fi fi-rr-phone-call",
    title: "Emergency Call",
    desc: "Call us on our emergency line to report the issue. Our team is ready to respond immediately.",
    img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=500&q=80",
    fallback: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80",
    color: "linear-gradient(135deg, #00b5c8, #0097aa)",
    shape: "circle",
  },
  {
    icon: "fi fi-rr-search-heart",
    title: "Remote Diagnosis",
    desc: "We attempt a remote diagnosis to understand the problem and prepare the right tools and parts for the on-site visit.",
    img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=500&q=80",
    fallback: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80",
    color: "linear-gradient(135deg, #1a3c6e, #2a5ca8)",
    shape: "square",
  },
  {
    icon: "fi fi-rr-home-heart",
    title: "On-Site Technician Visit",
    desc: "Our certified technician arrives at your home to fix the equipment quickly and efficiently.",
    img: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=500&q=80",
    fallback: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80",
    color: "linear-gradient(135deg, #00b5c8, #005f73)",
    shape: "circle",
  },
  {
    icon: "fi fi-rr-badge-check",
    title: "Verification & Follow-up",
    desc: "The technician verifies the equipment is running correctly and provides a follow-up to ensure your complete satisfaction.",
    img: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=500&q=80",
    fallback: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80",
    color: "linear-gradient(135deg, #1a3c6e, #00b5c8)",
    shape: "square",
  },
];

const ProcessSection = () => {
  return (
    <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      <Blob top={-60} right={-60} size={280} />
      <Blob bottom={-60} left={-60} size={280} />

      <div className="container">
        <AnimatedSection className="animate-fade-up" style={{ textAlign: "center", marginBottom: 70 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: S.tealLight, borderRadius: 30, padding: "6px 16px", marginBottom: 16 }}>
            <i className="fi fi-rr-route" style={{ color: S.teal, fontSize: 13 }} />
            <span style={{ color: S.tealDark, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>How It Works</span>
          </div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            Your Path to Emergency Technical Support
          </h2>
          <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85, fontSize: 15 }}>
            We've designed a simple and rapid process to get you the help you need when every second counts.
          </p>
        </AnimatedSection>

        <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
          {steps.map((step, i) => {
            const isLeft = i % 2 === 0; // even: image left, text right; odd: text left, image right
            const [ref, inView] = useInView(); // eslint-disable-line
            return (
              <div key={i} ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
                {/* Image side */}
                <div
                  className={inView ? (isLeft ? "animate-slide-left" : "animate-slide-right") : ""}
                  style={{
                    opacity: inView ? undefined : 0,
                    order: isLeft ? 0 : 1,
                    position: "relative",
                  }}
                >
                  <div style={{ position: "relative", width: step.shape === "circle" ? 340 : "100%", height: 340, margin: "0 auto" }}>
                    {/* Decorative element behind image */}
                    {step.shape === "circle" ? (
                      <>
                        <div style={{ position: "absolute", inset: -10, borderRadius: "50%", border: `2px dashed ${S.teal}`, opacity: 0.3 }} />
                        <div style={{ inset: 0, position: "absolute", background: step.color, borderRadius: "50%", padding: 5, boxShadow: "0 16px 50px rgba(0,181,200,0.25)" }}>
                          <div className="img-circle img-float" style={{ width: "100%", height: "100%" }}>
                            <img
                              src={step.img}
                              alt={step.title}
                              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }}
                              onError={e => { e.target.src = step.fallback; }}
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div style={{ position: "absolute", top: 20, left: 20, right: -20, bottom: -20, borderRadius: 24, background: `linear-gradient(135deg, ${S.tealLight}, rgba(0,181,200,0.1))` }} />
                        <div className="img-square img-float" style={{ position: "relative", zIndex: 1, height: 340, boxShadow: "0 16px 50px rgba(0,0,0,0.12)" }}>
                          <img
                            src={step.img}
                            alt={step.title}
                            style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22, display: "block" }}
                            onError={e => { e.target.src = step.fallback; }}
                          />
                          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 60%, rgba(10,30,61,0.25))", borderRadius: 22 }} />
                        </div>
                      </>
                    )}

                    {/* Step number badge */}
                    <div style={{
                      position: "absolute", top: step.shape === "circle" ? -8 : -16, right: step.shape === "circle" ? -8 : -16,
                      width: 52, height: 52, borderRadius: "50%",
                      background: step.color, color: "#fff",
                      fontWeight: 800, fontSize: 20,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 8px 24px rgba(0,181,200,0.4)", zIndex: 3,
                    }}>
                      {i + 1}
                    </div>
                  </div>
                </div>

                {/* Text side */}
                <div
                  className={inView ? (isLeft ? "animate-slide-right" : "animate-slide-left") : ""}
                  style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s", order: isLeft ? 1 : 0 }}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 16, background: step.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: "0 8px 24px rgba(0,181,200,0.3)" }}>
                    <i className={step.icon} style={{ color: "#fff", fontSize: 26 }} />
                  </div>
                  <div style={{ display: "inline-block", background: S.tealLight, color: S.tealDark, fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20, marginBottom: 12 }}>
                    Step {i + 1}
                  </div>
                  <h3 style={{ fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
                    {step.title}
                  </h3>
                  <p style={{ color: S.gray, fontSize: 15, lineHeight: 1.85, marginBottom: 24 }}>
                    {step.desc}
                  </p>
                  {i < steps.length - 1 && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: S.teal, fontWeight: 600, fontSize: 14 }}>
                      <i className="fi fi-rr-arrow-right" style={{ fontSize: 16 }} />
                      <span>Next: {steps[i + 1].title}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 5 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      initials: "R.K.",
      name: "R. Kumar",
      role: "Family Member, Bhubaneswar",
      text: "My father's ventilator suddenly stopped working. Their technician arrived in less than an hour and had it fixed. Their quick response in Bhubaneswar was a lifesaver.",
      rating: 5,
    },
    {
      initials: "D.M.",
      name: "D. Mishra",
      role: "Patient, Cuttack",
      text: "I'm so grateful for their service. The technician was incredibly knowledgeable and resolved the issue with our infusion pump quickly and professionally. A fantastic service that brings peace of mind.",
      rating: 5,
    },
    {
      initials: "S.P.",
      name: "S. Patel",
      role: "Caregiver, Puri",
      text: "The oxygen concentrator for my mother broke down late at night. Their on-call team was at our home within the hour. Professional, efficient, and truly lifesaving.",
      rating: 5,
    },
  ];

  return (
    <section style={{
      padding: "96px 0",
      background: "linear-gradient(160deg, #0a1e3d 0%, #0e3057 60%, #005f73 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <Blob top={-80} right={-40} size={350} color={S.teal} opacity={0.08} />
      <Blob bottom={-80} left={-60} size={300} color={S.teal} opacity={0.06} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <AnimatedSection className="animate-fade-up" style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,181,200,0.15)", borderRadius: 30, padding: "6px 16px", marginBottom: 18 }}>
            <i className="fi fi-rr-comment-heart" style={{ color: S.teal, fontSize: 13 }} />
            <span style={{ color: S.teal, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>Testimonials</span>
          </div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: "#fff", marginBottom: 14 }}>
            Stories of Fast, Reliable Support
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            Hear from those who have relied on our technicians when they needed help most.
          </p>
        </AnimatedSection>

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[active, (active + 1) % testimonials.length].map((idx, pos) => {
              const t = testimonials[idx];
              return (
                <div
                  key={`${active}-${pos}`}
                  className="card-hover animate-fade-up"
                  style={{
                    background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)",
                    borderRadius: 20, padding: "36px 32px",
                    border: "1px solid rgba(0,181,200,0.2)",
                    animationDelay: `${pos * 0.1}s`,
                  }}
                >
                  <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <i key={i} className="fi fi-ss-star" style={{ color: "#fbbf24", fontSize: 14 }} />
                    ))}
                  </div>
                  <div style={{ fontSize: 48, color: S.teal, lineHeight: 0.8, marginBottom: 16, fontFamily: "Georgia, serif", opacity: 0.7 }}>"</div>
                  <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, lineHeight: 1.85, marginBottom: 28 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{
                      width: 46, height: 46, borderRadius: "50%",
                      background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontWeight: 700, color: "#fff", fontSize: 12,
                    }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: "#fff", fontSize: 14 }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Arrows */}
          {[-1, 1].map((dir, i) => (
            <button
              key={i}
              onClick={() => setActive(prev => (prev + dir + testimonials.length) % testimonials.length)}
              style={{
                position: "absolute", top: "50%",
                [dir === -1 ? "left" : "right"]: -60,
                transform: "translateY(-50%)",
                background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                border: "none", color: "#fff", width: 42, height: 42,
                borderRadius: "50%", cursor: "pointer", fontSize: 20,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 8px 24px rgba(0,181,200,0.4)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(-50%) scale(1)"; }}
            >
              <i className={dir === -1 ? "fi fi-rr-angle-left" : "fi fi-rr-angle-right"} style={{ fontSize: 16 }} />
            </button>
          ))}

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 36 }}>
            {testimonials.map((_, i) => (
              <button
                key={i} onClick={() => setActive(i)}
                style={{
                  width: i === active ? 28 : 10, height: 10,
                  borderRadius: 5, border: "none",
                  background: i === active ? S.teal : "rgba(255,255,255,0.25)",
                  cursor: "pointer", padding: 0,
                  transition: "width 0.3s, background 0.3s",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 6 — Bottom CTA
═══════════════════════════════════════════ */
const CTASection = () => (
  <section style={{
    padding: "100px 0",
    background: "linear-gradient(135deg, #f0fbfd 0%, #e0f5f8 50%, #e8f4f8 100%)",
    textAlign: "center", position: "relative", overflow: "hidden",
  }}>
    <Blob top={-60} right={-60} size={300} />
    <Blob bottom={-80} left={-80} size={320} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <AnimatedSection className="animate-fade-up">
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: S.tealLight, borderRadius: 30, padding: "6px 16px", marginBottom: 20 }}>
          <i className="fi fi-rr-ambulance" style={{ color: S.teal, fontSize: 13 }} />
          <span style={{ color: S.tealDark, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>24/7 Emergency</span>
        </div>
        <h2 style={{ fontSize: "clamp(24px,3.8vw,42px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.2 }}>
          Equipment Failure?{" "}
          <span style={{ color: S.teal }}>We're On Our Way.</span>
        </h2>
        <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.85, fontSize: 15 }}>
          Don't wait when critical medical equipment breaks down. Our emergency technicians are available 24/7 and ready to respond immediately to your location.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
              color: "#fff", padding: "16px 40px", borderRadius: 12,
              fontWeight: 700, fontSize: 16, textDecoration: "none",
              boxShadow: "0 10px 36px rgba(0,181,200,0.4)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,181,200,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 10px 36px rgba(0,181,200,0.4)"; }}
          >
            <i className="fi fi-rr-bolt" style={{ fontSize: 17 }} />
            Request Emergency Support
          </a>
          <a
            href="tel:+918080000000"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              border: `2px solid ${S.teal}`, color: S.teal,
              padding: "16px 40px", borderRadius: 12,
              fontWeight: 700, fontSize: 16, textDecoration: "none",
              transition: "background 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
          >
            <i className="fi fi-rr-phone-call" style={{ fontSize: 17 }} />
            Call Us Now — 24/7
          </a>
        </div>

        {/* Trust badges */}
        <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 52, flexWrap: "wrap" }}>
          {[
            { icon: "fi fi-rr-shield-check", text: "ISO Certified Equipment" },
            { icon: "fi fi-rr-clock", text: "< 60 Min Response" },
            { icon: "fi fi-rr-diploma", text: "Certified Technicians" },
            { icon: "fi fi-rr-star", text: "4.9 / 5 Rating" },
          ].map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <i className={b.icon} style={{ color: S.teal, fontSize: 18 }} />
              <span style={{ color: S.gray, fontWeight: 600, fontSize: 14 }}>{b.text}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const HomeTechnicianSupport = () => {
  return (
    <>
      <CustomCursor />
      <style>{animationStyles}</style>
      <style>{subpagesHomeAlignCss}</style>
      <FloatingSupport />
      <div className="page-wrapper">
        <SiteHeader />

        <div className="hh-page lt-home-type">
          <HeroSection />
          <ServicesSection />
          <BenefitsSection />
          <ProcessSection />
          <TestimonialsSection />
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