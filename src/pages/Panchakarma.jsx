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
//       { threshold: 0.15 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);
//   return [ref, visible];
// }

// /* ─── SVG Icons ─── */
// const IconLeaf = () => (
//   <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
//     <circle cx="20" cy="20" r="20" fill="#e8f6fb" />
//     <path d="M20 30s-8-5-8-12a8 8 0 0116 0c0 7-8 12-8 12z" fill="#2ab4d6" />
//     <line x1="20" y1="30" x2="20" y2="18" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
//   </svg>
// );
// const IconWater = () => (
//   <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
//     <circle cx="20" cy="20" r="20" fill="#e8f6fb" />
//     <path d="M20 10c0 0-8 7-8 13a8 8 0 0016 0c0-6-8-13-8-13z" fill="#2ab4d6" />
//   </svg>
// );
// const IconHead = () => (
//   <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
//     <circle cx="20" cy="20" r="20" fill="#e8f6fb" />
//     <ellipse cx="20" cy="18" rx="7" ry="7" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <path d="M16 25v4M24 25v4" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//     <line x1="20" y1="11" x2="20" y2="9" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//   </svg>
// );
// const IconHands = () => (
//   <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="36" height="36">
//     <circle cx="20" cy="20" r="20" fill="#e8f6fb" />
//     <path d="M13 22c0-3 3-8 7-10 4 2 7 7 7 10a7 7 0 01-14 0z" fill="#2ab4d6" />
//   </svg>
// );
// const IconCell = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <circle cx="24" cy="24" r="10" stroke="#2ab4d6" strokeWidth="2.5" fill="none" />
//     <circle cx="24" cy="24" r="4" fill="#2ab4d6" />
//   </svg>
// );
// const IconStress = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <path d="M16 32c2-6 10-12 16-8" stroke="#2ab4d6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
//     <circle cx="24" cy="20" r="5" stroke="#2ab4d6" strokeWidth="2.5" fill="none" />
//   </svg>
// );
// const IconBody = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="44" height="44">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <ellipse cx="24" cy="20" rx="6" ry="6" stroke="#2ab4d6" strokeWidth="2.5" fill="none" />
//     <path d="M14 38c0-5.5 4.5-10 10-10s10 4.5 10 10" stroke="#2ab4d6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
//   </svg>
// );
// const IconConsult = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <circle cx="24" cy="19" rx="5" ry="5" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <path d="M14 36c0-5 4.5-9 10-9s10 4 10 9" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//   </svg>
// );
// const IconPrep = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <rect x="15" y="14" width="18" height="20" rx="3" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//     <line x1="19" y1="21" x2="29" y2="21" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//     <line x1="19" y1="26" x2="25" y2="26" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" />
//   </svg>
// );
// const IconTherapy = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <path d="M16 28c2-4 5-7 8-7s6 3 8 7" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//     <circle cx="24" cy="19" r="4" stroke="#2ab4d6" strokeWidth="2" fill="none" />
//   </svg>
// );
// const IconReju = () => (
//   <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
//     <circle cx="24" cy="24" r="24" fill="#e8f6fb" />
//     <path d="M24 14c5.5 0 10 4.5 10 10S29.5 34 24 34 14 29.5 14 24" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" fill="none" />
//     <polyline points="14,24 14,18 20,18" stroke="#2ab4d6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
//   </svg>
// );
// const IconQuote = () => (
//   <svg width="32" height="24" viewBox="0 0 32 24" fill="none">
//     <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 3.2C10.4 4.8 8 8 7.2 12H12V24H0zm18 0V14.4C18 6.4 22.8 1.6 32.4 0L34 3.2C28.4 4.8 26 8 25.2 12H30V24H18z" fill="#2ab4d6" opacity="0.3" />
//   </svg>
// );

// /* ─── Animated section wrapper ─── */
// function RevealSection({ children, delay = 0, className = "", style = {} }) {
//   const [ref, visible] = useReveal();
//   return (
//     <div
//       ref={ref}
//       className={className}
//       style={{
//         opacity: visible ? 1 : 0,
//         transform: visible ? "translateY(0)" : "translateY(36px)",
//         transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─── FAQ Item ─── */
// function FaqItem({ question }) {
//   const [open, setOpen] = useState(false);
//   const answers = {
//     "What is Panchakarma and who is it for?":
//       "Panchakarma is a classical Ayurvedic detox and rejuvenation program using five therapeutic procedures. It is ideal for anyone seeking deep cleansing, stress relief, or holistic wellness.",
//     "How long does a Panchakarma treatment last?":
//       "A typical Panchakarma program lasts 7 to 21 days depending on your health goals and Prakriti (body constitution), as assessed by our Ayurvedic doctor.",
//     "What makes your Panchakarma services unique?":
//       "We use 100% authentic Kerala-style Panchakarma with natural herbal oils and traditional methods performed by expert therapists trained in India.",
//     "Do you provide a diet plan with the therapy?":
//       "Yes. A personalised Pathya (diet) plan is provided as part of the therapy to support detoxification and healing throughout the programme.",
//   };
//   return (
//     <div
//       style={{
//         borderBottom: "1px solid #e5eef2",
//         padding: "18px 0",
//         cursor: "pointer",
//       }}
//       onClick={() => setOpen((o) => !o)}
//     >
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
//         <span style={{ fontWeight: 600, color: "#1a2e3b", fontSize: "1rem" }}>{question}</span>
//         <span style={{ fontSize: "1.3rem", color: "#2ab4d6", flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(45deg)" : "rotate(0)" }}>+</span>
//       </div>
//       {open && (
//         <p style={{ marginTop: 10, color: "#5a7080", lineHeight: 1.7, fontSize: ".95rem" }}>
//           {answers[question]}
//         </p>
//       )}
//     </div>
//   );
// }

// /* ─── Testimonial Slider ─── */
// function Testimonials() {
//   const [idx, setIdx] = useState(0);
//   const testimonials = [
//     {
//       text: "The Shirodhara therapy was incredibly soothing. The whole experience was calming, and I left feeling completely relaxed and at peace. I highly recommend this service for anyone needing a mental reset.",
//       name: "S.K. Rao",
//       location: "Guest, Puri",
//       initials: "SK",
//     },
//     {
//       text: "The Panchakarma therapy was a truly healing experience. I felt completely detoxified and rejuvenated, and my stress levels have significantly decreased. The authentic Kerala-style treatments were incredible.",
//       name: "A. Singh",
//       location: "Guest, Bhubaneswar",
//       initials: "AS",
//     },
//   ];
//   return (
//     <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "0 48px" }}>
//       <button
//         onClick={() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
//         style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "1.8rem", color: "#2ab4d6", cursor: "pointer" }}
//       >‹</button>
//       <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
//         {testimonials.map((t, i) => (
//           <div
//             key={i}
//             style={{
//               background: "#fff",
//               borderRadius: 16,
//               padding: "32px 28px",
//               flex: "1 1 280px",
//               maxWidth: 380,
//               boxShadow: "0 4px 24px rgba(42,180,214,.08)",
//               opacity: i === idx || window.innerWidth > 768 ? 1 : 0.3,
//               transition: "opacity .4s",
//             }}
//           >
//             <IconQuote />
//             <p style={{ color: "#3a5060", lineHeight: 1.7, margin: "16px 0 24px", fontSize: ".95rem", fontStyle: "italic" }}>
//               "{t.text}"
//             </p>
//             <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//               <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#2ab4d6", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>
//                 {t.initials}
//               </div>
//               <div>
//                 <div style={{ fontWeight: 700, color: "#1a2e3b", fontSize: ".9rem" }}>{t.name}</div>
//                 <div style={{ color: "#7a9aaa", fontSize: ".82rem" }}>{t.location}</div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//       <button
//         onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
//         style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "1.8rem", color: "#2ab4d6", cursor: "pointer" }}
//       >›</button>
//       <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
//         {testimonials.map((_, i) => (
//           <div key={i} onClick={() => setIdx(i)} style={{ width: 10, height: 10, borderRadius: "50%", background: i === idx ? "#2ab4d6" : "#cde8f0", cursor: "pointer", transition: "background .3s" }} />
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─── Main Page ─── */
// export const Panchakarma = () => {
//   const treatments = [
//     { icon: <IconLeaf />, title: "Abhyanga", desc: "A full-body massage with warm herbal oils to nourish the skin and detoxify the body." },
//     { icon: <IconWater />, title: "Swedana", desc: "A herbal steam therapy that opens pores and removes toxins from the body." },
//     { icon: <IconHead />, title: "Shirodhara", desc: "A continuous gentle pour of warm oil on the forehead to calm the mind and relieve stress." },
//     { icon: <IconHands />, title: "Pizhichil", desc: "A therapeutic 'dripping' therapy where warm herbal oil is continuously poured over the body for deep muscle relaxation." },
//   ];
//   const benefits = [
//     { icon: <IconCell />, title: "Deep Cellular Detoxification", desc: "Panchakarma flushes out toxins and impurities from your body's tissues, revitalizing you from the inside out and boosting your natural immunity." },
//     { icon: <IconStress />, title: "Profound Stress Reduction", desc: "Through calming therapies and mindful practices, Panchakarma relieves mental fatigue and anxiety, promoting a state of deep relaxation and inner peace." },
//     { icon: <IconBody />, title: "Total Body & Mind Rejuvenation", desc: "This therapy is designed to restore your body's natural balance, improves circulation, and enhance energy levels, leading to a renewed sense of vitality." },
//   ];
//   const steps = [
//     { icon: <IconConsult />, title: "Initial Consultation", desc: "Meet with our Ayurvedic doctor for a detailed assessment of your body type and a personalised plan." },
//     { icon: <IconPrep />, title: "Preparatory Therapies", desc: "Our gentle pre-cleansing therapies like Abhyanga and Swedana prepare your body for deep detoxification." },
//     { icon: <IconTherapy />, title: "Main Therapies", desc: "Experience the core of Panchakarma, which may include Vamana, Virechana, or other therapies as prescribed by your doctor." },
//     { icon: <IconReju />, title: "Rejuvenation & Diet", desc: "We provide a post-therapy diet and lifestyle plan to maintain your health and well-being long after your treatment is complete." },
//   ];

//   const styles = {
//     hero: {
//       position: "relative",
//       overflow: "hidden",
//     },
//     container: { maxWidth: 1100, margin: "0 auto", padding: "0 24px" },
//     sectionTitle: { fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "#1a2e3b", marginBottom: 12 },
//     sectionSub: { color: "#5a7080", lineHeight: 1.7, marginBottom: 40, maxWidth: 560 },
//     accentBlue: { color: "#2ab4d6" },
//     card: {
//       background: "#fff",
//       borderRadius: 16,
//       padding: "28px 24px",
//       boxShadow: "0 4px 24px rgba(42,180,214,.07)",
//       border: "1px solid #e8f4f8",
//       transition: "transform .3s, box-shadow .3s",
//     },
//   };

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="pk-page lt-home-type">

//       {/* ─── HERO ─── */}
//       <section className="pk-hero" style={styles.hero}>
//         <div className="pk-hero-inner" style={styles.container}>
//           <div className="pk-hero-text">
//             <RevealSection>
//               <h1 style={{ marginBottom: 18 }}>
//                 Holistic <span>Panchakarma</span><br />for Deep Rejuvenation
//               </h1>
//               <p style={{ maxWidth: 440 }}>
//                 Experience the ancient healing traditions of Kerala with our authentic Panchakarma therapies. We provide a path to detoxification, stress reduction, and overall well-being.
//               </p>
//             </RevealSection>
//           </div>
//           <RevealSection delay={200} className="pk-hero-media" style={{ display: "flex", justifyContent: "center" }}>
//             <div className="pk-hero-img">
//               <img
//                 src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&auto=format&fit=crop&q=80"
//                 alt="Panchakarma and Ayurvedic wellness therapy"
//                 onError={(e) => {
//                   e.target.src = "https://images.unsplash.com/photo-1515378791036-0648a3c77a02?w=800&auto=format&fit=crop&q=80";
//                 }}
//               />
//             </div>
//           </RevealSection>
//         </div>
//       </section>

//       {/* ─── AUTHENTIC SECTION ─── */}
//       <section style={{ padding: "80px 0", background: "#fff" }}>
//         <div style={{ ...styles.container, display: "flex", gap: 60, flexWrap: "wrap", alignItems: "flex-start" }}>
//           <RevealSection style={{ flex: "1 1 300px" }}>
//             <h2 style={styles.sectionTitle}>Authentic Panchakarma for a Balanced Body & Mind</h2>
//             <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 20 }}>
//               Panchakarma is a powerful Ayurvedic cleansing therapy that uses natural herbs and oils to detoxify the body, restore balance, and rejuvenate the mind. Our treatments follow the traditional Kerala style for an authentic experience.
//             </p>
//             {[
//               { label: "Natural Ingredients:", text: "We only use authentic, high-quality herbal oils and ingredients in all our therapies." },
//               { label: "Expert Therapists:", text: "Our skilled therapists are trained in the traditional methods of Kerala Panchakarma." },
//               { label: "Holistic Wellness:", text: "Our approach focuses on deep-rooted healing for long-lasting physical and mental well-being." },
//             ].map((item, i) => (
//               <div key={i} style={{ display: "flex", gap: 10, marginBottom: 14 }}>
//                 <span style={{ color: "#2ab4d6", fontSize: "1.1rem", marginTop: 2 }}>●</span>
//                 <p style={{ color: "#5a7080", margin: 0, lineHeight: 1.7 }}>
//                   <strong style={{ color: "#1a2e3b" }}>{item.label}</strong> {item.text}
//                 </p>
//               </div>
//             ))}
//           </RevealSection>

//           <div style={{ flex: "1 1 300px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
//             {treatments.map((t, i) => (
//               <RevealSection key={i} delay={i * 80}>
//                 <div
//                   style={styles.card}
//                   onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(42,180,214,.18)"; }}
//                   onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(42,180,214,.07)"; }}
//                 >
//                   <div style={{ marginBottom: 12 }}>{t.icon}</div>
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 700, marginBottom: 6, fontSize: "1rem" }}>{t.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".88rem", lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
//                 </div>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ─── BENEFITS SECTION ─── */}
//       <section style={{ padding: "80px 0", background: "#f4fbfd" }}>
//         <div style={styles.container}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={styles.sectionTitle}>The Benefits of Panchakarma Therapy</h2>
//               <p style={{ color: "#5a7080", maxWidth: 520, margin: "0 auto" }}>
//                 Experience a holistic approach to wellness that deeply cleanses, restores balance, and rejuvenates your entire system.
//               </p>
//             </div>
//           </RevealSection>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 28 }}>
//             {benefits.map((b, i) => (
//               <RevealSection key={i} delay={i * 120}>
//                 <div
//                   style={{ ...styles.card, textAlign: "left" }}
//                   onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(42,180,214,.16)"; }}
//                   onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 24px rgba(42,180,214,.07)"; }}
//                 >
//                   <div style={{ marginBottom: 18 }}>{b.icon}</div>
//                   <h3 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: "1.1rem", marginBottom: 12 }}>{b.title}</h3>
//                   <p style={{ color: "#5a7080", lineHeight: 1.75, margin: 0, fontSize: ".95rem" }}>{b.desc}</p>
//                 </div>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ─── JOURNEY STEPS ─── */}
//       <section style={{ padding: "80px 0", background: "#fff" }}>
//         <div style={styles.container}>
//           <RevealSection>
//             <div style={{ textAlign: "center", marginBottom: 52 }}>
//               <h2 style={styles.sectionTitle}>Your Panchakarma Journey: A Simple Process</h2>
//               <p style={{ color: "#5a7080", maxWidth: 520, margin: "0 auto" }}>
//                 We've designed a clear and personalised path to ensure you get the most out of your detoxification and rejuvenation therapy.
//               </p>
//             </div>
//           </RevealSection>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 24 }}>
//             {steps.map((s, i) => (
//               <RevealSection key={i} delay={i * 100}>
//                 <div style={{ textAlign: "center", padding: "8px 0" }}>
//                   {/* connector line */}
//                   <div style={{ position: "relative", display: "inline-block" }}>
//                     <div style={{
//                       width: 72, height: 72, borderRadius: "50%",
//                       background: "#eaf6fb", display: "flex", alignItems: "center", justifyContent: "center",
//                       margin: "0 auto 18px",
//                       boxShadow: "0 4px 18px rgba(42,180,214,.14)",
//                       transition: "transform .3s",
//                     }}
//                       onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
//                       onMouseLeave={e => e.currentTarget.style.transform = ""}
//                     >
//                       {s.icon}
//                     </div>
//                     <div style={{
//                       position: "absolute", top: "50%", right: i < steps.length - 1 ? "-60%" : "unset",
//                       width: "60%", height: 2, background: "#d0eef6", zIndex: 0,
//                     }} />
//                   </div>
//                   <h4 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{s.title}</h4>
//                   <p style={{ color: "#7a9aaa", fontSize: ".88rem", lineHeight: 1.65, maxWidth: 200, margin: "0 auto" }}>{s.desc}</p>
//                 </div>
//               </RevealSection>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ─── TESTIMONIALS ─── */}
//       <section style={{ padding: "80px 0", background: "#f4fbfd" }}>
//         <div style={styles.container}>
//           <RevealSection>
//             <p style={{ textAlign: "center", color: "#7a9aaa", letterSpacing: 2, textTransform: "uppercase", fontSize: ".82rem", marginBottom: 8 }}>
//               Hear from clients who have experienced the transformative power of our Panchakarma therapies.
//             </p>
//           </RevealSection>
//           <RevealSection delay={100}>
//             <Testimonials />
//           </RevealSection>
//         </div>
//       </section>

//       {/* ─── FAQ ─── */}
//       <section style={{ padding: "80px 0", background: "#fff" }}>
//         <div style={{ ...styles.container, maxWidth: 780 }}>
//           <RevealSection>
//             <h2 style={{ ...styles.sectionTitle, textAlign: "center" }}>Your Questions, Answered</h2>
//             <p style={{ color: "#5a7080", textAlign: "center", marginBottom: 44 }}>
//               We are here to provide clarity and reassurance. Here are some of the most common questions about our Panchakarma therapies.
//             </p>
//           </RevealSection>
//           {[
//             "What is Panchakarma and who is it for?",
//             "How long does a Panchakarma treatment last?",
//             "What makes your Panchakarma services unique?",
//             "Do you provide a diet plan with the therapy?",
//           ].map((q) => (
//             <RevealSection key={q}>
//               <FaqItem question={q} />
//             </RevealSection>
//           ))}
//         </div>
//       </section>

//       {/* ─── CTA ─── */}
//       <section style={{ padding: "80px 24px", background: "#f4fbfd", textAlign: "center" }}>
//         <RevealSection>
//           <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", fontWeight: 900, color: "#1a2e3b", marginBottom: 16 }}>
//             Ready to Begin Your <span style={styles.accentBlue}>Wellness Journey?</span>
//           </h2>
//           <p style={{ color: "#5a7080", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.8 }}>
//             Take the first step towards deep healing and rejuvenation with our authentic Kerala-style Panchakarma therapy. Book a consultation with our Ayurvedic expert today.
//           </p>
//           <a
//             href="#"
//             className="pk-cta-btn"
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 10,
//               padding: "15px 38px",
//               fontSize: "1rem",
//               fontWeight: 700,
//               textDecoration: "none",
//               transition: "transform .2s, box-shadow .2s",
//             }}
//             onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
//             onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
//           >
//             <i className="fas fa-calendar-alt" aria-hidden />
//             Book Your Consultation
//           </a>
//         </RevealSection>
//       </section>

//         </div>
//         <NewsletterSection
//           title="Ready to Begin Your Journey to Wellness?"
//           text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//         />
//         <SiteFooter />

//         {/* ─── Global keyframes ─── */}
//         <style>{`
//           @keyframes floatCard {
//             0%, 100% { transform: translateY(0px); }
//             50% { transform: translateY(-12px); }
//           }
//         `}</style>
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

/* ─── Scroll-reveal hook ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); obs.disconnect(); }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Slide-in from left or right ─── */
function SlideSection({ children, fromLeft = true, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : `translateX(${fromLeft ? "-64px" : "64px"})`,
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Fade-up reveal ─── */
function RevealSection({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── FAQ Item ─── */
function FaqItem({ question }) {
  const [open, setOpen] = useState(false);
  const answers = {
    "What is Panchakarma and who is it for?":
      "Panchakarma is a classical Ayurvedic detox and rejuvenation program using five therapeutic procedures. It is ideal for anyone seeking deep cleansing, stress relief, or holistic wellness.",
    "How long does a Panchakarma treatment last?":
      "A typical Panchakarma program lasts 7 to 21 days depending on your health goals and Prakriti (body constitution), as assessed by our Ayurvedic doctor.",
    "What makes your Panchakarma services unique?":
      "We use 100% authentic Kerala-style Panchakarma with natural herbal oils and traditional methods performed by expert therapists trained in India.",
    "Do you provide a diet plan with the therapy?":
      "Yes. A personalised Pathya (diet) plan is provided as part of the therapy to support detoxification and healing throughout the programme.",
  };
  return (
    <div
      style={{ borderBottom: "1px solid #e5eef2", padding: "20px 0", cursor: "pointer" }}
      onClick={() => setOpen((o) => !o)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <span style={{ fontWeight: 600, color: "#1a2e3b", fontSize: "1rem" }}>{question}</span>
        <span style={{
          fontSize: "1.3rem", color: "#2ab4d6", flexShrink: 0,
          transition: "transform .35s", transform: open ? "rotate(45deg)" : "rotate(0)",
          display: "inline-block",
        }}>+</span>
      </div>
      <div style={{
        maxHeight: open ? 200 : 0,
        overflow: "hidden",
        transition: "max-height 0.4s ease",
      }}>
        <p style={{ marginTop: 12, color: "#5a7080", lineHeight: 1.7, fontSize: ".95rem" }}>
          {answers[question]}
        </p>
      </div>
    </div>
  );
}

/* ─── Testimonial Slider ─── */
function Testimonials() {
  const [idx, setIdx] = useState(0);
  const testimonials = [
    {
      text: "The Shirodhara therapy was incredibly soothing. The whole experience was calming, and I left feeling completely relaxed and at peace. I highly recommend this service for anyone needing a mental reset.",
      name: "S.K. Rao",
      location: "Guest, Puri",
      initials: "SK",
    },
    {
      text: "The Panchakarma therapy was a truly healing experience. I felt completely detoxified and rejuvenated, and my stress levels have significantly decreased. The authentic Kerala-style treatments were incredible.",
      name: "A. Singh",
      location: "Guest, Bhubaneswar",
      initials: "AS",
    },
  ];
  return (
    <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", padding: "0 48px" }}>
      <button
        onClick={() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
        style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "1.8rem", color: "#2ab4d6", cursor: "pointer", zIndex: 2 }}
      >‹</button>
      <div style={{ display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
        {testimonials.map((t, i) => (
          <div key={i} style={{
            background: "#fff",
            borderRadius: 20,
            padding: "36px 32px",
            flex: "1 1 280px",
            maxWidth: 380,
            boxShadow: "0 8px 40px rgba(42,180,214,.12)",
            opacity: i === idx || (typeof window !== "undefined" && window.innerWidth > 768) ? 1 : 0.25,
            transition: "opacity .4s, transform .4s",
            transform: i === idx ? "scale(1)" : "scale(0.97)",
          }}>
            <i className="flaticon-quote" style={{ fontSize: 32, color: "#2ab4d6", opacity: 0.3 }} />
            <p style={{ color: "#3a5060", lineHeight: 1.8, margin: "16px 0 24px", fontSize: ".95rem", fontStyle: "italic" }}>
              "{t.text}"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#2ab4d6,#1a7a9a)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "1rem" }}>
                {t.initials}
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#1a2e3b", fontSize: ".9rem" }}>{t.name}</div>
                <div style={{ color: "#7a9aaa", fontSize: ".82rem" }}>{t.location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
        style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", fontSize: "1.8rem", color: "#2ab4d6", cursor: "pointer", zIndex: 2 }}
      >›</button>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
        {testimonials.map((_, i) => (
          <div key={i} onClick={() => setIdx(i)} style={{
            width: i === idx ? 28 : 10, height: 10,
            borderRadius: 5,
            background: i === idx ? "#2ab4d6" : "#cde8f0",
            cursor: "pointer", transition: "all .35s",
          }} />
        ))}
      </div>
    </div>
  );
}

/* ─── Alternating Image+Text Row ─── */
function AlternatingRow({ imageUrl, imageAlt, imageLeft = true, children, badge, bgColor = "#fff" }) {
  return (
    <div style={{ background: bgColor, padding: "80px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", gap: 60, alignItems: "center", flexWrap: "wrap", flexDirection: imageLeft ? "row" : "row-reverse" }}>

        {/* Image side */}
        <SlideSection fromLeft={imageLeft} style={{ flex: "1 1 380px", display: "flex", justifyContent: "center", position: "relative" }}>
          <div style={{ position: "relative", width: "100%", maxWidth: 460 }}>
            {/* Decorative bg shape */}
            <div style={{
              position: "absolute",
              top: -20, [imageLeft ? "left" : "right"]: -20,
              width: 200, height: 200,
              borderRadius: imageLeft ? "50% 30% 50% 30%" : "30% 50% 30% 50%",
              background: "linear-gradient(135deg, rgba(42,180,214,0.15), rgba(42,180,214,0.05))",
              zIndex: 0,
            }} />
            {/* Square frame with circle overlay */}
            <div style={{
              position: "relative", zIndex: 1,
              borderRadius: 24,
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(42,180,214,0.2)",
              aspectRatio: "4/3",
            }}>
              <img src={imageUrl} alt={imageAlt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={e => { e.target.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&auto=format&fit=crop&q=80"; }} />
              {/* Gradient overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(26,46,59,0.35) 100%)" }} />
            </div>
            {/* Circle badge */}
            {badge && (
              <div style={{
                position: "absolute",
                bottom: -20, [imageLeft ? "right" : "left"]: -20,
                width: 110, height: 110,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2ab4d6, #1a7a9a)",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                color: "#fff",
                boxShadow: "0 8px 32px rgba(42,180,214,0.4)",
                zIndex: 2,
                textAlign: "center",
                padding: 8,
              }}>
                <span style={{ fontSize: "1.5rem", fontWeight: 900 }}>{badge.value}</span>
                <span style={{ fontSize: ".62rem", fontWeight: 600, letterSpacing: 0.5, lineHeight: 1.3 }}>{badge.label}</span>
              </div>
            )}
          </div>
        </SlideSection>

        {/* Text side */}
        <SlideSection fromLeft={!imageLeft} delay={120} style={{ flex: "1 1 320px" }}>
          {children}
        </SlideSection>

      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export const Panchakarma = () => {

  const treatments = [
    {
      icon: "flaticon-leaf",
      title: "Abhyanga",
      desc: "A full-body massage with warm herbal oils to nourish the skin and detoxify the body.",
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=500&auto=format&fit=crop&q=80",
    },
    {
      icon: "flaticon-steam",
      title: "Swedana",
      desc: "A herbal steam therapy that opens pores and removes toxins from the body.",
      image: "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=500&auto=format&fit=crop&q=80",
    },
    {
      icon: "flaticon-head",
      title: "Shirodhara",
      desc: "A continuous gentle pour of warm oil on the forehead to calm the mind and relieve stress.",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=500&auto=format&fit=crop&q=80",
    },
    {
      icon: "flaticon-hands",
      title: "Pizhichil",
      desc: "A therapeutic dripping therapy where warm herbal oil is poured over the body for deep muscle relaxation.",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&auto=format&fit=crop&q=80",
    },
  ];

  const steps = [
    {
      icon: "flaticon-doctor",
      title: "Initial Consultation",
      desc: "Meet with our Ayurvedic doctor for a detailed assessment of your body type and a personalised plan.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&auto=format&fit=crop&q=80",
      shape: "circle",
    },
    {
      icon: "flaticon-spa",
      title: "Preparatory Therapies",
      desc: "Our gentle pre-cleansing therapies like Abhyanga and Swedana prepare your body for deep detoxification.",
      image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400&auto=format&fit=crop&q=80",
      shape: "square",
    },
    {
      icon: "flaticon-treatment",
      title: "Main Therapies",
      desc: "Experience the core of Panchakarma, which may include Vamana, Virechana, or other prescribed therapies.",
      image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&auto=format&fit=crop&q=80",
      shape: "circle",
    },
    {
      icon: "flaticon-diet",
      title: "Rejuvenation & Diet",
      desc: "We provide a post-therapy diet and lifestyle plan to maintain your health and well-being long after treatment.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&auto=format&fit=crop&q=80",
      shape: "square",
    },
  ];

  const s = {
    container: { maxWidth: 1100, margin: "0 auto", padding: "0 24px" },
    sectionTitle: { fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 800, color: "#1a2e3b", marginBottom: 12, lineHeight: 1.25 },
    sectionSub: { color: "#5a7080", lineHeight: 1.7, marginBottom: 40 },
    accentBlue: { color: "#2ab4d6" },
    pill: { display: "inline-block", background: "linear-gradient(90deg,#e8f6fb,#d0eef6)", color: "#2ab4d6", fontSize: ".78rem", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "6px 18px", borderRadius: 50, marginBottom: 18 },
  };

  return (
    <>
      <CustomCursor />
      <style>{`
        ${subpagesHomeAlignCss}

        /* ── Flaticon font ── */
        @import url("https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css");
        @import url("https://cdn-uicons.flaticon.com/2.6.0/uicons-solid-rounded/css/uicons-solid-rounded.css");

        /* ── Google Fonts ── */
        @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Nunito:wght@400;600;700;800;900&display=swap");

        .pk-page { font-family: 'Nunito', sans-serif; }
        .pk-page h1, .pk-page h2, .pk-page h3 { font-family: 'Cormorant Garamond', serif; letter-spacing: -0.02em; }

        /* ── Hero ── */
        .pk-hero {
          background: linear-gradient(135deg, #0d2233 0%, #1a3a50 40%, #1a6a80 100%);
          position: relative; overflow: hidden;
          padding: 100px 0 80px;
        }
        .pk-hero::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 70% 50%, rgba(42,180,214,0.18) 0%, transparent 65%);
        }
        .pk-hero-inner {
          max-width: 1100px; margin: 0 auto; padding: 0 24px;
          display: flex; align-items: center; gap: 56px; flex-wrap: wrap;
        }
        .pk-hero-text { flex: 1 1 360px; color: #fff; }
        .pk-hero-text h1 { font-size: clamp(2.2rem, 5vw, 3.6rem); color: #fff; font-weight: 700; line-height: 1.15; margin-bottom: 22px; }
        .pk-hero-text h1 span { color: #2ab4d6; }
        .pk-hero-text p { color: rgba(255,255,255,0.78); font-size: 1.05rem; line-height: 1.8; max-width: 440px; margin-bottom: 36px; }
        .pk-hero-badge-row { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 36px; }
        .pk-hero-badge {
          display: flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50px; padding: 8px 18px; color: #fff; font-size: .85rem; font-weight: 600;
          backdrop-filter: blur(6px);
        }
        .pk-hero-badge i { color: #2ab4d6; font-size: 1rem; }
        .pk-hero-media { flex: 1 1 380px; display: flex; justify-content: center; position: relative; }
        .pk-hero-img-wrap { position: relative; max-width: 480px; width: 100%; }
        .pk-hero-img-main {
          border-radius: 24px 24px 80px 24px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.4);
          aspect-ratio: 4/3;
        }
        .pk-hero-img-main img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .pk-hero-img-circle {
          position: absolute; bottom: -24px; left: -24px;
          width: 130px; height: 130px; border-radius: 50%;
          overflow: hidden; border: 4px solid #2ab4d6;
          box-shadow: 0 8px 32px rgba(42,180,214,0.4);
        }
        .pk-hero-img-circle img { width: 100%; height: 100%; object-fit: cover; }
        .pk-hero-float-card {
          position: absolute; top: -16px; right: -12px;
          background: rgba(255,255,255,0.12); backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 16px; padding: 14px 18px;
          color: #fff; text-align: center;
          animation: floatCard 3.5s ease-in-out infinite;
        }
        .pk-hero-float-card .num { font-size: 1.6rem; font-weight: 900; color: #2ab4d6; display: block; }
        .pk-hero-float-card .lbl { font-size: .72rem; font-weight: 600; opacity: 0.8; letter-spacing: 0.5px; }
        .pk-cta-btn {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 15px 38px; border-radius: 50px;
          background: linear-gradient(90deg, #2ab4d6, #1a8aaa);
          color: #fff; font-size: 1rem; font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 28px rgba(42,180,214,0.4);
          transition: transform .25s, box-shadow .25s;
        }
        .pk-cta-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(42,180,214,0.5); }

        /* ── Treatment cards ── */
        .pk-treatment-card {
          background: #fff;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 6px 28px rgba(42,180,214,.08);
          border: 1px solid #e8f4f8;
          transition: transform .35s, box-shadow .35s;
        }
        .pk-treatment-card:hover { transform: translateY(-8px); box-shadow: 0 20px 56px rgba(42,180,214,.2); }
        .pk-treatment-img { width: 100%; height: 180px; object-fit: cover; display: block; }
        .pk-treatment-body { padding: 22px 20px 24px; }
        .pk-treatment-icon {
          width: 48px; height: 48px; border-radius: 12px;
          background: linear-gradient(135deg, #e8f6fb, #cde8f0);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 14px;
          font-size: 1.4rem; color: #2ab4d6;
        }

        /* ── Benefits ── */
        .pk-benefit-card {
          border-radius: 20px;
          padding: 36px 28px;
          transition: transform .35s, box-shadow .35s;
          position: relative; overflow: hidden;
        }
        .pk-benefit-card::before {
          content: ''; position: absolute;
          top: -40px; right: -40px;
          width: 120px; height: 120px;
          border-radius: 50%;
          background: rgba(42,180,214,0.08);
        }
        .pk-benefit-card:hover { transform: translateY(-8px); }

        /* ── Steps ── */
        .pk-step-img-circle {
          width: 180px; height: 180px; border-radius: 50%;
          overflow: hidden; margin: 0 auto 22px;
          border: 4px solid #2ab4d6;
          box-shadow: 0 12px 36px rgba(42,180,214,.25);
          position: relative; z-index: 1;
        }
        .pk-step-img-square {
          width: 180px; height: 180px; border-radius: 20px;
          overflow: hidden; margin: 0 auto 22px;
          box-shadow: 0 12px 36px rgba(42,180,214,.25);
          position: relative; z-index: 1;
          border: 4px solid rgba(42,180,214,0.3);
        }
        .pk-step-img-circle img, .pk-step-img-square img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .pk-step-num {
          position: absolute; top: -10px; right: -10px;
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, #2ab4d6, #1a7a9a);
          color: #fff; font-weight: 900; font-size: .9rem;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(42,180,214,.4);
          z-index: 2;
        }

        /* ── Gradient section dividers ── */
        .pk-gradient-section {
          background: linear-gradient(135deg, #0d2233 0%, #1a3a50 50%, #1a6a80 100%);
          position: relative; overflow: hidden;
        }
        .pk-gradient-section::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse at 30% 60%, rgba(42,180,214,0.2) 0%, transparent 60%);
        }

        @keyframes floatCard { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulseRing {
          0% { box-shadow: 0 0 0 0 rgba(42,180,214,0.4); }
          70% { box-shadow: 0 0 0 18px rgba(42,180,214,0); }
          100% { box-shadow: 0 0 0 0 rgba(42,180,214,0); }
        }
        .pk-pulse { animation: pulseRing 2.5s infinite; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .pk-hero-inner { flex-direction: column; text-align: center; }
          .pk-hero-text p { margin: 0 auto 28px; }
        }
      `}</style>

      <div className="page-wrapper">
        <SiteHeader />
        <div className="pk-page lt-home-type">

          {/* ─── HERO ─── */}
          <section className="pk-hero">
            <div className="pk-hero-inner">
              <div className="pk-hero-text">
                <RevealSection>
                  <span style={s.pill}>
                    <i className="fi fi-rr-leaf" style={{ marginRight: 6 }} />
                    Ancient Kerala Tradition
                  </span>
                  <h1>
                    Holistic <span>Panchakarma</span><br />for Deep Rejuvenation
                  </h1>
                  <p>
                    Experience the ancient healing traditions of Kerala with our authentic Panchakarma therapies. We provide a path to detoxification, stress reduction, and overall well-being.
                  </p>
                  <div className="pk-hero-badge-row">
                    <span className="pk-hero-badge"><i className="fi fi-rr-check-circle" />100% Natural Herbs</span>
                    <span className="pk-hero-badge"><i className="fi fi-rr-user-md" />Expert Therapists</span>
                    <span className="pk-hero-badge"><i className="fi fi-rr-heart" />Holistic Healing</span>
                  </div>
                  <a href="#" className="pk-cta-btn">
                    <i className="fi fi-rr-calendar" />
                    Book Your Consultation
                  </a>
                </RevealSection>
              </div>

              <RevealSection delay={200} className="pk-hero-media">
                <div className="pk-hero-img-wrap">
                  <div className="pk-hero-float-card">
                    <span className="num">500+</span>
                    <span className="lbl">Treatments Done</span>
                  </div>
                  <div className="pk-hero-img-main">
                    <img
                      src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&auto=format&fit=crop&q=80"
                      alt="Panchakarma and Ayurvedic wellness therapy"
                      onError={e => { e.target.src = "https://images.unsplash.com/photo-1515378791036-0648a3c77a02?w=800&auto=format&fit=crop&q=80"; }}
                    />
                  </div>
                  <div className="pk-hero-img-circle pk-pulse">
                    <img
                      src="https://images.unsplash.com/photo-1552693673-1bf958298935?w=200&auto=format&fit=crop&q=80"
                      alt="Ayurvedic herbs"
                      onError={e => { e.target.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=200&auto=format&fit=crop&q=80"; }}
                    />
                  </div>
                </div>
              </RevealSection>
            </div>
          </section>

          {/* ─── AUTHENTIC SECTION: Image LEFT, Text RIGHT ─── */}
          <AlternatingRow
            imageUrl="https://images.unsplash.com/photo-1598901865264-4f5f circulate600?w=700&auto=format&fit=crop&q=80"
            imageAlt="Authentic Kerala Panchakarma"
            imageLeft={true}
            badge={{ value: "25+", label: "Years of Tradition" }}
            bgColor="#fff"
          >
            <span style={s.pill}><i className="fi fi-rr-seedling" style={{ marginRight: 6 }} />Our Philosophy</span>
            <h2 style={s.sectionTitle}>Authentic Panchakarma for a Balanced Body &amp; Mind</h2>
            <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 24 }}>
              Panchakarma is a powerful Ayurvedic cleansing therapy that uses natural herbs and oils to detoxify the body, restore balance, and rejuvenate the mind. Our treatments follow the traditional Kerala style for an authentic experience.
            </p>
            {[
              { icon: "fi fi-rr-leaf", label: "Natural Ingredients:", text: "We only use authentic, high-quality herbal oils and ingredients in all our therapies." },
              { icon: "fi fi-rr-user-md", label: "Expert Therapists:", text: "Our skilled therapists are trained in the traditional methods of Kerala Panchakarma." },
              { icon: "fi fi-rr-heart", label: "Holistic Wellness:", text: "Our approach focuses on deep-rooted healing for long-lasting physical and mental well-being." },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "flex-start" }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#e8f6fb,#cde8f0)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={item.icon} style={{ color: "#2ab4d6", fontSize: "1rem" }} />
                </div>
                <p style={{ color: "#5a7080", margin: 0, lineHeight: 1.7 }}>
                  <strong style={{ color: "#1a2e3b" }}>{item.label}</strong> {item.text}
                </p>
              </div>
            ))}
          </AlternatingRow>

          {/* ─── OUR TREATMENTS (cards with images) ─── */}
          <section style={{ padding: "80px 0", background: "linear-gradient(180deg, #f4fbfd 0%, #eaf6fb 100%)" }}>
            <div style={s.container}>
              <RevealSection>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span style={s.pill}><i className="fi fi-rr-spa" style={{ marginRight: 6 }} />Our Therapies</span>
                  <h2 style={s.sectionTitle}>Our Signature Panchakarma Treatments</h2>
                  <p style={{ color: "#5a7080", maxWidth: 520, margin: "0 auto" }}>
                    Each therapy is carefully prescribed based on your unique body constitution and wellness goals.
                  </p>
                </div>
              </RevealSection>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 24 }}>
                {treatments.map((t, i) => (
                  <RevealSection key={i} delay={i * 100}>
                    <div className="pk-treatment-card">
                      <img src={t.image} alt={t.title} className="pk-treatment-img"
                        onError={e => { e.target.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&auto=format&fit=crop&q=80"; }} />
                      <div className="pk-treatment-body">
                        <div className="pk-treatment-icon">
                          <i className={`fi ${t.icon}`} />
                        </div>
                        <h4 style={{ color: "#1a2e3b", fontWeight: 700, marginBottom: 8, fontSize: "1.05rem" }}>{t.title}</h4>
                        <p style={{ color: "#7a9aaa", fontSize: ".88rem", lineHeight: 1.65, margin: 0 }}>{t.desc}</p>
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </section>

          {/* ─── BENEFITS: Image RIGHT, Text LEFT ─── */}
          <AlternatingRow
            imageUrl="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&auto=format&fit=crop&q=80"
            imageAlt="Benefits of Panchakarma"
            imageLeft={false}
            badge={{ value: "3x", label: "Faster Healing" }}
            bgColor="#fff"
          >
            <span style={s.pill}><i className="fi fi-rr-shield-check" style={{ marginRight: 6 }} />Why Panchakarma</span>
            <h2 style={s.sectionTitle}>The Benefits of Panchakarma Therapy</h2>
            <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 28 }}>
              Experience a holistic approach to wellness that deeply cleanses, restores balance, and rejuvenates your entire system.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { icon: "fi fi-rr-recycle", title: "Deep Cellular Detoxification", desc: "Panchakarma flushes out toxins and impurities from your body's tissues, revitalizing you from the inside out and boosting your natural immunity." },
                { icon: "fi fi-rr-mind-share", title: "Profound Stress Reduction", desc: "Through calming therapies and mindful practices, Panchakarma relieves mental fatigue and anxiety, promoting deep relaxation and inner peace." },
                { icon: "fi fi-rr-pulse", title: "Total Body & Mind Rejuvenation", desc: "This therapy restores your body's natural balance, improves circulation, and enhances energy levels for a renewed sense of vitality." },
              ].map((b, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, background: "linear-gradient(135deg,#2ab4d6,#1a7a9a)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 6px 18px rgba(42,180,214,0.3)" }}>
                    <i className={b.icon} style={{ color: "#fff", fontSize: "1.1rem" }} />
                  </div>
                  <div>
                    <h4 style={{ color: "#1a2e3b", fontWeight: 700, fontSize: ".98rem", marginBottom: 4 }}>{b.title}</h4>
                    <p style={{ color: "#7a9aaa", fontSize: ".88rem", lineHeight: 1.65, margin: 0 }}>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AlternatingRow>

          {/* ─── STATS STRIP ─── */}
          <section className="pk-gradient-section" style={{ padding: "60px 0" }}>
            <div style={{ ...s.container, position: "relative", zIndex: 1 }}>
              <RevealSection>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 32, textAlign: "center" }}>
                  {[
                    { icon: "fi fi-rr-users", value: "2,500+", label: "Happy Clients" },
                    { icon: "fi fi-rr-calendar-check", value: "15+", label: "Years Experience" },
                    { icon: "fi fi-rr-leaf", value: "100%", label: "Natural Ingredients" },
                    { icon: "fi fi-rr-star", value: "4.9★", label: "Average Rating" },
                  ].map((stat, i) => (
                    <div key={i}>
                      <i className={stat.icon} style={{ fontSize: "2rem", color: "#2ab4d6", display: "block", marginBottom: 10 }} />
                      <div style={{ fontSize: "2rem", fontWeight: 900, color: "#fff", fontFamily: "'Cormorant Garamond',serif" }}>{stat.value}</div>
                      <div style={{ color: "rgba(255,255,255,0.65)", fontSize: ".85rem", marginTop: 4 }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
          </section>

          {/* ─── JOURNEY STEPS with mixed circle/square images ─── */}
          <section style={{ padding: "88px 0", background: "linear-gradient(180deg,#f4fbfd 0%,#fff 100%)" }}>
            <div style={s.container}>
              <RevealSection>
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                  <span style={s.pill}><i className="fi fi-rr-route" style={{ marginRight: 6 }} />How It Works</span>
                  <h2 style={s.sectionTitle}>Your Panchakarma Journey: A Simple Process</h2>
                  <p style={{ color: "#5a7080", maxWidth: 520, margin: "0 auto" }}>
                    We've designed a clear and personalised path to ensure you get the most out of your detoxification and rejuvenation therapy.
                  </p>
                </div>
              </RevealSection>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 32 }}>
                {steps.map((st, i) => (
                  <SlideSection key={i} fromLeft={i % 2 === 0} delay={i * 120}>
                    <div style={{ textAlign: "center", padding: "8px 0" }}>
                      {/* connector dot */}
                      <div style={{ position: "relative", display: "inline-block" }}>
                        {/* Step image - alternating circle/square */}
                        {st.shape === "circle" ? (
                          <div className="pk-step-img-circle">
                            <img src={st.image} alt={st.title} onError={e => { e.target.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=300&auto=format&fit=crop&q=80"; }} />
                          </div>
                        ) : (
                          <div className="pk-step-img-square">
                            <img src={st.image} alt={st.title} onError={e => { e.target.src = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=300&auto=format&fit=crop&q=80"; }} />
                          </div>
                        )}
                        <div className="pk-step-num">{i + 1}</div>
                      </div>
                      <div style={{
                        width: 52, height: 52, borderRadius: 14,
                        background: "linear-gradient(135deg,#e8f6fb,#cde8f0)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        margin: "18px auto 14px",
                        boxShadow: "0 4px 18px rgba(42,180,214,.15)",
                      }}>
                        <i className={`fi ${st.icon}`} style={{ color: "#2ab4d6", fontSize: "1.3rem" }} />
                      </div>
                      <h4 style={{ color: "#1a2e3b", fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{st.title}</h4>
                      <p style={{ color: "#7a9aaa", fontSize: ".88rem", lineHeight: 1.65, maxWidth: 200, margin: "0 auto" }}>{st.desc}</p>
                    </div>
                  </SlideSection>
                ))}
              </div>
            </div>
          </section>

          {/* ─── SHIRODHARA HIGHLIGHT: Image LEFT, Text RIGHT ─── */}
          <AlternatingRow
            imageUrl="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=700&auto=format&fit=crop&q=80"
            imageAlt="Shirodhara therapy"
            imageLeft={true}
            badge={{ value: "✦", label: "Signature Therapy" }}
            bgColor="#fff"
          >
            <span style={s.pill}><i className="fi fi-rr-water" style={{ marginRight: 6 }} />Featured Therapy</span>
            <h2 style={s.sectionTitle}>Shirodhara – The Crown Jewel of Panchakarma</h2>
            <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 24 }}>
              A continuous gentle stream of warm medicated oil poured on the forehead — the Ajna chakra — to calm the nervous system, relieve anxiety, and restore mental clarity. This deeply meditative therapy is one of the most transformative experiences in Ayurveda.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {[
                { icon: "fi fi-rr-brain", text: "Calms the nervous system" },
                { icon: "fi fi-rr-moon", text: "Improves sleep quality" },
                { icon: "fi fi-rr-smile", text: "Reduces anxiety & stress" },
                { icon: "fi fi-rr-eye", text: "Enhances mental clarity" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <i className={item.icon} style={{ color: "#2ab4d6", fontSize: "1rem", flexShrink: 0 }} />
                  <span style={{ color: "#5a7080", fontSize: ".88rem" }}>{item.text}</span>
                </div>
              ))}
            </div>
            <a href="#" className="pk-cta-btn" style={{ display: "inline-flex" }}>
              <i className="fi fi-rr-info" />
              Learn More
            </a>
          </AlternatingRow>

          {/* ─── ABHYANGA HIGHLIGHT: Image RIGHT, Text LEFT ─── */}
          <AlternatingRow
            imageUrl="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=700&auto=format&fit=crop&q=80"
            imageAlt="Abhyanga oil massage"
            imageLeft={false}
            badge={{ value: "♾️", label: "Full Body Care" }}
            bgColor="#f4fbfd"
          >
            <span style={s.pill}><i className="fi fi-rr-hand-holding-heart" style={{ marginRight: 6 }} />Featured Therapy</span>
            <h2 style={s.sectionTitle}>Abhyanga – Sacred Oil Massage for Vitality</h2>
            <p style={{ color: "#5a7080", lineHeight: 1.8, marginBottom: 24 }}>
              Abhyanga is a full-body warm herbal oil massage that nourishes every layer of the skin, strengthens muscles, and promotes lymphatic drainage. Performed in a rhythmic and synchronized manner, it is a cornerstone of the Panchakarma detox journey.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
              {[
                { icon: "fi fi-rr-check-circle", text: "Deeply nourishes skin and tissues" },
                { icon: "fi fi-rr-check-circle", text: "Improves blood circulation and lymphatic flow" },
                { icon: "fi fi-rr-check-circle", text: "Relieves joint pain and stiffness" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <i className={item.icon} style={{ color: "#2ab4d6", fontSize: "1rem", flexShrink: 0 }} />
                  <span style={{ color: "#5a7080", fontSize: ".9rem" }}>{item.text}</span>
                </div>
              ))}
            </div>
            <a href="#" className="pk-cta-btn" style={{ display: "inline-flex" }}>
              <i className="fi fi-rr-info" />
              Learn More
            </a>
          </AlternatingRow>

          {/* ─── TESTIMONIALS ─── */}
          <section className="pk-gradient-section" style={{ padding: "88px 0" }}>
            <div style={{ ...s.container, position: "relative", zIndex: 1 }}>
              <RevealSection>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span style={{ ...s.pill, background: "rgba(255,255,255,0.12)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <i className="fi fi-rr-quote-right" style={{ marginRight: 6 }} />What Our Guests Say
                  </span>
                  <h2 style={{ ...s.sectionTitle, color: "#fff" }}>Words from Our Wellness Community</h2>
                  <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 520, margin: "0 auto" }}>
                    Hear from clients who have experienced the transformative power of our Panchakarma therapies.
                  </p>
                </div>
              </RevealSection>
              <RevealSection delay={100}>
                <Testimonials />
              </RevealSection>
            </div>
          </section>

          {/* ─── FAQ ─── */}
          <section style={{ padding: "88px 0", background: "#fff" }}>
            <div style={{ ...s.container, maxWidth: 780 }}>
              <RevealSection>
                <div style={{ textAlign: "center", marginBottom: 52 }}>
                  <span style={s.pill}><i className="fi fi-rr-question-circle" style={{ marginRight: 6 }} />FAQ</span>
                  <h2 style={s.sectionTitle}>Your Questions, Answered</h2>
                  <p style={{ color: "#5a7080", textAlign: "center", maxWidth: 500, margin: "0 auto" }}>
                    We are here to provide clarity and reassurance. Here are some of the most common questions about our Panchakarma therapies.
                  </p>
                </div>
              </RevealSection>
              <div style={{ background: "#f8fcfe", borderRadius: 20, padding: "8px 32px 24px", boxShadow: "0 4px 28px rgba(42,180,214,.07)" }}>
                {[
                  "What is Panchakarma and who is it for?",
                  "How long does a Panchakarma treatment last?",
                  "What makes your Panchakarma services unique?",
                  "Do you provide a diet plan with the therapy?",
                ].map((q) => (
                  <RevealSection key={q}>
                    <FaqItem question={q} />
                  </RevealSection>
                ))}
              </div>
            </div>
          </section>

          {/* ─── CTA ─── */}
          <section style={{ padding: "88px 24px", background: "linear-gradient(135deg,#0d2233 0%,#1a3a50 50%,#1a6a80 100%)", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(42,180,214,0.18) 0%,transparent 70%)" }} />
            <RevealSection style={{ position: "relative", zIndex: 1 }}>
              <span style={{ ...s.pill, background: "rgba(255,255,255,0.12)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", marginBottom: 24 }}>
                <i className="fi fi-rr-calendar" style={{ marginRight: 6 }} />Book Today
              </span>
              <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 900, color: "#fff", marginBottom: 16, fontFamily: "'Cormorant Garamond',serif" }}>
                Ready to Begin Your <span style={{ color: "#2ab4d6" }}>Wellness Journey?</span>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.8 }}>
                Take the first step towards deep healing and rejuvenation with our authentic Kerala-style Panchakarma therapy. Book a consultation with our Ayurvedic expert today.
              </p>
              <a href="#" className="pk-cta-btn" style={{ fontSize: "1.05rem" }}>
                <i className="fi fi-rr-calendar-alt" />
                Book Your Consultation
              </a>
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