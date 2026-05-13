// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomePatientCareAttendant = () => {
//   return (
//     <>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home Patient Care Attendant</h1>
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
//   daily: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" fill={S.teal} />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".7" />
//     </svg>
//   ),
//   postOp: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="5" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M10 12l2 2 3-3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   medication: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="8" y="3" width="8" height="5" rx="2" fill={S.teal} />
//       <rect x="5" y="8" width="14" height="13" rx="2" fill={S.teal} opacity=".7" />
//       <path d="M9 13h6M12 11v4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   mobility: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="4" r="2" fill={S.teal} />
//       <path d="M8 22l2-6 2 3 3-8 2 5" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M10 10l2-4 3 2" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   comfort: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9z" fill={S.teal} opacity=".7" />
//       <path d="M9 21V12h6v9" fill={S.teal} />
//     </svg>
//   ),
//   personalized: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" fill={S.teal} />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".5" />
//       <path d="M17 13l2 2 3-3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   peace: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} />
//       <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   phone: (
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
//   carePlan: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2" />
//       <path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   consistent: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" />
//       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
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
//           <div className="oip-hero-kicker">Patient Care</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Personalized <span>Patient Care,</span>
//             <br />
//             In Your Home
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             Our compassionate and certified patient care attendants provide dedicated support to help your loved one recover and live comfortably at home.
//           </p>
//           <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//             <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
//               Book a Consultation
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
//               alt="Home patient care"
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
//    SECTION 2 — Compassionate Care + Services 2×2
// ═══════════════════════════════════════════ */
// const ServicesSection = () => {
//   const services = [
//     { icon: Icon.daily, title: "Daily Living Assistance", desc: "Help with personal hygiene, dressing, bathing, and other essential daily routines." },
//     { icon: Icon.postOp, title: "Post-Operative Support", desc: "Gentle assistance and monitoring to facilitate a smooth and safe recovery after surgery." },
//     { icon: Icon.medication, title: "Medication Management", desc: "Ensuring medications are taken on time and as prescribed, with careful adherence to schedules." },
//     { icon: Icon.mobility, title: "Mobility & Fall Prevention", desc: "Guiding patients with safe transitions to prevent falls and maintain a patient's independence." },
//   ];

//   const features = [
//     { label: "Trained & Skilled Attendants", desc: "Our team is highly trained in patient support and care techniques." },
//     { label: "Personalized Care Plans", desc: "We create a customized care plan that fits the patient's specific needs and recovery goals." },
//     { label: "Supportive Home Environment", desc: "Care is provided in the comfort of home, which can significantly improve a patient's well-being." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Compassionate Care for a Better Recovery
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               Our patient care attendants provide dedicated support to assist with daily living, ensuring your loved one is safe, comfortable, and well-cared for as they recover at home.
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
//    SECTION 3 — Advantages of At-Home Care
// ═══════════════════════════════════════════ */
// const AdvantagesSection = () => {
//   const advantages = [
//     {
//       icon: Icon.comfort,
//       title: "Holistic Comfort & Healing",
//       desc: "Patients recover in a familiar environment, surrounded by their belongings and family, which promotes faster physical and emotional healing.",
//     },
//     {
//       icon: Icon.personalized,
//       title: "Dedicated, Personalized Attention",
//       desc: "Our attendants provide focused, one-on-one care, ensuring every aspect of the patient's recovery plan is followed with precision and compassion.",
//     },
//     {
//       icon: Icon.peace,
//       title: "Peace of Mind for Families",
//       desc: "At-home care lessens the burden on family members, giving them peace of mind that their loved one is safe and receiving professional, reliable support.",
//     },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The Advantages of At-Home Patient Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             At-home care provides a superior healing environment, offering comfort, safety, and personalized support that a hospital often cannot.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//           {advantages.map((a, i) => (
//             <div
//               key={i}
//               style={{ background: "#fff", borderRadius: 14, padding: "36px 28px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
//               onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,181,200,0.18)`; }}
//               onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
//             >
//               <IconCircle size={60}>{a.icon}</IconCircle>
//               <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{a.title}</h3>
//               <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{a.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 4 — Your Path to Professional Care (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.phone, title: "Initial Consultation", desc: "A friendly call to understand the patient's needs and discuss how we can help." },
//     { icon: Icon.assessment, title: "In-Home Assessment", desc: "Our team visits for a detailed assessment of the patient's condition and living environment." },
//     { icon: Icon.carePlan, title: "Personalized Care Plan", desc: "We create a customized care plan that fits the patient's specific needs, routines, and preferences." },
//     { icon: Icon.consistent, title: "Consistent, Compassionate Care", desc: "A dedicated attendant begins providing professional and supportive care with regular check-ins to ensure satisfaction." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Your Path to Professional Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We've designed a simple and compassionate process to connect your loved one with a qualified care attendant.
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
//    SECTION 5 — Testimonials (Families' Stories)
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     { initials: "L.D.", name: "L. Das", role: "Patient's Spouse, Cuttack", text: "The patient care attendant for my husband has been a game-changer. They provide dedicated, compassionate care that has improved his quality of life and given our family peace of mind." },
//     { initials: "P.P.", name: "P. Panda", role: "Family Member, Puri", text: "The professional support we received for my grandmother's care was exceptional. Her attendant was trained, highly skilled, and made her feel safe and cared for." },
//     { initials: "S.M.", name: "S. Mishra", role: "Patient, Bhubaneswar", text: "Recovering at home with a skilled attendant made all the difference. I felt comfortable and well-supported throughout my entire recovery journey." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Families' Stories of Care and Recovery
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from those who have experienced the difference our patient care attendants make.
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
//    SECTION 6 — FAQ (Your Questions, Answered)
// ═══════════════════════════════════════════ */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);

//   const faqs = [
//     { q: "What services does a patient care attendant provide?", a: "Our patient care attendants assist with daily living activities such as bathing, dressing, and grooming, as well as post-operative support, medication reminders, mobility assistance, wound care monitoring, and companionship to promote overall well-being." },
//     { q: "Are your care attendants certified and reliable?", a: "Yes, all our care attendants are thoroughly vetted, trained, and certified. They undergo background checks and receive ongoing training in patient care, first aid, and safety protocols to ensure the highest standard of care." },
//     { q: "Can you provide care 24/7?", a: "Absolutely. We offer flexible care arrangements including part-time, full-time, and round-the-clock 24/7 care depending on your loved one's needs. Our team will work with you to find the most suitable schedule." },
//     { q: "How do you create a personalized care plan?", a: "We begin with a thorough in-home assessment conducted by our care specialists. We take into account the patient's medical history, recovery goals, daily routines, and personal preferences to craft a truly personalized care plan." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Your Questions, Answered
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our services.
//           </p>
//         </div>

//         <div style={{ maxWidth: 720, margin: "0 auto" }}>
//           {faqs.map((f, i) => (
//             <div key={i} style={{ borderBottom: "1px solid #e8eef3" }}>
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
//         Ready for{" "}
//         <span style={{ color: S.teal }}>Dedicated Home Care?</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Contact us to arrange a patient care attendant who fits your schedule and your loved one&apos;s needs — from daily assistance to round-the-clock support.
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
//         Request a Consultation
//       </a>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const HomePatientCareAttendant = () => {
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
//         <AdvantagesSection />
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
  tealGrad: "linear-gradient(135deg, #00b5c8 0%, #0097aa 100%)",
  blue: "#1a3c6e",
  blueDark: "#122c52",
  blueLight: "#e8eef7",
  gray: "#666",
  lightGray: "#f4f8fb",
  white: "#ffffff",
};

/* ── Intersection Observer Hook ── */
const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

/* ── Global animation styles ── */
const animStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

  *, *::before, *::after { box-sizing: border-box; }

  .fade-up {
    opacity: 0; transform: translateY(48px);
    transition: opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1);
  }
  .fade-up.visible { opacity: 1; transform: translateY(0); }

  .slide-left {
    opacity: 0; transform: translateX(-72px);
    transition: opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1);
  }
  .slide-left.visible { opacity: 1; transform: translateX(0); }

  .slide-right {
    opacity: 0; transform: translateX(72px);
    transition: opacity 0.8s cubic-bezier(.22,1,.36,1), transform 0.8s cubic-bezier(.22,1,.36,1);
  }
  .slide-right.visible { opacity: 1; transform: translateX(0); }

  .scale-in {
    opacity: 0; transform: scale(0.88);
    transition: opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1);
  }
  .scale-in.visible { opacity: 1; transform: scale(1); }

  .delay-1 { transition-delay: 0.1s; }
  .delay-2 { transition-delay: 0.2s; }
  .delay-3 { transition-delay: 0.3s; }
  .delay-4 { transition-delay: 0.4s; }
  .delay-5 { transition-delay: 0.5s; }

  .hpca-card-hover {
    transition: transform 0.28s cubic-bezier(.22,1,.36,1), box-shadow 0.28s ease;
  }
  .hpca-card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 48px rgba(0,181,200,0.22) !important;
  }

  .hpca-img-circle {
    border-radius: 50%;
    overflow: hidden;
    position: relative;
  }
  .hpca-img-square {
    border-radius: 20px;
    overflow: hidden;
    position: relative;
  }

  .hpca-btn-primary {
    background: linear-gradient(135deg, #00b5c8 0%, #0097aa 100%);
    color: #fff;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    text-decoration: none;
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }
  .hpca-btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0,181,200,0.38);
  }

  .hpca-btn-outline {
    background: transparent;
    border: 2px solid #00b5c8;
    color: #00b5c8;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.22s ease, color 0.22s ease, transform 0.22s ease;
  }
  .hpca-btn-outline:hover {
    background: #00b5c8;
    color: #fff;
    transform: translateY(-3px);
  }

  .hpca-pulse {
    animation: hpcaPulse 2.4s ease-in-out infinite;
  }
  @keyframes hpcaPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(0,181,200,0.35); }
    50% { box-shadow: 0 0 0 14px rgba(0,181,200,0); }
  }

  .hpca-float {
    animation: hpcaFloat 4s ease-in-out infinite;
  }
  @keyframes hpcaFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-12px); }
  }

  .hpca-spin-slow {
    animation: hpcaSpin 18s linear infinite;
  }
  @keyframes hpcaSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .hpca-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(0,181,200,0.12); color: #00b5c8;
    padding: 5px 14px; border-radius: 50px;
    font-size: 13px; font-weight: 600; letter-spacing: 0.04em;
    border: 1px solid rgba(0,181,200,0.25);
  }

  .hpca-gradient-text {
    background: linear-gradient(135deg, #00b5c8 0%, #0097aa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hpca-icon-box {
    width: 56px; height: 56px; border-radius: 14px;
    background: linear-gradient(135deg, #e6f9fb 0%, #cdf5f9 100%);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background 0.22s ease, transform 0.22s ease;
  }
  .hpca-card-hover:hover .hpca-icon-box {
    background: linear-gradient(135deg, #00b5c8 0%, #0097aa 100%);
    transform: scale(1.1) rotate(-5deg);
  }
  .hpca-card-hover:hover .hpca-icon-box i {
    color: #fff !important;
  }

  .hpca-step-connector {
    position: absolute;
    top: 38px;
    left: calc(50% + 36px);
    width: calc(100% - 72px);
    height: 2px;
    background: linear-gradient(to right, #00b5c8, #0097aa);
    opacity: 0.2;
  }

  .hpca-progress-ring {
    position: absolute; inset: -6px;
    border-radius: 50%;
    border: 3px solid transparent;
    border-top-color: #00b5c8;
    animation: hpcaSpin 3s linear infinite;
  }

  .hpca-section-divider {
    width: 64px; height: 4px;
    background: linear-gradient(135deg, #00b5c8, #0097aa);
    border-radius: 4px;
    margin: 14px auto 0;
  }

  @media (max-width: 900px) {
    .hpca-2col { grid-template-columns: 1fr !important; }
    .hpca-3col { grid-template-columns: 1fr 1fr !important; }
    .hpca-4col { grid-template-columns: 1fr 1fr !important; }
    .hpca-hero-inner { flex-direction: column !important; text-align: center; }
    .hpca-img-wrap { margin: 0 auto; }
    .hpca-step-connector { display: none; }
  }
  @media (max-width: 600px) {
    .hpca-3col { grid-template-columns: 1fr !important; }
    .hpca-4col { grid-template-columns: 1fr !important; }
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .hpca-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .hpca-img-animate.delay-1 { animation-delay: 0.2s; }
  .hpca-img-animate.delay-2 { animation-delay: 0.4s; }
  .hpca-img-animate.delay-3 { animation-delay: 0.6s; }
  .hpca-img-animate.delay-4 { animation-delay: 0.8s; }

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
  img[class*="hpca-img"],
  img[data-hpca-animated] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  img[class*="hpca-img"]:hover,
  img[data-hpca-animated]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(0, 181, 200, 0.3));
  }

  /* Image container glow effects */
  .hpca-img-glow {
    position: relative;
    overflow: hidden;
  }

  .hpca-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(0, 181, 200, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }
`;

/* ══════════════════════════════════════════════
   SECTION 1 — HERO
══════════════════════════════════════════════ */
const HeroSection = () => {
  const [ref, inView] = useInView(0.1);
  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #f0fbfd 0%, #e6f9fb 40%, #eaf4f9 100%)",
        padding: "100px 0 80px",
      }}
    >
      {/* BG decorative blobs */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -60, left: -60, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(26,60,110,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="container">
        <div className="hpca-hero-inner" style={{ display: "flex", alignItems: "center", gap: 60 }}>
          {/* LEFT — Text */}
          <div className={`slide-left ${inView ? "visible" : ""}`} style={{ flex: "1 1 50%" }}>
            <div className="hpca-badge" style={{ marginBottom: 20 }}>
              <i className="fas fa-hand-holding-heart" style={{ fontSize: 13 }} />
              Patient Care
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px,4vw,52px)", fontWeight: 800, color: S.blue, lineHeight: 1.2, marginBottom: 20 }}>
              Personalized{" "}
              <span className="hpca-gradient-text">Patient Care,</span>
              <br />
              In Your Home
            </h1>
            <p style={{ color: S.gray, lineHeight: 1.85, fontSize: 16, maxWidth: 520, marginBottom: 36 }}>
              Our compassionate and certified patient care attendants provide dedicated support to help your loved one recover and live comfortably at home.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#" className="hpca-btn-primary" style={{ padding: "14px 32px", borderRadius: 12, fontSize: 15 }}>
                <i className="fas fa-calendar-check" /> Book a Consultation
              </a>
              <a href="#" className="hpca-btn-outline" style={{ padding: "14px 32px", borderRadius: 12, fontSize: 15 }}>
                <i className="fas fa-play-circle" /> Learn More
              </a>
            </div>
            {/* Trust badges */}
            <div style={{ display: "flex", gap: 28, marginTop: 40, flexWrap: "wrap" }}>
              {[["fas fa-shield-halved", "Certified Attendants"], ["fas fa-clock", "24/7 Available"], ["fas fa-star", "Top-Rated Care"]].map(([icon, label], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <i className={icon} style={{ color: S.teal, fontSize: 16 }} />
                  <span style={{ color: S.blue, fontWeight: 600, fontSize: 13 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image (circle + square decorative) */}
          <div className={`slide-right ${inView ? "visible" : ""} hpca-img-wrap`} style={{ flex: "1 1 45%", position: "relative", display: "flex", justifyContent: "center" }}>
            {/* Spinning ring */}
            <div style={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", border: "2px dashed rgba(0,181,200,0.25)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} className="hpca-spin-slow" />
            {/* Main circle image */}
            <div className="hpca-img-circle hpca-pulse" style={{ width: 320, height: 320, border: `6px solid ${S.teal}`, zIndex: 2, position: "relative" }}>
              <img
                src="/assets/images/home patient care attendant/home patient care attendant6.jpeg"
                alt="Home patient care"
                className="hpca-img-animate"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => { e.target.style.background = S.tealLight; e.target.style.display = "none"; }}
              />
            </div>
            {/* Floating badge — top right */}
            <div style={{ position: "absolute", top: 10, right: 0, background: "#fff", borderRadius: 14, padding: "12px 16px", boxShadow: "0 8px 28px rgba(0,0,0,0.1)", zIndex: 3, display: "flex", alignItems: "center", gap: 10 }}>
              <i className="fas fa-heart-pulse" style={{ color: S.teal, fontSize: 20 }} />
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Expert Attendants</div>
                <div style={{ color: S.gray, fontSize: 11 }}>Fully certified & trained</div>
              </div>
            </div>
            {/* Floating badge — bottom left */}
            <div style={{ position: "absolute", bottom: 20, left: 0, background: S.tealDark, borderRadius: 14, padding: "10px 16px", boxShadow: "0 8px 28px rgba(0,181,200,0.3)", zIndex: 3, display: "flex", alignItems: "center", gap: 10 }}>
              <i className="fas fa-house-medical" style={{ color: "#fff", fontSize: 18 }} />
              <div>
                <div style={{ fontWeight: 700, color: "#fff", fontSize: 12 }}>Home-Based Care</div>
                <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 11 }}>Safe &amp; comfortable</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 2 — Compassionate Care (Image LEFT, Text RIGHT)
══════════════════════════════════════════════ */
const ServicesSection = () => {
  const [ref, inView] = useInView();

  const services = [
    { icon: "fas fa-user-nurse", title: "Daily Living Assistance", desc: "Help with personal hygiene, dressing, bathing, and other essential daily routines.", grad: "linear-gradient(135deg,#e6f9fb,#ccf3f8)" },
    { icon: "fas fa-stethoscope", title: "Post-Operative Support", desc: "Gentle assistance and monitoring to facilitate a smooth and safe recovery after surgery.", grad: "linear-gradient(135deg,#e8f0fa,#d0e2f8)" },
    { icon: "fas fa-pills", title: "Medication Management", desc: "Ensuring medications are taken on time and as prescribed, with careful adherence to schedules.", grad: "linear-gradient(135deg,#e6f9fb,#ccf3f8)" },
    { icon: "fas fa-person-walking", title: "Mobility & Fall Prevention", desc: "Guiding patients with safe transitions to prevent falls and maintain independence.", grad: "linear-gradient(135deg,#e8f0fa,#d0e2f8)" },
  ];

  const features = [
    { icon: "fas fa-award", label: "Trained & Skilled Attendants", desc: "Our team is highly trained in patient support and care techniques." },
    { icon: "fas fa-clipboard-list", label: "Personalized Care Plans", desc: "We create a customized care plan that fits the patient's specific needs and recovery goals." },
    { icon: "fas fa-house-chimney-medical", label: "Supportive Home Environment", desc: "Care is provided in the comfort of home, which can significantly improve a patient's well-being." },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "#fff", overflow: "hidden" }}>
      <div className="container">
        <div className="hpca-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center" }}>

          {/* LEFT — Image (square with decorative circle) */}
          <div className={`slide-left ${inView ? "visible" : ""}`} style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -20, left: -20, width: 220, height: 220, borderRadius: "50%", background: "linear-gradient(135deg, rgba(0,181,200,0.1), rgba(0,181,200,0.05))", zIndex: 0 }} />
            <div className="hpca-img-square" style={{ width: "100%", aspectRatio: "4/3.2", zIndex: 2, position: "relative", boxShadow: "0 24px 64px rgba(0,181,200,0.18)" }}>
              <img
                src="/assets/images/home patient care attendant/home patient care attendant2.jpeg"
                alt="Daily patient care at home"
                className="hpca-img-animate"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => { e.target.style.background = S.tealLight; }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,60,110,0.35) 0%, transparent 60%)" }} />
            </div>
            {/* Small circle overlay image */}
            <div className="hpca-img-circle" style={{ position: "absolute", bottom: -24, right: -24, width: 120, height: 120, border: `4px solid #fff`, boxShadow: "0 8px 28px rgba(0,0,0,0.15)", zIndex: 3 }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant1.jpeg" alt="Care detail" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
            {/* Stat badge */}
            <div style={{ position: "absolute", top: 20, right: -16, background: "#fff", borderRadius: 14, padding: "14px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", zIndex: 3, textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: S.teal, lineHeight: 1 }}>500+</div>
              <div style={{ fontSize: 11, color: S.gray, fontWeight: 600, marginTop: 2 }}>Families Served</div>
            </div>
          </div>

          {/* RIGHT — Text */}
          <div className={`slide-right ${inView ? "visible" : ""}`}>
            <div className="hpca-badge" style={{ marginBottom: 16 }}>
              <i className="fas fa-hand-holding-medical" style={{ fontSize: 13 }} /> Our Services
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              Compassionate Care for a Better Recovery
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
              Our patient care attendants provide dedicated support to assist with daily living, ensuring your loved one is safe, comfortable, and well-cared for as they recover at home.
            </p>
            {features.map((f, i) => (
              <div key={i} className={`fade-up delay-${i + 1} ${inView ? "visible" : ""}`} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                  <i className={f.icon} style={{ color: S.teal, fontSize: 15 }} />
                </div>
                <div>
                  <strong style={{ color: S.blue, display: "block", marginBottom: 2 }}>{f.label}</strong>
                  <span style={{ color: S.gray, fontSize: 14 }}>{f.desc}</span>
                </div>
              </div>
            ))}

            {/* 2×2 services grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 30 }}>
              {services.map((s, i) => (
                <div key={i} className="hpca-card-hover" style={{ background: s.grad, borderRadius: 14, padding: "20px 16px", display: "flex", gap: 12, alignItems: "flex-start", cursor: "default" }}>
                  <div className="hpca-icon-box">
                    <i className={s.icon} style={{ color: S.teal, fontSize: 18 }} />
                  </div>
                  <div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 13, marginBottom: 5 }}>{s.title}</h4>
                    <p style={{ color: S.gray, fontSize: 12, lineHeight: 1.55 }}>{s.desc}</p>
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

/* ══════════════════════════════════════════════
   SECTION 3 — Advantages of At-Home Care (Text LEFT, Image RIGHT)
══════════════════════════════════════════════ */
const AdvantagesSection = () => {
  const [ref, inView] = useInView();

  const advantages = [
    { icon: "fas fa-home", title: "Holistic Comfort & Healing", desc: "Patients recover in a familiar environment, surrounded by their belongings and family, which promotes faster physical and emotional healing.", color: "#00b5c8" },
    { icon: "fas fa-user-check", title: "Dedicated, Personalized Attention", desc: "Our attendants provide focused, one-on-one care, ensuring every aspect of the patient's recovery plan is followed with precision and compassion.", color: "#0097aa" },
    { icon: "fas fa-heart", title: "Peace of Mind for Families", desc: "At-home care lessens the burden on family members, giving them peace of mind that their loved one is safe and receiving professional, reliable support.", color: "#1a3c6e" },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "linear-gradient(135deg, #f4f8fb 0%, #eaf6f8 100%)", overflow: "hidden" }}>
      <div className="container">
        <div className="hpca-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center" }}>

          {/* LEFT — Text */}
          <div className={`slide-left ${inView ? "visible" : ""}`}>
            <div className="hpca-badge" style={{ marginBottom: 16 }}>
              <i className="fas fa-star-of-life" style={{ fontSize: 12 }} /> Why At-Home Care
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              The Advantages of <span className="hpca-gradient-text">At-Home Patient Care</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 36, fontSize: 15 }}>
              At-home care provides a superior healing environment, offering comfort, safety, and personalized support that a hospital often cannot.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {advantages.map((a, i) => (
                <div key={i} className={`hpca-card-hover fade-up delay-${i + 1} ${inView ? "visible" : ""}`} style={{ background: "#fff", borderRadius: 16, padding: "22px 20px", display: "flex", gap: 18, alignItems: "flex-start", boxShadow: "0 4px 18px rgba(0,0,0,0.06)", cursor: "default" }}>
                  <div style={{ width: 50, height: 50, borderRadius: 14, background: `${a.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={a.icon} style={{ color: a.color, fontSize: 20 }} />
                  </div>
                  <div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{a.title}</h4>
                    <p style={{ color: S.gray, fontSize: 13.5, lineHeight: 1.65 }}>{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image (circle main + square accent) */}
          <div className={`slide-right ${inView ? "visible" : ""}`} style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            {/* Outer glow ring */}
            <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.1) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
            {/* Square image behind */}
            <div className="hpca-img-square" style={{ position: "absolute", bottom: 0, right: 0, width: 200, height: 200, boxShadow: "0 16px 40px rgba(0,181,200,0.2)", zIndex: 1 }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant2.jpeg" alt="Care environment" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
            {/* Main circle image */}
            <div className="hpca-img-circle" style={{ width: 300, height: 300, border: `6px solid #fff`, boxShadow: "0 24px 56px rgba(0,181,200,0.22)", zIndex: 2, position: "relative" }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant3.jpeg" alt="Patient comfort at home" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
            {/* Floating stat */}
            <div style={{ position: "absolute", top: 20, left: 0, background: S.blue, borderRadius: 14, padding: "14px 18px", boxShadow: "0 8px 32px rgba(26,60,110,0.25)", zIndex: 3, textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", lineHeight: 1 }}>98%</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", fontWeight: 600, marginTop: 2 }}>Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 4 — Post-Op Recovery Focus (Image RIGHT, Text LEFT)  [NEW SECTION]
══════════════════════════════════════════════ */
const PostOpSection = () => {
  const [ref, inView] = useInView();
  const points = [
    { icon: "fas fa-bed-pulse", text: "Wound care monitoring and dressing changes as directed." },
    { icon: "fas fa-syringe", text: "Medication reminders and adherence to post-operative schedules." },
    { icon: "fas fa-person-walking-arrow-right", text: "Guided mobility exercises to restore strength and independence." },
    { icon: "fas fa-bowl-food", text: "Nutritional support and meal preparation for optimal recovery." },
    { icon: "fas fa-notes-medical", text: "Regular reporting to family and care coordination with medical teams." },
  ];
  return (
    <section ref={ref} style={{ padding: "100px 0", background: "#fff", overflow: "hidden" }}>
      <div className="container">
        <div className="hpca-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "center" }}>
          {/* LEFT — Text */}
          <div className={`slide-left ${inView ? "visible" : ""}`}>
            <div className="hpca-badge" style={{ marginBottom: 16 }}>
              <i className="fas fa-bandage" style={{ fontSize: 13 }} /> Post-Operative Support
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              Expert Support for a <span className="hpca-gradient-text">Safe Recovery</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
              After surgery, the right support at home can make all the difference. Our trained attendants provide comprehensive post-operative care to ensure a smooth, comfortable, and complication-free recovery.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {points.map((p, i) => (
                <div key={i} className={`fade-up delay-${i + 1} ${inView ? "visible" : ""}`} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg, #e6f9fb, #ccf3f8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={p.icon} style={{ color: S.teal, fontSize: 14 }} />
                  </div>
                  <span style={{ color: S.gray, fontSize: 14.5, lineHeight: 1.55 }}>{p.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image (square + circle accent) */}
          <div className={`slide-right ${inView ? "visible" : ""}`} style={{ position: "relative" }}>
            <div style={{ position: "absolute", bottom: -20, right: -20, width: 180, height: 180, borderRadius: "50%", background: "linear-gradient(135deg, rgba(0,181,200,0.1), transparent)", zIndex: 0 }} />
            <div className="hpca-img-square" style={{ width: "100%", aspectRatio: "4/3.2", zIndex: 2, position: "relative", boxShadow: "0 24px 64px rgba(0,181,200,0.15)" }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant4.jpeg" alt="Post-operative care" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,60,110,0.3) 0%, transparent 55%)" }} />
            </div>
            {/* Accent circle image */}
            <div className="hpca-img-circle" style={{ position: "absolute", bottom: -28, left: -28, width: 110, height: 110, border: `4px solid #fff`, boxShadow: "0 8px 28px rgba(0,0,0,0.15)", zIndex: 3 }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant5.jpeg" alt="Care attendant" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 5 — Process (Steps with individual images)
══════════════════════════════════════════════ */
const ProcessSection = () => {
  const [ref, inView] = useInView(0.1);

  const steps = [
    {
      icon: "fas fa-phone-volume",
      title: "Initial Consultation",
      desc: "A friendly call to understand the patient's needs and discuss how we can help.",
      img: "/assets/images/home patient care attendant/home patient care attendant6.jpeg",
      color: "#00b5c8",
    },
    {
      icon: "fas fa-house-chimney-medical",
      title: "In-Home Assessment",
      desc: "Our team visits for a detailed assessment of the patient's condition and living environment.",
      img: "/assets/images/home patient care attendant/home patient care attendant7.jpeg",
      color: "#0097aa",
    },
    {
      icon: "fas fa-file-medical",
      title: "Personalized Care Plan",
      desc: "We create a customized care plan that fits the patient's specific needs, routines, and preferences.",
      img: "/assets/images/home patient care attendant/home patient care attendant4.jpeg",
      color: "#1a3c6e",
    },
    {
      icon: "fas fa-heart-circle-check",
      title: "Consistent, Compassionate Care",
      desc: "A dedicated attendant begins providing professional and supportive care with regular check-ins.",
      img: "/assets/images/home patient care attendant/home patient care attendant3.jpeg",
      color: "#00b5c8",
    },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "linear-gradient(135deg, #1a3c6e 0%, #122c52 100%)", overflow: "hidden", position: "relative" }}>
      {/* Decorative BG pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className={`fade-up ${inView ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="hpca-badge" style={{ marginBottom: 16, background: "rgba(0,181,200,0.15)", borderColor: "rgba(0,181,200,0.3)", color: S.teal }}>
            <i className="fas fa-route" style={{ fontSize: 12 }} /> How It Works
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: "#fff", marginBottom: 14 }}>
            Your Path to Professional Care
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            We've designed a simple and compassionate process to connect your loved one with a qualified care attendant.
          </p>
          <div style={{ width: 64, height: 4, background: "linear-gradient(135deg, #00b5c8, #0097aa)", borderRadius: 4, margin: "20px auto 0" }} />
        </div>

        <div className="hpca-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
          {steps.map((s, i) => (
            <div key={i} className={`fade-up delay-${i + 1} ${inView ? "visible" : ""}`} style={{ position: "relative", zIndex: 1 }}>
              {i < steps.length - 1 && (
                <div className="hpca-step-connector" style={{ background: "linear-gradient(to right, rgba(0,181,200,0.5), rgba(0,181,200,0.15))" }} />
              )}
              <div className="hpca-card-hover" style={{ background: "rgba(255,255,255,0.07)", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", cursor: "default", backdropFilter: "blur(8px)" }}>
                {/* Step image */}
                <div style={{ position: "relative", height: 150, overflow: "hidden" }}>
                  <img src={s.img} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                    onMouseEnter={(e) => { e.target.style.transform = "scale(1.08)"; }}
                    onMouseLeave={(e) => { e.target.style.transform = "scale(1)"; }}
                    onError={(e) => { e.target.style.background = S.tealLight; }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,60,110,0.6) 0%, transparent 60%)" }} />
                  {/* Step number */}
                  <div style={{ position: "absolute", top: 12, left: 12, width: 30, height: 30, borderRadius: "50%", background: s.color, color: "#fff", fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {i + 1}
                  </div>
                </div>
                <div style={{ padding: "22px 18px" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}25`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                    <i className={s.icon} style={{ color: s.color, fontSize: 18 }} />
                  </div>
                  <h4 style={{ color: "#fff", fontWeight: 700, fontSize: 14.5, marginBottom: 8, lineHeight: 1.35 }}>{s.title}</h4>
                  <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 6 — Stats Banner
══════════════════════════════════════════════ */
const StatsSection = () => {
  const [ref, inView] = useInView();
  const stats = [
    { icon: "fas fa-users", value: "500+", label: "Families Served" },
    { icon: "fas fa-user-nurse", value: "120+", label: "Certified Attendants" },
    { icon: "fas fa-star", value: "4.9/5", label: "Average Rating" },
    { icon: "fas fa-clock", value: "24/7", label: "Round-the-Clock Care" },
  ];
  return (
    <section ref={ref} style={{ padding: "70px 0", background: "linear-gradient(135deg, #00b5c8 0%, #0097aa 100%)" }}>
      <div className="container">
        <div className="hpca-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className={`fade-up delay-${i + 1} ${inView ? "visible" : ""}`} style={{ textAlign: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                <i className={s.icon} style={{ color: "#fff", fontSize: 22 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{s.value}</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 7 — Testimonials
══════════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);

  const testimonials = [
    { initials: "L.D.", name: "L. Das", role: "Patient's Spouse, Cuttack", text: "The patient care attendant for my husband has been a game-changer. They provide dedicated, compassionate care that has improved his quality of life and given our family peace of mind.", rating: 5 },
    { initials: "P.P.", name: "P. Panda", role: "Family Member, Puri", text: "The professional support we received for my grandmother's care was exceptional. Her attendant was trained, highly skilled, and made her feel safe and cared for.", rating: 5 },
    { initials: "S.M.", name: "S. Mishra", role: "Patient, Bhubaneswar", text: "Recovering at home with a skilled attendant made all the difference. I felt comfortable and well-supported throughout my entire recovery journey.", rating: 5 },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: S.lightGray, overflow: "hidden" }}>
      <div className="container">
        <div className={`fade-up ${inView ? "visible" : ""}`} style={{ textAlign: "center", marginBottom: 60 }}>
          <div className="hpca-badge" style={{ marginBottom: 16 }}>
            <i className="fas fa-comment-medical" style={{ fontSize: 12 }} /> Patient Stories
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            Families' Stories of <span className="hpca-gradient-text">Care and Recovery</span>
          </h2>
          <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Hear from those who have experienced the difference our patient care attendants make.
          </p>
          <div className="hpca-section-divider" />
        </div>

        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="hpca-2col">
            {[active, (active + 1) % testimonials.length].map((idx) => {
              const t = testimonials[idx];
              return (
                <div key={idx} className="hpca-card-hover scale-in visible" style={{ background: "#fff", borderRadius: 20, padding: "36px 30px", boxShadow: "0 4px 24px rgba(0,0,0,0.07)", position: "relative", cursor: "default" }}>
                  <div style={{ position: "absolute", top: 20, right: 24, display: "flex", gap: 3 }}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <i key={i} className="fas fa-star" style={{ color: "#f59e0b", fontSize: 13 }} />
                    ))}
                  </div>
                  <i className="fas fa-quote-left" style={{ color: S.teal, fontSize: 28, marginBottom: 16, display: "block" }} />
                  <p style={{ color: S.gray, fontSize: 14.5, lineHeight: 1.85, marginBottom: 28 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: `1px solid ${S.tealLight}`, paddingTop: 20 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #00b5c8, #0097aa)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#fff", fontSize: 13 }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                        <i className="fas fa-location-dot" style={{ fontSize: 10 }} /> {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          {[-1, 1].map((dir, i) => (
            <button
              key={i}
              onClick={() => setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)}
              style={{
                position: "absolute", top: "50%",
                [dir === -1 ? "left" : "right"]: -56,
                transform: "translateY(-50%)",
                background: "linear-gradient(135deg, #00b5c8, #0097aa)",
                border: "none", color: "#fff",
                width: 42, height: 42, borderRadius: "50%",
                cursor: "pointer", fontSize: 18,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 6px 20px rgba(0,181,200,0.3)",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(-50%) scale(1)"; }}
            >
              <i className={dir === -1 ? "fas fa-chevron-left" : "fas fa-chevron-right"} style={{ fontSize: 14 }} />
            </button>
          ))}

          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? 28 : 10, height: 10, borderRadius: 5, border: "none", background: i === active ? S.teal : "#ccc", cursor: "pointer", padding: 0, transition: "all 0.3s ease" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 8 — FAQ
══════════════════════════════════════════════ */
const FAQSection = () => {
  const [ref, inView] = useInView();
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    { q: "What services does a patient care attendant provide?", a: "Our patient care attendants assist with daily living activities such as bathing, dressing, and grooming, as well as post-operative support, medication reminders, mobility assistance, wound care monitoring, and companionship to promote overall well-being." },
    { q: "Are your care attendants certified and reliable?", a: "Yes, all our care attendants are thoroughly vetted, trained, and certified. They undergo background checks and receive ongoing training in patient care, first aid, and safety protocols to ensure the highest standard of care." },
    { q: "Can you provide care 24/7?", a: "Absolutely. We offer flexible care arrangements including part-time, full-time, and round-the-clock 24/7 care depending on your loved one's needs. Our team will work with you to find the most suitable schedule." },
    { q: "How do you create a personalized care plan?", a: "We begin with a thorough in-home assessment conducted by our care specialists. We take into account the patient's medical history, recovery goals, daily routines, and personal preferences to craft a truly personalized care plan." },
  ];

  return (
    <section ref={ref} style={{ padding: "100px 0", background: "#fff", overflow: "hidden" }}>
      <div className="container">
        <div className="hpca-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }}>
          {/* LEFT — FAQ */}
          <div className={`slide-left ${inView ? "visible" : ""}`}>
            <div className="hpca-badge" style={{ marginBottom: 16 }}>
              <i className="fas fa-circle-question" style={{ fontSize: 13 }} /> FAQ
            </div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 12, lineHeight: 1.25 }}>
              Your Questions, <span className="hpca-gradient-text">Answered</span>
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 36 }}>
              We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our services.
            </p>
            {faqs.map((f, i) => (
              <div key={i} style={{ borderBottom: "1px solid #e8eef3" }}>
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  style={{ width: "100%", background: "none", border: "none", padding: "18px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}
                >
                  <span style={{ fontWeight: 600, color: S.blue, fontSize: 15, paddingRight: 12 }}>{f.q}</span>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: openIdx === i ? S.teal : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.2s" }}>
                    <i className={`fas fa-${openIdx === i ? "minus" : "plus"}`} style={{ color: openIdx === i ? "#fff" : S.teal, fontSize: 11 }} />
                  </div>
                </button>
                <div style={{ maxHeight: openIdx === i ? 200 : 0, overflow: "hidden", transition: "max-height 0.35s ease" }}>
                  <div style={{ paddingBottom: 18, color: S.gray, lineHeight: 1.8, fontSize: 14 }}>{f.a}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — Image (circle) */}
          <div className={`slide-right ${inView ? "visible" : ""}`} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", background: "linear-gradient(135deg, rgba(0,181,200,0.08), rgba(26,60,110,0.05))", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} className="hpca-float" />
            <div className="hpca-img-circle" style={{ width: 280, height: 280, border: `6px solid ${S.tealLight}`, boxShadow: "0 24px 60px rgba(0,181,200,0.18)", position: "relative", zIndex: 2 }}>
              <img src="/assets/images/home patient care attendant/home patient care attendant.jpeg" alt="Care team support" className="hpca-img-animate" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
            {/* Contact CTA card */}
            <div style={{ position: "absolute", bottom: -10, right: 20, background: "linear-gradient(135deg, #00b5c8, #0097aa)", borderRadius: 16, padding: "18px 22px", boxShadow: "0 12px 36px rgba(0,181,200,0.35)", zIndex: 3 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <i className="fas fa-headset" style={{ color: "#fff", fontSize: 22 }} />
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Need Help Now?</div>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>Call us anytime 24/7</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   SECTION 9 — Bottom CTA
══════════════════════════════════════════════ */
const CTASection = () => {
  const [ref, inView] = useInView();
  return (
    <section ref={ref} style={{ padding: "100px 0", background: "linear-gradient(135deg, #0097aa 0%, #1a3c6e 60%, #122c52 100%)", position: "relative", overflow: "hidden", textAlign: "center" }}>
      {/* BG dots */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,181,200,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -60, left: -60, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className={`scale-in ${inView ? "visible" : ""}`}>
          <div className="hpca-badge" style={{ marginBottom: 20, background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.2)", color: "#fff" }}>
            <i className="fas fa-heart-circle-plus" style={{ fontSize: 13 }} /> Get Started
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(26px,4vw,46px)", fontWeight: 800, color: "#fff", marginBottom: 18, lineHeight: 1.2 }}>
            Ready for{" "}
            <span style={{ color: S.teal }}>Dedicated Home Care?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 540, margin: "0 auto 44px", lineHeight: 1.85, fontSize: 16 }}>
            Contact us to arrange a patient care attendant who fits your schedule and your loved one's needs — from daily assistance to round-the-clock support.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#" className="hpca-btn-primary" style={{ padding: "16px 40px", borderRadius: 14, fontSize: 16, background: "linear-gradient(135deg, #00b5c8, #0097aa)" }}>
              <i className="fas fa-calendar-plus" /> Request a Consultation
            </a>
            <a href="#" style={{ background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.3)", color: "#fff", padding: "16px 40px", borderRadius: 14, fontWeight: 600, textDecoration: "none", fontSize: 16, display: "inline-flex", alignItems: "center", gap: 10, backdropFilter: "blur(6px)", transition: "background 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; }}>
              <i className="fas fa-phone" /> Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ══════════════════════════════════════════════
   ROOT EXPORT
══════════════════════════════════════════════ */
export const HomePatientCareAttendant = () => {
  return (
    <>
      <CustomCursor />
      <style>{subpagesHomeAlignCss}</style>
      <style>{animStyles}</style>
      <FloatingSupport />
      <div className="page-wrapper" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <SiteHeader />
        <div className="hh-page lt-home-type">
          <HeroSection />
          <ServicesSection />
          <AdvantagesSection />
          <PostOpSection />
          <ProcessSection />
          <StatsSection />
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