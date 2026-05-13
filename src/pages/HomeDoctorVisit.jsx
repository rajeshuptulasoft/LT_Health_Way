// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomeDoctorVisit = () => {
//   return (
//     <>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home Doctor Visit</h1>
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
//   surgery: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="5" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M10 12l2 2 3-3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   pain: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" />
//       <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   elderly: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="6" r="3.5" fill={S.teal} />
//       <path d="M7 21v-2a5 5 0 0 1 10 0v2" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinecap="round" />
//       <path d="M10 14l-2 4M14 14l2 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   neuro: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M9 3C6 3 4 5.5 4 8c0 2 1 3.5 2.5 4.5C5 13.5 4 15 4 17c0 2.5 2 4 5 4h6c3 0 5-1.5 5-4 0-2-1-3.5-2.5-4.5C19 11.5 20 10 20 8c0-2.5-2-5-5-5-1 0-2 .5-3 1.5C11 3.5 10 3 9 3z" fill={S.teal} opacity=".7" />
//       <path d="M12 8v4M10 10h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   time: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   ),
//   oneonone: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={S.teal} />
//       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
//       <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill={S.teal} />
//       <path d="M17 15c2.2 0 4 1.5 4 4" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//     </svg>
//   ),
//   comfort: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8" />
//     </svg>
//   ),
//   schedule: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="4" width="18" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 2v4M16 2v4M3 10h18" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <path d="M8 14h2m2 0h4M8 18h2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   match: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="8" r="4" fill={S.teal} />
//       <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".6" />
//       <path d="M17 13l2 2 3-3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   consult: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={S.teal} opacity=".7" />
//       <path d="M8 10h8M8 14h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   followup: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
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
//           <div className="oip-hero-kicker">Doctor Visit</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Expert <span>Doctor Visits,</span>
//             <br />
//             In Your Home
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             Receive professional medical consultations and personalized care from our experienced doctors without the need to travel. We bring the clinic to you.
//           </p>
//           <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//             <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
//               Book a Doctor Visit
//             </a>
//             <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
//               Learn More
//             </a>
//           </div>
//         </div>
//         <div className="oip-hero-media">
//           <div className="oip-hero-img">
//             <img
//               src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80"
//               alt="Doctor home visit"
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
//    SECTION 2 — Your Path to Recovery + Services 2×2
// ═══════════════════════════════════════════ */
// const ServicesSection = () => {
//   const services = [
//     { icon: Icon.surgery, title: "Post-Surgery Care", desc: "Recovering strength and mobility after your operation with expert in-home monitoring." },
//     { icon: Icon.pain, title: "Chronic Pain Relief", desc: "Managing back, neck, and joint pain for a better quality of life." },
//     { icon: Icon.elderly, title: "Elderly Care", desc: "Conserving mobility, balance, and independence to prevent falls." },
//     { icon: Icon.neuro, title: "Neurological Support", desc: "Aiding recovery from strokes and other neurological conditions." },
//   ];

//   const features = [
//     { label: "Certified Professionals", desc: "All our doctors are fully certified and experienced." },
//     { label: "Personalized Care Plans", desc: "Treatment is tailored specifically to your goals and home environment." },
//     { label: "Flexible Scheduling", desc: "We work around your schedule to make therapy convenient." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Your Path to Recovery Starts Here
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               We bring specialized medical care to your doorstep. Our mission is to create highly personalized treatment plans that address your specific needs, helping you regain strength and live pain-free.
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
//    SECTION 3 — Advantages of a Doctor's Home Visit
// ═══════════════════════════════════════════ */
// const AdvantagesSection = () => {
//   const advantages = [
//     {
//       icon: Icon.time,
//       title: "Time-Saving Convenience",
//       desc: "Eliminate travel, long waiting times, and the stress of navigating a busy clinic. We work around your schedule for a seamless experience.",
//     },
//     {
//       icon: Icon.oneonone,
//       title: "Dedicated, One-on-One Attention",
//       desc: "Your doctor provides a more in-depth consultation in a calm setting, giving you their full and undivided attention without distractions.",
//     },
//     {
//       icon: Icon.comfort,
//       title: "Enhanced Comfort & Safety",
//       desc: "Receive medical care in the stress-free environment of your own home, reducing exposure to illnesses and making the experience more comfortable.",
//     },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The Advantages of a Doctor's Home Visit
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Enjoy personalized medical care and professional consultations from the comfort and convenience of your home.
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
//    SECTION 4 — A Simple Path to Quality Medical Care (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.schedule, title: "Schedule Your Visit", desc: "Call us or book online to schedule a convenient time for a doctor's visit." },
//     { icon: Icon.match, title: "Doctor Matching", desc: "We match you with a skilled and experienced doctor who specialises in your specific health needs." },
//     { icon: Icon.consult, title: "In-Home Consultation", desc: "The doctor arrives at your home to conduct a thorough examination and provide a diagnosis and treatment plan." },
//     { icon: Icon.followup, title: "Follow-up & Support", desc: "We provide ongoing support and follow-up to ensure your treatment is working and you are on the path to recovery." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             A Simple Path to Quality Medical Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We make it easy and convenient to book an expert doctor's visit for you or a loved one.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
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
//    SECTION 5 — Testimonials
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     { initials: "A.D.", name: "A. Das", role: "Patient, Puri", text: "I needed a specialist consultation but couldn't travel. The doctor arrived — a P.G. doctor — to my home in Puri. The care was excellent and the convenience was simply priceless." },
//     { initials: "R.M.", name: "R. Mahapatra", role: "Patient, Bhubaneswar", text: "Having a qualified doctor visit me at home in Bhubaneswar was a huge relief. I avoided the long hospital queues and received a thorough, personalized consultation without any stress." },
//     { initials: "S.P.", name: "S. Pradhan", role: "Caregiver, Cuttack", text: "My elderly mother is unable to travel. The home doctor visit service was a lifesaver. The doctor was patient, professional, and provided a thorough check-up with detailed follow-up instructions." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Stories of Health and Convenience
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from patients who have experienced the ease and quality of our home doctor visit services.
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
//           {[-1, 1].map((dir, i) => (
//             <button key={i} onClick={() => setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)} style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -52, transform: "translateY(-50%)", background: S.teal, border: "none", color: "#fff", width: 38, height: 38, borderRadius: "50%", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
//               {dir === -1 ? "‹" : "›"}
//             </button>
//           ))}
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
//    SECTION 6 — FAQ
// ═══════════════════════════════════════════ */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);

//   const faqs = [
//     { q: "What services does a home doctor visit include?", a: "Our home doctor visits include a thorough physical examination, diagnosis, prescription of medicines if required, chronic disease management, post-operative check-ups, wound dressing, ECG, blood pressure monitoring, and personalized health counselling." },
//     { q: "How do I book a home doctor visit?", a: "Booking is simple. You can call our helpline, send us a message via WhatsApp, or book through our website. Our team will confirm the appointment and a certified doctor will arrive at your home at the scheduled time." },
//     { q: "Are your doctors P.G. (Post-Graduate) specialists?", a: "Yes, we have a panel of both MBBS general physicians and P.G. specialist doctors available for home visits. Depending on your health needs, our team will match you with the most appropriate doctor for your condition." },
//     { q: "What areas do you serve in Bhubaneswar and Cuttack?", a: "We currently serve all major localities in Bhubaneswar and Cuttack. If you are unsure whether we cover your area, please contact our support team and we will confirm availability for your location." },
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
//               <button onClick={() => setOpenIdx(openIdx === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "20px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}>
//                 <span style={{ fontWeight: 600, color: S.blue, fontSize: 16 }}>{f.q}</span>
//                 <span style={{ color: S.teal, fontSize: 22, transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0, marginLeft: 16 }}>+</span>
//               </button>
//               {openIdx === i && <div style={{ paddingBottom: 20, color: S.gray, lineHeight: 1.8, fontSize: 14 }}>{f.a}</div>}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 7 — CTA
// ═══════════════════════════════════════════ */
// const CTASection = () => (
//   <section style={{ padding: "80px 0", background: "linear-gradient(135deg, #f0fbfd 0%, #e8f7fa 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
//     <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: S.teal, opacity: 0.07, pointerEvents: "none" }} />
//     <div style={{ position: "absolute", bottom: -60, left: -40, width: 240, height: 240, borderRadius: "50%", background: S.teal, opacity: 0.06, pointerEvents: "none" }} />
//     <div className="container" style={{ position: "relative", zIndex: 1 }}>
//       <h2 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//         Ready to Book Your{" "}
//         <span style={{ color: S.teal }}>Home Doctor Visit?</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Receive professional and personalized medical care without leaving your home. Contact us today for a free consultation and to schedule your visit.
//       </p>
//       <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//         <a
//           href="#"
//           className="oip-cta-btn"
//           style={{ display: "inline-block", padding: "15px 40px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "transform 0.2s" }}
//           onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//         >
//           Request Your Free Consultation
//         </a>
//         <a
//           href="tel:+918080000000"
//           style={{ display: "inline-block", border: `2px solid ${S.teal}`, color: S.teal, padding: "15px 40px", borderRadius: 7, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
//           onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
//         >
//           Call Us Now
//         </a>
//       </div>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const HomeDoctorVisit = () => {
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
  gray: "#666",
  lightGray: "#f4f8fb",
  white: "#ffffff",
};

/* ── Global animation styles ── */
const animationCss = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');

  * { box-sizing: border-box; }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-32px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeInRight {
    from { opacity: 0; transform: translateX(32px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-12px); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(0.9); opacity: 0.7; }
    100% { transform: scale(1.4); opacity: 0; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes ripple {
    0%   { box-shadow: 0 0 0 0 rgba(0,181,200,0.4); }
    100% { box-shadow: 0 0 0 22px rgba(0,181,200,0); }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: scale(0.6); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes drawLine {
    from { width: 0; }
    to   { width: 100%; }
  }
  @keyframes blobMove {
    0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
    50%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  }

  .hdv-animate-in {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .hdv-animate-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .hdv-card-hover {
    transition: transform 0.3s cubic-bezier(.34,1.56,.64,1), box-shadow 0.3s ease !important;
  }
  .hdv-card-hover:hover {
    transform: translateY(-8px) scale(1.02) !important;
    box-shadow: 0 20px 48px rgba(0,181,200,0.22) !important;
  }
  .hdv-btn-primary {
    background: linear-gradient(135deg, #00b5c8 0%, #0097aa 50%, #1a3c6e 100%);
    background-size: 200% 200%;
    animation: gradientShift 4s ease infinite;
    color: #fff;
    border: none;
    padding: 14px 36px;
    border-radius: 50px;
    font-weight: 800;
    font-size: 15px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    letter-spacing: 0.3px;
    box-shadow: 0 6px 24px rgba(0,181,200,0.4);
    transition: box-shadow 0.3s, transform 0.2s;
    font-family: 'Nunito', sans-serif;
  }
  .hdv-btn-primary:hover {
    box-shadow: 0 12px 36px rgba(0,181,200,0.55);
    transform: translateY(-2px);
    color: #fff;
  }
  .hdv-btn-outline {
    border: 2px solid ${S.teal};
    color: ${S.teal};
    padding: 13px 34px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 15px;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    background: transparent;
    transition: background 0.3s, color 0.3s, transform 0.2s, box-shadow 0.3s;
    font-family: 'Nunito', sans-serif;
  }
  .hdv-btn-outline:hover {
    background: ${S.teal};
    color: #fff;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(0,181,200,0.3);
  }
  .hdv-section-kicker {
    display: inline-block;
    background: linear-gradient(135deg, ${S.tealLight}, #c5f3f8);
    color: ${S.teal};
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 6px 18px;
    border-radius: 50px;
    margin-bottom: 14px;
    border: 1px solid rgba(0,181,200,0.25);
  }
  .hdv-stat-card {
    background: linear-gradient(135deg, #fff 0%, #f0fbfd 100%);
    border-radius: 16px;
    padding: 28px 20px;
    text-align: center;
    box-shadow: 0 4px 24px rgba(0,181,200,0.12);
    border: 1px solid rgba(0,181,200,0.15);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .hdv-stat-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(0,181,200,0.22);
  }
  .hdv-gradient-text {
    background: linear-gradient(135deg, ${S.teal}, ${S.blue});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .hdv-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .hdv-img-animate.delay-1 { animation-delay: 0.2s; }
  .hdv-img-animate.delay-2 { animation-delay: 0.4s; }
  .hdv-img-animate.delay-3 { animation-delay: 0.6s; }
  .hdv-img-animate.delay-4 { animation-delay: 0.8s; }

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
  img[class*="hdv-img"],
  img[data-hdv-animated] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  img[class*="hdv-img"]:hover,
  img[data-hdv-animated]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(0, 181, 200, 0.3));
  }

  /* Image container glow effects */
  .hdv-img-glow {
    position: relative;
    overflow: hidden;
  }

  .hdv-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(0, 181, 200, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }

  /* ===== ENHANCED ANIMATIONS ===== */
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(60px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-60px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes scaleUp {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-80px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(80px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .hdv-img-fade {
    opacity: 0;
    animation: slideUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  .hdv-img-fade.delay-1 { animation-delay: 0.2s; }
  .hdv-img-fade.delay-2 { animation-delay: 0.4s; }
  .hdv-img-fade.delay-3 { animation-delay: 0.6s; }

  img.hdv-img-reveal {
    animation: slideInRight 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  .hdv-gallery {
    display: grid;
    gap: 16px;
    border-radius: 24px;
    overflow: hidden;
    background: linear-gradient(135deg, rgba(0,181,200,0.1), rgba(0,181,200,0.05));
    padding: 12px;
  }

  .hdv-gallery img {
    border-radius: 16px;
    overflow: hidden;
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.6s ease;
  }

  .hdv-gallery img:hover {
    transform: scale(1.08);
    filter: brightness(1.15) drop-shadow(0 20px 40px rgba(0, 181, 200, 0.3));
  }

  .hdv-process-img {
    width: 100%;
    height: 240px;
    border-radius: 16px;
    overflow: hidden;
    margin-top: 16px;
    box-shadow: 0 8px 24px rgba(0,181,200,0.15);
  }

  .hdv-process-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.6s ease;
  }

  .hdv-process-img:hover img {
    transform: scale(1.1) rotate(1deg);
    filter: brightness(1.1);
  }

  .hdv-faq-img-section {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 16px 48px rgba(0,181,200,0.18);
    animation: slideInLeft 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }

  .hdv-faq-img-section img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease, filter 0.6s ease;
  }

  .hdv-faq-img-section:hover img {
    transform: scale(1.08);
    filter: brightness(1.12);
  }

  .hdv-faq-img-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 50%, rgba(26,60,110,0.2) 100%);
    pointer-events: none;
  }

  .hdv-fade-in-stagger {
    opacity: 0;
    animation: slideUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }
  .hdv-fade-in-stagger.delay-1 { animation-delay: 0.1s; }
  .hdv-fade-in-stagger.delay-2 { animation-delay: 0.2s; }
  .hdv-fade-in-stagger.delay-3 { animation-delay: 0.3s; }
  .hdv-fade-in-stagger.delay-4 { animation-delay: 0.4s; }
  .hdv-fade-in-stagger.delay-5 { animation-delay: 0.5s; }
`;

/* ── Scroll animation hook ── */
const useScrollReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
};

/* ── Animated counter ── */
const AnimatedCounter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 20);
        obs.unobserve(el);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

/* ── Icon circle ── */
const IconCircle = ({ children, size = 54, bg = S.tealLight, gradient = false }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%",
    background: gradient ? `linear-gradient(135deg, ${S.tealLight}, #c8f4f9)` : bg,
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 14px", flexShrink: 0,
    boxShadow: "0 4px 16px rgba(0,181,200,0.18)",
  }}>
    {children}
  </div>
);

/* ── SVG Icons ── */
const Icon = {
  surgery: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M12 3v4m0 10v4M3 12h4m10 0h4" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="5" stroke={S.teal} strokeWidth="2" fill="none" />
      <path d="M10 12l2 2 3-3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  ),
  pain: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" />
      <path d="M9 11c1 1.5 5 1.5 6 0" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  ),
  elderly: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="6" r="3.5" fill={S.teal} />
      <path d="M7 21v-2a5 5 0 0 1 10 0v2" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M10 14l-2 4M14 14l2 4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  neuro: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M9 3C6 3 4 5.5 4 8c0 2 1 3.5 2.5 4.5C5 13.5 4 15 4 17c0 2.5 2 4 5 4h6c3 0 5-1.5 5-4 0-2-1-3.5-2.5-4.5C19 11.5 20 10 20 8c0-2.5-2-5-5-5-1 0-2 .5-3 1.5C11 3.5 10 3 9 3z" fill={S.teal} opacity=".7" />
      <path d="M12 8v4M10 10h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  time: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
      <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  oneonone: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <circle cx="9" cy="7" r="3" fill={S.teal} />
      <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill={S.teal} />
      <path d="M17 15c2.2 0 4 1.5 4 4" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  ),
  comfort: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M3 9l9-7 9 7v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z" stroke={S.teal} strokeWidth="1.8" fill="none" />
      <path d="M9 21V12h6v9" stroke={S.teal} strokeWidth="1.8" />
    </svg>
  ),
  schedule: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
      <path d="M8 2v4M16 2v4M3 10h18" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 14h2m2 0h4M8 18h2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  match: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" fill={S.teal} />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill={S.teal} opacity=".6" />
      <path d="M17 13l2 2 3-3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  ),
  consult: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill={S.teal} opacity=".7" />
      <path d="M8 10h8M8 14h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  followup: (
    <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
      <path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  ),
};

/* ═══════════════════════════════════════════
   SECTION 1 — Hero
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section className="oip-hero" style={{ position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #f0fbfd 0%, #e2f5f9 40%, #eaf4ff 100%)", minHeight: "92vh", display: "flex", alignItems: "center" }}>
    {/* Animated blobs */}
    <div style={{ position: "absolute", top: "-80px", right: "-80px", width: 360, height: 360, background: "linear-gradient(135deg, rgba(0,181,200,0.18), rgba(26,60,110,0.10))", borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", animation: "blobMove 8s ease-in-out infinite", zIndex: 0 }} />
    <div style={{ position: "absolute", bottom: "-60px", left: "-60px", width: 280, height: 280, background: "linear-gradient(135deg, rgba(0,151,170,0.14), rgba(0,207,227,0.10))", borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%", animation: "blobMove 10s ease-in-out infinite reverse", zIndex: 0 }} />
    {/* Floating dots */}
    {[{ t: "18%", l: "6%", s: 10, d: "0s" }, { t: "65%", l: "4%", s: 7, d: "1.5s" }, { t: "35%", r: "5%", s: 12, d: "0.8s" }, { t: "72%", r: "8%", s: 8, d: "2s" }].map((dot, i) => (
      <div key={i} style={{ position: "absolute", top: dot.t, left: dot.l, right: dot.r, width: dot.s, height: dot.s, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, animation: `float ${3 + i * 0.5}s ease-in-out infinite ${dot.d}`, zIndex: 0, opacity: 0.55 }} />
    ))}

    <div className="container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
      <div className="oip-hero-inner" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div className="oip-hero-text" style={{ animation: "fadeInLeft 0.9s ease both" }}>
          <div className="oip-hero-kicker hdv-section-kicker">Doctor Visit</div>
          <h1 style={{ marginBottom: 18, fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px,4vw,52px)", lineHeight: 1.18, color: S.blue }}>
            Expert <span style={{ background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Doctor Visits,</span>
            <br />In Your Home
          </h1>
          <p style={{ maxWidth: 520, marginBottom: 36, color: S.gray, lineHeight: 1.85, fontSize: 16 }}>
            Receive professional medical consultations and personalized care from our experienced doctors without the need to travel. We bring the clinic to you.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 44 }}>
            <a href="#" className="hdv-btn-primary">Book a Doctor Visit</a>
            <a href="#" className="hdv-btn-outline">Learn More</a>
          </div>
          {/* Trust badges */}
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
            {[{ num: "5000+", label: "Patients Served" }, { num: "100+", label: "Specialist Doctors" }, { num: "4.9★", label: "Average Rating" }].map((b, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: S.teal, fontFamily: "'Nunito', sans-serif" }}>{b.num}</div>
                <div style={{ fontSize: 12, color: S.gray, fontWeight: 600 }}>{b.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="oip-hero-media" style={{ animation: "fadeInRight 0.9s ease 0.2s both", position: "relative" }}>
          {/* Decorative ring */}
          <div style={{ position: "absolute", inset: -18, borderRadius: "50% 40% 50% 40%", border: `2px dashed rgba(0,181,200,0.25)`, animation: "rotateSlow 18s linear infinite", zIndex: 0 }} />
          <div className="oip-hero-img" style={{ position: "relative", zIndex: 1, borderRadius: "40% 30% 40% 30%", overflow: "hidden", boxShadow: "0 24px 72px rgba(0,181,200,0.28), 0 4px 16px rgba(26,60,110,0.14)", animation: "float 5s ease-in-out infinite" }}>
            <img
              src="/assets/images/Home Doctor Visit/home doctor visit.jpeg"
              alt="Doctor home visit"
              className="hdv-img-animate"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => { e.target.style.display = "none"; }}
            />
            {/* Overlay gradient */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 60%, rgba(0,151,170,0.15) 100%)" }} />
          </div>
          {/* Floating card */}
          <div style={{ position: "absolute", bottom: 18, left: -30, background: "#fff", borderRadius: 14, padding: "12px 18px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10, zIndex: 2, animation: "fadeInUp 1s ease 0.6s both" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, color: S.blue, fontSize: 13, fontFamily: "'Nunito', sans-serif" }}>Doctor Confirmed</div>
              <div style={{ color: S.gray, fontSize: 11 }}>Arriving in 45 mins</div>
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
  const ref = useScrollReveal();
  const stats = [
    { num: 5000, suffix: "+", label: "Happy Patients" },
    { num: 100, suffix: "+", label: "Specialist Doctors" },
    { num: 10, suffix: "+", label: "Years Experience" },
    { num: 98, suffix: "%", label: "Satisfaction Rate" },
  ];
  return (
    <section ref={ref} className="hdv-animate-in" style={{ background: `linear-gradient(135deg, ${S.blue} 0%, ${S.blueMid} 50%, #0097aa 100%)`, padding: "52px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className="hdv-stat-card" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#fff", fontFamily: "'Nunito', sans-serif", lineHeight: 1 }}>
                <AnimatedCounter target={s.num} suffix={s.suffix} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 6, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 2 — Your Path to Recovery + Services 2×2
═══════════════════════════════════════════ */
const ServicesSection = () => {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal();

  const services = [
    { icon: Icon.surgery, title: "Post-Surgery Care", desc: "Recovering strength and mobility after your operation with expert in-home monitoring.", gradient: "linear-gradient(135deg, #e6f9fb, #c8f0f5)" },
    { icon: Icon.pain, title: "Chronic Pain Relief", desc: "Managing back, neck, and joint pain for a better quality of life.", gradient: "linear-gradient(135deg, #eaf4ff, #d6ecf8)" },
    { icon: Icon.elderly, title: "Elderly Care", desc: "Conserving mobility, balance, and independence to prevent falls.", gradient: "linear-gradient(135deg, #e6f9fb, #c8f0f5)" },
    { icon: Icon.neuro, title: "Neurological Support", desc: "Aiding recovery from strokes and other neurological conditions.", gradient: "linear-gradient(135deg, #eaf4ff, #d6ecf8)" },
  ];

  const features = [
    { label: "Certified Professionals", desc: "All our doctors are fully certified and experienced." },
    { label: "Personalized Care Plans", desc: "Treatment is tailored specifically to your goals and home environment." },
    { label: "Flexible Scheduling", desc: "We work around your schedule to make therapy convenient." },
  ];

  return (
    <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      {/* Decorative top wave */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: `linear-gradient(90deg, ${S.teal}, ${S.blueMid}, ${S.tealDark})` }} />
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }}>
          <div ref={leftRef} className="hdv-animate-in">
            <div className="hdv-section-kicker">Our Specialities</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 16, fontFamily: "'Playfair Display', serif" }}>
              Your Path to Recovery Starts Here
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 32, fontSize: 15 }}>
              We bring specialized medical care to your doorstep. Our mission is to create highly personalized treatment plans that address your specific needs, helping you regain strength and live pain-free.
            </p>
            {features.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, boxShadow: "0 4px 12px rgba(0,181,200,0.35)" }}>
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div>
                  <strong style={{ color: S.blue }}>{f.label}: </strong>
                  <span style={{ color: S.gray }}>{f.desc}</span>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 32 }}>
              <a href="#" className="hdv-btn-primary">Explore All Services</a>
            </div>
          </div>

          <div ref={rightRef} className="hdv-animate-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {services.map((s, i) => (
              <div
                key={i}
                className="hdv-card-hover"
                style={{ background: s.gradient, borderRadius: 16, padding: "28px 18px", textAlign: "center", border: "1px solid rgba(0,181,200,0.12)", animationDelay: `${i * 0.1}s` }}
              >
                <IconCircle gradient>{s.icon}</IconCircle>
                <h4 style={{ color: S.blue, fontWeight: 800, fontSize: 14, marginBottom: 8, fontFamily: "'Nunito', sans-serif" }}>{s.title}</h4>
                <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 3 — Advantages
═══════════════════════════════════════════ */
const AdvantagesSection = () => {
  const titleRef = useScrollReveal();

  const advantages = [
    {
      icon: Icon.time,
      title: "Time-Saving Convenience",
      desc: "Eliminate travel, long waiting times, and the stress of navigating a busy clinic. We work around your schedule for a seamless experience.",
      gradient: "linear-gradient(135deg, #e6f9fb 0%, #c8f0f5 100%)",
      accent: S.teal,
    },
    {
      icon: Icon.oneonone,
      title: "Dedicated, One-on-One Attention",
      desc: "Your doctor provides a more in-depth consultation in a calm setting, giving you their full and undivided attention without distractions.",
      gradient: "linear-gradient(135deg, #eaf4ff 0%, #d0e8f8 100%)",
      accent: S.blueMid,
    },
    {
      icon: Icon.comfort,
      title: "Enhanced Comfort & Safety",
      desc: "Receive medical care in the stress-free environment of your own home, reducing exposure to illnesses and making the experience more comfortable.",
      gradient: "linear-gradient(135deg, #e6f9fb 0%, #c8f0f5 100%)",
      accent: S.tealDark,
    },
  ];

  return (
    <section style={{ padding: "96px 0", background: `linear-gradient(160deg, ${S.lightGray} 0%, #e8f7fc 50%, #eaf3ff 100%)`, position: "relative", overflow: "hidden" }}>
      {/* Big decorative circle */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", border: "2px dashed rgba(0,181,200,0.10)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 400, height: 400, borderRadius: "50%", border: "1px dashed rgba(0,181,200,0.14)", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, borderRadius: 24, overflow: "hidden", background: "linear-gradient(135deg, rgba(0,181,200,0.1), rgba(0,181,200,0.05))", padding: 12 }}>
            <div className="hdv-img-fade delay-1" style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,181,200,0.15)" }}>
              <img src="/assets/images/Home Doctor Visit/home doctor visit1.jpeg" alt="Doctor consultation at home" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease, filter 0.6s ease" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
            <div className="hdv-img-fade delay-2" style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,181,200,0.15)", transform: "translateY(24px)" }}>
              <img src="/assets/images/Home Doctor Visit/home doctor visit2.jpeg" alt="Expert doctor visit services" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease, filter 0.6s ease" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
            </div>
          </div>
          <div ref={titleRef} className="hdv-animate-in" style={{ textAlign: "left" }}>
            <div className="hdv-section-kicker">Why Choose Us</div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14, fontFamily: "'Playfair Display', serif" }}>
              The Advantages of a Doctor's Home Visit
            </h2>
            <p style={{ color: S.gray, maxWidth: 520, lineHeight: 1.85, marginBottom: 32 }}>
              Enjoy personalized medical care and professional consultations from the comfort and convenience of your home.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }}>
              {advantages.map((a, i) => (
                <AdvantageCard key={i} a={a} delay={i * 120} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AdvantageCard = ({ a, delay }) => {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="hdv-animate-in hdv-card-hover" style={{ background: a.gradient, borderRadius: 16, padding: "24px 20px", textAlign: "center", boxShadow: "0 6px 28px rgba(0,0,0,0.07)", border: "1px solid rgba(0,181,200,0.14)", transitionDelay: `${delay}ms` }}>
      <div style={{ position: "relative", display: "inline-block", marginBottom: 14 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: `linear-gradient(135deg, ${S.tealLight}, #b8ecf3)`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: `0 8px 28px rgba(0,181,200,0.25)` }}>
          {a.icon}
        </div>
        <div style={{ position: "absolute", inset: -6, borderRadius: "50%", border: `2px solid ${a.accent}`, opacity: 0.2 }} />
      </div>
      <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 14, marginBottom: 10, fontFamily: "'Nunito', sans-serif" }}>{a.title}</h4>
      <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{a.desc}</p>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Process
═══════════════════════════════════════════ */
const ProcessSection = () => {
  const titleRef = useScrollReveal();

  const steps = [
    { icon: Icon.schedule, title: "Schedule Your Visit", desc: "Call us or book online to schedule a convenient time for a doctor's visit." },
    { icon: Icon.match, title: "Doctor Matching", desc: "We match you with a skilled and experienced doctor who specialises in your specific health needs." },
    { icon: Icon.consult, title: "In-Home Consultation", desc: "The doctor arrives at your home to conduct a thorough examination and provide a diagnosis and treatment plan." },
    { icon: Icon.followup, title: "Follow-up & Support", desc: "We provide ongoing support and follow-up to ensure your treatment is working and you are on the path to recovery." },
  ];

  return (
    <section style={{ padding: "96px 0", background: "#fff", position: "relative", overflow: "hidden" }}>
      {/* Decorative gradient side band */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 5, background: `linear-gradient(180deg, ${S.teal}, ${S.blue}, ${S.tealDark})` }} />

      <div className="container">
        <div ref={titleRef} className="hdv-animate-in" style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="hdv-section-kicker">How It Works</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14, fontFamily: "'Playfair Display', serif" }}>
            A Simple Path to Quality Medical Care
          </h2>
          <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            We make it easy and convenient to book an expert doctor's visit for you or a loved one.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
          {/* Animated connector line */}
          <div style={{ position: "absolute", top: 34, left: "12%", right: "12%", height: 3, background: `linear-gradient(90deg, ${S.teal} 0%, ${S.blueMid} 50%, ${S.tealDark} 100%)`, opacity: 0.25, zIndex: 0, borderRadius: 4 }} />

          {steps.map((s, i) => (
            <StepCard key={i} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StepCard = ({ s, i }) => {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="hdv-animate-in" style={{ textAlign: "center", position: "relative", zIndex: 1, padding: "0 8px", transitionDelay: `${i * 120}ms` }}>
      <div style={{ position: "relative", width: 68, height: 68, margin: "0 auto 6px" }}>
        <div style={{ width: 68, height: 68, borderRadius: "50%", background: `linear-gradient(135deg, ${S.tealLight}, #c8f0f5)`, border: `2.5px solid ${S.teal}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 6px 22px rgba(0,181,200,0.22)` }}>
          {s.icon}
        </div>
        {/* Pulse ring */}
        <div style={{ position: "absolute", inset: -4, borderRadius: "50%", border: `2px solid ${S.teal}`, opacity: 0.2, animation: `ripple 2.5s ease-out infinite ${i * 0.4}s` }} />
      </div>
      <div style={{ width: 26, height: 26, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, color: "#fff", fontSize: 12, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", margin: "-10px auto 18px", boxShadow: `0 4px 12px rgba(0,181,200,0.4)`, fontFamily: "'Nunito', sans-serif" }}>
        {i + 1}
      </div>
      <h4 style={{ color: S.blue, fontWeight: 800, fontSize: 15, marginBottom: 10, fontFamily: "'Nunito', sans-serif" }}>{s.title}</h4>
      <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.65 }}>{s.desc}</p>
      {/* Process image */}
      <div className="hdv-process-img hdv-img-fade" style={{ marginTop: 16 }}>
        <img src={`/assets/images/Home Doctor Visit/home doctor visit${Math.min(i + 1, 3)}.jpeg`} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 5 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const titleRef = useScrollReveal();

  const testimonials = [
    { initials: "A.D.", name: "A. Das", role: "Patient, Puri", text: "I needed a specialist consultation but couldn't travel. The doctor arrived — a P.G. doctor — to my home in Puri. The care was excellent and the convenience was simply priceless." },
    { initials: "R.M.", name: "R. Mahapatra", role: "Patient, Bhubaneswar", text: "Having a qualified doctor visit me at home in Bhubaneswar was a huge relief. I avoided the long hospital queues and received a thorough, personalized consultation without any stress." },
    { initials: "S.P.", name: "S. Pradhan", role: "Caregiver, Cuttack", text: "My elderly mother is unable to travel. The home doctor visit service was a lifesaver. The doctor was patient, professional, and provided a thorough check-up with detailed follow-up instructions." },
  ];

  return (
    <section style={{ padding: "96px 0", background: `linear-gradient(135deg, ${S.blue} 0%, #1e4d8c 40%, #0e3060 100%)`, position: "relative", overflow: "hidden" }}>
      {/* Decorative background texture */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, rgba(0,181,200,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,181,200,0.12) 0%, transparent 50%)", pointerEvents: "none" }} />
      {/* Floating rings */}
      <div style={{ position: "absolute", top: "10%", right: "5%", width: 200, height: 200, borderRadius: "50%", border: "1px solid rgba(0,181,200,0.2)", animation: "rotateSlow 20s linear infinite" }} />
      <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 140, height: 140, borderRadius: "50%", border: "1px solid rgba(0,181,200,0.15)", animation: "rotateSlow 14s linear infinite reverse" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div ref={titleRef} className="hdv-animate-in" style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="hdv-section-kicker" style={{ background: "rgba(0,181,200,0.18)", borderColor: "rgba(0,181,200,0.35)", color: "#7de8f3" }}>Patient Stories</div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: "#fff", marginBottom: 14, fontFamily: "'Playfair Display', serif" }}>
            Stories of Health and Convenience
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 480, margin: "0 auto", lineHeight: 1.85 }}>
            Hear from patients who have experienced the ease and quality of our home doctor visit services.
          </p>
        </div>

        <div style={{ maxWidth: 860, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[active, (active + 1) % testimonials.length].map((idx) => {
              const t = testimonials[idx];
              return (
                <div key={idx} style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(12px)", borderRadius: 20, padding: "36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.12)", transition: "transform 0.4s ease" }}>
                  <div style={{ fontSize: 52, color: S.teal, lineHeight: 0.8, marginBottom: 18, fontFamily: "Georgia, serif", opacity: 0.8 }}>"</div>
                  <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 1.85, marginBottom: 28 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: "#fff", fontSize: 12, boxShadow: "0 4px 16px rgba(0,181,200,0.4)", fontFamily: "'Nunito', sans-serif" }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: "#fff", fontSize: 14, fontFamily: "'Nunito', sans-serif" }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12 }}>{t.role}</div>
                    </div>
                    {/* Star rating */}
                    <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                      {[...Array(5)].map((_, si) => (
                        <span key={si} style={{ color: "#ffc107", fontSize: 14 }}>★</span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {[-1, 1].map((dir, i) => (
            <button key={i} onClick={() => setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)}
              style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -54, transform: "translateY(-50%)", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, border: "none", color: "#fff", width: 42, height: 42, borderRadius: "50%", cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(0,181,200,0.5)", transition: "transform 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(-50%) scale(1)"}
            >
              {dir === -1 ? "‹" : "›"}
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
   SECTION 6 — FAQ
═══════════════════════════════════════════ */
const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(null);
  const titleRef = useScrollReveal();
  const imgRef = useScrollReveal();

  const faqs = [
    { q: "What services does a home doctor visit include?", a: "Our home doctor visits include a thorough physical examination, diagnosis, prescription of medicines if required, chronic disease management, post-operative check-ups, wound dressing, ECG, blood pressure monitoring, and personalized health counselling." },
    { q: "How do I book a home doctor visit?", a: "Booking is simple. You can call our helpline, send us a message via WhatsApp, or book through our website. Our team will confirm the appointment and a certified doctor will arrive at your home at the scheduled time." },
    { q: "Are your doctors P.G. (Post-Graduate) specialists?", a: "Yes, we have a panel of both MBBS general physicians and P.G. specialist doctors available for home visits. Depending on your health needs, our team will match you with the most appropriate doctor for your condition." },
    { q: "What areas do you serve in Bhubaneswar and Cuttack?", a: "We currently serve all major localities in Bhubaneswar and Cuttack. If you are unsure whether we cover your area, please contact our support team and we will confirm availability for your location." },
  ];

  return (
    <section style={{ padding: "96px 0", background: `linear-gradient(160deg, #fff 0%, #f0fbfd 50%, #eaf3ff 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, rgba(0,181,200,0.08), transparent 70%)`, pointerEvents: "none" }} />
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }}>
          {/* LEFT — FAQs */}
          <div>
            <div ref={titleRef} className="hdv-animate-in" style={{ marginBottom: 56 }}>
              <div className="hdv-section-kicker">FAQs</div>
              <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14, fontFamily: "'Playfair Display', serif" }}>
                Your Questions, Answered
              </h2>
              <p style={{ color: S.gray, maxWidth: 480, lineHeight: 1.85 }}>
                We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our services.
              </p>
            </div>
            <div style={{ maxWidth: 540 }}>
              {faqs.map((f, i) => (
                <FAQItem key={i} f={f} i={i} openIdx={openIdx} setOpenIdx={setOpenIdx} />
              ))}
            </div>
          </div>

          {/* RIGHT — Image */}
          <div ref={imgRef} className="hdv-animate-in" style={{ position: "relative", height: "100%", minHeight: 500 }}>
            <div className="hdv-faq-img-section" style={{ width: "100%", height: "100%", position: "absolute", top: 0, right: 0 }}>
              <img src="/assets/images/Home Doctor Visit/home doctor visit3.jpeg" alt="Doctor consultation FAQs" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.background = S.tealLight; }} />
              <div className="hdv-faq-img-overlay" />
            </div>
            {/* Floating info card */}
            <div style={{ position: "absolute", bottom: 30, left: -30, background: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 12px 40px rgba(0,0,0,0.15)", zIndex: 10, maxWidth: 280, animation: "slideUp 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M12 2c5.5 0 10 4.5 10 10s-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2zm0 18c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8zm3.5-9c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.7 1.5 1.5zm-7 0c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5 1.5.7 1.5 1.5z" fill="#fff" /></svg>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>24/7 Support</div>
                  <div style={{ color: S.gray, fontSize: 11 }}>Always here to help</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ f, i, openIdx, setOpenIdx }) => {
  const ref = useScrollReveal();
  const isOpen = openIdx === i;
  return (
    <div ref={ref} className="hdv-animate-in hdv-fade-in-stagger" style={{ borderBottom: "1px solid #e0eef4", transitionDelay: `${i * 80}ms` }} style={Object.assign({}, { borderBottom: "1px solid #e0eef4" }, { animationDelay: `${i * 80}ms` })}>
      <button onClick={() => setOpenIdx(isOpen ? null : i)}
        style={{ width: "100%", background: "none", border: "none", padding: "22px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}>
        <span style={{ fontWeight: 700, color: isOpen ? S.teal : S.blue, fontSize: 16, fontFamily: "'Nunito', sans-serif", transition: "color 0.2s" }}>{f.q}</span>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: isOpen ? `linear-gradient(135deg, ${S.teal}, ${S.tealDark})` : S.tealLight, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginLeft: 16, transition: "background 0.3s, transform 0.3s", transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
          <span style={{ color: isOpen ? "#fff" : S.teal, fontSize: 18, lineHeight: 1, fontWeight: 700 }}>+</span>
        </div>
      </button>
      <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)", paddingBottom: isOpen ? 20 : 0 }}>
        <p style={{ color: S.gray, lineHeight: 1.85, fontSize: 14, borderLeft: `3px solid ${S.teal}`, paddingLeft: 16, margin: 0 }}>{f.a}</p>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════
   SECTION 7 — CTA
═══════════════════════════════════════════ */
const CTASection = () => {
  const ref = useScrollReveal();
  return (
    <section style={{ padding: "96px 0", background: `linear-gradient(135deg, #e6f9fb 0%, #d0edf8 35%, #e8f4ff 70%, #f0fbfd 100%)`, textAlign: "center", position: "relative", overflow: "hidden" }}>
      {/* Animated gradient orbs */}
      <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: `radial-gradient(circle, rgba(0,181,200,0.20), transparent 70%)`, animation: "float 6s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -80, left: -60, width: 320, height: 320, borderRadius: "50%", background: `radial-gradient(circle, rgba(26,60,110,0.10), transparent 70%)`, animation: "float 8s ease-in-out infinite reverse" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 500, borderRadius: "50%", border: "1px dashed rgba(0,181,200,0.15)", pointerEvents: "none" }} />

      <div ref={ref} className="hdv-animate-in container" style={{ position: "relative", zIndex: 1 }}>
        <div className="hdv-section-kicker">Get Started Today</div>
        <h2 style={{ fontSize: "clamp(24px,3.5vw,42px)", fontWeight: 700, color: S.blue, marginBottom: 16, fontFamily: "'Playfair Display', serif" }}>
          Ready to Book Your{" "}
          <span style={{ background: `linear-gradient(135deg, ${S.teal}, ${S.tealDark})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Home Doctor Visit?</span>
        </h2>
        <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 42px", lineHeight: 1.85, fontSize: 16 }}>
          Receive professional and personalized medical care without leaving your home. Contact us today for a free consultation and to schedule your visit.
        </p>
        <div style={{ display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#" className="hdv-btn-primary" style={{ padding: "16px 44px", fontSize: 16 }}>
            Request Your Free Consultation
          </a>
          <a href="tel:+918080000000" className="hdv-btn-outline" style={{ padding: "14px 42px", fontSize: 16 }}>
            📞 Call Us Now
          </a>
        </div>
        {/* Reassurance bar */}
        <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap", marginTop: 44 }}>
          {["✓ No Travel Required", "✓ Certified Doctors", "✓ Same-Day Appointments", "✓ Free Consultation"].map((item, i) => (
            <span key={i} style={{ color: S.teal, fontWeight: 700, fontSize: 13 }}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const HomeDoctorVisit = () => {
  return (
    <>
      <style>{animationCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <FloatingSupport />
      <div className="page-wrapper" style={{ fontFamily: "'Nunito', sans-serif" }}>
        <SiteHeader />
        <div className="hh-page lt-home-type">
          <HeroSection />
          <StatsBand />
          <ServicesSection />
          <AdvantagesSection />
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