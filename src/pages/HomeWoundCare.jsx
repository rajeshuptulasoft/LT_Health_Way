// import React from "react"; 
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomeWoundCare = () => {
//   return (
//     <>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home Wound Care</h1>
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

// export const HomeWoundCare = () => {
//   const [active, setActive] = useState(0);
//   const [openFaq, setOpenFaq] = useState(null);

//   const testimonials = [
//     {
//       initials: "R.P.",
//       name: "R. Patra",
//       role: "Patient, Bhubaneswar",
//       text: "The nurse who visited our home in Bhubaneswar was fantastic. She provided professional care for my post-operative wound, cleaned it thoroughly without any complications. A truly reliable service.",
//     },
//     {
//       initials: "S.K.",
//       name: "S. Kar",
//       role: "Family Member, Cuttack",
//       text: "My father has a chronic wound that requires regular dressing changes. The consistent, professional care from this team has made an enormous difference. We feel so much relief knowing he is cared for at home in Cuttack.",
//     },
//     {
//       initials: "M.D.",
//       name: "M. Das",
//       role: "Patient, Puri",
//       text: "After my surgery I was worried about wound care at home. The nurse was incredibly skilled, changed my dressings with expert precision, and explained every step. Healing has been swift and complication-free.",
//     },
//   ];

//   const faqs = [
//     {
//       q: "What types of wounds do you treat?",
//       a: "We treat a wide range of wounds including post-operative surgical wounds, chronic wounds (such as diabetic foot ulcers and venous leg ulcers), pressure sores (bedsores), traumatic wounds, burns, and minor injuries requiring professional dressing and care. Our nurses assess each wound individually and tailor the treatment to ensure the best healing outcome.",
//     },
//     {
//       q: "How do you ensure a sterile environment at home?",
//       a: "Our nurses arrive with all necessary sterile supplies — including gloves, sterile dressings, antiseptics, and clinical waste disposal bags. They follow strict infection control protocols at every step: hand hygiene, sterile field preparation, and proper disposal of all used materials. You do not need to provide any medical supplies.",
//     },
//     {
//       q: "How often will a nurse visit?",
//       a: "Visit frequency depends entirely on the wound type and severity. Minor or healing wounds may need dressings every 2–3 days, while complex or infected wounds may require daily visits. Our nurse will assess the wound at the first visit and recommend the most appropriate schedule, reviewing it regularly as the wound heals.",
//     },
//     {
//       q: "Do I need to provide any medical supplies?",
//       a: "No. Our nurses bring everything needed for professional wound care — sterile dressings, bandages, antiseptic solutions, gloves, and disposal kits. All supplies are included in our service. If any specialist dressings are required (e.g., silver-coated or foam dressings), we will inform you in advance.",
//     },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />

//         <div className="hh-page lt-home-type">
//         {/* ══ HERO ══ */}
//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//           <div className="container">
//             <div className="oip-hero-inner">
//               <div className="oip-hero-text">
//                 <div className="oip-hero-kicker">Wound Care</div>
//                 <h1 style={{ marginBottom: 18 }}>
//                   Expert <span>Wound Care</span> for a<br />Faster Recovery
//                 </h1>
//                 <p style={{ maxWidth: 560, marginBottom: 32 }}>
//                   We bring professional fast aid and wound care services directly to your home, ensuring a sterile, safe, and comfortable environment for a quick and effective healing process.
//                 </p>
//                 <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//                   <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>Book a Nurse Visit</a>
//                   <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>Learn More</a>
//                 </div>
//               </div>
//               <div className="oip-hero-media">
//                 <div className="oip-hero-img">
//                   <img
//                     src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80"
//                     alt="Wound care nurse at home"
//                     style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                     onError={(e) => { e.target.style.display = "none"; }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 2 — Safe, Sterile + 2×2 Services ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//               {/* Left */}
//               <div>
//                 <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//                   Safe, Sterile, and Speedy Wound Care at Home
//                 </h2>
//                 <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//                   From minor cuts to post-operative dressings, our certified nurses provide expert wound care with the utmost hygiene and professionalism, ensuring a fast and comfortable healing process.
//                 </p>
//                 {[
//                   { label: "Certified Professionals", desc: "Our nurses are trained in advanced wound care and sterile procedures." },
//                   { label: "Infection Prevention", desc: "We follow strict protocols to prevent infection and promote optimal healing." },
//                   { label: "At-Home Comfort", desc: "Receive care in a familiar and calming environment, which can reduce anxiety and aid recovery." },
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
//                     desc: "Professional dressing changes and tissue removal for a safe and clean recovery.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                         <path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                         <path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                         <path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                       </svg>
//                     ),
//                     title: "Chronic Wound Management",
//                     desc: "Specialized care for long-term wounds, bedsores, and ulcers to promote full healing.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//                       </svg>
//                     ),
//                     title: "Fast Aid for Minor Injuries",
//                     desc: "Immediate and professional care for minor cuts, scrapes, and bruises to prevent infection.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//                         <path d="M9 12l2 2 4-4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//                       </svg>
//                     ),
//                     title: "Diabetic Foot Care",
//                     desc: "Preventative and active care to manage and heal foot wounds for diabetic patients.",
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

//         {/* ══ SECTION 3 — Benefits of At-Home Wound Care ══ */}
//         <section style={{ padding: "80px 0", background: S.lightGray }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>The Benefits of At-Home Wound Care</h2>
//               <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//                 At-home wound care provides a safe and effective path to healing, offering benefits that go beyond a clinical setting.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//               {[
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.2L12 14l-4.8 2.5.9-5.2L4.3 7.6l5.3-.8z" fill={S.teal} opacity=".8" />
//                       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
//                     </svg>
//                   ),
//                   title: "Advanced Infection Control",
//                   desc: "Our nurses follow rigorous sterile procedures at home, significantly reducing the risk of hospital-acquired infections and complications.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//                       <path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                     </svg>
//                   ),
//                   title: "Expert Monitoring for Healing",
//                   desc: "Receive consistent, professional assessments from a skilled nurse who monitors your wound's progress to ensure optimal healing and swift recovery.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none" />
//                       <path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8" />
//                     </svg>
//                   ),
//                   title: "Comfort of Your Own Home",
//                   desc: "Avoid painful travel and long waiting times. Our services bring quality care to you, allowing for a stress-free and more comfortable recovery environment.",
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

//         {/* ══ SECTION 4 — Your Path to Expert Wound Care (4-step process) ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Your Path to Expert Wound Care</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 We have designed a simple and efficient process to provide you with fast and professional wound care in your home.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//               <div style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right,${S.teal},${S.tealDark})`, opacity: 0.22, zIndex: 0 }} />
//               {[
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} /></svg>),
//                   title: "Initial Call",
//                   desc: "Call us to discuss your wound care needs and schedule an appointment at a time that suits you.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill={S.teal} /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".6" /><path d="M17 13l2 2 3-3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Nurse Assignment",
//                   desc: "We assign a certified and experienced nurse who is matched to your case, ensuring you receive the best care.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
//                   title: "In-Home Assessment & Care",
//                   desc: "The nurse arrives at your home to provide a full assessment, clean the wound, and apply a professional dressing in a sterile manner.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" /><path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" /></svg>),
//                   title: "Follow-up and Monitoring",
//                   desc: "We arrange follow-up visits to ensure the wound is healing correctly, providing continued support until full recovery.",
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
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Stories of Fast & Effective Healing</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 Hear from patients who have experienced the difference our expert wound care services have made.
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
//                 We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our wound care services.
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
//               Don't Wait, Get <span style={{ color: S.teal }}>Expert Wound Care</span> Today
//             </h2>
//             <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//               Our certified nurses are ready to provide professional wound care in the comfort of your home. Contact us today to ensure a safe and fast recovery.
//             </p>
//             <a
//               href="#"
//               className="oip-cta-btn"
//               style={{ display: "inline-block", padding: "15px 40px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s" }}
//               onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//               onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//             >
//               Request Your Free Consultation
//             </a>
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
import { CustomCursor } from "../components/CustomCursor";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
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

/* ── Animation & Flaticon styles ── */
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
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-10px); }
  }
  @keyframes pulseRing {
    0%   { box-shadow: 0 0 0 0 rgba(0,181,200,0.45); }
    70%  { box-shadow: 0 0 0 18px rgba(0,181,200,0); }
    100% { box-shadow: 0 0 0 0 rgba(0,181,200,0); }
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
  @keyframes faqSlide {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .animate-slide-left  { animation: slideInLeft  0.75s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-slide-right { animation: slideInRight 0.75s cubic-bezier(0.22,1,0.36,1) both; }
  .animate-fade-up     { animation: fadeUp       0.7s  cubic-bezier(0.22,1,0.36,1) both; }
  .animate-scale-in    { animation: scaleIn      0.65s cubic-bezier(0.22,1,0.36,1) both; }

  .img-float { animation: float 4.5s ease-in-out infinite; }

  .card-hover {
    transition: transform 0.28s ease, box-shadow 0.28s ease;
  }
  .card-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 48px rgba(0,181,200,0.22) !important;
  }

  .faq-answer { animation: faqSlide 0.25s ease both; }

  .hero-gradient-bg {
    background: linear-gradient(135deg, #05182e 0%, #0e3057 40%, #00606e 80%, #00b5c8 100%);
    background-size: 200% 200%;
    animation: gradientShift 9s ease infinite;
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
      className={inView ? className : ""}
      style={{ opacity: inView ? undefined : 0, animationDelay: `${delay}s`, ...style }}
    >
      {children}
    </div>
  );
};

/* ── Decorative blurred blob ── */
const Blob = ({ top, left, right, bottom, size = 260, color = S.teal, opacity = 0.07 }) => (
  <div style={{
    position: "absolute", top, left, right, bottom,
    width: size, height: size, borderRadius: "50%",
    background: color, opacity, pointerEvents: "none", zIndex: 0,
    filter: "blur(48px)",
  }} />
);

/* ── Kicker pill ── */
const Kicker = ({ icon, text, dark = false }) => (
  <div style={{
    display: "inline-flex", alignItems: "center", gap: 8,
    background: dark ? "rgba(0,181,200,0.15)" : S.tealLight,
    borderRadius: 30, padding: "6px 16px", marginBottom: 18,
  }}>
    <i className={icon} style={{ color: S.teal, fontSize: 13 }} />
    <span style={{ color: dark ? S.teal : S.tealDark, fontWeight: 600, fontSize: 12, letterSpacing: 0.8 }}>{text}</span>
  </div>
);

/* ═══════════════════════════════════════════
   HERO
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section className="hero-gradient-bg" style={{ position: "relative", overflow: "hidden", padding: "100px 0 80px" }}>
    <div style={{ position: "absolute", top: -60, right: -60, width: 340, height: 340, borderRadius: "50%", border: "2px solid rgba(0,181,200,0.18)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -80, left: -80, width: 420, height: 420, borderRadius: "50%", border: "2px solid rgba(0,181,200,0.10)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", top: "28%", right: "8%", width: 130, height: 130, borderRadius: "50%", background: "rgba(0,181,200,0.10)", pointerEvents: "none" }} />

    <div className="container">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>

        {/* Left — text */}
        <AnimatedSection className="animate-slide-left">
          <Kicker icon="fi fi-rr-band-aid" text="Wound Care" dark />
          <h1 style={{ fontSize: "clamp(28px,3.8vw,48px)", fontWeight: 800, color: "#fff", lineHeight: 1.18, marginBottom: 20 }}>
            Expert{" "}
            <span style={{ color: S.teal }}>Wound Care</span>{" "}
            for a<br />Faster Recovery
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 16, lineHeight: 1.85, maxWidth: 520, marginBottom: 36 }}>
            We bring professional fast aid and wound care services directly to your home, ensuring a sterile, safe, and comfortable environment for a quick and effective healing process.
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
              <i className="fi fi-rr-calendar-check" style={{ fontSize: 15 }} />
              Book a Nurse Visit
            </a>
            <a
              href="#"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: "2px solid rgba(0,181,200,0.6)", color: "#fff",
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

          {/* Stats */}
          <div style={{ display: "flex", gap: 36, marginTop: 44, flexWrap: "wrap" }}>
            {[
              { value: "500+", label: "Patients Treated" },
              { value: "24/7", label: "Nurse Availability" },
              { value: "99%", label: "Infection-Free Rate" },
            ].map((s, i) => (
              <div key={i} style={{ borderLeft: `3px solid ${S.teal}`, paddingLeft: 14 }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Right — image */}
        <AnimatedSection className="animate-slide-right" delay={0.15}>
          <div style={{ position: "relative" }}>
            <div style={{
              position: "relative", borderRadius: 24, overflow: "hidden",
              background: `linear-gradient(135deg, rgba(0,181,200,0.28), rgba(0,96,110,0.15))`,
              padding: 4,
            }}>
              <div style={{ width: "100%", height: 420, borderRadius: 20, overflow: "hidden", position: "relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=700&q=80"
                  alt="Wound care nurse at home"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 20 }}
                  onError={e => { e.target.src = "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80"; }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(5,24,46,0.5) 0%, transparent 60%)", borderRadius: 20 }} />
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
                <i className="fi fi-rr-diploma" style={{ color: "#fff", fontSize: 20 }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Certified Nurses</div>
                <div style={{ color: S.gray, fontSize: 11 }}>Sterile & Professional</div>
              </div>
            </div>

            {/* Decorative circle top-right */}
            <div style={{ position: "absolute", top: -24, right: -24, width: 90, height: 90, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, opacity: 0.18 }} />
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 2 — Services (Image LEFT · Text RIGHT)
═══════════════════════════════════════════ */
const ServicesSection = () => {
  const [ref, inView] = useInView();

  const services = [
    { icon: "fi fi-rr-scalpel", title: "Post-Operative Care", desc: "Professional dressing changes and tissue removal for a safe and clean recovery." },
    { icon: "fi fi-rr-refresh", title: "Chronic Wound Management", desc: "Specialized care for long-term wounds, bedsores, and ulcers to promote full healing." },
    { icon: "fi fi-rr-bolt", title: "Fast Aid for Minor Injuries", desc: "Immediate and professional care for minor cuts, scrapes, and bruises to prevent infection." },
    { icon: "fi fi-rr-shoe-prints", title: "Diabetic Foot Care", desc: "Preventative and active care to manage and heal foot wounds for diabetic patients." },
  ];

  const features = [
    { icon: "fi fi-rr-diploma", label: "Certified Professionals", desc: "Our nurses are trained in advanced wound care and sterile procedures." },
    { icon: "fi fi-rr-shield-check", label: "Infection Prevention", desc: "We follow strict protocols to prevent infection and promote optimal healing." },
    { icon: "fi fi-rr-home-heart", label: "At-Home Comfort", desc: "Receive care in a familiar and calming environment, which can reduce anxiety and aid recovery." },
  ];

  return (
    <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      <Blob top={-80} right={-80} size={300} />
      <div className="container" ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

          {/* LEFT — Image (square) */}
          <div
            className={inView ? "animate-slide-left" : ""}
            style={{ opacity: inView ? undefined : 0, position: "relative" }}
          >
            <div style={{ position: "relative", display: "inline-block", width: "100%" }}>
              <div style={{
                position: "absolute", top: 24, left: 24, right: -24, bottom: -24,
                borderRadius: 24,
                background: `linear-gradient(135deg, ${S.tealLight}, rgba(0,181,200,0.1))`,
                zIndex: 0,
              }} />
              <div style={{ position: "relative", zIndex: 1, height: 460, borderRadius: 22, overflow: "hidden", boxShadow: "0 16px 48px rgba(0,0,0,0.13)" }}>
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=80"
                  alt="Wound dressing nurse"
                  style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22, display: "block" }}
                  onError={e => { e.target.src = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"; }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom right, rgba(0,181,200,0.06), transparent)", borderRadius: 22 }} />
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
                <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, marginTop: 3 }}>STERILE</span>
              </div>
            </div>
          </div>

          {/* RIGHT — Text */}
          <div
            className={inView ? "animate-slide-right" : ""}
            style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s" }}
          >
            <Kicker icon="fi fi-rr-band-aid" text="Our Services" />
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.25 }}>
              Safe, Sterile, and Speedy Wound Care at Home
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
              From minor cuts to post-operative dressings, our certified nurses provide expert wound care with the utmost hygiene and professionalism, ensuring a fast and comfortable healing process.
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

            {/* 2×2 service cards */}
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
   SECTION 3 — Benefits (Text LEFT · Image RIGHT circle)
═══════════════════════════════════════════ */
const BenefitsSection = () => {
  const [ref, inView] = useInView();

  const benefits = [
    {
      icon: "fi fi-rr-shield-check",
      title: "Advanced Infection Control",
      desc: "Our nurses follow rigorous sterile procedures at home, significantly reducing the risk of hospital-acquired infections and complications.",
      gradient: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
    },
    {
      icon: "fi fi-rr-notes-medical",
      title: "Expert Monitoring for Healing",
      desc: "Receive consistent, professional assessments from a skilled nurse who monitors your wound's progress to ensure optimal healing and swift recovery.",
      gradient: `linear-gradient(135deg, #1a3c6e, #2a5ca8)`,
    },
    {
      icon: "fi fi-rr-home-heart",
      title: "Comfort of Your Own Home",
      desc: "Avoid painful travel and long waiting times. Our services bring quality care to you, allowing for a stress-free and more comfortable recovery environment.",
      gradient: `linear-gradient(135deg, ${S.teal}, #005f73)`,
    },
  ];

  return (
    <section style={{
      padding: "96px 0",
      background: "linear-gradient(160deg, #f0fbfd 0%, #e8f4f8 50%, #f4f8fb 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <Blob bottom={-80} left={-80} size={320} />
      <div className="container" ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

          {/* LEFT — Benefits cards */}
          <div className={inView ? "animate-slide-left" : ""} style={{ opacity: inView ? undefined : 0 }}>
            <Kicker icon="fi fi-rr-star" text="Why Choose Us" />
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14, lineHeight: 1.25 }}>
              The Benefits of At-Home Wound Care
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 36, fontSize: 15 }}>
              At-home wound care provides a safe and effective path to healing, offering benefits that go beyond a clinical setting.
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

          {/* RIGHT — Circle image */}
          <div
            className={inView ? "animate-slide-right" : ""}
            style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s", position: "relative" }}
          >
            <div style={{ position: "relative", width: 400, height: 400, margin: "0 auto" }}>
              <div style={{ position: "absolute", inset: -12, borderRadius: "50%", border: `2px dashed ${S.teal}`, opacity: 0.3 }} />
              <div style={{
                inset: 0, position: "absolute",
                background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                borderRadius: "50%", padding: 5,
                boxShadow: "0 20px 60px rgba(0,181,200,0.3)",
              }}>
                <div className="img-float" style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80"
                    alt="Nurse wound care"
                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }}
                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&q=80"; }}
                  />
                </div>
              </div>
              {/* Orbiting dots */}
              {[0, 120, 240].map((deg, i) => (
                <div key={i} style={{
                  position: "absolute", top: "50%", left: "50%",
                  width: 16, height: 16, borderRadius: "50%",
                  background: i === 0 ? S.teal : i === 1 ? S.blue : "#fff",
                  border: `3px solid ${S.teal}`,
                  transform: `rotate(${deg}deg) translate(220px) rotate(-${deg}deg) translate(-8px,-8px)`,
                  boxShadow: "0 4px 14px rgba(0,181,200,0.4)",
                }} />
              ))}
            </div>

            {/* Floating stat badge */}
            <div style={{
              position: "absolute", bottom: 0, right: "5%",
              background: "#fff", borderRadius: 16, padding: "16px 22px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.13)",
              display: "flex", alignItems: "center", gap: 14,
              animation: "float 5s ease-in-out infinite",
            }}>
              <div style={{ width: 46, height: 46, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <i className="fi fi-rr-heart-rate" style={{ color: "#fff", fontSize: 20 }} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: S.blue, fontSize: 18 }}>99% <span style={{ color: S.teal, fontSize: 12 }}>Rate</span></div>
                <div style={{ color: S.gray, fontSize: 11 }}>Infection-Free Healing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Your Path to Expert Wound Care (alternating steps)
═══════════════════════════════════════════ */
const processSteps = [
  {
    icon: "fi fi-rr-phone-call",
    title: "Initial Call",
    desc: "Call us to discuss your wound care needs and schedule an appointment at a time that suits you.",
    img: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600&q=80",
    fallback: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    gradient: `linear-gradient(135deg, ${S.teal}, #0097aa)`,
    shape: "circle",
  },
  {
    icon: "fi fi-rr-user-md",
    title: "Nurse Assignment",
    desc: "We assign a certified and experienced nurse who is matched to your case, ensuring you receive the best care.",
    img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    fallback: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    gradient: `linear-gradient(135deg, #1a3c6e, #2a5ca8)`,
    shape: "square",
  },
  {
    icon: "fi fi-rr-band-aid",
    title: "In-Home Assessment & Care",
    desc: "The nurse arrives at your home to provide a full assessment, clean the wound, and apply a professional dressing in a sterile manner.",
    img: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&q=80",
    fallback: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    gradient: `linear-gradient(135deg, ${S.teal}, #005f73)`,
    shape: "circle",
  },
  {
    icon: "fi fi-rr-calendar-check",
    title: "Follow-up and Monitoring",
    desc: "We arrange follow-up visits to ensure the wound is healing correctly, providing continued support until full recovery.",
    img: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=600&q=80",
    fallback: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
    gradient: `linear-gradient(135deg, #1a3c6e, ${S.teal})`,
    shape: "square",
  },
];

const ProcessSection = () => (
  <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
    <Blob top={-60} right={-60} size={280} />
    <Blob bottom={-60} left={-60} size={280} />

    <div className="container">
      <AnimatedSection className="animate-fade-up" style={{ textAlign: "center", marginBottom: 70 }}>
        <Kicker icon="fi fi-rr-route" text="How It Works" />
        <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
          Your Path to Expert Wound Care
        </h2>
        <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85, fontSize: 15 }}>
          We have designed a simple and efficient process to provide you with fast and professional wound care in your home.
        </p>
      </AnimatedSection>

      <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
        {processSteps.map((step, i) => {
          const isLeft = i % 2 === 0;
          const [ref, inView] = useInView(); // eslint-disable-line
          return (
            <div key={i} ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>

              {/* Image side */}
              <div
                className={inView ? (isLeft ? "animate-slide-left" : "animate-slide-right") : ""}
                style={{ opacity: inView ? undefined : 0, order: isLeft ? 0 : 1, position: "relative" }}
              >
                {step.shape === "circle" ? (
                  <div style={{ position: "relative", width: 340, height: 340, margin: "0 auto" }}>
                    <div style={{ position: "absolute", inset: -10, borderRadius: "50%", border: `2px dashed ${S.teal}`, opacity: 0.3 }} />
                    <div style={{ inset: 0, position: "absolute", background: step.gradient, borderRadius: "50%", padding: 5, boxShadow: "0 16px 50px rgba(0,181,200,0.25)" }}>
                      <div className="img-float" style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
                        <img
                          src={step.img}
                          alt={step.title}
                          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", display: "block" }}
                          onError={e => { e.target.src = step.fallback; }}
                        />
                      </div>
                    </div>
                    {/* Step badge */}
                    <div style={{
                      position: "absolute", top: -8, right: -8, zIndex: 3,
                      width: 52, height: 52, borderRadius: "50%",
                      background: step.gradient, color: "#fff",
                      fontWeight: 800, fontSize: 20,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 8px 24px rgba(0,181,200,0.4)",
                    }}>{i + 1}</div>
                  </div>
                ) : (
                  <div style={{ position: "relative" }}>
                    <div style={{ position: "absolute", top: 20, left: 20, right: -20, bottom: -20, borderRadius: 24, background: `linear-gradient(135deg, ${S.tealLight}, rgba(0,181,200,0.1))` }} />
                    <div className="img-float" style={{ position: "relative", zIndex: 1, height: 340, borderRadius: 22, overflow: "hidden", boxShadow: "0 16px 50px rgba(0,0,0,0.12)" }}>
                      <img
                        src={step.img}
                        alt={step.title}
                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 22, display: "block" }}
                        onError={e => { e.target.src = step.fallback; }}
                      />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 60%, rgba(5,24,46,0.25))", borderRadius: 22 }} />
                    </div>
                    {/* Step badge */}
                    <div style={{
                      position: "absolute", top: -16, right: -16, zIndex: 3,
                      width: 52, height: 52, borderRadius: "50%",
                      background: step.gradient, color: "#fff",
                      fontWeight: 800, fontSize: 20,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 8px 24px rgba(0,181,200,0.4)",
                    }}>{i + 1}</div>
                  </div>
                )}
              </div>

              {/* Text side */}
              <div
                className={inView ? (isLeft ? "animate-slide-right" : "animate-slide-left") : ""}
                style={{ opacity: inView ? undefined : 0, animationDelay: "0.15s", order: isLeft ? 1 : 0 }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: step.gradient, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: "0 8px 24px rgba(0,181,200,0.3)" }}>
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
                {i < processSteps.length - 1 && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: S.teal, fontWeight: 600, fontSize: 14 }}>
                    <i className="fi fi-rr-arrow-right" style={{ fontSize: 16 }} />
                    <span>Next: {processSteps[i + 1].title}</span>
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

/* ═══════════════════════════════════════════
   SECTION 5 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = ({ active, setActive, testimonials }) => (
  <section style={{
    padding: "96px 0",
    background: "linear-gradient(160deg, #05182e 0%, #0e3057 60%, #00606e 100%)",
    position: "relative", overflow: "hidden",
  }}>
    <Blob top={-80} right={-40} size={350} color={S.teal} opacity={0.08} />
    <Blob bottom={-80} left={-60} size={300} color={S.teal} opacity={0.06} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <AnimatedSection className="animate-fade-up" style={{ textAlign: "center", marginBottom: 56 }}>
        <Kicker icon="fi fi-rr-comment-heart" text="Testimonials" dark />
        <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: "#fff", marginBottom: 14 }}>
          Stories of Fast & Effective Healing
        </h2>
        <p style={{ color: "rgba(255,255,255,0.6)", maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
          Hear from patients who have experienced the difference our expert wound care services have made.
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
                  {[1,2,3,4,5].map(n => <i key={n} className="fi fi-ss-star" style={{ color: "#fbbf24", fontSize: 14 }} />)}
                </div>
                <div style={{ fontSize: 48, color: S.teal, lineHeight: 0.8, marginBottom: 16, fontFamily: "Georgia,serif", opacity: 0.7 }}>"</div>
                <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 14, lineHeight: 1.85, marginBottom: 28 }}>{t.text}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, color: "#fff", fontSize: 12,
                  }}>{t.initials}</div>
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
            onClick={() => setActive(p => (p + dir + testimonials.length) % testimonials.length)}
            style={{
              position: "absolute", top: "50%",
              [dir === -1 ? "left" : "right"]: -60,
              transform: "translateY(-50%)",
              background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`,
              border: "none", color: "#fff", width: 42, height: 42,
              borderRadius: "50%", cursor: "pointer",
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

/* ═══════════════════════════════════════════
   SECTION 6 — FAQ
═══════════════════════════════════════════ */
const FaqSection = ({ faqs, openFaq, setOpenFaq }) => (
  <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
    <Blob top={-60} right={-40} size={260} />
    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <AnimatedSection className="animate-fade-up" style={{ textAlign: "center", marginBottom: 56 }}>
        <Kicker icon="fi fi-rr-interrogation" text="FAQ" />
        <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
          Your Questions, Answered
        </h2>
        <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
          We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our wound care services.
        </p>
      </AnimatedSection>

      <div style={{ maxWidth: 740, margin: "0 auto" }}>
        {faqs.map((f, i) => (
          <AnimatedSection key={i} className="animate-fade-up" delay={i * 0.08}>
            <div style={{
              borderBottom: "1px solid #e8eef3",
              borderRadius: openFaq === i ? 14 : 0,
              background: openFaq === i ? S.tealLight : "transparent",
              transition: "background 0.25s",
              marginBottom: openFaq === i ? 8 : 0,
              overflow: "hidden",
            }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: "100%", background: "none", border: "none",
                  padding: "22px 20px", cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: openFaq === i ? S.teal : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.2s" }}>
                    <i className="fi fi-rr-interrogation" style={{ color: openFaq === i ? "#fff" : S.teal, fontSize: 14 }} />
                  </div>
                  <span style={{ fontWeight: 700, color: S.blue, fontSize: 16 }}>{f.q}</span>
                </div>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%", flexShrink: 0, marginLeft: 16,
                  background: openFaq === i ? S.teal : S.tealLight,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "background 0.2s, transform 0.25s",
                  transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                }}>
                  <i className="fi fi-rr-plus-small" style={{ color: openFaq === i ? "#fff" : S.teal, fontSize: 18 }} />
                </div>
              </button>
              {openFaq === i && (
                <div className="faq-answer" style={{ padding: "0 20px 22px 70px", color: S.gray, lineHeight: 1.85, fontSize: 14 }}>
                  {f.a}
                </div>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 7 — CTA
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
        <Kicker icon="fi fi-rr-band-aid" text="Get Started Today" />
        <h2 style={{ fontSize: "clamp(24px,3.8vw,42px)", fontWeight: 800, color: S.blue, marginBottom: 16, lineHeight: 1.2 }}>
          Don't Wait, Get{" "}
          <span style={{ color: S.teal }}>Expert Wound Care</span> Today
        </h2>
        <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 44px", lineHeight: 1.85, fontSize: 15 }}>
          Our certified nurses are ready to provide professional wound care in the comfort of your home. Contact us today to ensure a safe and fast recovery.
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
            <i className="fi fi-rr-calendar-check" style={{ fontSize: 17 }} />
            Request Your Free Consultation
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
            { icon: "fi fi-rr-shield-check", text: "Sterile Procedures" },
            { icon: "fi fi-rr-diploma", text: "Certified Nurses" },
            { icon: "fi fi-rr-clock", text: "Same-Day Visits" },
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
export const HomeWoundCare = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      initials: "R.P.",
      name: "R. Patra",
      role: "Patient, Bhubaneswar",
      text: "The nurse who visited our home in Bhubaneswar was fantastic. She provided professional care for my post-operative wound, cleaned it thoroughly without any complications. A truly reliable service.",
    },
    {
      initials: "S.K.",
      name: "S. Kar",
      role: "Family Member, Cuttack",
      text: "My father has a chronic wound that requires regular dressing changes. The consistent, professional care from this team has made an enormous difference. We feel so much relief knowing he is cared for at home in Cuttack.",
    },
    {
      initials: "M.D.",
      name: "M. Das",
      role: "Patient, Puri",
      text: "After my surgery I was worried about wound care at home. The nurse was incredibly skilled, changed my dressings with expert precision, and explained every step. Healing has been swift and complication-free.",
    },
  ];

  const faqs = [
    {
      q: "What types of wounds do you treat?",
      a: "We treat a wide range of wounds including post-operative surgical wounds, chronic wounds (such as diabetic foot ulcers and venous leg ulcers), pressure sores (bedsores), traumatic wounds, burns, and minor injuries requiring professional dressing and care. Our nurses assess each wound individually and tailor the treatment to ensure the best healing outcome.",
    },
    {
      q: "How do you ensure a sterile environment at home?",
      a: "Our nurses arrive with all necessary sterile supplies — including gloves, sterile dressings, antiseptics, and clinical waste disposal bags. They follow strict infection control protocols at every step: hand hygiene, sterile field preparation, and proper disposal of all used materials. You do not need to provide any medical supplies.",
    },
    {
      q: "How often will a nurse visit?",
      a: "Visit frequency depends entirely on the wound type and severity. Minor or healing wounds may need dressings every 2–3 days, while complex or infected wounds may require daily visits. Our nurse will assess the wound at the first visit and recommend the most appropriate schedule, reviewing it regularly as the wound heals.",
    },
    {
      q: "Do I need to provide any medical supplies?",
      a: "No. Our nurses bring everything needed for professional wound care — sterile dressings, bandages, antiseptic solutions, gloves, and disposal kits. All supplies are included in our service. If any specialist dressings are required (e.g., silver-coated or foam dressings), we will inform you in advance.",
    },
  ];

  return (
    <>
      <CustomCursor />
      <style>{animationStyles}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />

        <div className="hh-page lt-home-type">
          <HeroSection />
          <ServicesSection />
          <BenefitsSection />
          <ProcessSection />
          <TestimonialsSection active={active} setActive={setActive} testimonials={testimonials} />
          <FaqSection faqs={faqs} openFaq={openFaq} setOpenFaq={setOpenFaq} />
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