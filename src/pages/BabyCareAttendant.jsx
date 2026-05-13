// // import React from "react";
// // import { SiteHeader } from "../components/SiteHeader";
// // import { CustomCursor } from "../components/CustomCursor";
// // import { SiteFooter } from "../components/SiteFooter";
// // import { FloatingSupport } from "../components/FloatingSupport";
// // import { NewsletterSection } from "../components/NewsletterSection";

// // export const BabyCareAttendant = () => {
// //   return (
// //     <>
// //       <FloatingSupport />
// //       <div className="page-wrapper">
// //         <SiteHeader />
// //         <section className="section" style={{ padding: "80px 0" }}>
// //           <div className="container">
// //             <h1>Baby Care Attendant</h1>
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
//   feeding: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3C9 3 7 5 7 8v2h10V8c0-3-2-5-5-5z" fill={S.teal} />
//       <rect x="7" y="10" width="10" height="8" rx="2" fill={S.teal} opacity=".7" />
//       <path d="M10 18v2m4-2v2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   bathing: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M4 12h16v3a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6v-3z" fill={S.teal} />
//       <path d="M7 12V7a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v1" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <circle cx="17" cy="7" r="1.5" fill={S.teal} opacity=".6" />
//       <circle cx="14" cy="5" r="1" fill={S.teal} opacity=".4" />
//     </svg>
//   ),
//   nighttime: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill={S.teal} />
//       <circle cx="16" cy="8" r="1.2" fill={S.teal} opacity=".5" />
//       <circle cx="19" cy="5" r="0.8" fill={S.teal} opacity=".4" />
//     </svg>
//   ),
//   soothing: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} />
//       <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   peace: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" />
//       <path d="M12 3v18M3.9 7.5l16.2 9M3.9 16.5l16.2-9" stroke={S.teal} strokeWidth="1.8" />
//     </svg>
//   ),
//   rest: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 12h18M3 6h18M3 18h18" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="3" fill={S.teal} />
//     </svg>
//   ),
//   guidance: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" fill={S.teal} />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".6" />
//       <path d="M18 10l2 2-2 2" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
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
//   meet: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={S.teal} />
//       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
//       <path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal} />
//       <path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//     </svg>
//   ),
//   begin: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z" fill={S.teal} />
//       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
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
//           <div className="oip-hero-kicker">Baby Care</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Expert Baby Care for Your <span>Peace of Mind</span>
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             Our certified baby care attendants provide professional, gentle, and reliable support for newborns and infants, right in the comfort of your home.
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
//               src="/assets/images/blog/blog-details-img-box-img-1.jpg"
//               alt="Baby care attendant"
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
//    SECTION 2 — Partner in Early Parenthood + Services 2×2
// ═══════════════════════════════════════════ */
// const PartnerSection = () => {
//   const services = [
//     { icon: Icon.feeding, title: "Feeding & Nutrition Support", desc: "Assistance with breastfeeding, bottle feeding, and maintaining a healthy diet for your baby." },
//     { icon: Icon.bathing, title: "Bathing & Hygiene", desc: "Gentle care including bathing, diapering, and hygiene routines for your little one." },
//     { icon: Icon.nighttime, title: "Nighttime Care", desc: "Expert care through the night, allowing parents to get much-needed rest and recovery." },
//     { icon: Icon.soothing, title: "Soothing & Comfort", desc: "Experienced attendants who know how to soothe, comfort, and reassure your baby so they are happy and calm." },
//   ];

//   const features = [
//     { label: "Certified Professionals", desc: "Our team is composed of trained and certified baby care experts." },
//     { label: "Flexible Scheduling", desc: "We offer flexible scheduling to fit your family's unique needs, day or night." },
//     { label: "In-Home Comfort", desc: "All care is provided in your own home, creating a stress-free environment for you and your baby." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.dark, marginBottom: 16 }}>
//               Your Partner in Early Parenthood
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               We provide compassionate and professional baby care services to support new parents. Our attendants are trained to assist with all your newborn's needs, giving you time to rest and recover.
//             </p>
//             {features.map((f, i) => (
//               <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//                 <i className="fas fa-check" style={{ color: S.teal, flexShrink: 0, marginTop: 2, fontSize: 13 }} aria-hidden />
//                 <div>
//                   <strong style={{ color: S.dark }}>{f.label}: </strong>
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
//                 onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 28px rgba(43,191,191,0.18)`)}
//                 onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
//               >
//                 <IconCircle>{s.icon}</IconCircle>
//                 <h4 style={{ color: S.dark, fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.title}</h4>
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
//    SECTION 3 — More Than Just Care: Benefits
// ═══════════════════════════════════════════ */
// const BenefitsSection = () => {
//   const benefits = [
//     { icon: Icon.peace, title: "Complete Peace of Mind", desc: "Rest easy knowing your baby is in the hands of a certified and trusted professional, giving you the security and peace of mind you deserve." },
//     { icon: Icon.rest, title: "Rest and Recovery", desc: "Parenthood is a rewarding but demanding journey. Our attendants provide invaluable nighttime care, allowing you to get the rest you need." },
//     { icon: Icon.guidance, title: "Expert Guidance and Support", desc: "Our experienced attendants can offer helpful tips and guidance on feeding, sleep routines, and baby care, helping you build confidence as a new parent." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.dark, marginBottom: 14 }}>
//             More Than Just Care: The Benefits for Parents
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Our baby care attendants offer invaluable support that goes beyond daily tasks, promoting a smoother and more confident transition into parenthood.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//           {benefits.map((b, i) => (
//             <div
//               key={i}
//               style={{ background: "#fff", borderRadius: 14, padding: "36px 28px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
//               onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 36px rgba(43,191,191,0.18)`; }}
//               onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)"; }}
//             >
//               <IconCircle size={60}>{b.icon}</IconCircle>
//               <h3 style={{ color: S.dark, fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{b.title}</h3>
//               <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{b.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 4 — Your Path to Expert Baby Care (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.phone, title: "Initial Consultation", desc: "A friendly call to understand your needs and answer any questions you may have about our service." },
//     { icon: Icon.assessment, title: "Assessment & Matching", desc: "We carefully assess your needs and match you with a certified attendant who is the best fit for your family." },
//     { icon: Icon.meet, title: "Meet Your Attendant", desc: "Before care begins, you'll have the opportunity to meet the attendant to ensure you feel completely comfortable." },
//     { icon: Icon.begin, title: "Begin Care", desc: "Your chosen attendant begins providing professional and gentle support for your baby, right at home." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.dark, marginBottom: 14 }}>
//             Your Path to Expert Baby Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 460, margin: "0 auto", lineHeight: 1.8 }}>
//             We've designed a simple, secure process to connect you with a qualified baby care attendant.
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
//               <h4 style={{ color: S.dark, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{s.title}</h4>
//               <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 5 — Testimonials (Voices from Happy Families)
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     { initials: "A.K.", name: "A. Kumar", role: "Parent, Bhubaneswar", text: "The attendant was so gentle and professional with our newborn. Having someone we trust for the first 24 hours made all the difference and helped me feel like myself again." },
//     { initials: "P.S.", name: "P. Sharma", role: "Parent, Chennai", text: "The support we received during the first few weeks was invaluable. Our attendant was knowledgeable and helped us establish a feeding routine, which gave us so much confidence." },
//     { initials: "R.M.", name: "R. Mehta", role: "Parent, Mumbai", text: "I was exhausted and overwhelmed after delivery. Having a certified baby care attendant at home was the best decision we made. She was patient, warm, and an absolute expert." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.dark, marginBottom: 14 }}>
//             Voices from Our Happy Families
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from other parents who have found support and peace of mind with our baby care attendants.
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
//                       <div style={{ fontWeight: 700, color: S.dark, fontSize: 14 }}>{t.name}</div>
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
//    SECTION 6 — FAQ (Common Questions from Parents)
// ═══════════════════════════════════════════ */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);

//   const faqs = [
//     { q: "Are your baby care attendants certified?", a: "Yes, all our baby care attendants are professionally trained and certified. They undergo thorough background checks and training in infant care, first aid, and CPR before they begin working with families." },
//     { q: "What services do you provide?", a: "Our services include feeding and nutrition support, bathing and hygiene, nighttime care, soothing and comforting, developmental activity guidance, and general newborn support for new parents." },
//     { q: "Do you offer nighttime care?", a: "Absolutely. We offer flexible scheduling including overnight and nighttime care to ensure your baby is safe and well-cared for around the clock, and that parents can get the rest they need." },
//     { q: "How much does your service cost?", a: "Our pricing is tailored to your specific care needs, duration, and schedule. Please contact us for a personalised quote and free consultation with one of our care specialists." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.dark, marginBottom: 14 }}>
//             Common Questions from Parents
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We understand you have questions. Here are the answers to some of the most common inquiries about our services.
//           </p>
//         </div>

//         <div style={{ maxWidth: 720, margin: "0 auto" }}>
//           {faqs.map((f, i) => (
//             <div
//               key={i}
//               style={{ borderBottom: "1px solid #e8eef3", overflow: "hidden" }}
//             >
//               <button
//                 onClick={() => setOpenIdx(openIdx === i ? null : i)}
//                 style={{ width: "100%", background: "none", border: "none", padding: "20px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}
//               >
//                 <span style={{ fontWeight: 600, color: S.dark, fontSize: 16 }}>{f.q}</span>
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
//       <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 700, color: S.dark, marginBottom: 14 }}>
//         Take the First Step to{" "}
//         <span style={{ color: S.teal }}>Peaceful Parenthood</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Let our certified baby care attendants provide the professional support and gentle care your family needs. Contact us today for a free consultation and a custom care plan.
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
//         Request Your Free Consultation
//       </a>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const BabyCareAttendant = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />

//         <div className="hh-page lt-home-type">
//         <HeroSection />
//         <PartnerSection />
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

// import React, { useState, useEffect, useRef } from "react";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteHeader } from "../components/SiteHeader";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* Careers.jsx hero banner — duplicated so markup/classes match exactly (Poppins, layout, image 400×320). */
// const careersBannerHeroCss = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');
//   :root {
//     --teal: #2bbfbf;
//     --teal2: #1a9e9e;
//     --teal-light: #e8f9f9;
//     --green: #6dc04b;
//     --green2: #55a337;
//     --dark: #1a2e35;
//     --text: #4a5568;
//     --light: #f7fbfb;
//     --white: #ffffff;
//   }
//   @keyframes cr-fadeUp {
//     from { opacity: 0; transform: translateY(28px); }
//     to { opacity: 1; transform: translateY(0); }
//   }
//   @keyframes cr-float {
//     0%, 100% { transform: translateY(0); }
//     50% { transform: translateY(-10px); }
//   }
//   .cr-hero {
//     background: linear-gradient(140deg, #e8f9f9 0%, #cef3f3 55%, #b8ebeb 100%);
//     min-height: 460px;
//     overflow: hidden;
//     position: relative;
//   }
//   .cr-hero::before {
//     content: '';
//     position: absolute;
//     right: -60px;
//     bottom: -60px;
//     width: 340px;
//     height: 340px;
//     border-radius: 50%;
//     background: rgba(43, 191, 191, 0.08);
//     pointer-events: none;
//   }
//   .cr-hero-inner {
//     max-width: 1180px;
//     margin: 0 auto;
//     padding: 70px 28px;
//     display: flex;
//     align-items: center;
//     gap: 48px;
//   }
//   .cr-hero-copy { flex: 1; animation: cr-fadeUp 0.7s ease both; }
//   .cr-hero-copy h1 {
//     font-family: 'Poppins', sans-serif;
//     font-size: clamp(28px, 4vw, 48px);
//     font-weight: 800;
//     line-height: 1.12;
//     color: var(--dark);
//     margin-bottom: 16px;
//   }
//   .cr-hero-copy h1 em { color: var(--teal); font-style: normal; }
//   .cr-hero-copy p {
//     font-size: 15.5px;
//     color: var(--text);
//     line-height: 1.75;
//     max-width: 440px;
//     margin-bottom: 28px;
//   }
//   .cr-hero-img {
//     flex: 0 0 400px;
//     animation: cr-float 4.5s ease-in-out infinite, cr-fadeUp 0.9s ease both 0.15s;
//   }
//   .cr-hero-img img {
//     width: 100%;
//     border-radius: 20px 20px 20px 60px;
//     object-fit: cover;
//     height: 320px;
//     box-shadow: 0 20px 48px rgba(43, 191, 191, 0.18);
//   }
//   .cr-btn {
//     display: inline-flex;
//     align-items: center;
//     gap: 8px;
//     background: var(--green);
//     color: #fff;
//     border: none;
//     padding: 13px 28px;
//     border-radius: 50px;
//     font-family: 'Poppins', sans-serif;
//     font-weight: 600;
//     font-size: 14px;
//     cursor: pointer;
//     text-decoration: none;
//     transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
//   }
//   .cr-btn:hover {
//     background: var(--green2);
//     transform: translateY(-2px);
//     box-shadow: 0 8px 24px rgba(109, 192, 75, 0.32);
//   }
//   @media (max-width: 820px) {
//     .cr-hero-inner { flex-direction: column; text-align: center; }
//     .cr-hero-img { display: none; }
//     .cr-hero-copy p { margin-left: auto; margin-right: auto; }
//   }
// `;

// /* ═══════════════════════════════════════════
//    DESIGN TOKENS (Careers.jsx banner palette — no blue)
// ═══════════════════════════════════════════ */
// const S = {
//   teal: "#2bbfbf",
//   tealDark: "#1a9e9e",
//   tealLight: "#e8f9f9",
//   tealMid: "#cef3f3",
//   dark: "#1a2e35",
//   gray: "#4a5568",
//   grayLight: "#718096",
//   lightGray: "#f7fbfb",
//   white: "#ffffff",
//   green: "#6dc04b",
//   greenDark: "#55a337",
//   /** Same linear gradient as Careers `.cr-hero` */
//   gradBanner: "linear-gradient(140deg, #e8f9f9 0%, #cef3f3 55%, #b8ebeb 100%)",
//   gradSection: "linear-gradient(160deg, #f7fbfb 0%, #e8f9f9 48%, #f0fdfd 100%)",
//   gradCard: "linear-gradient(135deg, #ffffff 0%, #e8f9f9 100%)",
//   gradAccent: "linear-gradient(135deg, #2bbfbf 0%, #1a9e9e 100%)",
//   gradBenefits: "linear-gradient(155deg, #1a4d4d 0%, #238f8f 42%, #2bbfbf 88%)",
//   gradStats: "linear-gradient(135deg, #2bbfbf 0%, #1a9e9e 100%)",
//   gradCta: "linear-gradient(140deg, #1a9e9e 0%, #2bbfbf 50%, #6dc04b 100%)",
// };

// /* ── Keyframe CSS ── */
// const globalCss = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

//   @keyframes bcFadeUp   { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
//   @keyframes bcFadeIn   { from { opacity:0; } to { opacity:1; } }
//   @keyframes bcSlideL   { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
//   @keyframes bcSlideR   { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
//   @keyframes bcPulse    { 0%,100% { transform:scale(1); } 50% { transform:scale(1.06); } }
//   @keyframes bcFloat    { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
//   @keyframes bcSpin     { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
//   @keyframes bcCountUp  { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
//   @keyframes bcWave     { 0%,100% { border-radius:60% 40% 30% 70%/60% 30% 70% 40%; }
//                           50%     { border-radius:30% 60% 70% 40%/50% 60% 30% 60%; } }
//   @keyframes bcShimmer  { 0%   { background-position:-200% center; }
//                           100% { background-position:200% center; } }
//   @keyframes bcBobble   { 0%,100%{ transform:translateY(0) rotate(0deg); }
//                           33%   { transform:translateY(-8px) rotate(2deg); }
//                           66%   { transform:translateY(4px) rotate(-1deg); } }

//   .bc-reveal { opacity:0; transform:translateY(26px); transition:opacity .65s ease, transform .65s ease; }
//   .bc-reveal.bc-inview { opacity:1; transform:translateY(0); }
//   .bc-section-tag {
//     display:inline-block; background:${S.tealLight}; color:${S.teal};
//     border-radius:20px; padding:4px 16px; font-size:12px; font-weight:700;
//     letter-spacing:1.5px; text-transform:uppercase; margin-bottom:12px;
//   }
//   .bc-stat-number {
//     font-family:'Playfair Display',serif; font-size:2.8rem; font-weight:700;
//     background:linear-gradient(135deg,#fff 0%,${S.tealMid} 100%);
//     -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
//     line-height:1;
//   }
//   .bc-shimmer-btn {
//     background-size:200% auto;
//     background-image:linear-gradient(135deg,${S.green} 0%,${S.teal} 50%,${S.green} 100%);
//     animation:bcShimmer 3s linear infinite;
//     color:#fff; border:none; padding:14px 36px; border-radius:50px;
//     font-weight:700; font-size:15px; cursor:pointer; letter-spacing:0.5px;
//     transition:transform 0.2s, box-shadow 0.2s;
//   }
//   .bc-shimmer-btn:hover { transform:translateY(-3px); box-shadow:0 10px 30px rgba(43,191,191,0.35); }
//   .bc-outline-btn {
//     border:2px solid ${S.teal}; color:${S.teal}; padding:12px 30px; border-radius:8px;
//     font-weight:700; font-size:15px; background:transparent; cursor:pointer;
//     transition:all 0.25s;
//   }
//   .bc-outline-btn:hover { background:${S.teal}; color:#fff; transform:translateY(-2px); }
//   .bc-service-card {
//     background:#fff; border-radius:16px; padding:30px 22px; text-align:center;
//     box-shadow:0 4px 24px rgba(0,0,0,0.07);
//     transition:transform 0.3s, box-shadow 0.3s;
//     border-bottom:3px solid transparent;
//     position:relative; overflow:hidden;
//   }
//   .bc-service-card::before {
//     content:''; position:absolute; bottom:0; left:0; right:0; height:3px;
//     background:${S.gradAccent}; transform:scaleX(0); transform-origin:left;
//     transition:transform 0.35s ease;
//   }
//   .bc-service-card:hover { transform:translateY(-8px); box-shadow:0 16px 48px rgba(43,191,191,0.2); }
//   .bc-service-card:hover::before { transform:scaleX(1); }
//   .bc-process-step {
//     text-align:center; position:relative; z-index:1; padding:0 8px;
//     transition:transform 0.3s;
//   }
//   .bc-process-step:hover { transform:translateY(-6px); }
//   .bc-faq-item { border-bottom:1px solid #e8eef3; overflow:hidden; }
//   .bc-faq-btn {
//     width:100%; background:none; border:none; padding:20px 0;
//     cursor:pointer; display:flex; justify-content:space-between; align-items:center;
//     text-align:left;
//   }
//   .bc-team-card {
//     border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.08);
//     transition:transform 0.3s, box-shadow 0.3s; background:#fff;
//   }
//   .bc-team-card:hover { transform:translateY(-8px); box-shadow:0 20px 50px rgba(43,191,191,0.22); }
//   .bc-counter-card {
//     text-align:center; padding:36px 24px; border-radius:16px;
//     background:rgba(255,255,255,0.1); backdrop-filter:blur(10px);
//     border:1px solid rgba(255,255,255,0.2);
//     transition:transform 0.3s, background 0.3s;
//   }
//   .bc-counter-card:hover { transform:translateY(-6px); background:rgba(255,255,255,0.18); }
//   .bc-why-item {
//     display:flex; gap:16px; padding:22px; border-radius:14px;
//     background:#fff; box-shadow:0 3px 18px rgba(0,0,0,0.06);
//     transition:transform 0.3s, box-shadow 0.3s;
//     border-left:4px solid ${S.teal};
//   }
//   .bc-why-item:hover { transform:translateX(6px); box-shadow:0 8px 30px rgba(43,191,191,0.18); }
//   @media(max-width:900px){
//     .bc-partner-grid { grid-template-columns:1fr !important; }
//     .bc-benefits-grid { grid-template-columns:1fr 1fr !important; }
//     .bc-process-grid  { grid-template-columns:1fr 1fr !important; }
//     .bc-stats-grid    { grid-template-columns:1fr 1fr !important; }
//     .bc-team-grid     { grid-template-columns:1fr 1fr !important; }
//     .bc-why-grid      { grid-template-columns:1fr !important; }
//   }
//   @media(max-width:600px){
//     .bc-benefits-grid,.bc-process-grid,.bc-stats-grid,.bc-team-grid { grid-template-columns:1fr !important; }
//   }
//   @media (prefers-reduced-motion: reduce) {
//     .cr-hero-img { animation: none !important; }
//     .bc-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
//     .bc-reveal.bc-inview { opacity: 1 !important; transform: none !important; }
//   }
// `;

// /* ── Icon Circle ── */
// const IC = ({ children, size = 56, bg = S.tealLight, shadow }) => (
//   <div style={{
//     width: size, height: size, borderRadius: "50%", background: bg,
//     display: "flex", alignItems: "center", justifyContent: "center",
//     margin: "0 auto 16px", flexShrink: 0,
//     boxShadow: shadow || `0 4px 16px rgba(43,191,191,0.2)`,
//   }}>{children}</div>
// );

// /* ── SVG Icons ── */
// const Icons = {
//   feeding: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 3C9 3 7 5 7 8v2h10V8c0-3-2-5-5-5z" fill={S.teal}/><rect x="7" y="10" width="10" height="8" rx="2" fill={S.teal} opacity=".7"/><path d="M10 18v2m4-2v2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round"/></svg>,
//   bathing: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M4 12h16v3a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6v-3z" fill={S.teal}/><path d="M7 12V7a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v1" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none"/><circle cx="17" cy="7" r="1.5" fill={S.teal} opacity=".6"/></svg>,
//   nighttime: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill={S.teal}/></svg>,
//   soothing: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal}/><path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none"/></svg>,
//   peace: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="2"/><path d="M12 3v18M3.9 7.5l16.2 9M3.9 16.5l16.2-9" stroke="#fff" strokeWidth="1.8"/></svg>,
//   rest: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>,
//   guidance: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="#fff"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#fff" opacity=".8"/></svg>,
//   phone: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal}/></svg>,
//   assessment: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round"/></svg>,
//   meet: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3" fill={S.teal}/><circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal}/><path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>,
//   begin: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z" fill={S.teal}/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none"/></svg>,
//   star: <svg width="16" height="16" viewBox="0 0 24 24" fill={S.teal}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>,
//   check: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={S.teal} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
//   checkW: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
//   shield: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={S.teal} opacity=".15" stroke={S.teal} strokeWidth="1.8"/><path d="M9 12l2 2 4-4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none"/></svg>,
//   clock: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={S.teal} strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 6 12 12 16 14"/></svg>,
//   heart: <svg width="26" height="26" viewBox="0 0 24 24" fill={S.teal} opacity=".9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
//   award: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={S.teal} strokeWidth="1.8"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
//   leaf: <svg width="26" height="26" viewBox="0 0 24 24" fill={S.teal} opacity=".85"><path d="M17 8C8 10 5.9 16.17 3.82 19.34a1 1 0 0 0 1.38 1.38C8.6 18.7 14.8 16.6 17 8zM3.82 19.34L6 17"/></svg>,
// };

// const imgBcOnError = (e) => {
//   const el = e.currentTarget;
//   el.onerror = null;
//   el.src = "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&q=80";
// };

// /* ─────────────────────────────────────────
//    SECTION 1 — Hero (same structure & styling as Careers.jsx cr-hero)
// ───────────────────────────────────────── */
// const HeroSection = () => (
//   <section className="cr-hero">
//     <div className="cr-hero-inner">
//       <div className="cr-hero-copy">
//         <h1>
//           Expert Baby Care,<br />
//           Your <em>Peace of Mind</em>
//         </h1>
//         <p>
//           Our certified baby care attendants provide professional, gentle, and reliable support for newborns and infants — right in the comfort of your home, day and night.
//         </p>
//         <a href="/contact-us" className="cr-btn">
//           <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M8 6l6 6-6 6" /></svg>
//           Book a Consultation
//         </a>
//       </div>
//       <div className="cr-hero-img">
//         <img
//           src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80"
//           alt="Baby care attendant supporting a newborn at home"
//           loading="eager"
//           decoding="async"
//           onError={imgBcOnError}
//         />
//       </div>
//     </div>
//   </section>
// );

// /* ─────────────────────────────────────────
//    SECTION 2 — Stats Counter Strip
// ───────────────────────────────────────── */
// const StatsSection = () => {
//   const stats = [
//     { num:"500+", label:"Families Served", icon:"👨‍👩‍👧" },
//     { num:"50+",  label:"Certified Attendants", icon:"🏅" },
//     { num:"98%",  label:"Parent Satisfaction", icon:"❤️" },
//     { num:"24/7", label:"Round-the-Clock Care", icon:"🌙" },
//   ];
//   return (
//     <section className="bc-reveal" style={{ background:S.gradStats, padding:"50px 0" }}>
//       <div className="container">
//         <div className="bc-stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
//           {stats.map((s,i) => (
//             <div key={i} className="bc-counter-card" style={{ animationDelay:`${i*0.1}s` }}>
//               <div style={{ fontSize:32, marginBottom:8 }}>{s.icon}</div>
//               <div className="bc-stat-number">{s.num}</div>
//               <div style={{ color:"rgba(255,255,255,0.75)", fontSize:13, marginTop:6, fontWeight:600 }}>{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 3 — Partner in Early Parenthood + Services 2×3
// ───────────────────────────────────────── */
// const PartnerSection = () => {
//   const services = [
//     { icon: Icons.feeding,   title:"Feeding & Nutrition",      desc:"Expert assistance with breastfeeding, bottle feeding, and building a healthy nutrition routine for your newborn." },
//     { icon: Icons.bathing,   title:"Bathing & Hygiene",        desc:"Gentle bathing, diapering, cord care, and daily hygiene routines carried out with utmost care and warmth." },
//     { icon: Icons.nighttime, title:"Nighttime & Sleep Care",   desc:"Dedicated overnight support so parents can rest and recover, with safe sleep practices for your baby." },
//     { icon: Icons.soothing,  title:"Soothing & Comfort",       desc:"Calming techniques and expert soothing so your baby feels safe, loved, and content every moment." },
//     { icon: Icons.heart,     title:"Newborn Health Monitoring",desc:"Routine monitoring of vitals, feeding schedules, and developmental cues for a healthy start to life." },
//     { icon: Icons.leaf,      title:"Postpartum Support",       desc:"Compassionate support for new mothers during the postpartum phase, promoting recovery and wellbeing." },
//   ];
//   const features = [
//     { label:"Certified Professionals", desc:"Our team is composed of trained and certified baby care experts with verified backgrounds." },
//     { label:"Flexible Scheduling",     desc:"We offer flexible scheduling to fit your family's unique needs, whether day, night, or full-time." },
//     { label:"In-Home Comfort",         desc:"All care is provided in your own home for a stress-free, familiar environment for you and your baby." },
//     { label:"Personalised Care Plans", desc:"Every family receives a custom care plan tailored specifically to their baby's individual needs." },
//   ];

//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradBanner }}>
//       <div className="container">
//         {/* Header */}
//         <div style={{ textAlign:"center", marginBottom:48 }}>
//           <div className="bc-section-tag">Our Services</div>
//           <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
//             Comprehensive Baby Care Under One Roof
//           </h2>
//           <p style={{ color:S.gray, maxWidth:560, margin:"0 auto", lineHeight:1.8 }}>
//             From feeding to nighttime care, our certified attendants handle every aspect of newborn care with professional expertise and genuine warmth.
//           </p>
//         </div>

//         {/* Baby care photo strip */}
//         <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18, marginBottom:48 }}>
//           {[
//             { src:"https://images.unsplash.com/photo-1592848800342-a6dcf4942538?w=600&q=80", alt:"Newborn care" },
//             { src:"https://images.unsplash.com/photo-1578496480995-163a13d17f57?w=600&q=80", alt:"Parent holding baby" },
//             { src:"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80", alt:"Baby smiling" },
//           ].map((ph, i) => (
//             <div key={i} style={{ borderRadius:16, overflow:"hidden", aspectRatio:"5/3", boxShadow:"0 10px 32px rgba(43,191,191,0.18)", border:"2px solid rgba(255,255,255,0.85)" }}>
//               <img src={ph.src} alt={ph.alt} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} loading="lazy" onError={imgBcOnError} />
//             </div>
//           ))}
//         </div>

//         {/* Services 2×3 grid */}
//         <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, marginBottom:72 }}>
//           {services.map((s,i) => (
//             <div key={i} className="bc-service-card" style={{ animationDelay:`${i*0.08}s`, background:S.white }}>
//               <IC bg={S.tealLight}>{s.icon}</IC>
//               <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:10 }}>{s.title}</h4>
//               <p style={{ color:S.gray, fontSize:13, lineHeight:1.7 }}>{s.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Partner Split */}
//         <div className="bc-partner-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
//           {/* Left image stack */}
//           <div style={{ position:"relative", animation:"bcSlideL 0.8s ease both" }}>
//             <div style={{ borderRadius:20, overflow:"hidden", boxShadow:"0 16px 50px rgba(43,191,191,0.2)", aspectRatio:"4/3" }}>
//               <img
//                 src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=700&q=80"
//                 alt="Gentle newborn care with a baby care attendant"
//                 style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
//                 loading="lazy"
//                 decoding="async"
//                 onError={imgBcOnError}
//               />
//             </div>
//             {/* Accent box */}
//             <div style={{
//               position:"absolute", bottom:-24, right:-24,
//               background:S.gradAccent, borderRadius:16, padding:"20px 24px",
//               boxShadow:"0 10px 32px rgba(43,191,191,0.35)", color:"#fff", textAlign:"center",
//             }}>
//               <div style={{ fontSize:28, fontWeight:800, fontFamily:"'Playfair Display',serif" }}>10+</div>
//               <div style={{ fontSize:12, opacity:0.9 }}>Years of Experience</div>
//             </div>
//           </div>

//           {/* Right text */}
//           <div style={{ animation:"bcSlideR 0.8s ease both" }}>
//             <div className="bc-section-tag">Why Choose Us</div>
//             <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
//               Your Trusted Partner in Early Parenthood
//             </h2>
//             <p style={{ color:S.gray, lineHeight:1.85, marginBottom:28 }}>
//               We provide compassionate and professional baby care services to support new parents through one of life's most important transitions. Our attendants are trained to assist with all newborn needs with kindness and expertise.
//             </p>
//             {features.map((f,i) => (
//               <div key={i} style={{ display:"flex", gap:12, marginBottom:16, alignItems:"flex-start" }}>
//                 <div style={{ width:22, height:22, borderRadius:"50%", background:S.tealLight, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
//                   {Icons.check}
//                 </div>
//                 <div>
//                   <strong style={{ color:S.dark, fontSize:14 }}>{f.label}: </strong>
//                   <span style={{ color:S.gray, fontSize:14 }}>{f.desc}</span>
//                 </div>
//               </div>
//             ))}
//             <button className="bc-shimmer-btn" style={{ marginTop:12 }}>Explore All Services</button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 4 — Benefits (Dark Gradient BG)
// ───────────────────────────────────────── */
// const BenefitsSection = () => {
//   const benefits = [
//     { icon:Icons.peace,    title:"Complete Peace of Mind",      desc:"Rest easy knowing your baby is in the care of a certified, thoroughly vetted professional who treats them like family." },
//     { icon:Icons.rest,     title:"Rest & Recovery for Parents", desc:"Our attendants provide invaluable nighttime care, allowing you to get the deep rest you need for your own recovery." },
//     { icon:Icons.guidance, title:"Expert Guidance & Support",   desc:"Gain confidence as a new parent with helpful advice on feeding, sleep schedules, and developmental milestones." },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradBenefits, position:"relative", overflow:"hidden" }}>
//       {/* BG circles */}
//       <div style={{ position:"absolute", top:-100, right:-80, width:400, height:400, borderRadius:"50%", background:"rgba(43,191,191,0.1)", pointerEvents:"none" }} />
//       <div style={{ position:"absolute", bottom:-80, left:-60, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />

//       <div className="container" style={{ position:"relative", zIndex:1 }}>
//         <div style={{ textAlign:"center", marginBottom:56 }}>
//           <div style={{ display:"inline-block", background:"rgba(43,191,191,0.2)", border:"1px solid rgba(43,191,191,0.4)", borderRadius:20, padding:"4px 18px", fontSize:12, fontWeight:700, color:S.teal, letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:12 }}>
//             Benefits
//           </div>
//           <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:"#fff", marginBottom:14 }}>
//             More Than Just Care
//           </h2>
//           <p style={{ color:"rgba(255,255,255,0.7)", maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>
//             Our baby care attendants offer invaluable support that promotes a smoother, more confident transition into parenthood.
//           </p>
//         </div>

//         <div className="bc-benefits-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
//           {benefits.map((b,i) => (
//             <div
//               key={i}
//               style={{
//                 background:"rgba(255,255,255,0.08)", backdropFilter:"blur(12px)",
//                 border:"1px solid rgba(255,255,255,0.15)",
//                 borderRadius:18, padding:"40px 28px", textAlign:"center",
//                 transition:"transform 0.3s, background 0.3s",
//               }}
//               onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-8px)"; e.currentTarget.style.background="rgba(255,255,255,0.14)"; }}
//               onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)";    e.currentTarget.style.background="rgba(255,255,255,0.08)"; }}
//             >
//               <IC size={64} bg="rgba(43,191,191,0.2)" shadow="0 4px 20px rgba(43,191,191,0.3)">{b.icon}</IC>
//               <h3 style={{ color:"#fff", fontWeight:700, fontSize:18, marginBottom:14 }}>{b.title}</h3>
//               <p style={{ color:"rgba(255,255,255,0.72)", fontSize:14, lineHeight:1.8 }}>{b.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Extra highlight row */}
//         <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24, marginTop:28 }}>
//           {[
//             { emoji:"🏅", title:"Background-Verified Staff",    desc:"Every attendant passes a thorough criminal background check and credential verification process before joining our team." },
//             { emoji:"📋", title:"Detailed Daily Progress Reports", desc:"Receive comprehensive updates on your baby's feeding, sleeping, and development after every shift, keeping you fully informed." },
//           ].map((c,i) => (
//             <div key={i} style={{ background:"rgba(43,191,191,0.12)", border:"1px solid rgba(43,191,191,0.25)", borderRadius:14, padding:"24px 26px", display:"flex", gap:18, alignItems:"flex-start",
//               transition:"transform 0.3s" }}
//               onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
//               onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
//             >
//               <div style={{ fontSize:36, flexShrink:0 }}>{c.emoji}</div>
//               <div>
//                 <h4 style={{ color:"#fff", fontWeight:700, marginBottom:8, fontSize:15 }}>{c.title}</h4>
//                 <p style={{ color:"rgba(255,255,255,0.68)", fontSize:13, lineHeight:1.7 }}>{c.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 5 — Why Choose Us (Gradient BG)
// ───────────────────────────────────────── */
// const WhyUsSection = () => {
//   const items = [
//     { icon:Icons.shield, title:"Fully Vetted & Insured",       desc:"All attendants are background-checked, insured, and certified in infant CPR and first aid for complete peace of mind." },
//     { icon:Icons.award,  title:"Award-Winning Care Standards", desc:"Our services meet the highest standards of newborn care, recognised by leading paediatric health organisations." },
//     { icon:Icons.clock,  title:"Flexible 24/7 Availability",   desc:"Whether you need daytime, overnight, or full-time support, we schedule care around your family's needs." },
//     { icon:Icons.heart,  title:"Compassionate & Warm Team",    desc:"Our attendants are not just professionals—they are warm, caring individuals who genuinely love working with babies." },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradSection }}>
//       <div className="container">
//         <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
//           {/* Left */}
//           <div>
//             <div className="bc-section-tag">Why Choose Us</div>
//             <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
//               The MediPlace Difference in Baby Care
//             </h2>
//             <p style={{ color:S.gray, lineHeight:1.85, marginBottom:32 }}>
//               We go beyond standard care — combining clinical expertise with genuine warmth to give your family an experience that feels personal, safe, and truly supportive from day one.
//             </p>
//             <div className="bc-why-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
//               {items.map((it,i) => (
//                 <div key={i} className="bc-why-item">
//                   <div style={{ flexShrink:0, marginTop:2 }}>{it.icon}</div>
//                   <div>
//                     <div style={{ fontWeight:700, color:S.dark, fontSize:13, marginBottom:4 }}>{it.title}</div>
//                     <div style={{ color:S.gray, fontSize:12, lineHeight:1.6 }}>{it.desc}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right image */}
//           <div style={{ position:"relative", animation:"bcSlideR 0.8s ease both" }}>
//             <div style={{ borderRadius:22, overflow:"hidden", boxShadow:"0 20px 60px rgba(43,191,191,0.2)", aspectRatio:"4/3" }}>
//               <img
//                 src="https://images.unsplash.com/photo-1492725764893-90b3794312ac?w=700&q=80"
//                 alt="Parent and newborn with professional baby care support"
//                 style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
//                 loading="lazy"
//                 decoding="async"
//                 onError={imgBcOnError}
//               />
//             </div>
//             {/* Teal gradient overlay strip */}
//             <div style={{
//               position:"absolute", bottom:0, left:0, right:0,
//               background:"linear-gradient(to top, rgba(43,191,191,0.7), transparent)",
//               borderRadius:"0 0 22px 22px", padding:"30px 24px 24px",
//             }}>
//               <div style={{ color:"#fff", fontWeight:700, fontSize:16 }}>🍼 Professional Newborn Care</div>
//               <div style={{ color:"rgba(255,255,255,0.8)", fontSize:13 }}>Trusted by 500+ families across India</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 6 — Process Steps
// ───────────────────────────────────────── */
// const ProcessSection = () => {
//   const steps = [
//     { icon:Icons.phone,      title:"Initial Consultation", desc:"A friendly call to understand your needs, timeline, and any special requirements for your baby and family." },
//     { icon:Icons.assessment, title:"Assessment & Matching",desc:"We assess your needs thoroughly and match you with the most suitable certified attendant for your family." },
//     { icon:Icons.meet,       title:"Meet Your Attendant",  desc:"Before care begins, meet your attendant in person or virtually to ensure you feel completely at ease." },
//     { icon:Icons.begin,      title:"Begin Care",           desc:"Your chosen attendant starts providing professional, gentle support for your baby, right at home." },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradBanner }}>
//       <div className="container">
//         <div style={{ textAlign:"center", marginBottom:60 }}>
//           <div className="bc-section-tag">How It Works</div>
//           <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
//             Your Path to Expert Baby Care
//           </h2>
//           <p style={{ color:S.gray, maxWidth:460, margin:"0 auto", lineHeight:1.8 }}>
//             A simple, transparent process designed to connect you with the perfect certified baby care attendant.
//           </p>
//         </div>

//         <div className="bc-process-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:28, position:"relative" }}>
//           {/* connector line */}
//           <div style={{ position:"absolute", top:27, left:"12%", right:"12%", height:2, background:`linear-gradient(to right,${S.teal},${S.tealDark})`, opacity:0.22, zIndex:0 }} />
//           {steps.map((s,i) => (
//             <div key={i} className="bc-process-step">
//               <div style={{ width:54, height:54, borderRadius:"50%", background:S.tealLight, border:`2px solid ${S.teal}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", position:"relative", zIndex:1, boxShadow:`0 4px 16px rgba(43,191,191,0.25)` }}>
//                 {s.icon}
//               </div>
//               <div style={{ width:24, height:24, borderRadius:"50%", background:S.gradAccent, color:"#fff", fontSize:12, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", margin:"-12px auto 18px", position:"relative", zIndex:2, boxShadow:`0 2px 10px rgba(43,191,191,0.4)` }}>
//                 {i+1}
//               </div>
//               <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:10 }}>{s.title}</h4>
//               <p style={{ color:S.gray, fontSize:13, lineHeight:1.65 }}>{s.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* CTA below steps */}
//         <div style={{ textAlign:"center", marginTop:48 }}>
//           <button className="bc-shimmer-btn">Start Your Journey Today</button>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 7 — Meet the Team
// ───────────────────────────────────────── */
// const TeamSection = () => {
//   const team = [
//     { name:"Priya Sharma",  role:"Senior Baby Care Specialist", exp:"8 yrs exp", avatar:"https://randomuser.me/api/portraits/women/44.jpg", tags:["Newborn Care","CPR Certified","Night Shift"] },
//     { name:"Asha Nair",     role:"Certified Infant Nurse",      exp:"6 yrs exp", avatar:"https://randomuser.me/api/portraits/women/68.jpg", tags:["NICU Experience","Lactation","Soothing"] },
//     { name:"Sunita Devi",   role:"Postpartum Care Expert",      exp:"10 yrs exp",avatar:"https://randomuser.me/api/portraits/women/32.jpg", tags:["Postpartum","Sleep Training","Nutrition"] },
//     { name:"Meena Pillai",  role:"Newborn Care Attendant",      exp:"5 yrs exp", avatar:"https://randomuser.me/api/portraits/women/52.jpg", tags:["Bathing","Hygiene","Developmental"] },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign:"center", marginBottom:56 }}>
//           <div className="bc-section-tag">Our Team</div>
//           <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
//             Meet Our Certified Specialists
//           </h2>
//           <p style={{ color:S.gray, maxWidth:500, margin:"0 auto", lineHeight:1.8 }}>
//             Our team of dedicated baby care professionals bring years of certified experience and a genuine love for newborn care to every family they serve.
//           </p>
//         </div>
//         <div className="bc-team-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24 }}>
//           {team.map((m,i) => (
//             <div key={i} className="bc-team-card">
//               <div style={{ position:"relative", overflow:"hidden" }}>
//                 <img src={m.avatar} alt={m.name} style={{ width:"100%", height:200, objectFit:"cover", display:"block", transition:"transform 0.4s" }}
//                   onMouseEnter={e=>e.target.style.transform="scale(1.07)"}
//                   onMouseLeave={e=>e.target.style.transform="scale(1)"}
//                 />
//                 <div style={{ position:"absolute", top:12, right:12, background:S.gradAccent, color:"#fff", fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:20 }}>{m.exp}</div>
//               </div>
//               <div style={{ padding:"20px 18px" }}>
//                 <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:4 }}>{m.name}</h4>
//                 <p style={{ color:S.teal, fontSize:12, fontWeight:600, marginBottom:12 }}>{m.role}</p>
//                 <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
//                   {m.tags.map(t => (
//                     <span key={t} style={{ background:S.tealLight, color:S.teal, fontSize:10, padding:"3px 10px", borderRadius:20, fontWeight:600 }}>{t}</span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 8 — Testimonials
// ───────────────────────────────────────── */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);
//   const testimonials = [
//     { initials:"A.K.", name:"Anita Kumar",  role:"Parent, Bhubaneswar", text:"The attendant was so gentle and professional with our newborn. Having someone we completely trust for the first few weeks made all the difference and helped me feel like myself again.", rating:5 },
//     { initials:"P.S.", name:"Priya Sharma", role:"Parent, Chennai",      text:"The support we received was invaluable. Our attendant helped us establish a feeding routine and offered wonderful guidance that gave us real confidence as first-time parents.", rating:5 },
//     { initials:"R.M.", name:"Ritu Mehta",   role:"Parent, Mumbai",       text:"I was exhausted after delivery. Having a certified baby care attendant at home was the best decision we made. She was patient, warm, and an absolute expert with our son.", rating:5 },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradSection }}>
//       <div className="container">
//         <div style={{ textAlign:"center", marginBottom:50 }}>
//           <div className="bc-section-tag">Testimonials</div>
//           <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
//             Voices from Our Happy Families
//           </h2>
//           <p style={{ color:S.gray, maxWidth:480, margin:"0 auto", lineHeight:1.8 }}>
//             Hear from parents who have found confidence and peace of mind with our baby care attendants.
//           </p>
//         </div>
//         <div style={{ maxWidth:880, margin:"0 auto", position:"relative" }}>
//           <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
//             {[active,(active+1)%testimonials.length].map(idx => {
//               const t = testimonials[idx];
//               return (
//                 <div key={idx} style={{ background:"#fff", borderRadius:18, padding:"34px 28px", boxShadow:"0 6px 32px rgba(0,0,0,0.09)", position:"relative", overflow:"hidden" }}>
//                   {/* accent line */}
//                   <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:S.gradAccent }} />
//                   <div style={{ fontSize:42, color:S.teal, lineHeight:1, marginBottom:12, fontFamily:"Georgia,serif" }}>"</div>
//                   <div style={{ display:"flex", gap:2, marginBottom:14 }}>
//                     {Array(t.rating).fill(0).map((_,i)=><span key={i}>{Icons.star}</span>)}
//                   </div>
//                   <p style={{ color:S.gray, fontSize:14, lineHeight:1.85, marginBottom:24 }}>{t.text}</p>
//                   <div style={{ display:"flex", alignItems:"center", gap:12 }}>
//                     <div style={{ width:44, height:44, borderRadius:"50%", background:`linear-gradient(135deg,${S.teal},${S.tealDark})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:"#fff", fontSize:13 }}>
//                       {t.initials}
//                     </div>
//                     <div>
//                       <div style={{ fontWeight:700, color:S.dark, fontSize:14 }}>{t.name}</div>
//                       <div style={{ color:S.teal, fontSize:12 }}>{t.role}</div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           {[-1,1].map((dir,i)=>(
//             <button key={i} onClick={()=>setActive(p=>(p+dir+testimonials.length)%testimonials.length)}
//               style={{ position:"absolute", top:"50%", [dir===-1?"left":"right"]:-52, transform:"translateY(-50%)",
//                 background:S.gradAccent, border:"none", color:"#fff", width:40, height:40, borderRadius:"50%", cursor:"pointer", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 4px 16px rgba(43,191,191,0.35)` }}>
//               {dir===-1?"‹":"›"}
//             </button>
//           ))}
//           <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:28 }}>
//             {testimonials.map((_,i)=>(
//               <button key={i} onClick={()=>setActive(i)}
//                 style={{ width:i===active?28:10, height:10, borderRadius:5, border:"none", background:i===active?S.teal:"#ccc", cursor:"pointer", padding:0, transition:"all 0.3s" }} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 9 — FAQ
// ───────────────────────────────────────── */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);
//   const faqs = [
//     { q:"Are your baby care attendants certified?",            a:"Yes. All attendants hold professional certifications in infant care, first aid, and CPR. They also pass thorough criminal background checks and credential verification before joining our team." },
//     { q:"What services do you offer?",                         a:"We provide feeding and nutrition support, bathing and hygiene, nighttime care, soothing, health monitoring, postpartum support, and guided developmental activities for newborns and infants." },
//     { q:"Do you offer overnight and 24/7 care?",               a:"Absolutely. We offer flexible scheduling including overnight, daytime, and full-time 24/7 care arrangements, tailored to suit each family's schedule and needs." },
//     { q:"How do you match families with attendants?",          a:"After your initial consultation, our care coordinators carefully assess your baby's needs and your preferences to match you with the most suitable certified attendant from our team." },
//     { q:"What is the cost of baby care attendant services?",   a:"Pricing is tailored based on your specific care requirements, duration, and schedule. Please contact us for a personalised quote and a free consultation with a care specialist." },
//     { q:"Can I meet the attendant before care begins?",        a:"Yes, we strongly encourage a meet-and-greet before care starts, either in person or virtually, so you feel completely comfortable and confident with your chosen attendant." },
//   ];
//   return (
//     <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradBanner }}>
//       <div className="container">
//         <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"start" }}>
//           {/* Left */}
//           <div>
//             <div className="bc-section-tag">FAQ</div>
//             <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
//               Common Questions from Parents
//             </h2>
//             <p style={{ color:S.gray, lineHeight:1.85, marginBottom:32 }}>
//               We understand you have questions. Here are the most common queries from parents just like you, answered clearly and honestly.
//             </p>
//             {/* Info card */}
//             <div style={{ background:S.gradAccent, borderRadius:18, padding:"30px 26px", color:"#fff" }}>
//               <div style={{ fontSize:36, marginBottom:10 }}>🤝</div>
//               <h3 style={{ fontWeight:700, fontSize:18, marginBottom:10 }}>Still Have Questions?</h3>
//               <p style={{ opacity:0.85, fontSize:13, lineHeight:1.7, marginBottom:20 }}>
//                 Our care team is here to help. Reach out for a free, no-obligation consultation and get all the answers you need.
//               </p>
//               <button style={{ background:"#fff", color:S.teal, border:"none", padding:"11px 26px", borderRadius:8, fontWeight:700, fontSize:14, cursor:"pointer", transition:"transform 0.2s" }}
//                 onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
//                 onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
//                 Contact Us Today
//               </button>
//             </div>
//           </div>

//           {/* Right — accordion */}
//           <div>
//             {faqs.map((f,i)=>(
//               <div key={i} className="bc-faq-item">
//                 <button className="bc-faq-btn" onClick={()=>setOpenIdx(openIdx===i?null:i)}>
//                   <span style={{ fontWeight:600, color:openIdx===i?S.teal:S.dark, fontSize:15 }}>{f.q}</span>
//                   <span style={{ color:S.teal, fontSize:24, transform:openIdx===i?"rotate(45deg)":"rotate(0)", transition:"transform 0.25s", flexShrink:0, marginLeft:16 }}>+</span>
//                 </button>
//                 {openIdx===i && (
//                   <div style={{ paddingBottom:20, color:S.gray, lineHeight:1.8, fontSize:14, animation:"bcFadeUp 0.3s ease" }}>
//                     {f.a}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────
//    SECTION 10 — Bottom CTA
// ───────────────────────────────────────── */
// const CTASection = () => (
//   <section className="bc-reveal" style={{ padding:"90px 0", background:S.gradCta, position:"relative", overflow:"hidden", textAlign:"center" }}>
//     <div style={{ position:"absolute", top:-60, right:-60, width:300, height:300, borderRadius:"50%", background:"rgba(43,191,191,0.12)", pointerEvents:"none" }} />
//     <div style={{ position:"absolute", bottom:-80, left:-50, width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
//     <div className="container" style={{ position:"relative", zIndex:1 }}>
//       <div style={{ display:"inline-flex", gap:8, alignItems:"center", background:"rgba(43,191,191,0.2)", border:"1px solid rgba(43,191,191,0.4)", borderRadius:30, padding:"6px 20px", marginBottom:20 }}>
//         <span style={{ color:S.teal, fontSize:14 }}>🍼</span>
//         <span style={{ color:"rgba(255,255,255,0.9)", fontSize:12, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>Get Started Today</span>
//       </div>
//       <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(26px,3.5vw,44px)", fontWeight:700, color:"#fff", maxWidth:700, margin:"0 auto 16px" }}>
//         Take the First Step to{" "}
//         <span style={{ color:"#e8f9f9" }}>Peaceful Parenthood</span>
//       </h2>
//       <p style={{ color:"rgba(255,255,255,0.78)", maxWidth:540, margin:"0 auto 40px", lineHeight:1.85, fontSize:15 }}>
//         Let our certified baby care attendants provide the professional support and gentle care your family deserves. Contact us today for a free consultation.
//       </p>
//       <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
//         <button className="bc-shimmer-btn" style={{ padding:"15px 42px", fontSize:16 }}>
//           Request Free Consultation
//         </button>
//         <button className="bc-outline-btn" style={{ borderColor:"rgba(255,255,255,0.5)", color:"#fff", padding:"15px 36px", fontSize:16 }}>
//           View Our Services
//         </button>
//       </div>
//       {/* Trust row */}
//       <div style={{ display:"flex", justifyContent:"center", gap:36, marginTop:44, flexWrap:"wrap" }}>
//         {["✓ No Obligation","✓ Free Consultation","✓ Certified Professionals","✓ Flexible Scheduling"].map((t,i)=>(
//           <div key={i} style={{ color:"rgba(255,255,255,0.75)", fontSize:13, fontWeight:600 }}>{t}</div>
//         ))}
//       </div>
//     </div>
//   </section>
// );

// const BcRevealInit = () => {
//   useEffect(() => {
//     const nodes = document.querySelectorAll(".bc-reveal");
//     if (!nodes.length) return undefined;
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((en) => {
//           if (en.isIntersecting) en.target.classList.add("bc-inview");
//         });
//       },
//       { threshold: 0.07, rootMargin: "0px 0px -28px 0px" }
//     );
//     nodes.forEach((n) => io.observe(n));
//     return () => io.disconnect();
//   }, []);
//   return null;
// };

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const BabyCareAttendant = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{careersBannerHeroCss}</style>
//       <style>{globalCss}</style>
//       <style>{subpagesHomeAlignCss}</style>
//       <BcRevealInit />
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="hh-page lt-home-type">
//           <HeroSection />
//           <StatsSection />
//           <PartnerSection />
//           <BenefitsSection />
//           <WhyUsSection />
//           <ProcessSection />
//           <TeamSection />
//           <TestimonialsSection />
//           <FAQSection />
//           <CTASection />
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
import {
  LineIconUsers,
  LineIconMedal,
  LineIconHeart,
  LineIconMoon,
  LineIconClipboard,
  LineIconBabyBottle,
  LineIconHandshake,
  LineIconCheck,
} from "../components/PageLineIcons";

/* ═══════════════════════════════════════════
   DESIGN TOKENS — Soft Baby Palette
   Primary   Baby Sky Blue   #8EDAF2
   Secondary Soft Mint       #B8F2E6
   Accent    Warm Peach      #FFD6C9
   Highlight Powder Lavender #DCCEF9
   Background Cloud White    #F9FCFD
   Text Dark Deep Slate      #2F4858
═══════════════════════════════════════════ */
const S = {
  /* Core palette */
  blue:        "#8EDAF2",
  blueDark:    "#5DC4E8",
  blueLight:   "#E6F7FD",
  mint:        "#B8F2E6",
  mintDark:    "#7FE5CE",
  mintLight:   "#E8FBF6",
  peach:       "#FFD6C9",
  peachDark:   "#FFB89E",
  peachLight:  "#FFF0EB",
  lavender:    "#DCCEF9",
  lavDark:     "#C0ADEE",
  lavLight:    "#F4F0FE",
  bg:          "#F9FCFD",
  dark:        "#2F4858",
  gray:        "#4A6572",
  grayLight:   "#7A95A3",
  white:       "#FFFFFF",

  /* Gradients */
  gradHero:     "linear-gradient(140deg, #E6F7FD 0%, #D4F3FB 50%, #E8FBF6 100%)",
  gradSection:  "linear-gradient(160deg, #F9FCFD 0%, #E6F7FD 48%, #E8FBF6 100%)",
  gradBenefits: "linear-gradient(155deg, #3a7ca5 0%, #5DC4E8 42%, #8EDAF2 88%)",
  gradStats:    "linear-gradient(135deg, #8EDAF2 0%, #B8F2E6 100%)",
  gradCta:      "linear-gradient(140deg, #5DC4E8 0%, #8EDAF2 40%, #B8F2E6 100%)",
  gradAccent:   "linear-gradient(135deg, #8EDAF2 0%, #5DC4E8 100%)",
  gradCard:     "linear-gradient(135deg, #ffffff 0%, #E6F7FD 100%)",
  gradPeach:    "linear-gradient(135deg, #FFD6C9 0%, #FFB89E 100%)",
  gradLav:      "linear-gradient(135deg, #DCCEF9 0%, #C0ADEE 100%)",
  gradMint:     "linear-gradient(135deg, #B8F2E6 0%, #7FE5CE 100%)",
};

/* Careers-style hero banner CSS — updated to baby sky palette */
const careersBannerHeroCss = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');

  @keyframes cr-fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cr-float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-10px); }
  }

  .cr-hero {
    background: ${S.gradHero};
    min-height: 460px;
    overflow: hidden;
    position: relative;
  }
  .cr-hero::before {
    content: '';
    position: absolute;
    right: -60px; bottom: -60px;
    width: 340px; height: 340px;
    border-radius: 50%;
    background: rgba(142,218,242,0.12);
    pointer-events: none;
  }
  .cr-hero-inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 70px 28px;
    display: flex;
    align-items: center;
    gap: 48px;
  }
  .cr-hero-copy { flex: 1; animation: cr-fadeUp 0.7s ease both; }
  .cr-hero-copy h1 {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 800;
    line-height: 1.12;
    color: ${S.dark};
    margin-bottom: 16px;
  }
  .cr-hero-copy h1 em { color: ${S.blueDark}; font-style: normal; }
  .cr-hero-copy p {
    font-size: 15.5px;
    color: ${S.gray};
    line-height: 1.75;
    max-width: 440px;
    margin-bottom: 28px;
  }
  .cr-hero-img {
    flex: 0 0 400px;
    animation: cr-float 4.5s ease-in-out infinite, cr-fadeUp 0.9s ease both 0.15s;
  }
  .cr-hero-img img {
    width: 100%;
    border-radius: 20px 20px 20px 60px;
    object-fit: cover;
    height: 320px;
    box-shadow: 0 20px 48px rgba(142,218,242,0.28);
  }
  .cr-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: ${S.blueDark};
    color: #fff;
    border: none;
    padding: 13px 28px;
    border-radius: 50px;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    text-decoration: none;
    transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
  }
  .cr-btn:hover {
    background: #3aafda;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(93,196,232,0.38);
  }
  @media (max-width: 820px) {
    .cr-hero-inner { flex-direction: column; text-align: center; }
    .cr-hero-img { display: none; }
    .cr-hero-copy p { margin-left: auto; margin-right: auto; }
  }
`;

/* Global animations & utility classes */
const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

  @keyframes bcFadeUp  { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes bcFadeIn  { from { opacity:0; } to { opacity:1; } }
  @keyframes bcSlideL  { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:translateX(0); } }
  @keyframes bcSlideR  { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
  @keyframes bcFloat   { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-10px); } }
  @keyframes bcShimmer { 0%  { background-position:-200% center; }
                         100%{ background-position:200% center; } }

  .bc-reveal { opacity:0; transform:translateY(26px); transition:opacity .65s ease, transform .65s ease; }
  .bc-reveal.bc-inview { opacity:1; transform:translateY(0); }

  .bc-section-tag {
    display:inline-block;
    background:${S.blueLight};
    color:${S.blueDark};
    border-radius:20px; padding:4px 16px;
    font-size:12px; font-weight:700;
    letter-spacing:1.5px; text-transform:uppercase; margin-bottom:12px;
  }

  .bc-stat-number {
    font-family:'Playfair Display',serif;
    font-size:2.8rem; font-weight:700;
    background:linear-gradient(135deg,#fff 0%,${S.mint} 100%);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
    line-height:1;
  }

  /* Primary shimmer button — sky blue → mint */
  .bc-shimmer-btn {
    background-size:200% auto;
    background-image:linear-gradient(135deg,${S.blue} 0%,${S.mint} 50%,${S.blue} 100%);
    animation:bcShimmer 3s linear infinite;
    color:${S.dark}; border:none; padding:14px 36px; border-radius:50px;
    font-weight:700; font-size:15px; cursor:pointer; letter-spacing:0.5px;
    transition:transform 0.2s, box-shadow 0.2s;
  }
  .bc-shimmer-btn:hover { transform:translateY(-3px); box-shadow:0 10px 30px rgba(142,218,242,0.45); }

  .bc-outline-btn {
    border:2px solid ${S.blue}; color:${S.dark}; padding:12px 30px; border-radius:8px;
    font-weight:700; font-size:15px; background:transparent; cursor:pointer;
    transition:all 0.25s;
  }
  .bc-outline-btn:hover { background:${S.blue}; color:${S.dark}; transform:translateY(-2px); }

  .bc-service-card {
    background:#fff; border-radius:16px; padding:30px 22px; text-align:center;
    box-shadow:0 4px 24px rgba(142,218,242,0.12);
    transition:transform 0.3s, box-shadow 0.3s;
    position:relative; overflow:hidden;
  }
  .bc-service-card::before {
    content:''; position:absolute; bottom:0; left:0; right:0; height:3px;
    background:${S.gradAccent}; transform:scaleX(0); transform-origin:left;
    transition:transform 0.35s ease;
  }
  .bc-service-card:hover { transform:translateY(-8px); box-shadow:0 16px 48px rgba(142,218,242,0.28); }
  .bc-service-card:hover::before { transform:scaleX(1); }

  .bc-process-step {
    text-align:center; position:relative; z-index:1; padding:0 8px;
    transition:transform 0.3s;
  }
  .bc-process-step:hover { transform:translateY(-6px); }

  .bc-faq-item { border-bottom:1px solid #D4EFF9; overflow:hidden; }
  .bc-faq-btn {
    width:100%; background:none; border:none; padding:20px 0;
    cursor:pointer; display:flex; justify-content:space-between; align-items:center;
    text-align:left;
  }

  .bc-team-card {
    border-radius:16px; overflow:hidden;
    box-shadow:0 4px 24px rgba(142,218,242,0.15);
    transition:transform 0.3s, box-shadow 0.3s; background:#fff;
  }
  .bc-team-card:hover { transform:translateY(-8px); box-shadow:0 20px 50px rgba(142,218,242,0.3); }

  .bc-counter-card {
    text-align:center; padding:36px 24px; border-radius:16px;
    background:rgba(255,255,255,0.22); backdrop-filter:blur(10px);
    border:1px solid rgba(255,255,255,0.35);
    transition:transform 0.3s, background 0.3s;
  }
  .bc-counter-card:hover { transform:translateY(-6px); background:rgba(255,255,255,0.34); }

  .bc-why-item {
    display:flex; gap:16px; padding:22px; border-radius:14px;
    background:#fff; box-shadow:0 3px 18px rgba(142,218,242,0.12);
    transition:transform 0.3s, box-shadow 0.3s;
    border-left:4px solid ${S.blue};
  }
  .bc-why-item:hover { transform:translateX(6px); box-shadow:0 8px 30px rgba(142,218,242,0.25); }

  @media(max-width:900px){
    .bc-partner-grid { grid-template-columns:1fr !important; }
    .bc-benefits-grid { grid-template-columns:1fr 1fr !important; }
    .bc-process-grid  { grid-template-columns:1fr 1fr !important; }
    .bc-stats-grid    { grid-template-columns:1fr 1fr !important; }
    .bc-team-grid     { grid-template-columns:1fr 1fr !important; }
    .bc-why-grid      { grid-template-columns:1fr !important; }
  }
  @media(max-width:600px){
    .bc-benefits-grid,.bc-process-grid,.bc-stats-grid,.bc-team-grid { grid-template-columns:1fr !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .cr-hero-img { animation: none !important; }
    .bc-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
    .bc-reveal.bc-inview { opacity: 1 !important; transform: none !important; }
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .bc-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .bc-img-animate.delay-1 { animation-delay: 0.2s; }
  .bc-img-animate.delay-2 { animation-delay: 0.4s; }
  .bc-img-animate.delay-3 { animation-delay: 0.6s; }
  .bc-img-animate.delay-4 { animation-delay: 0.8s; }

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
  img[class*="bc-img"],
  img[data-bc-animated] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  img[class*="bc-img"]:hover,
  img[data-bc-animated]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(93, 196, 232, 0.3));
  }

  /* Image container glow effects */
  .bc-img-glow {
    position: relative;
    overflow: hidden;
  }

  .bc-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(93, 196, 232, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }
`;

/* Icon Circle */
const IC = ({ children, size = 56, bg, shadow }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: bg || S.blueLight,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 16px", flexShrink: 0,
    boxShadow: shadow || `0 4px 16px rgba(142,218,242,0.28)`,
  }}>{children}</div>
);

/* SVG Icons — recoloured to sky-blue palette */
const Icons = {
  feeding: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 3C9 3 7 5 7 8v2h10V8c0-3-2-5-5-5z" fill={S.blue}/><rect x="7" y="10" width="10" height="8" rx="2" fill={S.blue} opacity=".7"/><path d="M10 18v2m4-2v2" stroke={S.blue} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  bathing: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M4 12h16v3a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6v-3z" fill={S.blue}/><path d="M7 12V7a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3v1" stroke={S.blue} strokeWidth="1.8" strokeLinecap="round" fill="none"/><circle cx="17" cy="7" r="1.5" fill={S.blue} opacity=".6"/></svg>,
  nighttime: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill={S.lavender}/></svg>,
  soothing: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.peach}/><path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none"/></svg>,
  peace: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="2"/><path d="M12 3v18M3.9 7.5l16.2 9M3.9 16.5l16.2-9" stroke="#fff" strokeWidth="1.8"/></svg>,
  rest: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h18" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>,
  guidance: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="#fff"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#fff" opacity=".8"/></svg>,
  phone: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.blue}/></svg>,
  assessment: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.blue} strokeWidth="1.8" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={S.blue} strokeWidth="1.5" strokeLinecap="round"/></svg>,
  meet: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><circle cx="9" cy="7" r="3" fill={S.blue}/><circle cx="17" cy="9" r="2.5" fill={S.blue} opacity=".6"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.blue}/><path d="M16 15c2.5 0 5 1.5 5 5" stroke={S.blue} strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>,
  begin: <svg width="26" height="26" fill="none" viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z" fill={S.mint}/><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none"/></svg>,
  star: <svg width="16" height="16" viewBox="0 0 24 24" fill={S.peachDark}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>,
  check: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={S.blueDark} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  checkW: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  shield: <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={S.blue} opacity=".15" stroke={S.blue} strokeWidth="1.8"/><path d="M9 12l2 2 4-4" stroke={S.blue} strokeWidth="2" strokeLinecap="round" fill="none"/></svg>,
  clock: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={S.lavDark} strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 6 12 12 16 14"/></svg>,
  heart: <svg width="26" height="26" viewBox="0 0 24 24" fill={S.peach}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  award: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={S.mint} strokeWidth="1.8"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
  leaf: <svg width="26" height="26" viewBox="0 0 24 24" fill={S.mintDark} opacity=".9"><path d="M17 8C8 10 5.9 16.17 3.82 19.34a1 1 0 0 0 1.38 1.38C8.6 18.7 14.8 16.6 17 8zM3.82 19.34L6 17"/></svg>,
};

const imgBcOnError = (e) => {
  const el = e.currentTarget;
  el.onerror = null;
  el.src = "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=900&q=80";
};

/* ─────────────────────────────────────────
   SECTION 1 — Hero
───────────────────────────────────────── */
const HeroSection = () => (
  <section className="cr-hero">
    <div className="cr-hero-inner">
      <div className="cr-hero-copy">
        <h1>
          Expert Baby Care,<br />
          Your <em>Peace of Mind</em>
        </h1>
        <p>
          Our certified baby care attendants provide professional, gentle, and reliable support for newborns and infants — right in the comfort of your home, day and night.
        </p>
        <a href="/contact-us" className="cr-btn">
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M8 6l6 6-6 6" /></svg>
          Book a Consultation
        </a>
      </div>
      <div className="cr-hero-img">
        <img
          src="/assets/images/Baby Care Attendant/baby-care-attendant.jpg"
          alt="Baby care attendant supporting a newborn at home"
          className="bc-img-animate"
          loading="eager"
          decoding="async"
          onError={imgBcOnError}
        />
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   SECTION 2 — Stats Counter Strip
───────────────────────────────────────── */
const StatsSection = () => {
  const stats = [
    { num: "500+", label: "Families Served", icon: <LineIconUsers size={32} stroke={S.blueDark} /> },
    { num: "50+", label: "Certified Attendants", icon: <LineIconMedal size={32} stroke={S.blueDark} /> },
    { num: "98%", label: "Parent Satisfaction", icon: <LineIconHeart size={32} stroke={S.blueDark} /> },
    { num: "24/7", label: "Round-the-Clock Care", icon: <LineIconMoon size={32} stroke={S.blueDark} /> },
  ];
  return (
    <section className="bc-reveal" style={{ background: S.gradStats, padding:"50px 0" }}>
      <div className="container">
        <div className="bc-stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
          {stats.map((s,i) => (
            <div key={i} className="bc-counter-card" style={{ animationDelay:`${i*0.1}s` }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>{s.icon}</div>
              <div className="bc-stat-number">{s.num}</div>
              <div style={{ color:"rgba(47,72,88,0.75)", fontSize:13, marginTop:6, fontWeight:600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 3 — Partner in Early Parenthood + Services
───────────────────────────────────────── */
const PartnerSection = () => {
  const services = [
    { icon: Icons.feeding,   bg: S.blueLight,   title:"Feeding & Nutrition",        desc:"Expert assistance with breastfeeding, bottle feeding, and building a healthy nutrition routine for your newborn." },
    { icon: Icons.bathing,   bg: S.mintLight,   title:"Bathing & Hygiene",           desc:"Gentle bathing, diapering, cord care, and daily hygiene routines carried out with utmost care and warmth." },
    { icon: Icons.nighttime, bg: S.lavLight,    title:"Nighttime & Sleep Care",      desc:"Dedicated overnight support so parents can rest and recover, with safe sleep practices for your baby." },
    { icon: Icons.soothing,  bg: S.peachLight,  title:"Soothing & Comfort",          desc:"Calming techniques and expert soothing so your baby feels safe, loved, and content every moment." },
    { icon: Icons.heart,     bg: S.peachLight,  title:"Newborn Health Monitoring",   desc:"Routine monitoring of vitals, feeding schedules, and developmental cues for a healthy start to life." },
    { icon: Icons.leaf,      bg: S.mintLight,   title:"Postpartum Support",          desc:"Compassionate support for new mothers during the postpartum phase, promoting recovery and wellbeing." },
  ];
  const features = [
    { label:"Certified Professionals", desc:"Our team is composed of trained and certified baby care experts with verified backgrounds." },
    { label:"Flexible Scheduling",     desc:"We offer flexible scheduling to fit your family's unique needs, whether day, night, or full-time." },
    { label:"In-Home Comfort",         desc:"All care is provided in your own home for a stress-free, familiar environment for you and your baby." },
    { label:"Personalised Care Plans", desc:"Every family receives a custom care plan tailored specifically to their baby's individual needs." },
  ];

  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradSection }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div className="bc-section-tag">Our Services</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
            Comprehensive Baby Care Under One Roof
          </h2>
          <p style={{ color:S.gray, maxWidth:560, margin:"0 auto", lineHeight:1.8 }}>
            From feeding to nighttime care, our certified attendants handle every aspect of newborn care with professional expertise and genuine warmth.
          </p>
        </div>

        {/* Photo strip */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18, marginBottom:48 }}>
          {[
          {
            src:"/assets/images/Baby Care Attendant/baby-care-attendant1.jpg",
            alt:"Newborn care"
          },
          {
            src:"/assets/images/Baby Care Attendant/baby-care-attendant2.jpg",
            alt:"Parent holding baby"
          },
          {
            src:"/assets/images/Baby Care Attendant/baby-care-attendant3.jpg",
            alt:"Baby smiling"
          },
          ].map((ph,i) => (
            <div key={i} style={{ borderRadius:16, overflow:"hidden", aspectRatio:"5/3", boxShadow:"0 10px 32px rgba(142,218,242,0.22)", border:`2px solid rgba(255,255,255,0.9)` }}>
              <img src={ph.src} alt={ph.alt} className="bc-img-animate" style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} loading="lazy" onError={imgBcOnError} />
            </div>
          ))}
        </div>

        {/* Services grid — each card gets a soft accent colour */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, marginBottom:72 }}>
          {services.map((s,i) => (
            <div key={i} className="bc-service-card" style={{ animationDelay:`${i*0.08}s` }}>
              <IC bg={s.bg}>{s.icon}</IC>
              <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:10 }}>{s.title}</h4>
              <p style={{ color:S.gray, fontSize:13, lineHeight:1.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Partner Split */}
        <div className="bc-partner-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          {/* Left image */}
          <div style={{ position:"relative", animation:"bcSlideL 0.8s ease both" }}>
            <div style={{ borderRadius:20, overflow:"hidden", boxShadow:"0 16px 50px rgba(142,218,242,0.25)", aspectRatio:"4/3" }}>
              <img
                src="/assets/images/Baby Care Attendant/baby-care-attendant4.jpg"
                alt="Gentle newborn care"
                className="bc-img-animate"
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                loading="lazy" decoding="async" onError={imgBcOnError}
              />
            </div>
            {/* Accent badge */}
            <div style={{
              position:"absolute", bottom:-24, right:-24,
              background: S.gradAccent, borderRadius:16, padding:"20px 24px",
              boxShadow:"0 10px 32px rgba(142,218,242,0.4)", color:S.dark, textAlign:"center",
            }}>
              <div style={{ fontSize:28, fontWeight:800, fontFamily:"'Playfair Display',serif" }}>10+</div>
              <div style={{ fontSize:12, opacity:0.85 }}>Years of Experience</div>
            </div>
          </div>

          {/* Right text */}
          <div style={{ animation:"bcSlideR 0.8s ease both" }}>
            <div className="bc-section-tag">Why Choose Us</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(22px,3vw,34px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
              Your Trusted Partner in Early Parenthood
            </h2>
            <p style={{ color:S.gray, lineHeight:1.85, marginBottom:28 }}>
              We provide compassionate and professional baby care services to support new parents through one of life's most important transitions. Our attendants are trained to assist with all newborn needs with kindness and expertise.
            </p>
            {features.map((f,i) => (
              <div key={i} style={{ display:"flex", gap:12, marginBottom:16, alignItems:"flex-start" }}>
                <div style={{ width:22, height:22, borderRadius:"50%", background:S.blueLight, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>
                  {Icons.check}
                </div>
                <div>
                  <strong style={{ color:S.dark, fontSize:14 }}>{f.label}: </strong>
                  <span style={{ color:S.gray, fontSize:14 }}>{f.desc}</span>
                </div>
              </div>
            ))}
            <button className="bc-shimmer-btn" style={{ marginTop:12 }}>Explore All Services</button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 4 — Benefits (Deeper Blue BG)
───────────────────────────────────────── */
const BenefitsSection = () => {
  const benefits = [
    { icon:Icons.peace,    title:"Complete Peace of Mind",       desc:"Rest easy knowing your baby is in the care of a certified, thoroughly vetted professional who treats them like family." },
    { icon:Icons.rest,     title:"Rest & Recovery for Parents",  desc:"Our attendants provide invaluable nighttime care, allowing you to get the deep rest you need for your own recovery." },
    { icon:Icons.guidance, title:"Expert Guidance & Support",    desc:"Gain confidence as a new parent with helpful advice on feeding, sleep schedules, and developmental milestones." },
  ];
  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradBenefits, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-100, right:-80, width:400, height:400, borderRadius:"50%", background:"rgba(142,218,242,0.12)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:-80, left:-60, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.06)", pointerEvents:"none" }} />

      <div className="container" style={{ position:"relative", zIndex:1 }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ display:"inline-block", background:"rgba(142,218,242,0.22)", border:"1px solid rgba(142,218,242,0.45)", borderRadius:20, padding:"4px 18px", fontSize:12, fontWeight:700, color:"#d4f3fb", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:12 }}>
            Benefits
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:"#fff", marginBottom:14 }}>
            More Than Just Care
          </h2>
          <p style={{ color:"rgba(255,255,255,0.75)", maxWidth:520, margin:"0 auto", lineHeight:1.8 }}>
            Our baby care attendants offer invaluable support that promotes a smoother, more confident transition into parenthood.
          </p>
        </div>

        <div className="bc-benefits-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
          {benefits.map((b,i) => (
            <div key={i} style={{
              background:"rgba(255,255,255,0.1)", backdropFilter:"blur(12px)",
              border:"1px solid rgba(255,255,255,0.18)",
              borderRadius:18, padding:"40px 28px", textAlign:"center",
              transition:"transform 0.3s, background 0.3s",
            }}
              onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-8px)"; e.currentTarget.style.background="rgba(255,255,255,0.18)"; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform="translateY(0)";    e.currentTarget.style.background="rgba(255,255,255,0.1)"; }}
            >
              <IC size={64} bg="rgba(142,218,242,0.2)" shadow="0 4px 20px rgba(142,218,242,0.35)">{b.icon}</IC>
              <h3 style={{ color:"#fff", fontWeight:700, fontSize:18, marginBottom:14 }}>{b.title}</h3>
              <p style={{ color:"rgba(255,255,255,0.75)", fontSize:14, lineHeight:1.8 }}>{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Highlight row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24, marginTop:28 }}>
          {[
            { icon: <LineIconMedal size={36} stroke="#fff" />, title: "Background-Verified Staff", desc: "Every attendant passes a thorough criminal background check and credential verification process before joining our team." },
            { icon: <LineIconClipboard size={36} stroke="#fff" />, title: "Detailed Daily Progress Reports", desc: "Receive comprehensive updates on your baby's feeding, sleeping, and development after every shift, keeping you fully informed." },
          ].map((c,i) => (
            <div key={i} style={{ background:"rgba(142,218,242,0.15)", border:"1px solid rgba(142,218,242,0.3)", borderRadius:14, padding:"24px 26px", display:"flex", gap:18, alignItems:"flex-start", transition:"transform 0.3s" }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}
            >
              <div style={{ flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>{c.icon}</div>
              <div>
                <h4 style={{ color:"#fff", fontWeight:700, marginBottom:8, fontSize:15 }}>{c.title}</h4>
                <p style={{ color:"rgba(255,255,255,0.7)", fontSize:13, lineHeight:1.7 }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 5 — Why Choose Us
───────────────────────────────────────── */
const WhyUsSection = () => {
  const items = [
    { icon:Icons.shield, title:"Fully Vetted & Insured",        desc:"All attendants are background-checked, insured, and certified in infant CPR and first aid for complete peace of mind." },
    { icon:Icons.award,  title:"Award-Winning Care Standards",  desc:"Our services meet the highest standards of newborn care, recognised by leading paediatric health organisations." },
    { icon:Icons.clock,  title:"Flexible 24/7 Availability",    desc:"Whether you need daytime, overnight, or full-time support, we schedule care around your family's needs." },
    { icon:Icons.heart,  title:"Compassionate & Warm Team",     desc:"Our attendants are not just professionals—they are warm, caring individuals who genuinely love working with babies." },
  ];
  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          <div>
            <div className="bc-section-tag">Why Choose Us</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
              The MediPlace Difference in Baby Care
            </h2>
            <p style={{ color:S.gray, lineHeight:1.85, marginBottom:32 }}>
              We go beyond standard care — combining clinical expertise with genuine warmth to give your family an experience that feels personal, safe, and truly supportive from day one.
            </p>
            <div className="bc-why-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {items.map((it,i) => (
                <div key={i} className="bc-why-item">
                  <div style={{ flexShrink:0, marginTop:2 }}>{it.icon}</div>
                  <div>
                    <div style={{ fontWeight:700, color:S.dark, fontSize:13, marginBottom:4 }}>{it.title}</div>
                    <div style={{ color:S.gray, fontSize:12, lineHeight:1.6 }}>{it.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div style={{ position:"relative", animation:"bcSlideR 0.8s ease both" }}>
            <div style={{ borderRadius:22, overflow:"hidden", boxShadow:"0 20px 60px rgba(142,218,242,0.25)", aspectRatio:"4/3" }}>
              <img
                src="/assets/images/Baby Care Attendant/baby-care-attendant5.jpg"
                alt="Parent and newborn with professional baby care support"
                className="bc-img-animate"
                style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                loading="lazy" decoding="async" onError={imgBcOnError}
              />
            </div>
            <div style={{
              position:"absolute", bottom:0, left:0, right:0,
              background:`linear-gradient(to top, rgba(93,196,232,0.75), transparent)`,
              borderRadius:"0 0 22px 22px", padding:"30px 24px 24px",
            }}>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <LineIconBabyBottle size={22} stroke="#fff" />
                Professional Newborn Care
              </div>
              <div style={{ color:"rgba(255,255,255,0.85)", fontSize:13 }}>Trusted by 500+ families across India</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 6 — Process Steps
───────────────────────────────────────── */
const ProcessSection = () => {
  const steps = [
    { icon:Icons.phone,      title:"Initial Consultation",  desc:"A friendly call to understand your needs, timeline, and any special requirements for your baby and family." },
    { icon:Icons.assessment, title:"Assessment & Matching", desc:"We assess your needs thoroughly and match you with the most suitable certified attendant for your family." },
    { icon:Icons.meet,       title:"Meet Your Attendant",   desc:"Before care begins, meet your attendant in person or virtually to ensure you feel completely at ease." },
    { icon:Icons.begin,      title:"Begin Care",            desc:"Your chosen attendant starts providing professional, gentle support for your baby, right at home." },
  ];
  /* Step accent colours — one per step for visual variety */
  const stepBg = [S.blueLight, S.mintLight, S.lavLight, S.peachLight];
  const stepBorder = [S.blue, S.mint, S.lavender, S.peach];

  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradHero }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:60 }}>
          <div className="bc-section-tag">How It Works</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
            Your Path to Expert Baby Care
          </h2>
          <p style={{ color:S.gray, maxWidth:460, margin:"0 auto", lineHeight:1.8 }}>
            A simple, transparent process designed to connect you with the perfect certified baby care attendant.
          </p>
        </div>

        <div className="bc-process-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:28, position:"relative" }}>
          <div style={{ position:"absolute", top:27, left:"12%", right:"12%", height:2, background: S.gradAccent, opacity:0.3, zIndex:0 }} />
          {steps.map((s,i) => (
            <div key={i} className="bc-process-step">
              <div style={{ width:54, height:54, borderRadius:"50%", background:stepBg[i], border:`2px solid ${stepBorder[i]}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", position:"relative", zIndex:1, boxShadow:`0 4px 16px rgba(142,218,242,0.3)` }}>
                {s.icon}
              </div>
              <div style={{ width:24, height:24, borderRadius:"50%", background: S.gradAccent, color:S.dark, fontSize:12, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", margin:"-12px auto 18px", position:"relative", zIndex:2, boxShadow:"0 2px 10px rgba(142,218,242,0.45)" }}>
                {i+1}
              </div>
              <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:10 }}>{s.title}</h4>
              <p style={{ color:S.gray, fontSize:13, lineHeight:1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign:"center", marginTop:48 }}>
          <button className="bc-shimmer-btn">Start Your Journey Today</button>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 7 — Meet the Team
───────────────────────────────────────── */
const TeamSection = () => {
  const team = [
    { name:"Priya Sharma",  role:"Senior Baby Care Specialist", exp:"8 yrs exp",  avatar:"https://randomuser.me/api/portraits/women/44.jpg", tags:["Newborn Care","CPR Certified","Night Shift"],  tagColor: S.blueLight,  tagText: S.blueDark },
    { name:"Asha Nair",     role:"Certified Infant Nurse",      exp:"6 yrs exp",  avatar:"https://randomuser.me/api/portraits/women/68.jpg", tags:["NICU Experience","Lactation","Soothing"],     tagColor: S.mintLight,  tagText: S.mintDark },
    { name:"Sunita Devi",   role:"Postpartum Care Expert",      exp:"10 yrs exp", avatar:"https://randomuser.me/api/portraits/women/32.jpg", tags:["Postpartum","Sleep Training","Nutrition"],    tagColor: S.lavLight,   tagText: S.lavDark },
    { name:"Meena Pillai",  role:"Newborn Care Attendant",      exp:"5 yrs exp",  avatar:"https://randomuser.me/api/portraits/women/52.jpg", tags:["Bathing","Hygiene","Developmental"],         tagColor: S.peachLight, tagText: S.peachDark },
  ];
  /* Badge gradient per card */
  const badgeGrad = [S.gradAccent, S.gradMint, S.gradLav, S.gradPeach];

  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.bg }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div className="bc-section-tag">Our Team</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
            Meet Our Certified Specialists
          </h2>
          <p style={{ color:S.gray, maxWidth:500, margin:"0 auto", lineHeight:1.8 }}>
            Our team of dedicated baby care professionals bring years of certified experience and a genuine love for newborn care to every family they serve.
          </p>
        </div>
        <div className="bc-team-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24 }}>
          {team.map((m,i) => (
            <div key={i} className="bc-team-card">
              <div style={{ position:"relative", overflow:"hidden" }}>
                <img src={m.avatar} alt={m.name} style={{ width:"100%", height:200, objectFit:"cover", display:"block", transition:"transform 0.4s" }}
                  onMouseEnter={e=>e.target.style.transform="scale(1.07)"}
                  onMouseLeave={e=>e.target.style.transform="scale(1)"}
                />
                <div style={{ position:"absolute", top:12, right:12, background:badgeGrad[i], color:S.dark, fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:20 }}>{m.exp}</div>
              </div>
              <div style={{ padding:"20px 18px" }}>
                <h4 style={{ color:S.dark, fontWeight:700, fontSize:15, marginBottom:4 }}>{m.name}</h4>
                <p style={{ color:S.blueDark, fontSize:12, fontWeight:600, marginBottom:12 }}>{m.role}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {m.tags.map(t => (
                    <span key={t} style={{ background:m.tagColor, color:m.tagText, fontSize:10, padding:"3px 10px", borderRadius:20, fontWeight:600 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 8 — Testimonials
───────────────────────────────────────── */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const testimonials = [
    { initials:"A.K.", name:"Anita Kumar",  role:"Parent, Bhubaneswar", text:"The attendant was so gentle and professional with our newborn. Having someone we completely trust for the first few weeks made all the difference and helped me feel like myself again.", rating:5 },
    { initials:"P.S.", name:"Priya Sharma", role:"Parent, Chennai",      text:"The support we received was invaluable. Our attendant helped us establish a feeding routine and offered wonderful guidance that gave us real confidence as first-time parents.", rating:5 },
    { initials:"R.M.", name:"Ritu Mehta",   role:"Parent, Mumbai",       text:"I was exhausted after delivery. Having a certified baby care attendant at home was the best decision we made. She was patient, warm, and an absolute expert with our son.", rating:5 },
  ];
  /* Alternating accent lines per card */
  const accentLine = [S.gradAccent, S.gradMint];

  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradSection }}>
      <div className="container">
        <div style={{ textAlign:"center", marginBottom:50 }}>
          <div className="bc-section-tag">Testimonials</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,38px)", fontWeight:700, color:S.dark, marginBottom:14 }}>
            Voices from Our Happy Families
          </h2>
          <p style={{ color:S.gray, maxWidth:480, margin:"0 auto", lineHeight:1.8 }}>
            Hear from parents who have found confidence and peace of mind with our baby care attendants.
          </p>
        </div>
        <div style={{ maxWidth:880, margin:"0 auto", position:"relative" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
            {[active,(active+1)%testimonials.length].map((idx,ci) => {
              const t = testimonials[idx];
              return (
                <div key={idx} style={{ background:"#fff", borderRadius:18, padding:"34px 28px", boxShadow:"0 6px 32px rgba(142,218,242,0.15)", position:"relative", overflow:"hidden" }}>
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:4, background:accentLine[ci % 2] }} />
                  <div style={{ fontSize:42, color:S.blue, lineHeight:1, marginBottom:12, fontFamily:"Georgia,serif" }}>"</div>
                  <div style={{ display:"flex", gap:2, marginBottom:14 }}>
                    {Array(t.rating).fill(0).map((_,i)=><span key={i}>{Icons.star}</span>)}
                  </div>
                  <p style={{ color:S.gray, fontSize:14, lineHeight:1.85, marginBottom:24 }}>{t.text}</p>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:44, height:44, borderRadius:"50%", background: S.gradAccent, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:S.dark, fontSize:13 }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight:700, color:S.dark, fontSize:14 }}>{t.name}</div>
                      <div style={{ color:S.blueDark, fontSize:12 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {[-1,1].map((dir,i)=>(
            <button key={i} onClick={()=>setActive(p=>(p+dir+testimonials.length)%testimonials.length)}
              style={{ position:"absolute", top:"50%", [dir===-1?"left":"right"]:-52, transform:"translateY(-50%)",
                background: S.gradAccent, border:"none", color:S.dark, width:40, height:40, borderRadius:"50%", cursor:"pointer", fontSize:20, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 4px 16px rgba(142,218,242,0.4)" }}>
              {dir===-1?"‹":"›"}
            </button>
          ))}
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:28 }}>
            {testimonials.map((_,i)=>(
              <button key={i} onClick={()=>setActive(i)}
                style={{ width:i===active?28:10, height:10, borderRadius:5, border:"none", background:i===active?S.blue:"#cce8f4", cursor:"pointer", padding:0, transition:"all 0.3s" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 9 — FAQ
───────────────────────────────────────── */
const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const faqs = [
    { q:"Are your baby care attendants certified?",           a:"Yes. All attendants hold professional certifications in infant care, first aid, and CPR. They also pass thorough criminal background checks and credential verification before joining our team." },
    { q:"What services do you offer?",                        a:"We provide feeding and nutrition support, bathing and hygiene, nighttime care, soothing, health monitoring, postpartum support, and guided developmental activities for newborns and infants." },
    { q:"Do you offer overnight and 24/7 care?",              a:"Absolutely. We offer flexible scheduling including overnight, daytime, and full-time 24/7 care arrangements, tailored to suit each family's schedule and needs." },
    { q:"How do you match families with attendants?",         a:"After your initial consultation, our care coordinators carefully assess your baby's needs and your preferences to match you with the most suitable certified attendant from our team." },
    { q:"What is the cost of baby care attendant services?",  a:"Pricing is tailored based on your specific care requirements, duration, and schedule. Please contact us for a personalised quote and a free consultation with a care specialist." },
    { q:"Can I meet the attendant before care begins?",       a:"Yes, we strongly encourage a meet-and-greet before care starts, either in person or virtually, so you feel completely comfortable and confident with your chosen attendant." },
  ];
  return (
    <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradHero }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"start" }}>
          {/* Left */}
          <div>
            <div className="bc-section-tag">FAQ</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", fontWeight:700, color:S.dark, margin:"10px 0 16px" }}>
              Common Questions from Parents
            </h2>
            <p style={{ color:S.gray, lineHeight:1.85, marginBottom:32 }}>
              We understand you have questions. Here are the most common queries from parents just like you, answered clearly and honestly.
            </p>
            {/* Info card — warm peach accent */}
            <div style={{ background: S.gradPeach, borderRadius:18, padding:"30px 26px", color:S.dark }}>
              <div style={{ marginBottom: 10, display: "flex" }}><LineIconHandshake size={40} stroke={S.dark} /></div>
              <h3 style={{ fontWeight:700, fontSize:18, marginBottom:10, color:S.dark }}>Still Have Questions?</h3>
              <p style={{ opacity:0.8, fontSize:13, lineHeight:1.7, marginBottom:20 }}>
                Our care team is here to help. Reach out for a free, no-obligation consultation and get all the answers you need.
              </p>
              <button style={{ background:S.dark, color:"#fff", border:"none", padding:"11px 26px", borderRadius:8, fontWeight:700, fontSize:14, cursor:"pointer", transition:"transform 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-2px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                Contact Us Today
              </button>
            </div>
          </div>

          {/* Right — accordion */}
          <div>
            {faqs.map((f,i)=>(
              <div key={i} className="bc-faq-item">
                <button className="bc-faq-btn" onClick={()=>setOpenIdx(openIdx===i?null:i)}>
                  <span style={{ fontWeight:600, color:openIdx===i?S.blueDark:S.dark, fontSize:15 }}>{f.q}</span>
                  <span style={{ color:S.blueDark, fontSize:24, transform:openIdx===i?"rotate(45deg)":"rotate(0)", transition:"transform 0.25s", flexShrink:0, marginLeft:16 }}>+</span>
                </button>
                {openIdx===i && (
                  <div style={{ paddingBottom:20, color:S.gray, lineHeight:1.8, fontSize:14, animation:"bcFadeUp 0.3s ease" }}>
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   SECTION 10 — Bottom CTA
───────────────────────────────────────── */
const CTASection = () => (
  <section className="bc-reveal" style={{ padding:"90px 0", background: S.gradCta, position:"relative", overflow:"hidden", textAlign:"center" }}>
    <div style={{ position:"absolute", top:-60, right:-60, width:300, height:300, borderRadius:"50%", background:"rgba(184,242,230,0.2)", pointerEvents:"none" }} />
    <div style={{ position:"absolute", bottom:-80, left:-50, width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.08)", pointerEvents:"none" }} />
    <div className="container" style={{ position:"relative", zIndex:1 }}>
      <div style={{ display:"inline-flex", gap:8, alignItems:"center", background:"rgba(255,255,255,0.25)", border:"1px solid rgba(255,255,255,0.4)", borderRadius:30, padding:"6px 20px", marginBottom:20 }}>
        <LineIconBabyBottle size={16} stroke={S.dark} />
        <span style={{ color:S.dark, fontSize:12, fontWeight:700, letterSpacing:"1px", textTransform:"uppercase" }}>Get Started Today</span>
      </div>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(26px,3.5vw,44px)", fontWeight:700, color:S.dark, maxWidth:700, margin:"0 auto 16px" }}>
        Take the First Step to{" "}
        <span style={{ color:"#fff" }}>Peaceful Parenthood</span>
      </h2>
      <p style={{ color:"rgba(47,72,88,0.8)", maxWidth:540, margin:"0 auto 40px", lineHeight:1.85, fontSize:15 }}>
        Let our certified baby care attendants provide the professional support and gentle care your family deserves. Contact us today for a free consultation.
      </p>
      <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
        <button className="bc-shimmer-btn" style={{ padding:"15px 42px", fontSize:16 }}>
          Request Free Consultation
        </button>
        <button style={{ border:`2px solid ${S.dark}`, color:S.dark, padding:"15px 36px", fontSize:16, borderRadius:8, fontWeight:700, background:"rgba(255,255,255,0.35)", cursor:"pointer", transition:"all 0.25s" }}
          onMouseEnter={e=>{ e.currentTarget.style.background=S.dark; e.currentTarget.style.color="#fff"; }}
          onMouseLeave={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.35)"; e.currentTarget.style.color=S.dark; }}>
          View Our Services
        </button>
      </div>
      {/* Trust row */}
      <div style={{ display:"flex", justifyContent:"center", gap:36, marginTop:44, flexWrap:"wrap" }}>
        {["No Obligation", "Free Consultation", "Certified Professionals", "Flexible Scheduling"].map((t, i) => (
          <div key={i} style={{ color: "rgba(47,72,88,0.8)", fontSize: 13, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8 }}>
            <LineIconCheck size={14} stroke={S.blueDark} />
            {t}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* Intersection Observer for scroll reveals */
const BcRevealInit = () => {
  useEffect(() => {
    const nodes = document.querySelectorAll(".bc-reveal");
    if (!nodes.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => { entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add("bc-inview"); }); },
      { threshold: 0.07, rootMargin: "0px 0px -28px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return null;
};

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const BabyCareAttendant = () => {
  return (
    <>
      <CustomCursor />
      <style>{careersBannerHeroCss}</style>
      <style>{globalCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <BcRevealInit />
      <FloatingSupport />
      <div className="page-wrapper">
        <SiteHeader />
        <div className="hh-page lt-home-type">
          <HeroSection />
          <StatsSection />
          <PartnerSection />
          <BenefitsSection />
          <WhyUsSection />
          <ProcessSection />
          <TeamSection />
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