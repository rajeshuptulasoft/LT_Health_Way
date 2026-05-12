// import React from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// export const HomeMedicineDelivery = () => {
//   return (
//     <>
//       <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />
//         <section className="section" style={{ padding: "80px 0" }}>
//           <div className="container">
//             <h1>Home Medicine Delivery</h1>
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
//   prescription: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="4" y="2" width="16" height="20" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M8 7h8M8 11h8M8 15h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//       <path d="M13 15l4 4M15 15l-2 2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   sameDay: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//     </svg>
//   ),
//   refill: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M4 12a8 8 0 0 1 14.93-4M4 12H2m2 0v-2" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M20 12a8 8 0 0 1-14.93 4M20 12h2m-2 0v2" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <rect x="9" y="8" width="6" height="8" rx="1.5" fill={S.teal} opacity=".7" />
//     </svg>
//   ),
//   cold: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" />
//       <circle cx="12" cy="12" r="2.5" fill={S.teal} />
//     </svg>
//   ),
//   speed: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//     </svg>
//   ),
//   privacy: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <path d="M12 2l8 3.5v5C20 16 16.5 20 12 21 7.5 20 4 16 4 10.5v-5z" fill={S.teal} opacity=".8" />
//       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   saving: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M12 7v1m0 8v1m-3.5-5.5C8.5 10.1 10 9 12 9c1.7 0 3 .9 3 2.2 0 2.8-6 2-6 5 0 1.3 1.3 2.3 3 2.3 2 0 3.5-1 3.5-2.5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   upload: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="4" y="2" width="16" height="20" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" />
//       <path d="M12 7v6m-3-3l3-3 3 3" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//       <path d="M8 17h8" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   verify: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//       <path d="M8 12l3 3 5-5" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" />
//     </svg>
//   ),
//   pack: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="3" y="8" width="18" height="13" rx="2" fill={S.teal} opacity=".7" />
//       <path d="M3 8l2-5h14l2 5" stroke={S.teal} strokeWidth="1.5" fill="none" />
//       <path d="M9 12h6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//     </svg>
//   ),
//   deliver: (
//     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//       <rect x="1" y="10" width="14" height="8" rx="1.5" fill={S.teal} opacity=".7" />
//       <path d="M15 13h4l3 3v3h-7v-6z" fill={S.teal} />
//       <circle cx="5.5" cy="19.5" r="1.5" fill={S.blue} />
//       <circle cx="18.5" cy="19.5" r="1.5" fill={S.blue} />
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
//           <div className="oip-hero-kicker">Medicine Delivery</div>
//           <h1 style={{ marginBottom: 18 }}>
//             Reliable <span>Medicine Delivery,</span>
//             <br />
//             To Your Doorstep
//           </h1>
//           <p style={{ maxWidth: 560, marginBottom: 32 }}>
//             We make it easy to get your medications delivered safely and on time, so you can focus on your health without the hassle of pharmacy visits.
//           </p>
//           <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//             <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
//               Order Medicines Now
//             </a>
//             <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
//               Learn More
//             </a>
//           </div>
//         </div>
//         <div className="oip-hero-media">
//           <div className="oip-hero-img">
//             <img
//               src="https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&q=80"
//               alt="Medicine delivery"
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
//    SECTION 2 — What We Deliver + Services 2×2
// ═══════════════════════════════════════════ */
// const ServicesSection = () => {
//   const services = [
//     { icon: Icon.prescription, title: "Prescription Medicines", desc: "Upload your prescription and we'll source and deliver your medicines accurately and safely." },
//     { icon: Icon.sameDay, title: "Same-Day Delivery", desc: "Urgent medication needs? We offer same-day delivery so you never miss a critical dose." },
//     { icon: Icon.refill, title: "Auto-Refill Subscriptions", desc: "Set up automatic refills for regular medications so you never run out of your daily essentials." },
//     { icon: Icon.cold, title: "Cold-Chain Medicines", desc: "Temperature-sensitive medications like insulin are delivered with proper cold-chain handling." },
//   ];

//   const features = [
//     { label: "Licensed Pharmacy Partners", desc: "All medicines are sourced from certified, licensed pharmacies ensuring quality and authenticity." },
//     { label: "Discreet & Safe Packaging", desc: "Your medicines are packed securely and delivered with complete privacy and care." },
//     { label: "Doorstep Delivery", desc: "No more standing in queues — we bring your medicines directly to your home, on time every time." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//           {/* Left */}
//           <div>
//             <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//               Everything You Need, Delivered with Care
//             </h2>
//             <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//               From daily prescriptions to emergency medicines, we handle the entire delivery process so patients and caregivers can focus on what matters most — health and recovery.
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
//    SECTION 3 — Why Choose Home Medicine Delivery
// ═══════════════════════════════════════════ */
// const BenefitsSection = () => {
//   const benefits = [
//     {
//       icon: Icon.speed,
//       title: "Fast & Reliable Delivery",
//       desc: "We understand that medications are time-sensitive. Our delivery network ensures your medicines arrive quickly, reliably, and at the right time.",
//     },
//     {
//       icon: Icon.privacy,
//       title: "Safe & Discreet Service",
//       desc: "Your health is personal. All deliveries are made in discreet packaging with strict adherence to medicine safety and storage standards.",
//     },
//     {
//       icon: Icon.saving,
//       title: "Save Time & Money",
//       desc: "Skip the pharmacy queue and travel costs. We source medicines competitively and deliver them right to you, saving you time and effort every time.",
//     },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Why Choose Home Medicine Delivery?
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//             Our delivery service is designed for patients, caregivers, and families who need convenience, reliability, and complete peace of mind.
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
//    SECTION 4 — How It Works (Process)
// ═══════════════════════════════════════════ */
// const ProcessSection = () => {
//   const steps = [
//     { icon: Icon.upload, title: "Upload Prescription", desc: "Share your doctor's prescription via our platform, app, or WhatsApp — quickly and easily." },
//     { icon: Icon.verify, title: "Verification & Sourcing", desc: "Our pharmacists verify your prescription and source authentic medicines from licensed partners." },
//     { icon: Icon.pack, title: "Safe Packaging", desc: "Medicines are carefully packed with appropriate temperature and safety controls for secure transit." },
//     { icon: Icon.deliver, title: "Doorstep Delivery", desc: "Your medicines are delivered to your home swiftly by our trained delivery team, right on time." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             How It Works
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Getting your medicines delivered is simple, safe, and takes just a few steps.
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
//    SECTION 5 — Stats Banner
// ═══════════════════════════════════════════ */
// const StatsBanner = () => {
//   const stats = [
//     { value: "10,000+", label: "Orders Delivered" },
//     { value: "Same Day", label: "Delivery Available" },
//     { value: "100%", label: "Authentic Medicines" },
//     { value: "24/7", label: "Order Support" },
//   ];

//   return (
//     <section style={{ padding: "52px 0", background: S.blue }}>
//       <div className="container">
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, textAlign: "center" }}>
//           {stats.map((s, i) => (
//             <div key={i}>
//               <div style={{ fontSize: 34, fontWeight: 800, color: S.teal }}>{s.value}</div>
//               <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 4 }}>{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 6 — Testimonials
// ═══════════════════════════════════════════ */
// const TestimonialsSection = () => {
//   const [active, setActive] = useState(0);

//   const testimonials = [
//     { initials: "S.N.", name: "S. Nanda", role: "Patient, Bhubaneswar", text: "I'm a diabetic patient and need insulin regularly. The auto-refill service from this team ensures I never run out of medication. The cold-chain delivery is impressive and so reliable." },
//     { initials: "P.M.", name: "P. Mohanty", role: "Caregiver, Cuttack", text: "My mother is bedridden and visiting the pharmacy was a big challenge. This service has been a blessing — medicines arrive on time every day, and the packaging is always perfect." },
//     { initials: "A.R.", name: "A. Rath", role: "Patient, Puri", text: "After my surgery, I needed several medicines urgently. They organised same-day delivery and even called to confirm everything was correct. Truly professional and caring service." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: S.lightGray }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             What Our Customers Say
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Hear from patients and families who rely on us every day for their medicine delivery needs.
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
//    SECTION 7 — FAQ
// ═══════════════════════════════════════════ */
// const FAQSection = () => {
//   const [openIdx, setOpenIdx] = useState(null);

//   const faqs = [
//     { q: "Do I need a prescription to order medicines?", a: "For prescription medicines, yes — a valid doctor's prescription is required as per medical regulations. You can upload a photo or scan of the prescription through our platform. For over-the-counter medicines, no prescription is needed." },
//     { q: "How quickly can you deliver medicines?", a: "We offer same-day delivery for urgent orders placed before a certain cutoff time, and next-day delivery for all standard orders. Delivery timelines depend on your location and the availability of the medication." },
//     { q: "Are the medicines authentic and safe?", a: "Absolutely. All medicines are sourced exclusively from licensed and government-approved pharmacies and distributors. We never source from unverified suppliers, ensuring you always receive genuine, safe medications." },
//     { q: "What if my medicine is not available?", a: "If a medicine is temporarily out of stock, our pharmacist will contact you promptly to suggest an equivalent alternative (with doctor approval if required) or provide an estimated restocking timeframe." },
//   ];

//   return (
//     <section style={{ padding: "80px 0", background: "#fff" }}>
//       <div className="container">
//         <div style={{ textAlign: "center", marginBottom: 50 }}>
//           <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>
//             Frequently Asked Questions
//           </h2>
//           <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//             Have questions? We have answers. Here are the most common queries about our medicine delivery service.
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
//                 <div style={{ paddingBottom: 20, color: S.gray, lineHeight: 1.8, fontSize: 14 }}>{f.a}</div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// /* ═══════════════════════════════════════════
//    SECTION 8 — CTA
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
//         Never Miss a Dose —{" "}
//         <span style={{ color: S.teal }}>We Deliver For You.</span>
//       </h2>
//       <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//         Upload your prescription today and let us handle the rest. Safe, authentic medicines delivered to your doorstep — fast, every time.
//       </p>
//       <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//         <a
//           href="#"
//           className="oip-cta-btn"
//           style={{ display: "inline-block", padding: "15px 40px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s" }}
//           onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
//         >
//           Order Medicines Now
//         </a>
//         <a
//           href="tel:+918080000000"
//           style={{ display: "inline-block", border: `2px solid ${S.teal}`, color: S.teal, padding: "15px 40px", borderRadius: 7, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
//           onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
//           onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
//         >
//           Call Us — 24/7
//         </a>
//       </div>
//     </div>
//   </section>
// );

// /* ═══════════════════════════════════════════
//    ROOT EXPORT
// ═══════════════════════════════════════════ */
// export const HomeMedicineDelivery = () => {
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
//         <StatsBanner />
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
  blue: "#1a3c6e",
  gray: "#666",
  lightGray: "#f4f8fb",
  white: "#ffffff",
};

/* ── Animation CSS ── */
const animationCss = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

  * { box-sizing: border-box; }

  .hmd-page { font-family: 'Plus Jakarta Sans', sans-serif; }

  /* ── Keyframes ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeLeft {
    from { opacity: 0; transform: translateX(-60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeRight {
    from { opacity: 0; transform: translateX(60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.85); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes floatY {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-14px); }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes pulseRing {
    0%   { transform: scale(1);   opacity: 0.6; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-80px) rotate(-3deg); }
    to   { opacity: 1; transform: translateX(0)   rotate(0deg); }
  }
  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(80px) rotate(3deg); }
    to   { opacity: 1; transform: translateX(0)  rotate(0deg); }
  }
  @keyframes heroGlow {
    0%, 100% { box-shadow: 0 0 40px rgba(0,181,200,0.3); }
    50%       { box-shadow: 0 0 80px rgba(0,181,200,0.6); }
  }
  @keyframes badgePop {
    0%   { transform: scale(0) rotate(-10deg); opacity: 0; }
    60%  { transform: scale(1.1) rotate(3deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); opacity: 1; }
  }

  /* ── Scroll-triggered visibility ── */
  .hmd-reveal         { opacity: 0; }
  .hmd-reveal.visible { animation: fadeUp 0.75s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hmd-reveal-left         { opacity: 0; }
  .hmd-reveal-left.visible { animation: slideInLeft 0.8s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hmd-reveal-right         { opacity: 0; }
  .hmd-reveal-right.visible { animation: slideInRight 0.8s cubic-bezier(0.22,1,0.36,1) forwards; }

  .hmd-delay-1 { animation-delay: 0.1s !important; }
  .hmd-delay-2 { animation-delay: 0.2s !important; }
  .hmd-delay-3 { animation-delay: 0.3s !important; }
  .hmd-delay-4 { animation-delay: 0.4s !important; }

  /* ── Hero ── */
  .hmd-hero {
    min-height: 88vh;
    background: linear-gradient(135deg, #0a2647 0%, #1a3c6e 40%, #0097aa 100%);
    display: flex; align-items: center;
    position: relative; overflow: hidden;
  }
  .hmd-hero::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300b5c8' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }
  .hmd-hero-kicker {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(0,181,200,0.18);
    border: 1px solid rgba(0,181,200,0.4);
    color: #00e5ff; font-size: 13px; font-weight: 600;
    padding: 6px 16px; border-radius: 100px;
    margin-bottom: 20px; letter-spacing: 0.5px;
    animation: fadeLeft 0.7s 0.2s both;
  }
  .hmd-hero h1 {
    font-size: clamp(32px, 5vw, 56px); font-weight: 800;
    color: #fff; line-height: 1.15; margin-bottom: 20px;
    animation: fadeLeft 0.7s 0.35s both;
  }
  .hmd-hero h1 span { color: #00e5ff; }
  .hmd-hero p {
    color: rgba(255,255,255,0.78); font-size: 16px; line-height: 1.85;
    max-width: 520px; margin-bottom: 36px;
    animation: fadeLeft 0.7s 0.5s both;
  }
  .hmd-cta-primary {
    background: linear-gradient(135deg, #00b5c8, #0097aa);
    color: #fff; padding: 14px 34px; border-radius: 10px;
    font-weight: 700; font-size: 15px; text-decoration: none;
    box-shadow: 0 8px 28px rgba(0,181,200,0.4);
    transition: transform 0.2s, box-shadow 0.2s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .hmd-cta-primary:hover { transform: translateY(-3px); box-shadow: 0 14px 40px rgba(0,181,200,0.55); }
  .hmd-cta-outline {
    border: 2px solid rgba(0,181,200,0.6); color: #00e5ff;
    padding: 14px 34px; border-radius: 10px; font-weight: 600;
    font-size: 15px; text-decoration: none;
    transition: background 0.2s, color 0.2s;
    display: inline-flex; align-items: center; gap: 8px;
  }
  .hmd-cta-outline:hover { background: rgba(0,181,200,0.15); }

  /* hero image circle with pulse ring */
  .hmd-hero-img-wrap {
    position: relative; width: 480px; max-width: 100%;
    animation: fadeRight 0.8s 0.4s both;
  }
  .hmd-hero-circle {
    width: 440px; height: 440px; border-radius: 50%;
    overflow: hidden; position: relative; margin: auto;
    border: 4px solid rgba(0,181,200,0.4);
    animation: heroGlow 3s ease-in-out infinite;
  }
  .hmd-hero-circle img { width: 100%; height: 100%; object-fit: cover; }
  .hmd-pulse-ring {
    position: absolute; inset: -12px; border-radius: 50%;
    border: 2px solid rgba(0,181,200,0.4);
    animation: pulseRing 2.2s ease-out infinite;
  }
  .hmd-pulse-ring:nth-child(2) { animation-delay: 1.1s; }
  .hmd-hero-badge {
    position: absolute; background: #fff; border-radius: 14px;
    padding: 10px 16px; box-shadow: 0 8px 28px rgba(0,0,0,0.18);
    display: flex; align-items: center; gap: 10px;
    animation: badgePop 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards;
    animation-delay: 1.2s; opacity: 0;
  }
  .hmd-hero-badge .badge-icon { font-size: 20px; color: #00b5c8; }
  .hmd-hero-badge .badge-text { font-size: 12px; font-weight: 700; color: #1a3c6e; line-height: 1.2; }
  .hmd-hero-badge .badge-sub { font-size: 11px; color: #666; font-weight: 400; }

  /* ── Section alternate image-text rows ── */
  .hmd-alt-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px; align-items: center;
    padding: 90px 0;
  }
  .hmd-alt-row.reverse { direction: rtl; }
  .hmd-alt-row.reverse > * { direction: ltr; }
  @media (max-width: 900px) {
    .hmd-alt-row { grid-template-columns: 1fr; gap: 40px; }
    .hmd-alt-row.reverse { direction: ltr; }
    .hmd-hero-circle { width: 300px; height: 300px; }
    .hmd-hero-img-wrap { width: 300px; }
  }

  /* ── Image shapes ── */
  .hmd-img-circle {
    width: 420px; max-width: 100%; height: 420px;
    border-radius: 50%; overflow: hidden; position: relative; margin: auto;
    box-shadow: 0 24px 64px rgba(0,181,200,0.22);
  }
  .hmd-img-square {
    width: 420px; max-width: 100%; height: 380px;
    border-radius: 28px; overflow: hidden; position: relative; margin: auto;
    box-shadow: 0 24px 64px rgba(26,60,110,0.18);
  }
  .hmd-img-circle img, .hmd-img-square img { width: 100%; height: 100%; object-fit: cover; }

  /* decorative blob behind images */
  .hmd-img-blob {
    position: absolute; border-radius: 50%;
    background: linear-gradient(135deg, rgba(0,181,200,0.18), rgba(26,60,110,0.12));
    z-index: -1;
  }

  /* ── Service cards ── */
  .hmd-service-card {
    background: #fff; border-radius: 16px; padding: 30px 22px;
    text-align: center; transition: transform 0.25s, box-shadow 0.25s;
    border: 1px solid rgba(0,181,200,0.1);
    box-shadow: 0 4px 18px rgba(0,0,0,0.05);
    position: relative; overflow: hidden;
  }
  .hmd-service-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #00b5c8, #0097aa);
    transform: scaleX(0); transition: transform 0.3s;
  }
  .hmd-service-card:hover::before { transform: scaleX(1); }
  .hmd-service-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0,181,200,0.2);
  }

  /* ── Icon circle ── */
  .hmd-icon-circle {
    width: 58px; height: 58px; border-radius: 50%;
    background: linear-gradient(135deg, #e6f9fb, #c8f4f9);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px; font-size: 22px; color: #00b5c8;
    box-shadow: 0 4px 14px rgba(0,181,200,0.22);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .hmd-service-card:hover .hmd-icon-circle {
    transform: scale(1.12) rotate(-5deg);
    box-shadow: 0 8px 24px rgba(0,181,200,0.35);
  }

  /* ── Benefit cards ── */
  .hmd-benefit-card {
    background: #fff; border-radius: 20px; padding: 40px 30px;
    text-align: center;
    box-shadow: 0 6px 28px rgba(0,0,0,0.07);
    transition: transform 0.25s, box-shadow 0.25s;
    border: 1px solid rgba(0,181,200,0.08);
  }
  .hmd-benefit-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0,181,200,0.2);
  }

  /* ── Process steps ── */
  .hmd-step-card {
    background: #fff; border-radius: 18px; padding: 32px 20px;
    text-align: center; transition: transform 0.25s, box-shadow 0.25s;
    box-shadow: 0 4px 18px rgba(0,0,0,0.06);
    border: 1px solid rgba(0,181,200,0.08);
    position: relative;
  }
  .hmd-step-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,181,200,0.18); }
  .hmd-step-number {
    position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
    width: 28px; height: 28px; border-radius: 50%;
    background: linear-gradient(135deg, #00b5c8, #0097aa);
    color: #fff; font-size: 12px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 12px rgba(0,181,200,0.4);
  }
  .hmd-step-img {
    width: 90px; height: 90px; border-radius: 16px; overflow: hidden;
    margin: 0 auto 18px; border: 3px solid rgba(0,181,200,0.2);
    box-shadow: 0 6px 20px rgba(0,181,200,0.15);
  }
  .hmd-step-img img { width: 100%; height: 100%; object-fit: cover; }

  /* ── Stats ── */
  .hmd-stats-section {
    background: linear-gradient(135deg, #0a2647 0%, #1a3c6e 50%, #0097aa 100%);
    padding: 68px 0; position: relative; overflow: hidden;
  }
  .hmd-stats-section::after {
    content: '';
    position: absolute; bottom: -60px; right: -60px;
    width: 280px; height: 280px; border-radius: 50%;
    background: rgba(0,181,200,0.12);
  }
  .hmd-stat-item {
    text-align: center;
    animation-fill-mode: both;
  }
  .hmd-stat-value {
    font-size: 42px; font-weight: 800; color: #00e5ff;
    line-height: 1;
  }
  .hmd-stat-label { color: rgba(255,255,255,0.7); font-size: 14px; margin-top: 6px; font-weight: 500; }

  /* ── Testimonials ── */
  .hmd-testimonial-card {
    background: #fff; border-radius: 18px; padding: 34px 28px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.08);
    transition: transform 0.25s, box-shadow 0.25s;
    border: 1px solid rgba(0,181,200,0.1);
    position: relative;
  }
  .hmd-testimonial-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,181,200,0.18); }
  .hmd-testimonial-card::before {
    content: '"'; font-size: 90px; font-family: Georgia, serif;
    color: rgba(0,181,200,0.12); position: absolute;
    top: -10px; left: 18px; line-height: 1;
  }

  /* ── FAQ ── */
  .hmd-faq-item {
    border-bottom: 1px solid #e8eef3;
    transition: background 0.2s;
    border-radius: 8px;
  }
  .hmd-faq-btn {
    width: 100%; background: none; border: none; padding: 22px 16px;
    cursor: pointer; display: flex; justify-content: space-between;
    align-items: center; text-align: left;
    transition: background 0.2s; border-radius: 8px;
  }
  .hmd-faq-btn:hover { background: rgba(0,181,200,0.04); }
  .hmd-faq-icon {
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(0,181,200,0.1); color: #00b5c8;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; transition: background 0.2s, transform 0.3s;
    font-size: 13px;
  }
  .hmd-faq-icon.open { background: #00b5c8; color: #fff; transform: rotate(45deg); }
  .hmd-faq-answer {
    padding: 0 16px 22px;
    color: #666; font-size: 14px; line-height: 1.85;
    animation: fadeUp 0.3s ease;
  }

  /* ── CTA section ── */
  .hmd-cta-section {
    background: linear-gradient(135deg, #e6f9fb 0%, #d0f5fa 50%, #e8f4fb 100%);
    padding: 90px 0; text-align: center; position: relative; overflow: hidden;
  }

  /* check feature list */
  .hmd-feature-check {
    display: flex; gap: 14px; align-items: flex-start; margin-bottom: 18px;
  }
  .hmd-check-icon {
    width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, #00b5c8, #0097aa);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 11px; margin-top: 1px;
    box-shadow: 0 4px 10px rgba(0,181,200,0.3);
  }

  /* floating shapes decoration */
  .hmd-deco-square {
    position: absolute; border-radius: 8px;
    background: rgba(0,181,200,0.08); pointer-events: none;
  }
  .hmd-deco-circle {
    position: absolute; border-radius: 50%;
    background: rgba(26,60,110,0.07); pointer-events: none;
  }

  /* section label */
  .hmd-section-label {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(0,181,200,0.1); color: #0097aa;
    font-size: 12px; font-weight: 700; padding: 5px 14px;
    border-radius: 100px; letter-spacing: 0.6px;
    text-transform: uppercase; margin-bottom: 14px;
  }

  /* floating animation class */
  .hmd-float { animation: floatY 4s ease-in-out infinite; }
  .hmd-float-slow { animation: floatY 6s ease-in-out infinite; }
`;

/* ── useScrollReveal hook ── */
const useScrollReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".hmd-reveal, .hmd-reveal-left, .hmd-reveal-right");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/* ═══════════════════════════════════════════
   SECTION 1 — Hero
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section className="hmd-hero">
    {/* Decorative circles */}
    <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(0,181,200,0.07)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -100, left: -60, width: 320, height: 320, borderRadius: "50%", background: "rgba(0,181,200,0.06)", pointerEvents: "none" }} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        {/* Left text */}
        <div>
          <div className="hmd-hero-kicker">
            <i className="fas fa-truck-medical" />
            Medicine Delivery
          </div>
          <h1>
            Reliable <span>Medicine Delivery,</span>
            <br />
            To Your Doorstep
          </h1>
          <p>
            We make it easy to get your medications delivered safely and on time, so you can focus on your health without the hassle of pharmacy visits.
          </p>
          {/* Trust badges */}
          <div style={{ display: "flex", gap: 20, marginBottom: 32, flexWrap: "wrap" }}>
            {[
              { icon: "fa-shield-halved", text: "100% Authentic" },
              { icon: "fa-clock", text: "Same-Day Delivery" },
              { icon: "fa-star", text: "10,000+ Orders" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 500, animation: `fadeLeft 0.6s ${0.5 + i * 0.12}s both` }}>
                <i className={`fas ${b.icon}`} style={{ color: "#00e5ff", fontSize: 14 }} />
                {b.text}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", animation: "fadeLeft 0.7s 0.65s both" }}>
            <a href="#" className="hmd-cta-primary">
              <i className="fas fa-pills" /> Order Medicines Now
            </a>
            <a href="#" className="hmd-cta-outline">
              <i className="fas fa-circle-info" /> Learn More
            </a>
          </div>
        </div>

        {/* Right image */}
        <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
          {/* Rotating deco ring */}
          <div style={{ position: "absolute", inset: -30, borderRadius: "50%", border: "2px dashed rgba(0,181,200,0.25)", animation: "rotateSlow 20s linear infinite" }} />

          <div className="hmd-hero-img-wrap hmd-float">
            <div className="hmd-pulse-ring" />
            <div className="hmd-pulse-ring" style={{ animationDelay: "1.1s" }} />
            <div className="hmd-hero-circle">
              <img
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
                alt="Medicine delivery"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"; }}
              />
            </div>
          </div>

          {/* Floating badges */}
          <div className="hmd-hero-badge" style={{ position: "absolute", bottom: 30, left: -20, animationDelay: "1.3s" }}>
            <i className="fas fa-shield-halved badge-icon" style={{ color: "#00b5c8", fontSize: 20 }} />
            <div>
              <div className="badge-text">100% Authentic</div>
              <div className="badge-sub">Licensed Pharmacies</div>
            </div>
          </div>
          <div className="hmd-hero-badge" style={{ position: "absolute", top: 40, right: -10, animationDelay: "1.5s" }}>
            <i className="fas fa-clock badge-icon" style={{ color: "#00b5c8", fontSize: 20 }} />
            <div>
              <div className="badge-text">Same-Day</div>
              <div className="badge-sub">Delivery Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 2 — What We Deliver (Image LEFT, Text RIGHT)
═══════════════════════════════════════════ */
const WhatWeDeliverSection = () => {
  const features = [
    { icon: "fa-certificate", label: "Licensed Pharmacy Partners", desc: "All medicines are sourced from certified, licensed pharmacies ensuring quality and authenticity." },
    { icon: "fa-box-archive", label: "Discreet & Safe Packaging", desc: "Your medicines are packed securely and delivered with complete privacy and care." },
    { icon: "fa-house-medical", label: "Doorstep Delivery", desc: "No more standing in queues — we bring your medicines directly to your home, on time every time." },
  ];

  return (
    <section style={{ padding: "0 0 0 0", background: "#fff", overflow: "hidden" }}>
      <div className="container">
        <div className="hmd-alt-row">
          {/* LEFT — Image */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hmd-reveal-left">
            <div className="hmd-deco-circle" style={{ width: 320, height: 320, top: -30, left: -30, opacity: 0.6 }} />
            <div className="hmd-deco-square" style={{ width: 80, height: 80, bottom: 20, left: 10, transform: "rotate(20deg)" }} />
            <div className="hmd-img-circle hmd-float" style={{ border: "5px solid rgba(0,181,200,0.2)" }}>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80"
                alt="Medicine delivery care"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"; }}
              />
            </div>
          </div>

          {/* RIGHT — Text */}
          <div className="hmd-reveal-right">
            <div className="hmd-section-label">
              <i className="fas fa-truck-medical" /> Our Delivery Services
            </div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 18, lineHeight: 1.25 }}>
              Everything You Need,<br />Delivered with Care
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 30, fontSize: 15 }}>
              From daily prescriptions to emergency medicines, we handle the entire delivery process so patients and caregivers can focus on what matters most — health and recovery.
            </p>
            {features.map((f, i) => (
              <div key={i} className="hmd-feature-check">
                <div className="hmd-check-icon">
                  <i className={`fas ${f.icon}`} style={{ fontSize: 11 }} />
                </div>
                <div>
                  <strong style={{ color: S.blue, display: "block", marginBottom: 2 }}>{f.label}</strong>
                  <span style={{ color: S.gray, fontSize: 14 }}>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 3 — Services 2×2 Grid
═══════════════════════════════════════════ */
const ServicesGridSection = () => {
  const services = [
    { icon: "fa-file-prescription", title: "Prescription Medicines", desc: "Upload your prescription and we'll source and deliver your medicines accurately and safely.", grad: "linear-gradient(135deg,#e6f9fb,#c8f4f9)" },
    { icon: "fa-bolt", title: "Same-Day Delivery", desc: "Urgent medication needs? We offer same-day delivery so you never miss a critical dose.", grad: "linear-gradient(135deg,#e8f4ff,#c8dff9)" },
    { icon: "fa-arrows-rotate", title: "Auto-Refill Subscriptions", desc: "Set up automatic refills for regular medications so you never run out of your daily essentials.", grad: "linear-gradient(135deg,#f0ffe8,#cef4c4)" },
    { icon: "fa-snowflake", title: "Cold-Chain Medicines", desc: "Temperature-sensitive medications like insulin are delivered with proper cold-chain handling.", grad: "linear-gradient(135deg,#f8e6fb,#e8c8f9)" },
  ];

  return (
    <section style={{ padding: "80px 0", background: S.lightGray, overflow: "hidden" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hmd-section-label hmd-reveal" style={{ display: "inline-flex" }}>
            <i className="fas fa-capsules" /> What We Deliver
          </div>
          <h2 className="hmd-reveal hmd-delay-1" style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            Our Specialised Delivery Services
          </h2>
          <p className="hmd-reveal hmd-delay-2" style={{ color: S.gray, maxWidth: 500, margin: "0 auto", lineHeight: 1.8 }}>
            Comprehensive medicine delivery solutions tailored to every patient's unique health needs.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 24 }}>
          {services.map((s, i) => (
            <div key={i} className={`hmd-service-card hmd-reveal hmd-delay-${i + 1}`}>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start", textAlign: "left" }}>
                <div style={{ width: 60, height: 60, borderRadius: 16, background: s.grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 24, color: S.teal, boxShadow: "0 4px 14px rgba(0,181,200,0.18)", transition: "transform 0.3s" }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(-8deg) scale(1.1)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
                >
                  <i className={`fas ${s.icon}`} />
                </div>
                <div>
                  <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{s.title}</h4>
                  <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Benefits (Image RIGHT, Text LEFT)
═══════════════════════════════════════════ */
const BenefitsSection = () => {
  const benefits = [
    { icon: "fa-bolt", title: "Fast & Reliable Delivery", desc: "We understand that medications are time-sensitive. Our delivery network ensures your medicines arrive quickly, reliably, and at the right time." },
    { icon: "fa-user-shield", title: "Safe & Discreet Service", desc: "Your health is personal. All deliveries are made in discreet packaging with strict adherence to medicine safety and storage standards." },
    { icon: "fa-piggy-bank", title: "Save Time & Money", desc: "Skip the pharmacy queue and travel costs. We source medicines competitively and deliver them right to you, saving you time and effort every time." },
  ];

  return (
    <section style={{ padding: "0 0 0 0", background: "#fff", overflow: "hidden" }}>
      <div className="container">
        <div className="hmd-alt-row reverse">
          {/* LEFT — Text */}
          <div className="hmd-reveal-left">
            <div className="hmd-section-label">
              <i className="fas fa-heart-pulse" /> Why Choose Us
            </div>
            <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 18, lineHeight: 1.25 }}>
              Why Choose Home<br />Medicine Delivery?
            </h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 32, fontSize: 15 }}>
              Our delivery service is designed for patients, caregivers, and families who need convenience, reliability, and complete peace of mind.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {benefits.map((b, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "18px 20px", borderRadius: 14, background: S.lightGray, transition: "transform 0.2s, box-shadow 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,181,200,0.14)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg,#00b5c8,#0097aa)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, flexShrink: 0, boxShadow: "0 6px 16px rgba(0,181,200,0.3)" }}>
                    <i className={`fas ${b.icon}`} />
                  </div>
                  <div>
                    <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{b.title}</h4>
                    <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.7, margin: 0 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hmd-reveal-right">
            <div className="hmd-deco-square" style={{ width: 120, height: 120, top: 20, right: -10, transform: "rotate(15deg)", borderRadius: 20, background: "rgba(0,181,200,0.1)" }} />
            <div className="hmd-deco-circle" style={{ width: 200, height: 200, bottom: -20, right: 30 }} />
            <div className="hmd-img-square hmd-float-slow" style={{ border: "4px solid rgba(0,181,200,0.2)" }}>
              <img
                src="https://images.unsplash.com/photo-1631217872822-8b8d1b434e6d?w=600&q=80"
                alt="Medicine safety"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"; }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 5 — How It Works (Process Steps with individual images)
═══════════════════════════════════════════ */
const ProcessSection = () => {
  const steps = [
    {
      img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&q=80",
      icon: "fa-file-arrow-up",
      title: "Upload Prescription",
      desc: "Share your doctor's prescription via our platform, app, or WhatsApp — quickly and easily.",
      grad: "linear-gradient(135deg,#e6f9fb,#c8f4f9)",
    },
    {
      img: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=200&q=80",
      icon: "fa-magnifying-glass-plus",
      title: "Verification & Sourcing",
      desc: "Our pharmacists verify your prescription and source authentic medicines from licensed partners.",
      grad: "linear-gradient(135deg,#e8f4ff,#c8dff9)",
    },
    {
      img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&q=80",
      icon: "fa-box-open",
      title: "Safe Packaging",
      desc: "Medicines are carefully packed with appropriate temperature and safety controls for secure transit.",
      grad: "linear-gradient(135deg,#f0ffe8,#cef4c4)",
    },
    {
      img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80",
      icon: "fa-truck-fast",
      title: "Doorstep Delivery",
      desc: "Your medicines are delivered to your home swiftly by our trained delivery team, right on time.",
      grad: "linear-gradient(135deg,#fff8e6,#f9e9c8)",
    },
  ];

  return (
    <section style={{ padding: "90px 0", background: S.lightGray, overflow: "hidden", position: "relative" }}>
      <div style={{ position: "absolute", top: -80, left: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(0,181,200,0.07)", pointerEvents: "none" }} />
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 54 }}>
          <div className="hmd-section-label hmd-reveal" style={{ display: "inline-flex" }}>
            <i className="fas fa-route" /> Simple Process
          </div>
          <h2 className="hmd-reveal hmd-delay-1" style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            How It Works
          </h2>
          <p className="hmd-reveal hmd-delay-2" style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Getting your medicines delivered is simple, safe, and takes just a few steps.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
          {/* Connecting line */}
          <div style={{ position: "absolute", top: 46, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right, ${S.teal}, ${S.tealDark})`, opacity: 0.2, zIndex: 0 }} />

          {steps.map((s, i) => (
            <div key={i} className={`hmd-step-card hmd-reveal hmd-delay-${i + 1}`} style={{ zIndex: 1 }}>
              <div className="hmd-step-number">{i + 1}</div>
              {/* Individual step image */}
              <div className="hmd-step-img">
                <img
                  src={s.img}
                  alt={s.title}
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=200&q=80"; }}
                />
              </div>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: s.grad, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 20, color: S.teal, border: `2px solid ${S.teal}20` }}>
                <i className={`fas ${s.icon}`} />
              </div>
              <h4 style={{ color: S.blue, fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{s.title}</h4>
              <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 6 — Stats Banner
═══════════════════════════════════════════ */
const StatsBanner = () => {
  const stats = [
    { value: "10,000+", label: "Orders Delivered", icon: "fa-truck" },
    { value: "Same Day", label: "Delivery Available", icon: "fa-clock" },
    { value: "100%", label: "Authentic Medicines", icon: "fa-shield-halved" },
    { value: "24/7", label: "Order Support", icon: "fa-headset" },
  ];

  return (
    <section className="hmd-stats-section">
      <div style={{ position: "absolute", top: -40, left: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(0,181,200,0.1)", pointerEvents: "none" }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {stats.map((s, i) => (
            <div key={i} className={`hmd-stat-item hmd-reveal hmd-delay-${i + 1}`}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(0,181,200,0.18)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 22, color: "#00e5ff", border: "1px solid rgba(0,229,255,0.2)" }}>
                <i className={`fas ${s.icon}`} />
              </div>
              <div className="hmd-stat-value">{s.value}</div>
              <div className="hmd-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 7 — Cold Chain (Image LEFT, Text RIGHT)
═══════════════════════════════════════════ */
const ColdChainSection = () => (
  <section style={{ padding: "0 0 0 0", background: "#fff", overflow: "hidden" }}>
    <div className="container">
      <div className="hmd-alt-row">
        {/* LEFT — Image */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hmd-reveal-left">
          <div className="hmd-deco-square" style={{ width: 100, height: 100, top: -10, left: -20, transform: "rotate(-15deg)", borderRadius: 18, background: "rgba(0,181,200,0.1)" }} />
          <div className="hmd-deco-circle" style={{ width: 160, height: 160, bottom: 0, left: 30 }} />
          <div className="hmd-img-square hmd-float" style={{ border: "4px solid rgba(0,181,200,0.2)", borderRadius: "40% 60% 60% 40% / 50% 50% 60% 40%" }}>
            <img
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80"
              alt="Cold chain medicines"
              style={{ borderRadius: "40% 60% 60% 40% / 50% 50% 60% 40%" }}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"; }}
            />
          </div>
          {/* Info badge */}
          <div style={{ position: "absolute", bottom: 40, right: -10, background: "#fff", borderRadius: 12, padding: "12px 18px", boxShadow: "0 8px 28px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10, animation: "fadeUp 0.6s 0.5s both" }}>
            <i className="fas fa-snowflake" style={{ color: S.teal, fontSize: 20 }} />
            <div>
              <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Cold-Chain Certified</div>
              <div style={{ color: S.gray, fontSize: 11 }}>2–8°C maintained</div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div className="hmd-reveal-right">
          <div className="hmd-section-label">
            <i className="fas fa-temperature-low" /> Specialised Handling
          </div>
          <h2 style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 18, lineHeight: 1.25 }}>
            Cold-Chain Medicine<br />Delivery Done Right
          </h2>
          <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
            Temperature-sensitive medications like insulin, biologics, and vaccines require precise cold-chain handling. Our specialised packaging and monitoring ensures every delivery maintains the required temperature range from our partner pharmacy to your doorstep.
          </p>
          {[
            { icon: "fa-thermometer-half", text: "Temperature-controlled packaging for every order" },
            { icon: "fa-vial", text: "Insulin, biologics and vaccines handled safely" },
            { icon: "fa-chart-line", text: "Real-time temperature monitoring throughout transit" },
            { icon: "fa-certificate", text: "Compliant with all pharmaceutical storage regulations" },
          ].map((f, i) => (
            <div key={i} className="hmd-feature-check">
              <div className="hmd-check-icon"><i className={`fas ${f.icon}`} style={{ fontSize: 11 }} /></div>
              <span style={{ color: S.gray, fontSize: 14 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 8 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    { initials: "S.N.", name: "S. Nanda", role: "Patient, Bhubaneswar", text: "I'm a diabetic patient and need insulin regularly. The auto-refill service from this team ensures I never run out of medication. The cold-chain delivery is impressive and so reliable." },
    { initials: "P.M.", name: "P. Mohanty", role: "Caregiver, Cuttack", text: "My mother is bedridden and visiting the pharmacy was a big challenge. This service has been a blessing — medicines arrive on time every day, and the packaging is always perfect." },
    { initials: "A.R.", name: "A. Rath", role: "Patient, Puri", text: "After my surgery, I needed several medicines urgently. They organised same-day delivery and even called to confirm everything was correct. Truly professional and caring service." },
  ];

  return (
    <section style={{ padding: "90px 0", background: S.lightGray, overflow: "hidden" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hmd-section-label hmd-reveal" style={{ display: "inline-flex" }}>
            <i className="fas fa-comments" /> Patient Stories
          </div>
          <h2 className="hmd-reveal hmd-delay-1" style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            What Our Customers Say
          </h2>
          <p className="hmd-reveal hmd-delay-2" style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Hear from patients and families who rely on us every day for their medicine delivery needs.
          </p>
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
            {[active, (active + 1) % testimonials.length].map((idx) => {
              const t = testimonials[idx];
              return (
                <div key={idx} className="hmd-testimonial-card">
                  <div style={{ color: S.teal, fontSize: 14, marginBottom: 14, display: "flex", gap: 3 }}>
                    {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
                  </div>
                  <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.85, marginBottom: 26 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#e6f9fb,#c8f4f9)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: S.teal, fontSize: 13, border: `2px solid ${S.teal}30` }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                        <i className="fas fa-location-dot" style={{ fontSize: 10 }} />
                        {t.role}
                      </div>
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
              onClick={() => setActive((p) => (p + dir + testimonials.length) % testimonials.length)}
              style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -56, transform: "translateY(-50%)", background: "linear-gradient(135deg,#00b5c8,#0097aa)", border: "none", color: "#fff", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(0,181,200,0.35)", transition: "transform 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1.1)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(-50%) scale(1)"}
            >
              <i className={`fas fa-chevron-${dir === -1 ? "left" : "right"}`} />
            </button>
          ))}

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 30 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? 28 : 10, height: 10, borderRadius: 5, border: "none", background: i === active ? S.teal : "#ccc", cursor: "pointer", padding: 0, transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 9 — FAQ
═══════════════════════════════════════════ */
const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    { q: "Do I need a prescription to order medicines?", a: "For prescription medicines, yes — a valid doctor's prescription is required as per medical regulations. You can upload a photo or scan of the prescription through our platform. For over-the-counter medicines, no prescription is needed." },
    { q: "How quickly can you deliver medicines?", a: "We offer same-day delivery for urgent orders placed before a certain cutoff time, and next-day delivery for all standard orders. Delivery timelines depend on your location and the availability of the medication." },
    { q: "Are the medicines authentic and safe?", a: "Absolutely. All medicines are sourced exclusively from licensed and government-approved pharmacies and distributors. We never source from unverified suppliers, ensuring you always receive genuine, safe medications." },
    { q: "What if my medicine is not available?", a: "If a medicine is temporarily out of stock, our pharmacist will contact you promptly to suggest an equivalent alternative (with doctor approval if required) or provide an estimated restocking timeframe." },
  ];

  return (
    <section style={{ padding: "90px 0", background: "#fff" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hmd-section-label hmd-reveal" style={{ display: "inline-flex" }}>
            <i className="fas fa-circle-question" /> Common Questions
          </div>
          <h2 className="hmd-reveal hmd-delay-1" style={{ fontSize: "clamp(22px,3vw,36px)", fontWeight: 800, color: S.blue, marginBottom: 14 }}>
            Frequently Asked Questions
          </h2>
          <p className="hmd-reveal hmd-delay-2" style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
            Have questions? We have answers. Here are the most common queries about our medicine delivery service.
          </p>
        </div>

        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          {faqs.map((f, i) => (
            <div key={i} className={`hmd-faq-item hmd-reveal hmd-delay-${i + 1}`}>
              <button className="hmd-faq-btn" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                <span style={{ fontWeight: 600, color: S.blue, fontSize: 15 }}>{f.q}</span>
                <div className={`hmd-faq-icon ${openIdx === i ? "open" : ""}`}>
                  <i className="fas fa-plus" />
                </div>
              </button>
              {openIdx === i && (
                <div className="hmd-faq-answer">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 10 — CTA
═══════════════════════════════════════════ */
const CTASection = () => (
  <section className="hmd-cta-section">
    <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(0,181,200,0.15)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -80, left: -60, width: 340, height: 340, borderRadius: "50%", background: "rgba(26,60,110,0.08)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", top: 40, left: "30%", width: 80, height: 80, borderRadius: 16, background: "rgba(0,181,200,0.1)", transform: "rotate(20deg)", pointerEvents: "none" }} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#00b5c8,#0097aa)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 28, color: "#fff", boxShadow: "0 12px 32px rgba(0,181,200,0.4)", animation: "floatY 3s ease-in-out infinite" }}>
        <i className="fas fa-truck-medical" />
      </div>
      <h2 className="hmd-reveal" style={{ fontSize: "clamp(24px,3.5vw,40px)", fontWeight: 800, color: S.blue, marginBottom: 16 }}>
        Never Miss a Dose —{" "}
        <span style={{ color: S.teal }}>We Deliver For You.</span>
      </h2>
      <p className="hmd-reveal hmd-delay-1" style={{ color: S.gray, maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8, fontSize: 15 }}>
        Upload your prescription today and let us handle the rest. Safe, authentic medicines delivered to your doorstep — fast, every time.
      </p>
      <div className="hmd-reveal hmd-delay-2" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <a
          href="#"
          className="hmd-cta-primary"
          style={{ padding: "16px 42px", fontSize: 16 }}
          onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
        >
          <i className="fas fa-pills" /> Order Medicines Now
        </a>
        <a
          href="tel:+918080000000"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `2px solid ${S.teal}`, color: S.teal, padding: "16px 42px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
        >
          <i className="fas fa-phone" /> Call Us — 24/7
        </a>
      </div>

      {/* Trust strip */}
      <div className="hmd-reveal hmd-delay-3" style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 44, flexWrap: "wrap" }}>
        {[
          { icon: "fa-shield-halved", text: "Authentic Medicines" },
          { icon: "fa-lock", text: "Secure Payments" },
          { icon: "fa-rotate-left", text: "Easy Returns" },
          { icon: "fa-headset", text: "24/7 Support" },
        ].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: S.gray, fontSize: 13, fontWeight: 500 }}>
            <i className={`fas ${t.icon}`} style={{ color: S.teal, fontSize: 15 }} />
            {t.text}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const HomeMedicineDelivery = () => {
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <style>{animationCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <FloatingSupport />
      <div className="page-wrapper">
        <SiteHeader />

        <div className="hmd-page">
          <HeroSection />
          <WhatWeDeliverSection />
          <ServicesGridSection />
          <BenefitsSection />
          <ProcessSection />
          <StatsBanner />
          <ColdChainSection />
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