// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// /* ─── inline styles (no extra CSS file needed) ─── */
// const S = {
//   teal: "#00b5c8",
//   tealDark: "#0097aa",
//   tealLight: "#e6f9fb",
//   blue: "#1a3c6e",
//   gray: "#666",
//   lightGray: "#f4f8fb",
// };

// /* ── reusable icon circle ── */
// const IconCircle = ({ children, size = 56, bg = S.tealLight }) => (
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

// /* ── SVG icons (teal) ── */
// const Icon = {
//   heart: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M12 21s-8-5.1-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.9-8 11-8 11z" fill={S.teal} />
//     </svg>
//   ),
//   hand: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M18 11V9a2 2 0 0 0-4 0v2H8V7a2 2 0 0 0-4 0v9a6 6 0 0 0 12 0v-4a1 1 0 0 0-1-1h-1a1 1 0 0 1-1-1z" fill={S.teal} />
//     </svg>
//   ),
//   people: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="9" cy="7" r="3" fill={S.teal} />
//       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".7" />
//       <path d="M2 20c0-4 3-6 7-6s7 2 7 6" fill={S.teal} />
//       <path d="M16 14c2.5 0 5 1.5 5 5" stroke={S.teal} strokeWidth="1.5" fill="none" />
//     </svg>
//   ),
//   pill: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="10" width="18" height="4" rx="2" fill={S.teal} />
//       <circle cx="8" cy="12" r="4" fill={S.teal} />
//       <circle cx="16" cy="12" r="4" fill={S.tealDark} />
//     </svg>
//   ),
//   walk: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="4" r="2" fill={S.teal} />
//       <path d="M8 22l2-6 2 3 3-8 2 5" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M10 10l2-4 3 2" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   clock: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" />
//       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   ),
//   star: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" fill={S.teal} />
//     </svg>
//   ),
//   shield: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3l8 3.5v5C20 16 16.5 20 12 21 7.5 20 4 16 4 11.5v-5z" fill={S.teal} />
//     </svg>
//   ),
//   phone: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} />
//     </svg>
//   ),
//   home: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <path d="M3 12l9-9 9 9M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   check: (
//     <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" fill={S.teal} />
//       <path d="M8 12l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   ),
// };

// /* ─────────────────────────────────────────────
//    SECTION 1 — Hero
// ───────────────────────────────────────────── */
// const HeroSection = () => (
//   <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//     <div className="container">
//       <div className="oip-hero-inner">
//         <div className="oip-hero-text">
//           <div className="oip-hero-kicker">Old-age Care</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Compassionate Care for
//             <br />
//             <span>a New Chapter</span>
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             Our dedicated and certified care attendants provide personalized support, companionship,
//             and a safe, comfortable environment for your loved ones, right at home.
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
//               src="/assets/images/blog/blog-details-img-box-img-2.jpg"
//               alt="Elderly care"
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//               onError={(e) => {
//                 e.target.style.display = "none";
//               }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>
// );

// /* ─────────────────────────────────────────────
//    SECTION 2 — Compassionate Support + Services Grid
// ───────────────────────────────────────────── */
// const ServicesSection = () => {
//   const services = [
//     { icon: Icon.hand, title: "Daily Living Assistance", desc: "Help with personal hygiene, dressing, and other essential daily routines." },
//     { icon: Icon.people, title: "Companionship & Support", desc: "Engaging conversation, activities, and a friendly presence to prevent loneliness." },
//     { icon: Icon.pill, title: "Medication Reminders", desc: "Gentle reminders to ensure medications are taken on time and as prescribed." },
//     { icon: Icon.walk, title: "Mobility & Fall Prevention", desc: "Assistance with safe movement and exercises to improve balance and prevent falls." },
//   ];

//   const features = [
//     { label: "Holistic Well-being", desc: "We provide care that supports physical, emotional, and social health." },
//     { label: "Trained Attendants", desc: "Our team is trained to handle a wide range of daily care needs with professionalism and empathy." },
//     { label: "At-Home Comfort", desc: "Your loved one receives care in the familiar and comfortable environment of their home." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div
//           style={{
//             display: "grid",
//             gridTemplateColumns: "1fr 1fr",
//             gap: "60px",
//             alignItems: "start",
//           }}
//         >
//           {/* left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Compassionate Support for Everyday Living
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               Our certified care attendants provide dignified, compassionate support to help your loved ones live comfortably, safely, and with a sense of independence in their own homes.
//             </p>
//             {features.map((f, i) => (
//               <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
//                 <i className="fas fa-check" style={{ color: S.teal, marginTop: 2, flexShrink: 0, fontSize: 13 }} aria-hidden />
//                 <div>
//                   <strong style={{ color: S.blue }}>{f.label}:</strong>{" "}
//                   <span style={{ color: S.gray }}>{f.desc}</span>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* right — 2×2 grid */}
//           <div
//             style={{
//               display: "grid",
//               gridTemplateColumns: "1fr 1fr",
//               gap: 24,
//             }}
//           >
//             {services.map((s, i) => (
//               <div
//                 key={i}
//                 style={{
//                   background: S.lightGray,
//                   borderRadius: 12,
//                   padding: "28px 20px",
//                   textAlign: "center",
//                   transition: "box-shadow 0.2s",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 30px rgba(0,181,200,0.18)`)}
//                 onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
//               >
//                 <IconCircle>{s.icon}</IconCircle>
//                 <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{s.title}</h4>
//                 <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────────
//    SECTION 3 — The Comfort of Home
// ───────────────────────────────────────────── */
// const ComfortSection = () => {
//   const cards = [
//     { icon: Icon.clock, title: "Round-the-Clock Support", desc: "Flexible and reliable assistance tailored to your schedule, providing support day or night as needed." },
//     { icon: Icon.star, title: "Truly Personalized Care", desc: "Dedicated one-on-one attention ensures all needs, from daily routines to emotional support, are met with dignity and compassion." },
//     { icon: Icon.shield, title: "Peace of Mind for Families", desc: "Gain comfort knowing your loved one is in safe, professional hands, receiving top-tier, compassionate care in their familiar surroundings." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             The Comfort of Home, The Assurance of Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Our at-home care attendants provide a familiar, safe, and supportive environment, promoting well-being and happiness for your elderly family members.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//           {cards.map((c, i) => (
//             <div
//               key={i}
//               style={{
//                 background: "#fff",
//                 borderRadius: 14,
//                 padding: "36px 28px",
//                 textAlign: "center",
//                 boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
//                 transition: "transform 0.2s, box-shadow 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = "translateY(-6px)";
//                 e.currentTarget.style.boxShadow = `0 12px 36px rgba(0,181,200,0.18)`;
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = "translateY(0)";
//                 e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.06)";
//               }}
//             >
//               <IconCircle>{c.icon}</IconCircle>
//               <h3 style={{ color: S.blue, fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{c.title}</h3>
//               <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7 }}>{c.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────────
//    SECTION 4 — A Simple Path to Quality Care
// ───────────────────────────────────────────── */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.phone, title: "Initial Consultation", desc: "A warm, friendly call to understand your needs and discuss a personalised care plan." },
//     { icon: Icon.home, title: "In-Home Assessment", desc: "Our team conducts a thorough assessment to evaluate your loved one's needs and living environment." },
//     { icon: Icon.people, title: "Custom Care Matching", desc: "We carefully match you with the ideal care attendant based on skills, personality, and your family's needs." },
//     { icon: Icon.heart, title: "Consistent, Compassionate Care", desc: "Your chosen attendant begins providing scheduled, loving care and support with regular follow-ups." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             A Simple Path to Quality Care
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             We make it easy to arrange the perfect care attendant for your family with our straightforward process.
//           </p>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//           {/* connecting line */}
//           <div
//             style={{
//               position: "absolute",
//               top: 28,
//               left: "12%",
//               right: "12%",
//               height: 2,
//               background: `linear-gradient(to right, ${S.teal}, ${S.tealDark})`,
//               opacity: 0.25,
//               zIndex: 0,
//             }}
//           />
//           {steps.map((s, i) => (
//             <div
//               key={i}
//               style={{
//                 textAlign: "center",
//                 position: "relative",
//                 zIndex: 1,
//                 padding: "0 10px",
//               }}
//             >
//               <div
//                 style={{
//                   width: 56,
//                   height: 56,
//                   borderRadius: "50%",
//                   background: S.tealLight,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   margin: "0 auto 16px",
//                   border: `2px solid ${S.teal}`,
//                 }}
//               >
//                 {s.icon}
//               </div>
//               <div
//                 style={{
//                   width: 22,
//                   height: 22,
//                   borderRadius: "50%",
//                   background: S.teal,
//                   color: "#fff",
//                   fontSize: 12,
//                   fontWeight: 700,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   margin: "-10px auto 16px",
//                 }}
//               >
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

// /* ─────────────────────────────────────────────
//    SECTION 5 — Testimonials / Why Choose Us (slider area)
// ───────────────────────────────────────────── */
// const TestimonialsSection = () => {
//   const [active, setActive] = React.useState(0);

//   const testimonials = [
//     {
//       name: "Priya Sharma",
//       role: "Daughter of a care recipient",
//       text: "The care attendant assigned to my mother has been absolutely wonderful. She treats her with the utmost respect and patience. We finally have peace of mind knowing she's in safe hands.",
//     },
//     {
//       name: "Rajesh Nair",
//       role: "Son of a care recipient",
//       text: "Finding quality elderly care felt overwhelming until we found this service. The in-home assessment was thorough and our attendant is perfectly matched to my father's personality and needs.",
//     },
//     {
//       name: "Anita Patel",
//       role: "Care recipient",
//       text: "I was worried about losing my independence, but my care attendant helps me stay active and engaged. She's become like family to me.",
//     },
//   ];

//   return (
//     <section
//       style={{
//         padding: "80px 0",
//         background: "linear-gradient(135deg, #0097aa 0%, #00b5c8 100%)",
//         position: "relative",
//         overflow: "hidden",
//       }}
//     >
//       {/* decorative bg circle */}
//       <div
//         style={{
//           position: "absolute",
//           top: -80,
//           right: -80,
//           width: 300,
//           height: 300,
//           borderRadius: "50%",
//           background: "rgba(255,255,255,0.08)",
//           pointerEvents: "none",
//         }}
//       />
//       <div className="container" style={{ textAlign: "center" }}>
//         <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: "#fff", marginBottom: 14 }}>
//           What Families Say About Us
//         </h2>
//         <p style={{ color: "rgba(255,255,255,0.85)", marginBottom: 48, maxWidth: 480, margin: "0 auto 48px" }}>
//           Real stories from families whose lives we've touched.
//         </p>

//         <div style={{ maxWidth: 680, margin: "0 auto", position: "relative" }}>
//           <div
//             style={{
//               background: "#fff",
//               borderRadius: 16,
//               padding: "40px 48px",
//               boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
//             }}
//           >
//             <div style={{ fontSize: 48, color: S.teal, lineHeight: 1, marginBottom: 16 }}>"</div>
//             <p style={{ color: S.gray, fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
//               {testimonials[active].text}
//             </p>
//             <div>
//               <strong style={{ color: S.blue }}>{testimonials[active].name}</strong>
//               <div style={{ color: S.teal, fontSize: 13 }}>{testimonials[active].role}</div>
//             </div>
//           </div>

//           {/* nav arrows */}
//           {[-1, 1].map((dir, i) => (
//             <button
//               key={i}
//               onClick={() =>
//                 setActive((prev) => (prev + dir + testimonials.length) % testimonials.length)
//               }
//               style={{
//                 position: "absolute",
//                 top: "50%",
//                 [dir === -1 ? "left" : "right"]: -56,
//                 transform: "translateY(-50%)",
//                 background: "rgba(255,255,255,0.2)",
//                 border: "none",
//                 color: "#fff",
//                 width: 42,
//                 height: 42,
//                 borderRadius: "50%",
//                 cursor: "pointer",
//                 fontSize: 18,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               {dir === -1 ? "‹" : "›"}
//             </button>
//           ))}
//         </div>

//         {/* dots */}
//         <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
//           {testimonials.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setActive(i)}
//               style={{
//                 width: 10,
//                 height: 10,
//                 borderRadius: "50%",
//                 border: "none",
//                 background: i === active ? "#fff" : "rgba(255,255,255,0.4)",
//                 cursor: "pointer",
//                 padding: 0,
//               }}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────────
//    SECTION 6 — Why Choose Us / Stats Banner
// ───────────────────────────────────────────── */
// const StatsBanner = () => {
//   const stats = [
//     { value: "500+", label: "Families Served" },
//     { value: "24/7", label: "Round-the-Clock Support" },
//     { value: "98%", label: "Satisfaction Rate" },
//     { value: "100%", label: "Certified Attendants" },
//   ];

//   return (
//     <section style={{ padding: "52px 0", background: S.blue }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, textAlign: "center" }}>
//           {stats.map((s, i) => (
//             <div key={i}>
//               <div style={{ fontSize: 36, fontWeight: 800, color: S.teal }}>{s.value}</div>
//               <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 4 }}>{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ─────────────────────────────────────────────
//    SECTION 7 — CTA
// ───────────────────────────────────────────── */
// const CTASection = () => (
//   <section style={{ padding: "72px 0", background: S.lightGray, textAlign: "center" }}>
//     <div className="container">
//       <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//         Ready to Provide the Best Care for Your Loved One?
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.8 }}>
//         Get in touch today and our care specialists will help you find the right support for your family's unique needs.
//       </p>
//       <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//         <a
//           href="#"
//           className="oip-cta-btn"
//           style={{
//             padding: "14px 36px",
//             borderRadius: 10,
//             fontWeight: 700,
//             fontSize: 16,
//             textDecoration: "none",
//           }}
//         >
//           Book a Free Consultation
//         </a>
//         <a
//           href="tel:+918080000000"
//           style={{
//             border: `2px solid ${S.teal}`,
//             color: S.teal,
//             padding: "14px 36px",
//             borderRadius: 6,
//             fontWeight: 700,
//             fontSize: 16,
//             textDecoration: "none",
//           }}
//         >
//           Call Us Now
//         </a>
//       </div>
//     </div>
//   </section>
// );

// /* ─────────────────────────────────────────────
//    ROOT EXPORT
// ───────────────────────────────────────────── */
// export const OldAgeCare = () => {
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
//         <ComfortSection />
//         <ProcessSection />
//         <TestimonialsSection />
//         <StatsBanner />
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
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingSupport } from "../components/FloatingSupport";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

const S = {
  teal: "#00b5c8",
  tealDark: "#0097aa",
  tealLight: "#e6f9fb",
  blue: "#1a3c6e",
  gray: "#666",
  lightGray: "#f4f8fb",
};

/* ── Intersection Observer hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ── Fade-up wrapper ── */
function AnimatedSection({ children, style, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(40px)",
      transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── Slide-in from direction ── */
function SlideIn({ children, from = "left", delay = 0, style }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateX(0)" : `translateX(${from === "left" ? "-64px" : "64px"})`,
      transition: `opacity 0.85s ease ${delay}s, transform 0.85s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── injected CSS ── */
const extraCss = `
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

  @keyframes heroFloat {
    0%,100% { transform: translateY(0px) rotate(-1deg); }
    50%      { transform: translateY(-14px) rotate(1deg); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes fadeUp {
    from { opacity:0; transform:translateY(28px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes dotPulse {
    0%,100% { transform:scale(1); opacity:1; }
    50%      { transform:scale(1.4); opacity:0.7; }
  }
  @keyframes shimmer {
    0%   { background-position:-200% center; }
    100% { background-position:200% center; }
  }

  .oac-cta-primary {
    background: linear-gradient(135deg,#00b5c8,#0097aa);
    color:#fff; border:none;
    padding:14px 36px; border-radius:10px;
    font-weight:700; font-size:15px;
    cursor:pointer; text-decoration:none;
    display:inline-block;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 6px 22px rgba(0,181,200,0.35);
  }
  .oac-cta-primary:hover {
    transform:translateY(-3px);
    box-shadow: 0 12px 30px rgba(0,181,200,0.5);
  }
  .oac-cta-outline {
    border:2px solid #00b5c8; color:#00b5c8;
    padding:12px 30px; border-radius:8px;
    font-weight:600; font-size:15px;
    text-decoration:none; display:inline-block;
    transition: background 0.25s, color 0.25s, transform 0.2s;
  }
  .oac-cta-outline:hover { background:#00b5c8; color:#fff; transform:translateY(-2px); }

  .oac-service-card {
    background:#fff; border-radius:16px; padding:30px 22px;
    text-align:center; box-shadow:0 4px 24px rgba(0,0,0,0.07);
    transition: transform 0.3s, box-shadow 0.3s;
    border-top:3px solid transparent;
  }
  .oac-service-card:hover {
    transform:translateY(-8px);
    box-shadow:0 18px 44px rgba(0,181,200,0.2);
    border-top-color:#00b5c8;
  }
  .oac-adv-card {
    background:#fff; border-radius:16px; padding:36px 28px;
    text-align:center; box-shadow:0 4px 20px rgba(0,0,0,0.06);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .oac-adv-card:hover {
    transform:translateY(-8px);
    box-shadow:0 18px 40px rgba(0,181,200,0.22);
  }
  .oac-step-card { transition: transform 0.3s; }
  .oac-step-card:hover { transform:translateY(-6px); }
  .oac-step-img { transition: transform 0.4s; }
  .oac-step-card:hover .oac-step-img { transform:scale(1.08); }

  .oac-img-circle {
    border-radius:50%; overflow:hidden;
    box-shadow: 0 0 0 0 rgba(0,181,200,0.4);
    animation: dotPulse 3.5s ease-in-out infinite;
  }
  .oac-img-square {
    border-radius:20px; overflow:hidden;
    box-shadow:0 20px 60px rgba(0,0,0,0.14);
  }
  .oac-img-blob {
    border-radius:60% 40% 55% 45% / 50% 60% 40% 50%;
    overflow:hidden;
    box-shadow:0 20px 60px rgba(0,181,200,0.22);
  }
  .oac-stat-badge {
    position:absolute; background:#fff; border-radius:14px;
    padding:12px 18px; box-shadow:0 8px 28px rgba(0,0,0,0.12);
    display:flex; align-items:center; gap:10px;
    animation:fadeUp 1s ease forwards;
  }
  .oac-feature-row {
    display:flex; gap:14px; align-items:flex-start; margin-bottom:18px;
  }
  .oac-feature-icon {
    width:38px; height:38px; border-radius:10px;
    background:#e6f9fb; display:flex; align-items:center;
    justify-content:center; flex-shrink:0;
  }
  .oac-adv-slide {
    display:flex; gap:16px; align-items:flex-start;
    background:#fff; border-radius:14px; padding:20px 22px;
    box-shadow:0 4px 18px rgba(0,0,0,0.06);
    transition:transform 0.25s;
  }
  .oac-adv-slide:hover { transform:translateX(6px); }

  /* ===== IMAGE ANIMATIONS ===== */
  .oac-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .oac-img-animate.delay-1 { animation-delay: 0.2s; }
  .oac-img-animate.delay-2 { animation-delay: 0.4s; }
  .oac-img-animate.delay-3 { animation-delay: 0.6s; }
  .oac-img-animate.delay-4 { animation-delay: 0.8s; }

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
  img[class*="oac-img"],
  img[data-oac-animated] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  img[class*="oac-img"]:hover,
  img[data-oac-animated]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(5, 189, 236, 0.3));
  }

  /* Image container glow effects */
  .oac-img-glow {
    position: relative;
    overflow: hidden;
  }

  .oac-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(5, 189, 236, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }

  /* Step images special effects */
  .oac-step-img {
    overflow: hidden;
    border-radius: 12px;
    position: relative;
  }

  .oac-step-img::after {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(5, 189, 236, 0.1), rgba(22, 163, 146, 0.1));
    opacity: 0;
    transition: opacity 0.6s ease;
    z-index: 1;
  }

  .oac-step-img:hover::after {
    opacity: 1;
  }
`;

/* ═══════════════════════════════════════════
   HERO
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section style={{
    position:"relative", overflow:"hidden",
    background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 45%,#006e80 100%)",
    padding:"100px 0 80px",
  }}>
    {/* blobs */}
    <div style={{ position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
    <div style={{ position:"absolute",bottom:-80,left:-40,width:280,height:280,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

    <div className="container">
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>

        {/* LEFT — text */}
        <div style={{ animation:"fadeUp 0.9s ease both" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 16px",marginBottom:20 }}>
            <i className="fas fa-heart" style={{ color:S.teal,fontSize:13 }} />
            <span style={{ color:S.teal,fontWeight:600,fontSize:13,letterSpacing:"0.05em" }}>Old-age Care</span>
          </div>
          <h1 style={{ color:"#fff",fontSize:"clamp(28px,4vw,52px)",fontWeight:800,lineHeight:1.18,marginBottom:18 }}>
            Compassionate Care for
            <br />
            <span style={{
              background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",
              WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",
              backgroundClip:"text",
            }}>
              a New Chapter
            </span>
          </h1>
          <p style={{ color:"rgba(255,255,255,0.75)",maxWidth:520,marginBottom:36,lineHeight:1.8,fontSize:16 }}>
            Our dedicated and certified care attendants provide personalized support, companionship, and a safe, comfortable environment for your loved ones, right at home.
          </p>
          <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
            <a href="#" className="oac-cta-primary">
              <i className="fas fa-calendar-check" style={{ marginRight:8 }} />Book a Consultation
            </a>
            <a href="#" className="oac-cta-outline" style={{ color:"rgba(255,255,255,0.9)",borderColor:"rgba(255,255,255,0.35)" }}>
              <i className="fas fa-info-circle" style={{ marginRight:8 }} />Learn More
            </a>
          </div>

          {/* mini stats */}
          <div style={{ display:"flex",gap:28,marginTop:44,flexWrap:"wrap" }}>
            {[
              { icon:"fa-users",    val:"500+",  label:"Families Served" },
              { icon:"fa-clock",    val:"24/7",  label:"Support Available" },
              { icon:"fa-star",     val:"98%",   label:"Satisfaction Rate" },
            ].map((s,i) => (
              <div key={i} style={{ textAlign:"center",animation:`fadeUp 0.9s ease ${0.2+i*0.15}s both` }}>
                <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:20,marginBottom:6,display:"block" }} />
                <div style={{ color:"#fff",fontWeight:800,fontSize:20 }}>{s.val}</div>
                <div style={{ color:"rgba(255,255,255,0.55)",fontSize:12 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — circle image */}
        <div style={{ display:"flex",justifyContent:"center",position:"relative" }}>
          <div style={{ width:420,height:420,position:"relative",animation:"heroFloat 5s ease-in-out infinite" }}>
            <div style={{ position:"absolute",inset:-16,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.3)",animation:"rotateSlow 22s linear infinite" }} />
            <div className="oac-img-circle" style={{ width:"100%",height:"100%",border:"4px solid rgba(0,181,200,0.5)" }}>
              <img
                src="/assets/images/Old Age Care/old age care.jpg"
                alt="Elderly care"
                className="oac-img-animate"
                style={{ width:"100%",height:"100%",objectFit:"cover" }}
                onError={(e)=>{ e.target.style.display="none"; }}
              />
            </div>
            <div className="oac-stat-badge" style={{ bottom:28,left:-28 }}>
              <i className="fas fa-shield-heart" style={{ color:S.teal,fontSize:22 }} />
              <div>
                <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Certified Attendants</div>
                <div style={{ fontSize:11,color:S.gray }}>100% Verified &amp; Trained</div>
              </div>
            </div>
            <div className="oac-stat-badge" style={{ top:28,right:-28 }}>
              <i className="fas fa-award" style={{ color:"#f59e0b",fontSize:22 }} />
              <div>
                <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Trusted Service</div>
                <div style={{ fontSize:11,color:S.gray }}>Since 2010</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 2 — Compassionate Support
   LEFT image · RIGHT text
═══════════════════════════════════════════ */
const ServicesSection = () => (
  <section style={{ padding:"90px 0",background:"#fff" }}>
    <div className="container">
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

        {/* LEFT image — square */}
        <SlideIn from="left">
          <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
            <div className="oac-img-square" style={{ width:"100%",maxWidth:460,aspectRatio:"4/3" }}>
              <img
                src="/assets/images/Old Age Care/old age care.jpg"
                alt="Compassionate daily living support"
                className="oac-img-animate"
                style={{ width:"100%",height:"100%",objectFit:"cover" }}
                onError={(e)=>{ e.target.style.display="none"; }}
              />
            </div>
            <div style={{ position:"absolute",bottom:-20,left:-20,width:110,height:110,borderRadius:16,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14,zIndex:0 }} />
            <div style={{ position:"absolute",top:-16,right:-16,width:76,height:76,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2 }}>
              <i className="fas fa-hand-holding-heart" style={{ color:S.teal,fontSize:26 }} />
            </div>
          </div>
        </SlideIn>

        {/* RIGHT text */}
        <SlideIn from="right" delay={0.1}>
          <div>
            <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
              <i className="fas fa-hands-helping" style={{ marginRight:6 }} />Daily Care
            </div>
            <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16,lineHeight:1.25 }}>
              Compassionate Support for Everyday Living
            </h2>
            <p style={{ color:S.gray,lineHeight:1.9,marginBottom:28,fontSize:15 }}>
              Our certified care attendants provide dignified, compassionate support to help your loved ones live comfortably, safely, and with a sense of independence in their own homes.
            </p>
            {[
              { icon:"fa-heart-pulse",  label:"Holistic Well-being",   desc:"We provide care that supports physical, emotional, and social health." },
              { icon:"fa-user-nurse",   label:"Trained Attendants",    desc:"Our team is trained to handle a wide range of daily care needs with professionalism and empathy." },
              { icon:"fa-house-chimney-medical", label:"At-Home Comfort", desc:"Your loved one receives care in the familiar and comfortable environment of their home." },
            ].map((f,i) => (
              <div key={i} className="oac-feature-row">
                <div className="oac-feature-icon">
                  <i className={`fas ${f.icon}`} style={{ color:S.teal,fontSize:15 }} />
                </div>
                <div>
                  <strong style={{ color:S.blue,display:"block",marginBottom:3 }}>{f.label}</strong>
                  <span style={{ color:S.gray,fontSize:14 }}>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </SlideIn>
      </div>

      {/* 4-service cards below */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:22,marginTop:64 }}>
        {[
          { icon:"fa-person-cane",       title:"Daily Living Assistance",  desc:"Help with personal hygiene, dressing, and other essential daily routines.", grad:"linear-gradient(135deg,#e6f9fb,#b8f0f7)" },
          { icon:"fa-people-arrows",     title:"Companionship & Support",  desc:"Engaging conversation, activities, and a friendly presence to prevent loneliness.", grad:"linear-gradient(135deg,#fff3e0,#ffe0b2)" },
          { icon:"fa-pills",             title:"Medication Reminders",     desc:"Gentle reminders to ensure medications are taken on time and as prescribed.", grad:"linear-gradient(135deg,#f3e5f5,#e1bee7)" },
          { icon:"fa-person-walking",    title:"Mobility & Fall Prevention",desc:"Assistance with safe movement and exercises to improve balance and prevent falls.", grad:"linear-gradient(135deg,#e8f5e9,#c8e6c9)" },
        ].map((s,i) => (
          <AnimatedSection key={i} delay={i*0.1}>
            <div className="oac-service-card">
              <div style={{ width:60,height:60,borderRadius:"50%",background:s.grad,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px" }}>
                <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:22 }} />
              </div>
              <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8 }}>{s.title}</h4>
              <p style={{ color:S.gray,fontSize:13,lineHeight:1.6 }}>{s.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 3 — The Comfort of Home
   RIGHT image · LEFT text
═══════════════════════════════════════════ */
const ComfortSection = () => (
  <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fbfd 0%,${S.lightGray} 100%)` }}>
    <div className="container">
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

        {/* LEFT text */}
        <SlideIn from="left">
          <div>
            <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
              <i className="fas fa-home" style={{ marginRight:6 }} />Home Comfort
            </div>
            <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16 }}>
              The Comfort of Home, The Assurance of Care
            </h2>
            <p style={{ color:S.gray,lineHeight:1.9,marginBottom:34,fontSize:15 }}>
              Our at-home care attendants provide a familiar, safe, and supportive environment, promoting well-being and happiness for your elderly family members.
            </p>
            <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
              {[
                { icon:"fa-clock",          title:"Round-the-Clock Support",    desc:"Flexible and reliable assistance tailored to your schedule, providing support day or night as needed." },
                { icon:"fa-star",           title:"Truly Personalized Care",    desc:"Dedicated one-on-one attention ensures all needs, from daily routines to emotional support, are met with dignity and compassion." },
                { icon:"fa-shield-halved",  title:"Peace of Mind for Families", desc:"Gain comfort knowing your loved one is in safe, professional hands, receiving top-tier compassionate care." },
              ].map((b,i) => (
                <div key={i} className="oac-adv-slide"
                  onMouseEnter={e=>e.currentTarget.style.transform="translateX(6px)"}
                  onMouseLeave={e=>e.currentTarget.style.transform="translateX(0)"}
                >
                  <div style={{ width:48,height:48,borderRadius:12,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                    <i className={`fas ${b.icon}`} style={{ color:"#fff",fontSize:18 }} />
                  </div>
                  <div>
                    <h4 style={{ color:S.blue,fontWeight:700,fontSize:15,marginBottom:4 }}>{b.title}</h4>
                    <p style={{ color:S.gray,fontSize:13,lineHeight:1.7,margin:0 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SlideIn>

        {/* RIGHT image — blob */}
        <SlideIn from="right" delay={0.1}>
          <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
            <div className="oac-img-blob" style={{ width:440,height:440 }}>
              <img
                src="/assets/images/Old Age Care/old age care1.jpg"
                alt="At-home elderly care"
                className="oac-img-animate"
                style={{ width:"100%",height:"100%",objectFit:"cover" }}
                onError={(e)=>{ e.target.style.display="none"; }}
              />
            </div>
            <div style={{ position:"absolute",bottom:10,right:0,width:100,height:100,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.12 }} />
          </div>
        </SlideIn>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 4 — A Simple Path to Quality Care (step images)
═══════════════════════════════════════════ */
const ProcessSection = () => (
  <section style={{ padding:"90px 0",background:"#fff" }}>
    <div className="container">
      <AnimatedSection>
        <div style={{ textAlign:"center",marginBottom:60 }}>
          <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
            <i className="fas fa-route" style={{ marginRight:6 }} />How It Works
          </div>
          <h2 style={{ fontSize:"clamp(22px,3vw,36px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
            A Simple Path to Quality Care
          </h2>
          <p style={{ color:S.gray,maxWidth:480,margin:"0 auto",lineHeight:1.8 }}>
            We make it easy to arrange the perfect care attendant for your family with our straightforward process.
          </p>
        </div>
      </AnimatedSection>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative" }}>
        {/* connector */}
        <div style={{ position:"absolute",top:80,left:"12%",right:"12%",height:3,background:`linear-gradient(to right,${S.teal},${S.tealDark})`,opacity:0.2,borderRadius:2,zIndex:0 }} />

        {[
          { icon:"fa-phone-volume",   title:"Initial Consultation",        desc:"A warm, friendly call to understand your needs and discuss a personalised care plan.", img:"/assets/images/Old Age Care/old age care1.jpg", bg:"#e6f9fb" },
          { icon:"fa-house-medical",  title:"In-Home Assessment",          desc:"Our team conducts a thorough assessment to evaluate your loved one's needs and living environment.", img:"/assets/images/Old Age Care/old age care2.jpg", bg:"#fff3e0" },
          { icon:"fa-people-arrows",  title:"Custom Care Matching",        desc:"We carefully match you with the ideal care attendant based on skills, personality, and your family's needs.", img:"/assets/images/Old Age Care/old age care3.jpg", bg:"#f3e5f5" },
          { icon:"fa-heart-circle-check", title:"Consistent, Compassionate Care", desc:"Your chosen attendant begins providing scheduled, loving care and support with regular follow-ups.", img:"/assets/images/Old Age Care/old age care4.jpeg", bg:"#e8f5e9" },
        ].map((s,i) => (
          <AnimatedSection key={i} delay={i*0.12}>
            <div className="oac-step-card" style={{ background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,0.08)",position:"relative",zIndex:1 }}>
              <div style={{ width:"100%",height:140,overflow:"hidden",position:"relative" }}>
                <img
                  className="oac-step-img oac-img-animate"
                  src={s.img}
                  alt={s.title}
                  style={{ width:"100%",height:"100%",objectFit:"cover" }}
                  onError={(e)=>{ e.target.style.display="none"; }}
                />
                <div style={{ position:"absolute",top:10,left:10,width:30,height:30,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,color:"#fff",fontSize:13,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center" }}>
                  {i+1}
                </div>
              </div>
              <div style={{ padding:"22px 18px 26px",background:s.bg }}>
                <div style={{ width:48,height:48,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",margin:"-36px auto 14px",boxShadow:"0 4px 16px rgba(0,181,200,0.2)" }}>
                  <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:18 }} />
                </div>
                <h4 style={{ color:S.blue,fontWeight:700,fontSize:14,marginBottom:8,textAlign:"center" }}>{s.title}</h4>
                <p style={{ color:S.gray,fontSize:13,lineHeight:1.6,margin:0,textAlign:"center" }}>{s.desc}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 5 — Testimonials
   LEFT image · RIGHT slider
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    { name:"Priya Sharma", role:"Daughter of a care recipient", text:"The care attendant assigned to my mother has been absolutely wonderful. She treats her with the utmost respect and patience. We finally have peace of mind knowing she's in safe hands." },
    { name:"Rajesh Nair",  role:"Son of a care recipient",      text:"Finding quality elderly care felt overwhelming until we found this service. The in-home assessment was thorough and our attendant is perfectly matched to my father's personality and needs." },
    { name:"Anita Patel",  role:"Care recipient",               text:"I was worried about losing my independence, but my care attendant helps me stay active and engaged. She's become like family to me." },
  ];

  return (
    <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 60%,#006e80 100%)",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(0,181,200,0.1)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:-60,left:-60,width:260,height:260,borderRadius:"50%",background:"rgba(0,181,200,0.07)",pointerEvents:"none" }} />

      <div className="container" style={{ position:"relative",zIndex:1 }}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

          {/* LEFT — circle image */}
          <SlideIn from="left">
            <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
              <div className="oac-img-circle" style={{ width:400,height:400,border:"4px solid rgba(0,181,200,0.5)" }}>
                <img
                  src="/assets/images/Old Age Care/old age care2.jpg"
                  alt="Families we serve"
                  className="oac-img-animate"
                  style={{ width:"100%",height:"100%",objectFit:"cover" }}
                  onError={(e)=>{ e.target.style.display="none"; }}
                />
              </div>
              <div style={{ position:"absolute",inset:-12,borderRadius:"50%",border:"2px dashed rgba(0,181,200,0.25)",animation:"rotateSlow 28s linear infinite reverse" }} />
            </div>
          </SlideIn>

          {/* RIGHT — testimonials */}
          <SlideIn from="right" delay={0.1}>
            <div>
              <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                <i className="fas fa-quote-left" style={{ marginRight:6 }} />Family Stories
              </div>
              <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:"#fff",marginBottom:14 }}>
                What Families Say About Us
              </h2>
              <p style={{ color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:34 }}>
                Real stories from families whose lives we've touched.
              </p>

              <div style={{ background:"rgba(255,255,255,0.08)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:"28px 28px 24px" }}>
                <i className="fas fa-quote-left" style={{ color:S.teal,fontSize:24,marginBottom:14,display:"block" }} />
                <p style={{ color:"rgba(255,255,255,0.88)",fontSize:15,lineHeight:1.9,marginBottom:24 }}>
                  {testimonials[active].text}
                </p>
                <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                  <div style={{ width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"#fff",fontSize:13 }}>
                    {testimonials[active].name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <div style={{ fontWeight:700,color:"#fff",fontSize:14 }}>{testimonials[active].name}</div>
                    <div style={{ color:S.teal,fontSize:12 }}>{testimonials[active].role}</div>
                  </div>
                </div>
              </div>

              {/* dots + arrows */}
              <div style={{ display:"flex",alignItems:"center",gap:20,marginTop:22 }}>
                <div style={{ display:"flex",gap:8 }}>
                  {testimonials.map((_,i) => (
                    <button key={i} onClick={()=>setActive(i)}
                      style={{ width:10,height:10,borderRadius:"50%",border:"none",background:i===active?S.teal:"rgba(255,255,255,0.3)",cursor:"pointer",padding:0,animation:i===active?"dotPulse 1.5s infinite":"none" }}
                    />
                  ))}
                </div>
                <div style={{ display:"flex",gap:10,marginLeft:"auto" }}>
                  {[-1,1].map((dir,i) => (
                    <button key={i}
                      onClick={()=>setActive(p=>(p+dir+testimonials.length)%testimonials.length)}
                      style={{ width:40,height:40,borderRadius:"50%",background:dir===1?`linear-gradient(135deg,${S.teal},${S.tealDark})`:"rgba(255,255,255,0.1)",border:dir===1?"none":"1px solid rgba(255,255,255,0.2)",color:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center" }}
                    >
                      <i className={`fas fa-chevron-${dir===-1?"left":"right"}`} style={{ fontSize:12 }} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 6 — Stats Banner
═══════════════════════════════════════════ */
const StatsBanner = () => (
  <section style={{ padding:"56px 0",background:S.blue }}>
    <div className="container">
      <AnimatedSection>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,textAlign:"center" }}>
          {[
            { icon:"fa-users",        value:"500+",  label:"Families Served" },
            { icon:"fa-clock",        value:"24/7",  label:"Round-the-Clock Support" },
            { icon:"fa-star",         value:"98%",   label:"Satisfaction Rate" },
            { icon:"fa-certificate",  value:"100%",  label:"Certified Attendants" },
          ].map((s,i) => (
            <div key={i}>
              <i className={`fas ${s.icon}`} style={{ color:S.teal,fontSize:24,marginBottom:10,display:"block" }} />
              <div style={{ fontSize:36,fontWeight:800,color:S.teal }}>{s.value}</div>
              <div style={{ color:"rgba(255,255,255,0.7)",fontSize:14,marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 7 — Why Choose Us (FAQ-style rows)
   LEFT image · RIGHT content
═══════════════════════════════════════════ */
const WhyUsSection = () => (
  <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fbfd,${S.lightGray})` }}>
    <div className="container">
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

        {/* LEFT image — square */}
        <SlideIn from="left">
          <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
            <div className="oac-img-square" style={{ width:"100%",maxWidth:440,aspectRatio:"3/4" }}>
              <img
                src="/assets/images/Old Age Care/old age care3.jpg"
                alt="Why choose us"
                className="oac-img-animate"
                style={{ width:"100%",height:"100%",objectFit:"cover" }}
                onError={(e)=>{ e.target.style.display="none"; }}
              />
            </div>
            <div style={{ position:"absolute",top:-16,left:-16,width:88,height:88,borderRadius:20,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14 }} />
            <div style={{ position:"absolute",bottom:-16,right:-16,width:68,height:68,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <i className="fas fa-award" style={{ color:S.teal,fontSize:24 }} />
            </div>
          </div>
        </SlideIn>

        {/* RIGHT content */}
        <SlideIn from="right" delay={0.1}>
          <div>
            <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
              <i className="fas fa-thumbs-up" style={{ marginRight:6 }} />Why Choose Us
            </div>
            <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
              Ready to Provide the Best Care for Your Loved One?
            </h2>
            <p style={{ color:S.gray,lineHeight:1.9,marginBottom:32,fontSize:15 }}>
              Get in touch today and our care specialists will help you find the right support for your family's unique needs.
            </p>
            <div style={{ display:"flex",flexDirection:"column",gap:16,marginBottom:36 }}>
              {[
                { icon:"fa-check-circle", text:"Professionally trained and background-verified care attendants." },
                { icon:"fa-check-circle", text:"Personalised care plans tailored to individual needs." },
                { icon:"fa-check-circle", text:"24/7 support line for families and caregivers." },
                { icon:"fa-check-circle", text:"Regular progress updates and care reviews." },
              ].map((f,i) => (
                <div key={i} style={{ display:"flex",gap:12,alignItems:"flex-start" }}>
                  <i className={`fas ${f.icon}`} style={{ color:S.teal,fontSize:16,marginTop:2,flexShrink:0 }} />
                  <span style={{ color:S.gray,fontSize:15 }}>{f.text}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
              <a href="#" className="oac-cta-primary">
                <i className="fas fa-calendar-check" style={{ marginRight:8 }} />Book a Free Consultation
              </a>
              <a href="tel:+918080000000" className="oac-cta-outline">
                <i className="fas fa-phone" style={{ marginRight:8 }} />Call Us Now
              </a>
            </div>
          </div>
        </SlideIn>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 8 — CTA
═══════════════════════════════════════════ */
const CTASection = () => (
  <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 50%,#006e80 100%)",textAlign:"center",position:"relative",overflow:"hidden" }}>
    <div style={{ position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
    <div style={{ position:"absolute",bottom:-60,left:-40,width:240,height:240,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

    <div className="container" style={{ position:"relative",zIndex:1 }}>
      <AnimatedSection>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 18px",marginBottom:22 }}>
          <i className="fas fa-star" style={{ color:S.teal,fontSize:13 }} />
          <span style={{ color:S.teal,fontWeight:600,fontSize:13 }}>Start Today</span>
        </div>
        <h2 style={{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,color:"#fff",marginBottom:14,lineHeight:1.2 }}>
          Ready to Provide the Best Care{" "}
          <span style={{ background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
            for Your Loved One?
          </span>
        </h2>
        <p style={{ color:"rgba(255,255,255,0.65)",maxWidth:520,margin:"0 auto 40px",lineHeight:1.8,fontSize:16 }}>
          Get in touch today and our care specialists will help you find the right support for your family's unique needs.
        </p>
        <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap" }}>
          <a href="#" className="oac-cta-primary" style={{ fontSize:16,padding:"15px 42px" }}>
            <i className="fas fa-calendar-check" style={{ marginRight:10 }} />Book a Free Consultation
          </a>
          <a href="tel:+918080000000"
            style={{ display:"inline-block",border:"2px solid rgba(255,255,255,0.4)",color:"#fff",padding:"15px 42px",borderRadius:10,fontWeight:700,fontSize:16,textDecoration:"none",transition:"background 0.25s,transform 0.2s" }}
            onMouseEnter={e=>{ e.currentTarget.style.background="rgba(255,255,255,0.12)"; e.currentTarget.style.transform="translateY(-2px)"; }}
            onMouseLeave={e=>{ e.currentTarget.style.background="transparent"; e.currentTarget.style.transform="translateY(0)"; }}
          >
            <i className="fas fa-phone" style={{ marginRight:10 }} />Call Us Now
          </a>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const OldAgeCare = () => (
  <>
    <CustomCursor />
    <style>{subpagesHomeAlignCss}</style>
    <style>{extraCss}</style>
    <FloatingSupport />
    <div className="page-wrapper">
      <SiteHeader />
      <div className="hh-page lt-home-type">
        <HeroSection />
        <ServicesSection />
        <ComfortSection />
        <ProcessSection />
        <TestimonialsSection />
        <StatsBanner />
        <WhyUsSection />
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
