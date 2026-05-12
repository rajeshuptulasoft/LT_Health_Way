// import React from 'react'
// import { SiteHeader } from "../components/SiteHeader";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const About = () => {
//   return (
//     <>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>About</h1>
//             <p>This page is under development.</p>
//           </div>
//         </section>
//       </div>
//       <NewsletterSection
//         title="Ready to Begin Your Journey to Wellness?"
//         text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//       />
//       <SiteFooter />
//     </>
//   )
// }   
// import React, { useState } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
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
//   green: "#00c896",
// };

// /* ── Icon Circle ── */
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
//   neurology: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 8c0-2.2 1.8-4 4-4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M16 10l2-2M8 10L6 8" stroke={S.teal} strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
//     </svg>
//   ),
//   orthopedics: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   ),
//   geriatrics: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="7" r="3.5" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M9 17l1 3M15 17l-1 3" stroke={S.teal} strokeWidth="1.3" strokeLinecap="round" opacity=".6" />
//     </svg>
//   ),
//   medicine: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M9 9h6M9 13h6M9 17h4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <path d="M8 3v4M16 3v4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" opacity=".5" />
//     </svg>
//   ),
//   physio: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="5" r="2.5" fill={S.teal} opacity=".7" />
//       <path d="M12 8v5M9 11l-3 4h12l-3-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M9 21l1.5-4h3l1.5 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   pharmacy: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <rect x="5" y="4" width="14" height="16" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 9v6M9 12h6" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//   ),
//   accessibility: (
//     <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="5" r="2" fill={S.teal} />
//       <path d="M5 9h14M9 9v10M15 9v10" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//   ),
//   empathy: (
//     <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" />
//     </svg>
//   ),
//   integrity: (
//     <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3l2.5 5.5L20 9.5l-4 4 1 5.5L12 16.5 7 19l1-5.5-4-4 5.5-1z" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
//     </svg>
//   ),
//   community: (
//     <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={S.teal} opacity=".7" />
//       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".4" />
//       <path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal} opacity=".7" />
//       <path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   innovation: (
//     <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="10" r="5" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M9 10a3 3 0 0 1 3-3" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <path d="M10 15v2a2 2 0 0 0 4 0v-2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   driven: (
//     <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
//       <path d="M5 12l5 5L20 7" stroke={S.teal} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   ),
//   facility: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="7" width="18" height="14" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M3 11h18" stroke={S.teal} strokeWidth="1.5" />
//       <path d="M7 3h10l2 4H5z" fill={S.tealLight} stroke={S.teal} strokeWidth="1.5" />
//     </svg>
//   ),
// };

// /* ══════════════════════════════════════════
//    SECTION 1 — Hero
// ══════════════════════════════════════════ */
// const HeroSection = () => (
//   <section
//     style={{
//       padding: "80px 0 60px",
//       background: "linear-gradient(135deg, #f0fbfd 0%, #ffffff 65%)",
//       position: "relative",
//       overflow: "hidden",
//     }}
//   >
//     <div style={{ position: "absolute", bottom: -50, left: 80, width: 160, height: 160, borderRadius: "50%", background: S.teal, opacity: 0.1, pointerEvents: "none" }} />
//     <div style={{ position: "absolute", top: -30, right: 200, width: 100, height: 100, borderRadius: "50%", background: S.teal, opacity: 0.12, pointerEvents: "none" }} />

//     <div className="container">
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
//         {/* Left */}
//         <div>
//           <h1 style={{ fontSize: "clamp(28px,4vw,46px)", fontWeight: 700, color: S.blue, lineHeight: 1.2, marginBottom: 18 }}>
//             Our Mission: Healing with{" "}
//             <span style={{ color: S.teal }}>Compassion</span>{" "}
//             &amp;{" "}
//             <span style={{ color: S.green }}>Excellence</span>
//           </h1>
//           <p style={{ color: S.gray, fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
//             L.T Way to Healthcare is a trusted Rehabilitation and Orthopaedics centre dedicated to improving health, mobility, and quality of life. We combine medical expertise, modern facilities, and personalised rehabilitation programs to provide the best possible care.
//           </p>

//           {/* Feature bullets — 2 column */}
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px" }}>
//             {[
//               "Compassionate in every step of care",
//               "Excellence in treatment & comprehensive",
//               "Integrity & trust in all services",
//               "Dedicated to full health recovery",
//               "Patient-first approach",
//               "Affordable & accessible healthcare",
//             ].map((item, i) => (
//               <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
//                 <i className="fas fa-check" style={{ color: S.teal, marginTop: 2, flexShrink: 0, fontSize: 13 }} aria-hidden />
//                 <span style={{ color: S.gray, fontSize: 14 }}>{item}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Right — doctor image */}
//         <div style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,181,200,0.2)", aspectRatio: "4/3", background: "linear-gradient(135deg,#c8f0f5,#e0f7fa)", position: "relative" }}>
//           <img
//             src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"
//             alt="Doctor"
//             style={{ width: "100%", height: "100%", objectFit: "cover" }}
//             onError={(e) => { e.target.style.display = "none"; }}
//           />
//         </div>
//       </div>
//     </div>
//   </section>
// );

// /* ══════════════════════════════════════════
//    SECTION 2 — Trusted Destination / Specialties
// ══════════════════════════════════════════ */
// const SpecialtiesSection = () => {
//   const specialties = [
//     { icon: Icon.neurology, title: "Neurology", desc: "Advanced neural rehabilitation for stroke, paralysis, and spinal conditions." },
//     { icon: Icon.orthopedics, title: "Orthopedics", desc: "Recovery from fractures, joint surgeries, and musculoskeletal issues." },
//     { icon: Icon.geriatrics, title: "Geriatrics", desc: "Specialised elder care to provide independence and comfort." },
//     { icon: Icon.medicine, title: "General Medicine", desc: "Holistic treatment for acute and chronic illnesses." },
//     { icon: Icon.physio, title: "Physiotherapy & Rehabilitation", desc: "Expert physiotherapy and tailored rehabilitation programs for faster recovery." },
//     { icon: Icon.pharmacy, title: "In-house Pharmacy", desc: "Patients have easy access to medicines and supplies with a fully stocked in-house pharmacy." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.white }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             A Trusted Destination for Holistic Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Our centre offers a full spectrum of OPD &amp; IPD services, combining modern facilities with medical expertise.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
//           {specialties.map((s, i) => (
//             <div
//               key={i}
//               style={{ background: S.lightGray, borderRadius: 12, padding: "28px 22px", display: "flex", gap: 16, alignItems: "flex-start", transition: "box-shadow 0.2s" }}
//               onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 28px rgba(0,181,200,0.18)`)}
//               onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
//             >
//               <div style={{ width: 48, height: 48, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//                 {s.icon}
//               </div>
//               <div>
//                 <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{s.title}</h4>
//                 <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ══════════════════════════════════════════
//    SECTION 3 — The OSKY Project
// ══════════════════════════════════════════ */
// const OSKYSection = () => {
//   const values = [
//     { icon: Icon.accessibility, title: "Accessibility", desc: "Making healthcare care be easily available to everyone regardless of their location or financial status." },
//     { icon: Icon.empathy, title: "Empathy", desc: "Committed to the well-being and health of every member, with a compassionate and caring approach." },
//     { icon: Icon.integrity, title: "Integrity", desc: "Upholding transparency and ethical standards in everything we do and with all members." },
//     { icon: Icon.community, title: "Community Focus", desc: "Focusing on health benefits of communities and addressing prevailing public health issues that exist." },
//     { icon: Icon.innovation, title: "Innovation", desc: "Continuously improving our services and technology to best serve and care for the community." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 14 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The OSKY Project: Making Healthcare a Right
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 640, margin: "0 auto 50px", lineHeight: 1.8 }}>
//             The Odhisha Swastha House (OSH) is a pioneering healthcare initiative by L.T Way to Healthcare, designed to provide accessible, affordable, and comprehensive health coverage to the people of Odisha. At OSH, we believe that quality healthcare is a right, not a privilege, and our mission is to bring preventive, curative, and wellness services closer to every community.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }}>
//           {values.map((v, i) => (
//             <div
//               key={i}
//               style={{ background: S.white, borderRadius: 14, padding: "28px 18px", textAlign: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
//               onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 10px 30px rgba(0,181,200,0.16)`; }}
//               onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.06)"; }}
//             >
//               <IconCircle size={56}>{v.icon}</IconCircle>
//               <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{v.title}</h4>
//               <p style={{ color: S.gray, fontSize: 12, lineHeight: 1.6 }}>{v.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ══════════════════════════════════════════
//    SECTION 4 — Unified Purpose: Values & Mission
// ══════════════════════════════════════════ */
// const ValuesSection = () => {
//   const ltValues = [
//     "Compassion in every step of care",
//     "Excellence in treatment & comprehensive",
//     "Integrity & trust in all services",
//     "Dedicated to full health recovery",
//     "Patient-first approach",
//     "Affordable & accessible healthcare",
//   ];

//   const oskyValues = [
//     "Integrity — Upholding the supremacy and ethical standards in every service",
//     "Accessibility — Making healthcare easily accessible to all",
//     "Accountability — Making healthcare services easily available everywhere",
//     "Innovation — Continuously improving to provide the best care and experience",
//     "Community Focus — Driving health benefits upon and positively impacting the community",
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.white }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Our Unified Purpose: Values &amp; Mission
//           </h2>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }}>
//           {/* LT Core Values */}
//           <div style={{ background: S.lightGray, borderRadius: 14, padding: "32px 28px" }}>
//             <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
//               <i className="fas fa-hospital" style={{ color: S.teal }} aria-hidden />
//               L.T Way to Healthcare Core Values
//             </h3>
//             {ltValues.map((v, i) => (
//               <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
//                 <div style={{ width: 20, height: 20, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
//                   {Icon.driven}
//                 </div>
//                 <span style={{ color: S.gray, fontSize: 14, lineHeight: 1.5 }}>{v}</span>
//               </div>
//             ))}
//           </div>

//           {/* OSKY Project Core Values */}
//           <div style={{ background: S.lightGray, borderRadius: 14, padding: "32px 28px" }}>
//             <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
//               <i className="fas fa-leaf" style={{ color: S.teal }} aria-hidden />
//               OSKY Project Core Values
//             </h3>
//             {oskyValues.map((v, i) => (
//               <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
//                 <div style={{ width: 20, height: 20, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
//                   {Icon.driven}
//                 </div>
//                 <span style={{ color: S.gray, fontSize: 14, lineHeight: 1.5 }}>{v}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Mission & Vision row */}
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
//           {/* LT Mission & Vision */}
//           <div style={{ background: S.lightGray, borderRadius: 14, padding: "32px 28px" }}>
//             <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
//               <i className="fas fa-bullseye" style={{ color: S.teal }} aria-hidden />
//               Our Mission &amp; Vision
//             </h3>
//             <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 14 }}>
//               <strong style={{ color: S.blue }}>Our Mission: </strong>
//               To provide affordable, honest, and patient-centred healthcare to all individuals through a professional team, innovative practices, and compassionate care in our facilities within the community.
//             </p>
//             <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8 }}>
//               <strong style={{ color: S.blue }}>Our Vision: </strong>
//               To be a leading Rehabilitation &amp; Healthcare Centre known for excellence in Neuro, Ortho, Geriatric care, while continuously improving the community health through OSKY &amp; L.T Way to Healthcare partnerships, expanding our reach and empowering all communities.
//             </p>
//           </div>

//           {/* OSKY Mission & Vision */}
//           <div style={{ background: S.lightGray, borderRadius: 14, padding: "32px 28px" }}>
//             <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
//               <i className="fas fa-globe" style={{ color: S.teal }} aria-hidden />
//               OSKY Mission &amp; Vision
//             </h3>
//             <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 14 }}>
//               <strong style={{ color: S.blue }}>OSKY Mission: </strong>
//               To provide accessible, affordable, quality healthcare to underserved communities through our network of Odhisha Swastha Houses, ensuring no one is left without essential care due to financial or geographic barriers.
//             </p>
//             <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8 }}>
//               <strong style={{ color: S.blue }}>OSKY Vision: </strong>
//               A healthy Odisha where healthcare is a right, not a privilege. We envision a network of healthcare centres, each staffed by compassionate professionals, providing accessible, comprehensive care and working collaboratively to make healthcare more accessible.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ══════════════════════════════════════════
//    SECTION 5 — Meet the Team Behind the Mission
// ══════════════════════════════════════════ */
// const LeadershipSection = () => (
//   <section style={{ padding: "80px 0", background: S.lightGray }}>
//     <div className="container">
//       <div style={{ textAlign: "center", marginBottom: 50 }}>
//         <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//           Meet the Team Behind the Mission
//         </h2>
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", background: S.white, borderRadius: 18, padding: "48px 40px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
//         {/* Left — Team image */}
//         <div style={{ borderRadius: 14, overflow: "hidden", aspectRatio: "4/3", background: S.tealLight }}>
//           <img
//             src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80"
//             alt="Medical team"
//             style={{ width: "100%", height: "100%", objectFit: "cover" }}
//             onError={(e) => { e.target.style.display = "none"; }}
//           />
//         </div>

//         {/* Right — Visionary Leadership */}
//         <div>
//           <h3 style={{ fontSize: 22, fontWeight: 700, color: S.blue, marginBottom: 16 }}>Our Visionary Leadership</h3>
//           <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
//             L.T Way to Healthcare is driven by a team of dedicated professionals who are passionate about providing comprehensive doctors and medical practitioners who are experts in their fields. Together, to preserve well-being as the foundation of everything we do. We aim to have a healthcare team of expert doctors & practitioners who are compassionate, drawing every patient receives the highest standard of care.
//           </p>

//           {[
//             { label: "Driven by Expertise", desc: "Specialists across multiple care disciplines." },
//             { label: "Rooted in Compassion", desc: "Every patient is treated with dignity and empathy." },
//           ].map((item, i) => (
//             <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
//               <div style={{ width: 38, height: 38, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//                 {Icon.driven}
//               </div>
//               <div>
//                 <div style={{ fontWeight: 700, color: S.blue, fontSize: 15, marginBottom: 3 }}>{item.label}</div>
//                 <div style={{ color: S.gray, fontSize: 14 }}>{item.desc}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   </section>
// );

// /* ══════════════════════════════════════════
//    SECTION 6 — Meet Our Dedicated Team
// ══════════════════════════════════════════ */
// const TeamSection = () => {
//   const team = [
//     { name: "Dr. Jane Doe", role: "Neurologist", img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&q=80" },
//     { name: "John Smith", role: "Physiotherapist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80" },
//     { name: "Alex Chen", role: "Care Coordinator", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80" },
//     { name: "Dr. ram Patel", role: "Orthopedic Surgeon", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&q=80" },
//     { name: "Ankit Singh", role: "Geriatric Specialist", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&q=80" },
//     { name: "Maria Garcia", role: "Head Nurse", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80" },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.white }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Meet Our Dedicated Team
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
//             A passionate group of healthcare professionals, technologists, and innovators committed to your mission.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 24 }}>
//           {team.slice(0, 5).map((member, i) => (
//             <div key={i} style={{ textAlign: "center" }}>
//               <div style={{ width: 100, height: 100, borderRadius: "50%", overflow: "hidden", margin: "0 auto 14px", border: `3px solid ${S.tealLight}`, boxShadow: `0 4px 16px rgba(0,181,200,0.15)` }}>
//                 <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" onError={imgOnError} />
//               </div>
//               <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{member.name}</div>
//               <div style={{ color: S.teal, fontSize: 12, marginTop: 3 }}>{member.role}</div>
//             </div>
//           ))}
//         </div>

//         {/* 6th member centred below */}
//         <div style={{ display: "flex", justifyContent: "center", marginTop: 24 }}>
//           {[team[5]].map((member, i) => (
//             <div key={i} style={{ textAlign: "center" }}>
//               <div style={{ width: 100, height: 100, borderRadius: "50%", overflow: "hidden", margin: "0 auto 14px", border: `3px solid ${S.tealLight}`, boxShadow: `0 4px 16px rgba(0,181,200,0.15)` }}>
//                 <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" onError={imgOnError} />
//               </div>
//               <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{member.name}</div>
//               <div style={{ color: S.teal, fontSize: 12, marginTop: 3 }}>{member.role}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ══════════════════════════════════════════
//    SECTION 7 — Our Facilities
// ══════════════════════════════════════════ */
// const FacilitiesSection = () => (
//   <section style={{ padding: "80px 0", background: S.lightGray }}>
//     <div className="container">
//       <div style={{ textAlign: "center", marginBottom: 50 }}>
//         <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//           Our Facilities: Modern Spaces for a Faster Recovery
//         </h2>
//       </div>

//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
//         {/* Left */}
//         <div>
//           <h3 style={{ fontWeight: 700, color: S.blue, fontSize: 20, marginBottom: 14 }}>A Space Designed for Healing</h3>
//           <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28, fontSize: 14 }}>
//             L.T Way to Healthcare has been providing a vital role in the healing process. Our center features modern rehabilitation spaces that are thoughtfully designed to provide the perfect combination of comfort and efficiency. Our environment is structured to always create a space that promotes quick recovery, continuity, and overall well-being.
//           </p>

//           {[
//             { icon: Icon.facility, label: "Advanced Equipment", desc: "State of the art rehabilitation and monitoring equipment for optimal care." },
//             { icon: Icon.facility, label: "Comfortable Environment", desc: "Clean facilities and comfortable spaces for patients and their families." },
//           ].map((item, i) => (
//             <div key={i} style={{ display: "flex", gap: 14, marginBottom: 20, alignItems: "flex-start" }}>
//               <div style={{ width: 44, height: 44, borderRadius: "50%", background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//                 {item.icon}
//               </div>
//               <div>
//                 <div style={{ fontWeight: 700, color: S.blue, fontSize: 15, marginBottom: 4 }}>{item.label}</div>
//                 <div style={{ color: S.gray, fontSize: 13 }}>{item.desc}</div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right — facility image */}
//         <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "4/3", background: S.tealLight, boxShadow: "0 16px 48px rgba(0,181,200,0.15)" }}>
//           <img
//             src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80"
//             alt="Our facility"
//             style={{ width: "100%", height: "100%", objectFit: "cover" }}
//             onError={(e) => { e.target.style.display = "none"; }}
//           />
//         </div>
//       </div>
//     </div>
//   </section>
// );

// /* ══════════════════════════════════════════
//    SECTION 8 — Bottom CTA
// ══════════════════════════════════════════ */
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
//         Ready to Begin Your{" "}
//         <span style={{ color: S.teal }}>Journey to Wellness?</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Whether you are a patient, partner, or future team member, we are here to support your next step towards health and recovery.
//       </p>
//       <a
//         href="#"
//         style={{
//           display: "inline-block",
//           background: S.teal,
//           color: "#fff",
//           padding: "15px 40px",
//           borderRadius: 7,
//           fontWeight: 700,
//           fontSize: 16,
//           textDecoration: "none",
//           boxShadow: `0 8px 24px rgba(0,181,200,0.35)`,
//           transition: "transform 0.2s, box-shadow 0.2s",
//         }}
//         onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,181,200,0.45)`; }}
//         onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,181,200,0.35)`; }}
//       >
//         Connect With Us Today
//       </a>
//     </div>
//   </section>
// );

// /* ══════════════════════════════════════════
//    ROOT EXPORT
// ══════════════════════════════════════════ */
// export const About = () => {
//   return (
//     <>
//       <style>{subpagesHomeAlignCss}</style>
//       <CustomCursor />
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="hh-page lt-home-type">

//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//           <div className="container">
//             <div className="oip-hero-inner">
//               <div className="oip-hero-text">
//                 <div className="oip-hero-kicker">About Us</div>
//                 <h1>Healing with <span>Compassion</span> & Excellence</h1>
//                 <p style={{ maxWidth: 560, marginBottom: 28 }}>
//                   Learn how L.T Way to Healthcare combines modern facilities, expert teams, and human-centered care to improve quality of life.
//                 </p>
//                 <a href="#" className="thm-btn oip-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
//                   <i className="fas fa-heartbeat" />
//                   Start Your Care Journey
//                 </a>
//               </div>
//               <div className="oip-hero-media">
//                 <div className="oip-hero-img">
//                   <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80" alt="Healthcare specialist" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         <SpecialtiesSection />
//         <OSKYSection />
//         <ValuesSection />
//         <LeadershipSection />
//         <TeamSection />
//         <FacilitiesSection />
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


import React, { useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingSupport } from "../components/FloatingSupport";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
import {
  LineIconHospital,
  LineIconHeart,
  LineIconStarFill,
  LineIconStethoscope,
  LineIconTrophy,
  LineIconCheck,
  LineIconPen,
  LineIconCalendar,
  LineIconClockLine,
} from "../components/PageLineIcons";

const imgOnError = (e) => {
  const el = e.currentTarget;
  el.onerror = null;
  el.src = "https://picsum.photos/seed/ltabout/800/600";
};

/* Scoped motion + surfaces (does not override .oip-hero banner shell). */
const aboutPageExtraCss = `
.about-lt-page {
  --about-heading: #123555;
  --about-text: var(--mediplace-gray, #5f7386);
  background: linear-gradient(180deg, #e8fbff 0%, #f2f7ff 36%, #fafefe 100%);
  color: var(--about-text);
}
@keyframes about-fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes about-soft-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
.about-lt-page .about-animate-in {
  animation: about-fade-up 0.7s ease forwards;
  opacity: 0;
}
.about-lt-page .about-card-glow {
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}
.about-lt-page .about-card-glow:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 44px rgba(5, 189, 236, 0.18);
}
.about-lt-page .about-media-frame {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: linear-gradient(145deg, rgba(5, 189, 236, 0.12), rgba(22, 163, 146, 0.08));
  isolation: isolate;
}
.about-lt-page .about-media-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 200px;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.about-lt-page .about-media-frame:hover img {
  transform: scale(1.04);
}
.about-lt-page .about-btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 28px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 15px;
  text-decoration: none;
  text-transform: uppercase;
  color: #fff !important;
  border: 2px solid rgba(255,255,255,0.45);
  background: rgba(255,255,255,0.08);
  transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
}
.about-lt-page .about-btn-ghost:hover {
  background: rgba(255,255,255,0.16);
  border-color: rgba(255,255,255,0.85);
  transform: translateY(-2px);
}
.about-lt-page .about-stats-ribbon-inner > div {
  transition: background 0.3s ease;
}
.about-lt-page .about-stats-ribbon-inner > div:hover {
  background: rgba(255,255,255,0.04);
}
.about-lt-page .about-osky-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}
@media (prefers-reduced-motion: reduce) {
  .about-lt-page .about-animate-in { animation: none; opacity: 1; }
  .about-lt-page .about-media-frame:hover img { transform: none; }
  .about-lt-page .about-card-glow:hover { transform: none; }
}
@media (max-width: 767px) {
  .about-lt-page .about-stats-ribbon-inner {
    grid-template-columns: repeat(2, 1fr) !important;
  }
  .about-lt-page .about-stats-ribbon-inner > div {
    border-right: none !important;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
}
@media (max-width: 991px) {
  .about-lt-page .about-osky-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}
@media (max-width: 575px) {
  .about-lt-page .about-osky-grid {
    grid-template-columns: 1fr !important;
  }
}
`;

/* ── Design tokens (aligned with lt-home-type / CSS variables) ── */
const S = {
  teal: "var(--mediplace-base, #05bdec)",
  tealDark: "#0097aa",
  tealLight: "#e6f9fb",
  tealMid: "#b2eef5",
  blue: "var(--about-heading, #123555)",
  blueDark: "#122a52",
  gray: "var(--about-text, #5f7386)",
  lightGray: "#f4f8fb",
  white: "#ffffff",
  green: "#00c896",
  greenLight: "#e6fdf7",
  accent: "#ff6b35",
  accentLight: "#fff0eb",
  gradHero: "linear-gradient(135deg, #0d2d5a 0%, #1a3c6e 40%, #00b5c8 100%)",
  gradSection: "linear-gradient(135deg, #dff8fc 0%, #eef6ff 48%, #f5feff 100%)",
  gradSectionAlt: "linear-gradient(145deg, #f0fdff 0%, #e4f2ff 55%, #f8fffb 100%)",
  gradCard: "linear-gradient(145deg, #ffffff 0%, #e8fbff 45%, #e6f2ff 100%)",
  gradCardSoft: "linear-gradient(160deg, #ffffff 0%, #e6f9fb 50%, #e8f4ff 100%)",
  gradCardBrand: "linear-gradient(155deg, #ffffff 0%, rgba(5, 189, 236, 0.1) 42%, rgba(0, 200, 150, 0.08) 100%)",
  gradTeal: "linear-gradient(135deg, #05bdec 0%, #00c896 100%)",
  gradBlue: "linear-gradient(135deg, #1a3c6e 0%, #0097aa 100%)",
  gradDark: "linear-gradient(135deg, #0d2d5a 0%, #1a4a7a 100%)",
};

const BookAppointmentLink = () => (
  <a href="/contact-us" className="thm-btn">
    <span className="fas fa-arrow-right" />
    Book Appointment
  </a>
);

/* ── Icon Circle ── */
const IconCircle = ({ children, size = 54, bg = S.tealLight }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", flexShrink: 0 }}>
    {children}
  </div>
);

/* ── SVG Icons ── */
const Icon = {
  neurology: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M8 8c0-2.2 1.8-4 4-4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M16 10l2-2M8 10L6 8" stroke={S.teal} strokeWidth="1.2" strokeLinecap="round" opacity=".6" /></svg>),
  orthopedics: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 3v18M7 8l5-5 5 5M7 16l5 5 5-5" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  geriatrics: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M9 17l1 3M15 17l-1 3" stroke={S.teal} strokeWidth="1.3" strokeLinecap="round" opacity=".6" /></svg>),
  medicine: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M9 9h6M9 13h6M9 17h4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /><path d="M8 3v4M16 3v4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" opacity=".5" /></svg>),
  physio: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5" fill={S.teal} opacity=".7" /><path d="M12 8v5M9 11l-3 4h12l-3-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 21l1.5-4h3l1.5 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
  pharmacy: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M12 9v6M9 12h6" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" /></svg>),
  accessibility: (<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2" fill={S.teal} /><path d="M5 9h14M9 9v10M15 9v10" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" /></svg>),
  empathy: (<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" /></svg>),
  integrity: (<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path d="M12 3l2.5 5.5L20 9.5l-4 4 1 5.5L12 16.5 7 19l1-5.5-4-4 5.5-1z" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinejoin="round" /></svg>),
  community: (<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3" fill={S.teal} opacity=".7" /><circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".4" /><path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal} opacity=".7" /><path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" /></svg>),
  innovation: (<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="10" r="5" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M9 10a3 3 0 0 1 3-3" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /><path d="M10 15v2a2 2 0 0 0 4 0v-2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
  driven: (<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" stroke={S.teal} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  drivenWhite: (<svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  facility: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M3 11h18" stroke={S.teal} strokeWidth="1.5" /><path d="M7 3h10l2 4H5z" fill={S.tealLight} stroke={S.teal} strokeWidth="1.5" /></svg>),
  eye: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="9" ry="5" stroke={S.teal} strokeWidth="1.8" fill="none" /><circle cx="12" cy="12" r="3" fill={S.teal} opacity=".7" /></svg>),
  laser: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="12" r="3" fill={S.teal} opacity=".5" /></svg>),
  vision: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke={S.teal} strokeWidth="1.8" fill="none" /><circle cx="12" cy="12" r="3" stroke={S.teal} strokeWidth="1.8" fill="none" /></svg>),
  lens: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" stroke={S.teal} strokeWidth="1.8" fill="none" /><circle cx="12" cy="12" r="4" fill={S.teal} opacity=".3" /><circle cx="12" cy="12" r="1.5" fill={S.teal} /></svg>),
  emergency: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  pediatric: (<svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M12 2v2M12 6v1" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
  blog: (<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M7 8h10M7 12h7" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
  clock: (<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" /></svg>),
  phone: (<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" stroke={S.white} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>),
  arrow: (<svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  plus: (<svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke={S.teal} strokeWidth="2.2" strokeLinecap="round" /></svg>),
  minus: (<svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M5 12h14" stroke={S.white} strokeWidth="2.2" strokeLinecap="round" /></svg>),
  star: (<svg width="14" height="14" viewBox="0 0 24 24" fill={S.accent}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>),
};

/* ══════════════════════════════════════════
   SCROLLING TICKER
══════════════════════════════════════════ */
const TickerSection = () => {
  const items = ["NEURO REHABILITATION", "ORTHOPAEDICS", "GERIATRIC CARE", "PHYSIOTHERAPY", "GENERAL MEDICINE", "IN-HOUSE PHARMACY", "OSKY PROJECT", "HOLISTIC HEALING"];
  return (
    <div style={{ background: S.gradTeal, padding: "13px 0", overflow: "hidden", position: "relative" }}>
      <div style={{ display: "flex", animation: "ticker 30s linear infinite", whiteSpace: "nowrap", width: "max-content" }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "0 28px", color: "#fff", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.6)", display: "inline-block" }} />
            {item}
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }`}</style>
    </div>
  );
};

/* ══════════════════════════════════════════
   STATS RIBBON
══════════════════════════════════════════ */
const StatsRibbon = () => {
  const stats = [
    { value: "16+", label: "Years Experience", icon: <LineIconHospital size={28} stroke="rgba(255,255,255,0.88)" /> },
    { value: "5000+", label: "Patients Treated", icon: <LineIconHeart size={28} stroke="rgba(255,255,255,0.88)" /> },
    { value: "98%", label: "Patient Satisfaction", icon: <LineIconStarFill size={26} fill="#f5a623" /> },
    { value: "30+", label: "Expert Specialists", icon: <LineIconStethoscope size={28} stroke="rgba(255,255,255,0.88)" /> },
  ];
  return (
    <div style={{ background: S.gradDark, padding: "0" }}>
      <div className="container">
        <div className="about-stats-ribbon-inner" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
          {stats.map((s, i) => (
            <div key={i} className="about-animate-in" style={{ padding: "32px 24px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.1)" : "none", position: "relative", animationDelay: `${0.04 * i}s` }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: S.teal, lineHeight: 1, marginBottom: 6, fontFamily: "Georgia, serif" }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════
   SECTION 1 — Hero
══════════════════════════════════════════ */
const HeroSection = () => (
  <section style={{ padding: "0", background: S.gradHero, position: "relative", overflow: "hidden" }}>
    {/* Decorative blobs */}
    <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.25) 0%, transparent 70%)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,200,150,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />

    <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
      <div className="container">
        <div className="oip-hero-inner">
          <div className="oip-hero-text">
            <div className="oip-hero-kicker" style={{ color: S.teal, background: "rgba(0,181,200,0.15)", border: "1px solid rgba(0,181,200,0.3)", borderRadius: 30, display: "inline-block", padding: "5px 16px", fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 16 }}>About Us</div>
            <h1 style={{ color: "#fff" }}>Healing with <span style={{ color: S.teal }}>Compassion</span> &amp; <span style={{ color: S.green }}>Excellence</span></h1>
            <p style={{ maxWidth: 560, marginBottom: 28, color: "rgba(255,255,255,0.8)" }}>
              L.T Way to Healthcare is a trusted Rehabilitation &amp; Orthopaedics centre dedicated to improving health, mobility, and quality of life for every patient we serve.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 32 }}>
              <a href="#" className="thm-btn oip-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", background: S.gradTeal, color: "#fff", boxShadow: "0 8px 24px rgba(0,181,200,0.4)" }}>
                <i className="fas fa-heartbeat" />
                Start Your Care Journey
              </a>
              <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "13px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", background: "rgba(255,255,255,0.12)", color: "#fff", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
                <i className="fas fa-phone" />
                Contact Us
              </a>
            </div>
            {/* Mini feature pills */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["Expert Doctors", "Modern Facilities", "Affordable Care", "24/7 Support"].map((pill, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "5px 14px", fontSize: 12, color: "rgba(255,255,255,0.85)", backdropFilter: "blur(4px)" }}>
                  <LineIconCheck size={12} stroke="rgba(255,255,255,0.95)" />
                  {pill}
                </span>
              ))}
            </div>
          </div>
          <div className="oip-hero-media">
            <div className="oip-hero-img" style={{ position: "relative" }}>
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80" alt="Healthcare specialist" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 20 }} loading="eager" decoding="async" onError={imgOnError} />
              {/* Floating card */}
              <div style={{ position: "absolute", bottom: 24, left: -24, background: "#fff", borderRadius: 14, padding: "16px 20px", boxShadow: "0 12px 40px rgba(0,0,0,0.18)", minWidth: 180 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: S.gradTeal, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <LineIconTrophy size={22} stroke="#fff" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: S.blue, fontSize: 20, lineHeight: 1 }}>16+</div>
                    <div style={{ color: S.gray, fontSize: 12 }}>Years Experience</div>
                  </div>
                </div>
              </div>
              {/* Top floating badge */}
              <div style={{ position: "absolute", top: 20, right: -16, background: S.gradTeal, borderRadius: 14, padding: "10px 16px", color: "#fff", fontSize: 12, fontWeight: 700, boxShadow: "0 8px 24px rgba(0,181,200,0.4)", display: "inline-flex", alignItems: "center", gap: 8 }}>
                {Icon.star}
                Trusted Healthcare
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </section>
);

/* ══════════════════════════════════════════
   SECTION 2 — With Experienced Doctors
══════════════════════════════════════════ */
const ExperienceSection = () => {
  const features = [
    { icon: Icon.eye, title: "Gentle, Personalised Care", desc: "We put patients first with treatments tailored to your unique health journey." },
    { icon: Icon.vision, title: "Vision Correction & Treatment", desc: "Advanced diagnostic tools and solutions for accurate, effective results." },
    { icon: Icon.laser, title: "Cutting-Edge Technology & Expert Care", desc: "State-of-the-art rehabilitation and monitoring equipment for optimal outcomes." },
    { icon: Icon.lens, title: "Compassionate Healthcare", desc: "Every member of our team is dedicated to your comfort and well-being." },
  ];

  return (
    <section style={{ padding: "90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          {/* Left — image with overlapping badge */}
          <div className="about-animate-in about-card-glow" style={{ position: "relative", animationDelay: "0.06s" }}>
            <div className="about-media-frame" style={{ aspectRatio: "4/3", boxShadow: "0 24px 64px rgba(5, 189, 236, 0.18)" }}>
              <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80" alt="Experienced doctors" loading="lazy" decoding="async" onError={imgOnError} />
            </div>
            {/* Experience badge */}
            <div style={{ position: "absolute", top: -24, left: -24, background: S.gradBlue, borderRadius: 20, padding: "24px 28px", color: "#fff", textAlign: "center", boxShadow: "0 16px 40px rgba(26,60,110,0.35)" }}>
              <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1, fontFamily: "Georgia, serif" }}>16+</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4, letterSpacing: 0.5 }}>Years<br />Experience</div>
            </div>
            {/* Doctor avatar strip */}
            <div style={{ position: "absolute", bottom: -20, right: 24, background: "#fff", borderRadius: 14, padding: "12px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex" }}>
                {["https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=80","https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80","https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=80"].map((src, i) => (
                  <img key={i} src={src} alt="Doctor" style={{ width: 34, height: 34, borderRadius: "50%", border: "2px solid #fff", marginLeft: i > 0 ? -10 : 0, objectFit: "cover" }} loading="lazy" onError={imgOnError} />
                ))}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>5000+ Patients</div>
                <div style={{ color: S.gray, fontSize: 11 }}>Successfully treated</div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="about-animate-in" style={{ animationDelay: "0.12s" }}>
            <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>TO FOCUS ON YOUR EYE HEALTH</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, lineHeight: 1.25, marginBottom: 18 }}>
              With Experienced Doctors <span style={{ color: S.teal }}>at your Services</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
              We provide comprehensive care services in an environment of comfort and long-term health benefits. Our specialists are passionate about improving every patient's quality of life through evidence-based treatment and compassionate care.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
              {features.map((f, i) => (
                <div key={i} className="about-card-glow about-animate-in" style={{ display: "flex", gap: 12, alignItems: "flex-start", background: S.gradCardBrand, borderRadius: 14, padding: "14px 14px", border: "1px solid rgba(5, 189, 236, 0.14)", animationDelay: `${0.1 + i * 0.05}s` }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(145deg, rgba(5,189,236,0.15), rgba(0,200,150,0.1))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {f.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: S.blue, fontSize: 13, marginBottom: 4 }}>{f.title}</div>
                    <div style={{ color: S.gray, fontSize: 12, lineHeight: 1.5 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <BookAppointmentLink />
              <div style={{ display: "flex", gap: 6 }}>
                {[Icon.star, Icon.star, Icon.star, Icon.star, Icon.star].map((s, i) => <span key={i}>{s}</span>)}
                <span style={{ color: S.gray, fontSize: 13, marginLeft: 6 }}>4.9 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 3 — Specialties (Numbered Accordion)
══════════════════════════════════════════ */
const ServicesSection = () => {
  const [open, setOpen] = useState(0);
  const services = [
    { num: "01", title: "Neuro Rehabilitation", desc: "Advanced neural rehabilitation programs for stroke, paralysis, brain injuries, and spinal cord conditions. Our certified neurologists and therapists design personalised recovery plans using the latest evidence-based approaches to restore function and independence." },
    { num: "02", title: "Orthopaedic & Joint Care", desc: "Comprehensive recovery pathways for fractures, joint replacements, sports injuries, and musculoskeletal disorders. From pre-operative preparation to post-surgical rehabilitation, our orthopedic specialists guide every step of your recovery journey." },
    { num: "03", title: "Physiotherapy & Rehabilitation", desc: "Expert physiotherapy services combining manual therapy, exercise prescription, and cutting-edge modalities. Our rehabilitation programs are tailored to each patient's goals — whether returning to sports, work, or independent living." },
    { num: "04", title: "Geriatric & Elder Care", desc: "Specialised care programs designed for the unique needs of older adults. We focus on fall prevention, mobility enhancement, dementia care support, and promoting independence through compassionate, evidence-based geriatric medicine." },
    { num: "05", title: "General Medicine & OPD", desc: "Holistic outpatient care for acute and chronic conditions. Our general medicine team provides thorough assessment, diagnosis, and management of a wide range of medical conditions with a focus on preventive health." },
  ];

  return (
    <section style={{ padding: "90px 0", background: S.gradSectionAlt }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "flex-start" }}>
          {/* Left */}
          <div className="about-animate-in" style={{ animationDelay: "0.05s" }}>
            <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>OUR SERVICES</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              See What We <span style={{ color: S.teal }}>Offer</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
              Our centre delivers a full spectrum of OPD &amp; IPD services, combining modern facilities with the highest medical expertise to support your complete recovery.
            </p>
            <BookAppointmentLink />

            {/* Facility image below */}
            <div className="about-media-frame about-card-glow about-animate-in" style={{ marginTop: 36, minHeight: 220, boxShadow: "0 16px 48px rgba(5, 189, 236, 0.14)", animationDelay: "0.15s" }}>
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80" alt="Our facility" style={{ minHeight: 220 }} loading="lazy" decoding="async" onError={imgOnError} />
            </div>
          </div>

          {/* Right — Numbered accordion */}
          <div className="about-animate-in about-card-glow" style={{ display: "flex", flexDirection: "column", gap: 0, background: S.gradCard, borderRadius: 18, padding: "8px 20px 0", border: "1px solid rgba(5, 189, 236, 0.14)", animationDelay: "0.1s" }}>
            {services.map((s, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ borderBottom: "1px solid #e8f0f6", overflow: "hidden" }}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    style={{ width: "100%", background: "none", border: "none", padding: "22px 0", cursor: "pointer", display: "flex", alignItems: "center", gap: 18, textAlign: "left" }}
                  >
                    <span style={{ fontSize: 36, fontWeight: 800, color: isOpen ? S.teal : "#d0e8f0", fontFamily: "Georgia, serif", lineHeight: 1, minWidth: 50, transition: "color 0.2s" }}>{s.num}</span>
                    <span style={{ flex: 1, fontWeight: 700, color: isOpen ? S.blue : S.blue, fontSize: 16 }}>{s.title}</span>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: isOpen ? S.gradTeal : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.2s" }}>
                      {isOpen ? Icon.minus : Icon.plus}
                    </div>
                  </button>
                  {isOpen && (
                    <div style={{ paddingBottom: 20, paddingLeft: 68 }}>
                      <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, margin: 0 }}>{s.desc}</p>
                      <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: S.teal, fontWeight: 700, fontSize: 13, marginTop: 12, textDecoration: "none" }}>
                        Learn more {Icon.arrow}
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 4 — The OSKY Project
══════════════════════════════════════════ */
const OSKYSection = () => {
  const values = [
    { icon: Icon.accessibility, title: "Accessibility", desc: "Making healthcare easily available to everyone regardless of location or financial status." },
    { icon: Icon.empathy, title: "Empathy", desc: "Committed to the well-being and health of every member with a compassionate approach." },
    { icon: Icon.integrity, title: "Integrity", desc: "Upholding transparency and ethical standards in everything we do." },
    { icon: Icon.community, title: "Community Focus", desc: "Focusing on health benefits of communities and addressing public health issues." },
    { icon: Icon.innovation, title: "Innovation", desc: "Continuously improving our services and technology to best serve the community." },
  ];
  return (
    <section id="osky-project" style={{ padding: "90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 14 }}>
          <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>THE OSKY PROJECT</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
            Making Healthcare <span style={{ color: S.teal }}>a Right</span>
          </h2>
          <p style={{ color: S.gray, maxWidth: 640, margin: "0 auto 50px", lineHeight: 1.8 }}>
            The Odhisha Swastha House (OSH) is a pioneering healthcare initiative designed to provide accessible, affordable, and comprehensive health coverage to the people of Odisha. At OSH, we believe quality healthcare is a right, not a privilege.
          </p>
        </div>
        <div className="about-osky-grid">
          {values.map((v, i) => (
            <div key={i} className="about-card-glow about-animate-in" style={{ background: S.gradCardBrand, borderRadius: 16, padding: "28px 16px", textAlign: "center", boxShadow: "0 8px 28px rgba(5, 189, 236, 0.1)", border: "1px solid rgba(5, 189, 236, 0.12)", animationDelay: `${0.05 + i * 0.06}s` }}>
              <IconCircle size={56} bg={`linear-gradient(135deg, ${S.tealLight}, #e8f4ff)`}>{v.icon}</IconCircle>
              <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{v.title}</h4>
              <p style={{ color: S.gray, fontSize: 12, lineHeight: 1.6 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 5 — Values & Mission (2-col)
══════════════════════════════════════════ */
const ValuesSection = () => {
  const ltValues = ["Compassion in every step of care", "Excellence in treatment & comprehensive", "Integrity & trust in all services", "Dedicated to full health recovery", "Patient-first approach", "Affordable & accessible healthcare"];
  const oskyValues = ["Integrity — Upholding ethical standards in every service", "Accessibility — Making healthcare easily accessible to all", "Accountability — Making services available everywhere", "Innovation — Continuously improving to provide the best care", "Community Focus — Driving positive health impact in communities"];
  return (
    <section style={{ padding: "90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>OUR UNIFIED PURPOSE</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue }}>Values &amp; <span style={{ color: S.teal }}>Mission</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 32 }}>
          {[
            { icon: "fas fa-hospital", heading: "L.T Way to Healthcare Core Values", values: ltValues },
            { icon: "fas fa-leaf", heading: "OSKY Project Core Values", values: oskyValues },
          ].map((block, bi) => (
            <div key={bi} className="about-card-glow about-animate-in" style={{ background: S.gradCardBrand, borderRadius: 16, padding: "32px 28px", border: "1px solid rgba(5, 189, 236, 0.14)", animationDelay: `${0.06 + bi * 0.08}s` }}>
              <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <i className={block.icon} style={{ color: S.teal }} />
                {block.heading}
              </h3>
              {block.values.map((v, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: S.gradTeal, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    {Icon.drivenWhite}
                  </div>
                  <span style={{ color: S.gray, fontSize: 14, lineHeight: 1.5 }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          {[
            { icon: "fas fa-bullseye", heading: "Our Mission & Vision", mission: "To provide affordable, honest, and patient-centred healthcare to all individuals through a professional team, innovative practices, and compassionate care in our facilities within the community.", vision: "To be a leading Rehabilitation & Healthcare Centre known for excellence in Neuro, Ortho, Geriatric care, while continuously improving community health through OSKY & L.T Way to Healthcare partnerships." },
            { icon: "fas fa-globe", heading: "OSKY Mission & Vision", mission: "To provide accessible, affordable, quality healthcare to underserved communities through our network of Odhisha Swastha Houses, ensuring no one is left without essential care.", vision: "A healthy Odisha where healthcare is a right, not a privilege — a network of centres staffed by compassionate professionals providing comprehensive, accessible care for all." },
          ].map((block, bi) => (
            <div key={bi} className="about-card-glow about-animate-in" style={{ background: S.gradCardSoft, borderRadius: 16, padding: "32px 28px", border: "1px solid rgba(5, 189, 236, 0.14)", animationDelay: `${0.14 + bi * 0.08}s` }}>
              <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <i className={block.icon} style={{ color: S.teal }} />
                {block.heading}
              </h3>
              <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8, marginBottom: 14 }}><strong style={{ color: S.blue }}>Mission: </strong>{block.mission}</p>
              <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.8 }}><strong style={{ color: S.blue }}>Vision: </strong>{block.vision}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 6 — Comprehensive Care by Professionals
══════════════════════════════════════════ */
const ComprehensiveSection = () => {
  const stats = [
    { label: "Dedicated Team", value: 86 },
    { label: "Expert Doctors", value: 70 },
    { label: "Patient Recovery Rate", value: 94 },
    { label: "Community Reach", value: 78 },
  ];
  return (
    <section style={{ padding: "90px 0", background: S.gradSectionAlt }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          {/* Left */}
          <div className="about-animate-in" style={{ animationDelay: "0.06s" }}>
            <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>BETTER MIND, BETTER LIFE</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, lineHeight: 1.25, marginBottom: 18 }}>
              Comprehensive Care by <span style={{ color: S.teal }}>Professionals</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
              From appointments to aftercare, we have comprehensive knowledge and information on every aspect of rehabilitation and recovery. Our team delivers evidence-based treatment supported by years of clinical excellence.
            </p>

            {/* Service highlights */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 32 }}>
              {[
                { icon: Icon.pediatric, label: "Paediatric Physiotherapy", desc: "Our team of doctors are highly qualified paediatric specialists." },
                { icon: Icon.emergency, label: "Emergency Help", desc: "Our team of doctors are highly qualified in emergency response." },
              ].map((item, i) => (
                <div key={i} className="about-card-glow" style={{ background: S.gradCardBrand, borderRadius: 14, padding: "20px 18px", border: "1px solid rgba(5, 189, 236, 0.12)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(145deg, rgba(5,189,236,0.12), rgba(0,200,150,0.1))", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    {item.icon}
                  </div>
                  <div style={{ fontWeight: 700, color: S.blue, fontSize: 14, marginBottom: 6 }}>{item.label}</div>
                  <div style={{ color: S.gray, fontSize: 12, lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>

            {/* Progress bars */}
            {stats.map((s, i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ color: S.blue, fontWeight: 600, fontSize: 14 }}>{s.label}</span>
                  <span style={{ color: S.teal, fontWeight: 700, fontSize: 14 }}>{s.value}%</span>
                </div>
                <div style={{ height: 8, background: "#e8f0f6", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${s.value}%`, background: S.gradTeal, borderRadius: 8, transition: "width 1s ease" }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8 }}>
              <BookAppointmentLink />
            </div>
          </div>

          {/* Right — image */}
          <div className="about-animate-in about-card-glow" style={{ position: "relative", animationDelay: "0.1s" }}>
            <div className="about-media-frame" style={{ aspectRatio: "4/3", boxShadow: "0 24px 64px rgba(5, 189, 236, 0.18)" }}>
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80" alt="Comprehensive care" loading="lazy" decoding="async" onError={imgOnError} />
            </div>
            {/* Floating stat card */}
            <div style={{ position: "absolute", bottom: -20, left: -20, background: S.gradBlue, borderRadius: 16, padding: "18px 24px", color: "#fff", boxShadow: "0 16px 40px rgba(26,60,110,0.3)" }}>
              <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "Georgia, serif" }}>94%</div>
              <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>Recovery Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 7 — Expert Team
══════════════════════════════════════════ */
const TeamSection = () => {
  const team = [
    { name: "Dr. Sabrina Eve", role: "Ophthalmologist", img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=200&q=80" },
    { name: "Dr. Zubair Hasan", role: "Neurologist", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80" },
    { name: "Dr. Nusrat Jenny", role: "Physiotherapist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80" },
    { name: "Dr. Ram Patel", role: "Orthopedic Surgeon", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&q=80" },
    { name: "Ankit Singh", role: "Geriatric Specialist", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&q=80" },
    { name: "Maria Garcia", role: "Head Nurse", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80" },
  ];
  return (
    <section style={{ padding: "90px 0", background: S.gradDark, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>OUR TEAM MEMBER</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: "#fff", marginBottom: 14 }}>
            Our Expert <span style={{ color: S.teal }}>Care Team</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
            A passionate group of healthcare professionals, technologists, and innovators committed to your recovery.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {team.slice(0, 3).map((member, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(10px)", borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 48px rgba(0,181,200,0.25)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ height: 220, overflow: "hidden", position: "relative" }}>
                <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" onError={imgOnError} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,45,90,0.7) 0%, transparent 60%)" }} />
              </div>
              <div style={{ padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: 1, textTransform: "uppercase", marginBottom: 2, color: S.teal }}>Specialist</div>
                  <div style={{ fontWeight: 700, color: "#fff", fontSize: 16 }}>{member.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 2 }}>{member.role}</div>
                </div>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: S.gradTeal, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {Icon.arrow}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Row 2 — centred 3 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 24 }}>
          {team.slice(3, 6).map((member, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(10px)", borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", transition: "transform 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ height: 200, overflow: "hidden" }}>
                <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" onError={imgOnError} />
              </div>
              <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700, color: "#fff", fontSize: 15 }}>{member.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 2 }}>{member.role}</div>
                </div>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: S.gradTeal, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {Icon.arrow}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 8 — We're Here to Help (Services + Hours)
══════════════════════════════════════════ */
const HelpSection = () => {
  const services = [
    { icon: Icon.laser, label: "Laser Eye Correction", desc: "We provide comprehensive laser services through a focus on accuracy, comfort & long-term health." },
    { icon: Icon.vision, label: "Vision Testing", desc: "We ensure your vision is checked and tested every time and always impacts the quality." },
    { icon: Icon.lens, label: "Contact Lenses", desc: "We provide a wide range of contact lenses that suit your lifestyle." },
  ];
  const hours = [
    { day: "Monday", time: "09:00 am – 05:30 pm" },
    { day: "Tuesday to Friday", time: "09:30 am – 05:30 pm" },
    { day: "Saturday", time: "10:00 am – 04:00 pm" },
    { day: "Sunday", time: "Closed" },
  ];
  return (
    <section style={{ padding: "90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "flex-start" }}>
          {/* Left */}
          <div>
            <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>EYE CARE CENTRE FINDER</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, lineHeight: 1.25, marginBottom: 18 }}>
              We here to help your <span style={{ color: S.teal }}>See Better</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 36, fontSize: 15 }}>
              We provide comprehensive care with a focus on accuracy, comfort, &amp; long-term health results that include access to associated treatments and experience you can be committed to having us assist you.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
              {services.map((s, i) => (
                <div key={i} className="about-card-glow about-animate-in" style={{ background: S.gradCardBrand, borderRadius: 14, padding: "22px 16px", textAlign: "center", boxShadow: "0 8px 24px rgba(5, 189, 236, 0.1)", border: "1px solid rgba(5, 189, 236, 0.1)", animationDelay: `${0.06 + i * 0.06}s` }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(145deg, rgba(5,189,236,0.12), #e8f4ff)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                    {s.icon}
                  </div>
                  <div style={{ fontWeight: 700, color: S.blue, fontSize: 13, marginBottom: 8 }}>{s.label}</div>
                  <div style={{ color: S.gray, fontSize: 12, lineHeight: 1.5 }}>{s.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <BookAppointmentLink />
            </div>
          </div>

          {/* Right — Opening Hours */}
          <div className="about-animate-in about-card-glow" style={{ animationDelay: "0.1s" }}>
            <div style={{ background: S.gradCard, borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 48px rgba(5, 189, 236, 0.12)", border: "1px solid rgba(5, 189, 236, 0.12)" }}>
              <div style={{ background: S.gradTeal, padding: "28px 32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                  {Icon.clock}
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 18, margin: 0 }}>Opening Hours</h3>
                </div>
                <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, margin: 0 }}>We're available most of the week</p>
              </div>
              <div style={{ padding: "28px 32px" }}>
                {hours.map((h, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < hours.length - 1 ? "1px solid #f0f4f8" : "none" }}>
                    <span style={{ color: S.blue, fontWeight: 600, fontSize: 14 }}>{h.day}</span>
                    <span style={{ color: h.time === "Closed" ? "#e74c3c" : S.teal, fontWeight: 700, fontSize: 14, background: h.time === "Closed" ? "#fdf0ef" : S.tealLight, padding: "4px 14px", borderRadius: 20 }}>{h.time}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: "0 32px 28px" }}>
                <div style={{ background: S.gradBlue, borderRadius: 14, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {Icon.phone}
                  </div>
                  <div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12 }}>Emergency Line</div>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>+91 1234 567 890</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 9 — Facilities
══════════════════════════════════════════ */
const FacilitiesSection = () => (
  <section style={{ padding: "90px 0", background: S.gradSection }}>
    <div className="container">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <div className="about-animate-in" style={{ animationDelay: "0.05s" }}>
          <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>OUR FACILITIES</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, lineHeight: 1.25, marginBottom: 16 }}>
            Modern Spaces for a <span style={{ color: S.teal }}>Faster Recovery</span>
          </h2>
          <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
            Our centre features modern rehabilitation spaces thoughtfully designed to provide the perfect combination of comfort and clinical efficiency. Every environment is structured to promote quick recovery, continuity, and overall well-being.
          </p>
          {[
            { icon: Icon.facility, label: "Advanced Equipment", desc: "State-of-the-art rehabilitation and monitoring equipment for optimal care outcomes." },
            { icon: Icon.facility, label: "Comfortable Environment", desc: "Clean, welcoming spaces designed for patients and their families to feel at ease." },
            { icon: Icon.facility, label: "In-house Pharmacy", desc: "Fully stocked pharmacy for immediate access to medicines and medical supplies." },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 20, alignItems: "flex-start" }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: "linear-gradient(135deg, #e6f9fb, #e8f4ff)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {item.icon}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 15, marginBottom: 4 }}>{item.label}</div>
                <div style={{ color: S.gray, fontSize: 13 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="about-media-frame about-card-glow about-animate-in" style={{ aspectRatio: "4/3", boxShadow: "0 20px 56px rgba(5, 189, 236, 0.16)", animationDelay: "0.12s" }}>
          <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80" alt="Our facility" loading="lazy" decoding="async" onError={imgOnError} />
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════
   SECTION 10 — Blog
══════════════════════════════════════════ */
const BlogSection = () => {
  const posts = [
    { cat: "Children's Eye Care", title: "Children's Eye Care: What Parents Should Know", author: "Dr. Jane Doe", date: "March 15, 2025", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80", read: "5 min read" },
    { cat: "Paediatric Eye Health", title: "Young & Guide to Pediatric Eye Health", author: "Dr. Smith", date: "April 2, 2025", img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=80", read: "4 min read" },
    { cat: "Rehabilitation", title: "Neuro Rehabilitation: Road to Recovery", author: "Dr. Patel", date: "May 8, 2025", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80", read: "6 min read" },
  ];
  return (
    <section style={{ padding: "90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 50 }}>
          <div>
            <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>FROM THE BLOG</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, margin: 0 }}>
              Latest News &amp; Update <span style={{ color: S.teal }}>From the Blog</span>
            </h2>
          </div>
          <a href="/blog" className="thm-btn">
            <span className="fas fa-arrow-right" />
            View All Blogs
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {posts.map((post, i) => (
            <div key={i} className="about-card-glow about-animate-in" style={{ background: S.gradCardBrand, borderRadius: 18, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s", border: "1px solid rgba(5, 189, 236, 0.1)", animationDelay: `${0.08 + i * 0.07}s` }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(5, 189, 236, 0.15)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}>
              <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                <img src={post.img} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" decoding="async" onError={imgOnError} />
                <div style={{ position: "absolute", top: 16, left: 16, background: S.gradTeal, color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>{post.cat}</div>
              </div>
              <div style={{ padding: "22px 22px 24px" }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 12, fontSize: 12, color: S.gray, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <LineIconPen size={14} stroke={S.teal} />
                    {post.author}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <LineIconCalendar size={14} stroke={S.teal} />
                    {post.date}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <LineIconClockLine size={14} stroke={S.teal} />
                    {post.read}
                  </span>
                </div>
                <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 16, lineHeight: 1.4, marginBottom: 16 }}>{post.title}</h4>
                <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: S.teal, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
                  Read More {Icon.arrow}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════
   SECTION 11 — Leadership
══════════════════════════════════════════ */
const LeadershipSection = () => (
  <section style={{ padding: "90px 0", background: S.gradSectionAlt }}>
    <div className="container">
      <div className="about-animate-in about-card-glow" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", background: S.gradCard, borderRadius: 20, padding: "48px 40px", boxShadow: "0 12px 40px rgba(5, 189, 236, 0.12)", border: "1px solid rgba(5, 189, 236, 0.12)", animationDelay: "0.06s" }}>
        <div className="about-media-frame" style={{ aspectRatio: "4/3" }}>
          <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&q=80" alt="Medical team" loading="lazy" decoding="async" onError={imgOnError} />
        </div>
        <div>
          <div style={{ color: S.teal, fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>OUR LEADERSHIP</div>
          <h3 style={{ fontSize: 26, fontWeight: 700, color: S.blue, marginBottom: 16 }}>Our Visionary Leadership</h3>
          <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28, fontSize: 15 }}>
            L.T Way to Healthcare is driven by a team of dedicated professionals who are passionate about providing comprehensive care. Our expert doctors and medical practitioners work together to ensure every patient receives the highest standard of care with compassion and dignity.
          </p>
          {[
            { label: "Driven by Expertise", desc: "Specialists across multiple care disciplines working collaboratively." },
            { label: "Rooted in Compassion", desc: "Every patient is treated with dignity, empathy, and personalised attention." },
            { label: "Innovation at Heart", desc: "Continuously adopting the latest evidence-based practices and technology." },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: S.gradTeal, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {Icon.drivenWhite}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 15, marginBottom: 3 }}>{item.label}</div>
                <div style={{ color: S.gray, fontSize: 14 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════
   SECTION 12 — CTA
══════════════════════════════════════════ */
const CTASection = () => (
  <section style={{ padding: "90px 0", background: S.gradHero, textAlign: "center", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.3) 0%, transparent 70%)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -80, left: -60, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,200,150,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div style={{ display: "inline-block", background: "rgba(0,181,200,0.2)", border: "1px solid rgba(0,181,200,0.4)", borderRadius: 30, padding: "5px 18px", fontSize: 12, fontWeight: 700, letterSpacing: 1.5, color: S.teal, textTransform: "uppercase", marginBottom: 20 }}>
        GET STARTED TODAY
      </div>
      <h2 style={{ fontSize: "clamp(24px,3.5vw,42px)", fontWeight: 700, color: "#fff", marginBottom: 16, lineHeight: 1.2 }}>
        Ready to Begin Your{" "}
        <span style={{ color: S.teal }}>Journey to Wellness?</span>
      </h2>
      <p style={{ color: "rgba(255,255,255,0.75)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8, fontSize: 16 }}>
        Whether you are a patient, partner, or future team member, we are here to support your next step towards health and recovery.
      </p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
        <BookAppointmentLink />
        <a href="#osky-project" className="about-btn-ghost">
          Learn About OSKY
        </a>
      </div>
    </div>
  </section>
);

/* ══════════════════════════════════════════
   ROOT EXPORT
══════════════════════════════════════════ */
export const About = () => {
  return (
    <>
      <style>{subpagesHomeAlignCss}</style>
      <style>{aboutPageExtraCss}</style>
      <CustomCursor />
      <FloatingSupport />
      <div className="page-wrapper">
        <SiteHeader />
        <div className="hh-page lt-home-type about-lt-page">
          <HeroSection />
          <TickerSection />
          <StatsRibbon />
          <ExperienceSection />
          <ServicesSection />
          <OSKYSection />
          <ValuesSection />
          <ComprehensiveSection />
          <TeamSection />
          <HelpSection />
          <FacilitiesSection />
          <BlogSection />
          <LeadershipSection />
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