// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// import { LineIconCheck, LineIconArrowRight } from "../components/PageLineIcons";

// /* ─── Intersection Observer Hook ─── */
// function useInView(threshold = 0.15) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
//       { threshold }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// /* ─── Animated Section Wrapper ─── */
// function Reveal({ children, delay = 0, direction = "up", className = "" }) {
//   const [ref, inView] = useInView();
//   const transforms = { up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)", down: "translateY(-40px)" };
//   return (
//     <div
//       ref={ref}
//       className={className}
//       style={{
//         opacity: inView ? 1 : 0,
//         transform: inView ? "none" : transforms[direction],
//         transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─── Hero Section ─── */
// function HeroSection() {
//   const [loaded, setLoaded] = useState(false);
//   useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
//   return (
//     <section className="lt-hero-home" style={{ overflow: "hidden", position: "relative" }}>
//       {/* decorative blobs */}
//       <div style={{ position: "absolute", top: -60, right: -60, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(22,163,146,0.14) 0%, transparent 70%)", pointerEvents: "none", zIndex: 1 }} />
//       <div style={{ position: "absolute", bottom: 0, left: -80, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(5,189,236,0.1) 0%, transparent 70%)", pointerEvents: "none", zIndex: 1 }} />

//       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
//         {/* Left Text */}
//         <div style={{ flex: "1 1 420px", paddingBottom: 80, opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateX(-50px)", transition: "all 0.9s ease 0.1s" }}>
//           <p style={{ color: "var(--mediplace-black)", fontWeight: 700, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
//             Healthcare Partnership
//           </p>
//           <h1 style={{ marginBottom: 20 }}>
//             Partner with Us to<br />
//             <span>Enhance Diagnostic</span><br />
//             Excellence in Odisha
//           </h1>
//           <p style={{ marginBottom: 32, maxWidth: 480 }}>
//             Join our network of certified diagnostic labs and expand your reach to thousands of patients and doctors.
//           </p>
//           <a
//             href="#apply"
//             style={{
//               display: "inline-flex", alignItems: "center", gap: 8,
//               background: "linear-gradient(135deg, #05bdec 0%, #16a392 100%)",
//               color: "#fff", padding: "14px 28px", borderRadius: 10,
//               fontWeight: 700, fontSize: 15, textDecoration: "none",
//               boxShadow: "0 10px 24px rgba(5, 189, 236, 0.25)",
//               transition: "transform 0.2s, box-shadow 0.2s",
//             }}
//             onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 26px rgba(103, 148, 53, 0.28)"; }}
//             onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 10px 24px rgba(5, 189, 236, 0.25)"; }}
//           >
//             <i className="fas fa-handshake" style={{ fontSize: 15 }} aria-hidden />
//             Apply Now to Become a Partner
//           </a>
//         </div>

//         {/* Right Image */}
//         <div style={{ flex: "1 1 380px", display: "flex", justifyContent: "flex-end", alignItems: "flex-end", opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateX(50px)", transition: "all 0.9s ease 0.3s" }}>
//           <div style={{ position: "relative", width: "100%", maxWidth: 480 }}>
//             {/* Floating badge */}
//             <div style={{
//               position: "absolute", top: 24, left: 0, zIndex: 2,
//               background: "#fff", borderRadius: 16, padding: "10px 18px",
//               boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
//               display: "flex", alignItems: "center", gap: 10,
//               animation: "floatBadge 3s ease-in-out infinite",
//             }}>
//               <div>
//                 <div style={{ fontWeight: 700, fontSize: 13, color: "#1a3c6e" }}>500+ Partner Labs</div>
//                 <div style={{ fontSize: 11, color: "#00b5c8" }}>Across Odisha</div>
//               </div>
//             </div>
//             {/* Main lab image placeholder with gradient */}
//             <div style={{
//               width: "100%", height: 360,
//               background: "linear-gradient(135deg, #00b5c8 0%, #00c8dc 40%, #b8eef5 100%)",
//               borderRadius: "24px 24px 0 0",
//               display: "flex", alignItems: "center", justifyContent: "center",
//               position: "relative", overflow: "hidden",
//             }}>
//               {/* Lab illustration */}
//               <svg viewBox="0 0 420 360" style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
//                 {/* Background shapes */}
//                 <ellipse cx="300" cy="80" rx="120" ry="80" fill="rgba(255,255,255,0.1)" />
//                 <ellipse cx="80" cy="280" rx="100" ry="70" fill="rgba(255,255,255,0.08)" />
//                 {/* Test tubes */}
//                 <rect x="160" y="120" width="20" height="90" rx="10" fill="rgba(255,255,255,0.9)" />
//                 <rect x="160" y="180" width="20" height="30" rx="0 0 10 10" fill="#00c875" opacity="0.8" />
//                 <rect x="195" y="100" width="20" height="110" rx="10" fill="rgba(255,255,255,0.85)" />
//                 <rect x="195" y="170" width="20" height="40" rx="0 0 10 10" fill="#007bff" opacity="0.6" />
//                 <rect x="230" y="130" width="20" height="80" rx="10" fill="rgba(255,255,255,0.9)" />
//                 <rect x="230" y="185" width="20" height="25" rx="0 0 10 10" fill="#ff6b6b" opacity="0.7" />
//                 {/* Microscope */}
//                 <rect x="270" y="180" width="14" height="70" rx="7" fill="rgba(255,255,255,0.9)" />
//                 <ellipse cx="277" cy="175" rx="22" ry="14" fill="rgba(255,255,255,0.85)" />
//                 <circle cx="277" cy="165" r="10" fill="rgba(255,255,255,0.7)" />
//                 <rect x="255" y="248" width="44" height="8" rx="4" fill="rgba(255,255,255,0.75)" />
//                 {/* DNA helix hint */}
//                 <path d="M100 100 Q120 130 100 160 Q80 190 100 220" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" />
//                 <path d="M130 100 Q110 130 130 160 Q150 190 130 220" stroke="rgba(255,255,255,0.5)" strokeWidth="3" fill="none" />
//                 {/* Cross-links */}
//                 <line x1="105" y1="115" x2="125" y2="115" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
//                 <line x1="98" y1="145" x2="132" y2="145" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
//                 <line x1="103" y1="175" x2="127" y2="175" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
//                 <line x1="100" y1="205" x2="130" y2="205" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
//                 {/* Person silhouette */}
//                 <circle cx="320" cy="160" r="28" fill="rgba(255,255,255,0.25)" />
//                 <path d="M290 250 Q320 220 350 250 L360 320 H280 Z" fill="rgba(255,255,255,0.2)" />
//                 {/* Lab coat detail */}
//                 <path d="M295 255 Q310 240 320 245 Q330 240 345 255 L350 310 H290 Z" fill="rgba(255,255,255,0.15)" />
//               </svg>
//               <div style={{ position: "absolute", bottom: 20, right: 20, background: "rgba(255,255,255,0.9)", borderRadius: 12, padding: "8px 14px", fontSize: 12, fontWeight: 600, color: "#00b5c8" }}>
//                 ISO Certified Labs
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style>{`
//         @keyframes floatBadge {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-8px); }
//         }
//       `}</style>
//     </section>
//   );
// }

// /* ─── Benefits Section ─── */
// const benefits = [
//   { title: "Expand Your Business", desc: "Access a large patient and doctor network, increasing your lab's test volume." },
//   { title: "Seamless Integration", desc: "Effortlessly receive test requests and share reports through our centralized platform." },
//   { title: "Boost Your Brand", desc: "Enhance your lab's reputation by being part of a trusted healthcare ecosystem." },
//   { title: "Dedicated Support", desc: "Get a dedicated relationship manager for all your partnership needs." },
//   { title: "No Upfront Costs", desc: "A transparent, revenue-sharing model with no initial investment required." },
// ];

// function BenefitsSection() {
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 56 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//               Our Partnership Benefits
//             </h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Discover how joining our network can help your lab grow and succeed.</p>
//           </div>
//         </Reveal>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
//           {benefits.map((b, i) => (
//             <Reveal key={i} delay={i * 0.1} direction="up">
//               <div
//                 style={{
//                   background: "#f4f8fb", border: "1.5px solid #e8eef3", borderRadius: 20, padding: "32px 24px",
//                   transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s", cursor: "default",
//                 }}
//                 onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,181,200,0.15)"; e.currentTarget.style.borderColor = "#00b5c8"; }}
//                 onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8eef3"; }}
//               >
//                 <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1a3c6e", marginBottom: 10 }}>{b.title}</h3>
//                 <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8 }}>{b.desc}</p>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ─── Trusted by Labs ─── */
// function TrustedSection() {
//   return (
//     <section style={{ padding: "70px 0", background: "linear-gradient(180deg, #f4f8fb 0%, #fff 100%)" }}>
//       <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
//         <Reveal>
//           <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//             Trusted by Leading Labs
//           </h2>
//           <p style={{ color: "#666", fontSize: 15, marginBottom: 40 }}>
//             We are proud to partner with Crowned and other upcoming healthcare providers in Odisha.
//           </p>
//         </Reveal>
//         <Reveal delay={0.15}>
//           <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
//             {["Crowned", "MediPath", "LabCore", "DiagnoPlus"].map((name, i) => (
//               <div key={i} style={{
//                 padding: "14px 32px", borderRadius: 12,
//                 border: "1.5px solid #e8eef3", background: "#fff",
//                 color: "#1a3c6e", fontWeight: 700, fontSize: 15,
//                 boxShadow: "0 4px 16px rgba(0,181,200,0.08)",
//                 transition: "all 0.3s",
//               }}
//                 onMouseEnter={e => { e.currentTarget.style.borderColor = "#00b5c8"; e.currentTarget.style.color = "#00b5c8"; e.currentTarget.style.transform = "scale(1.04)"; }}
//                 onMouseLeave={e => { e.currentTarget.style.borderColor = "#e8eef3"; e.currentTarget.style.color = "#1a3c6e"; e.currentTarget.style.transform = "none"; }}
//               >
//                 {name}
//               </div>
//             ))}
//           </div>
//           <p style={{ marginTop: 20, color: "#888", fontSize: 13 }}>Partnering with Odisha's most trusted diagnostics.</p>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// /* ─── Partnership Steps ─── */
// const steps = [
//   { num: 1, title: "Submit Application", desc: "Fill out our simple online form with your lab's details and certifications. It only takes a few minutes.", side: "left" },
//   { num: 2, title: "Document & Site Verification", desc: "Our team will review your documents and schedule a physical or virtual site visit for certification.", side: "right" },
//   { num: 3, title: "Seamless Platform Integration", desc: "We guide your team through integrating your systems with our platform for a smooth, automated workflow.", side: "left" },
//   { num: 4, title: "Go Live & Start Consulting", desc: "Once onboarded, you can begin accepting test bookings and serving new patients across Odisha.", side: "right" },
// ];

// function StepsSection() {
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 64 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//               A Simple Path to Partnership
//             </h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Our streamlined process is designed to get your lab connected quickly and efficiently.</p>
//           </div>
//         </Reveal>

//         {/* Timeline */}
//         <div style={{ position: "relative" }}>
//           {/* Center line */}
//           <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 3, background: "linear-gradient(180deg, #00b5c8, #b8eef5)", transform: "translateX(-50%)", borderRadius: 4 }} />

//           {steps.map((step, i) => (
//             <Reveal key={i} delay={i * 0.15} direction={step.side === "left" ? "left" : "right"}>
//               <div style={{ display: "flex", justifyContent: step.side === "left" ? "flex-start" : "flex-end", marginBottom: 48, position: "relative" }}>
//                 {/* Dot */}
//                 <div style={{
//                   position: "absolute", left: "50%", top: 24, transform: "translate(-50%, -50%)",
//                   width: 20, height: 20, borderRadius: "50%",
//                   background: "#00b5c8", border: "3px solid #fff",
//                   boxShadow: "0 0 0 4px rgba(0,181,200,0.2)", zIndex: 1,
//                 }} />

//                 <div style={{ width: "44%", background: "#f4f8fb", border: "1.5px solid #e8eef3", borderRadius: 20, padding: "24px 28px", boxShadow: "0 4px 20px rgba(0,181,200,0.07)" }}>
//                   <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
//                     <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #00b5c8, #00c8dc)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>
//                       {step.num}
//                     </div>
//                     <p style={{ fontSize: 11, color: "#00b5c8", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Step {step.num}</p>
//                   </div>
//                   <h3 style={{ fontSize: 17, fontWeight: 800, color: "#1a3c6e", marginBottom: 8 }}>{step.title}</h3>
//                   <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8 }}>{step.desc}</p>
//                 </div>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ─── Testimonials ─── */
// const testimonials = [
//   {
//     quote: "The partnership with 1 Way Healthcare has been a game-changer for our lab. Our patient base has increased significantly, and the system for test requests is incredibly efficient.",
//     name: "Dr. Alok Mohapatra",
//     role: "Lab Director, Crest Diagnostics",
//   },
//   {
//     quote: "The seamless integration with their platform has streamlined our workflow, and we now focus more on diagnostic tests on all administrative tasks through their dedicated support team.",
//     name: "Ms. Priti Patnaik",
//     role: "Operations Manager, Next Step Lab",
//   },
//   {
//     quote: "Joining their network doubled our monthly tests within the first quarter. The onboarding was smooth and the team was incredibly helpful throughout the entire process.",
//     name: "Dr. Ramesh Sahu",
//     role: "Chief Pathologist, DiagnoPlus",
//   },
// ];

// function TestimonialsSection() {
//   const [current, setCurrent] = useState(0);
//   const visible = [testimonials[current], testimonials[(current + 1) % testimonials.length]];

//   return (
//     <section style={{ padding: "90px 0", background: "linear-gradient(180deg, #f4f8fb 0%, #e8f7fa 100%)" }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 52 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//               Hear From Labs in Our Network
//             </h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Our partners appreciate the growth, flexibility, and support that 1 Way Healthcare provides.</p>
//           </div>
//         </Reveal>

//         <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
//           {/* Prev */}
//           <button onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
//             style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", fontSize: 18, cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }}
//             onMouseEnter={e => { e.currentTarget.style.background = "#00b5c8"; e.currentTarget.style.color = "#fff"; }}
//             onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#00b5c8"; }}
//           >‹</button>

//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
//             {visible.map((t, i) => (
//               <div key={i} style={{ background: "#fff", borderRadius: 20, padding: "32px 28px", boxShadow: "0 4px 24px rgba(0,181,200,0.1)", border: "1.5px solid #e8eef3" }}>
//                 <div style={{ color: "#00b5c8", fontSize: 32, lineHeight: 1, marginBottom: 16, fontFamily: "Georgia, serif" }}>"</div>
//                 <p style={{ color: "#666", fontSize: 15, lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>{t.quote}</p>
//                 <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                   <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #00b5c8, #00c8dc)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>
//                     {t.name.charAt(0)}
//                   </div>
//                   <div>
//                     <div style={{ fontWeight: 700, fontSize: 14, color: "#1a3c6e" }}>{t.name}</div>
//                     <div style={{ fontSize: 12, color: "#666" }}>{t.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Next */}
//           <button onClick={() => setCurrent((current + 1) % testimonials.length)}
//             style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", fontSize: 18, cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }}
//             onMouseEnter={e => { e.currentTarget.style.background = "#00b5c8"; e.currentTarget.style.color = "#fff"; }}
//             onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#00b5c8"; }}
//           >›</button>
//         </div>

//         {/* Dots */}
//         <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
//           {testimonials.map((_, i) => (
//             <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? "#00b5c8" : "#c5e8ec", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ─── FAQ Section ─── */
// const faqs = [
//   { q: "WHAT IS THE REVENUE MODEL?", a: "We work on a transparent revenue-sharing model — no upfront fees or hidden charges. You earn per test processed through our platform, and we take a small service commission." },
//   { q: "HOW IS PATIENT DATA PRIVACY HANDLED?", a: "We follow strict HIPAA-compliant data security protocols. All patient data is encrypted, stored securely, and never shared with unauthorized parties." },
//   { q: "WHAT ARE THE TECHNICAL REQUIREMENTS FOR INTEGRATION?", a: "A computer with internet access and a modern browser is all you need. Our team handles the entire integration setup and provides full training to your staff." },
//   { q: "WHAT KIND OF SUPPORT WILL I RECEIVE?", a: "Each partner lab is assigned a dedicated relationship manager available during business hours. We also provide 24/7 technical support for platform-related issues." },
// ];

// function FAQSection() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 48 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//               Your Questions, Answered
//             </h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Here are answers to some common questions from labs considering our partnership.</p>
//           </div>
//         </Reveal>
//         <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//           {faqs.map((f, i) => (
//             <Reveal key={i} delay={i * 0.08}>
//               <div
//                 style={{ borderRadius: 14, overflow: "hidden", border: "1.5px solid #e8eef3", transition: "border-color 0.3s", borderColor: open === i ? "#00b5c8" : "#e8eef3" }}
//               >
//                 <button
//                   onClick={() => setOpen(open === i ? null : i)}
//                   style={{
//                     width: "100%", textAlign: "left", padding: "18px 24px",
//                     background: open === i ? "linear-gradient(135deg, #00b5c8, #0097aa)" : "#f4f8fb",
//                     border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
//                     color: open === i ? "#fff" : "#1a3c6e", fontWeight: 700, fontSize: 14, letterSpacing: 0.5,
//                     transition: "all 0.3s",
//                   }}
//                 >
//                   {f.q}
//                   <span style={{ fontSize: 20, fontWeight: 400, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.3s", color: open === i ? "#fff" : "#00b5c8" }}>+</span>
//                 </button>
//                 <div style={{
//                   maxHeight: open === i ? 200 : 0, overflow: "hidden",
//                   transition: "max-height 0.4s ease",
//                 }}>
//                   <p style={{ padding: "16px 24px 20px", color: "#666", fontSize: 14, lineHeight: 1.8, margin: 0 }}>{f.a}</p>
//                 </div>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* ─── CTA Form Section ─── */
// function CTASection() {
//   const [formData, setFormData] = useState({ name: "", email: "", phone: "", city: "", state: "Odisha" });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <section id="apply" style={{ padding: "90px 0", background: "linear-gradient(135deg, #f0fbfd 0%, #e8f7fa 100%)" }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", gap: 60, flexWrap: "wrap", alignItems: "center" }}>
//         {/* Left */}
//         <Reveal direction="left" style={{ flex: "1 1 380px" }}>
//           <div style={{ flex: "1 1 380px" }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", lineHeight: 1.25, marginBottom: 16 }}>
//               Ready to <span style={{ color: "#00b5c8" }}>Elevate Your Lab's Growth?</span>
//             </h2>
//             <p style={{ color: "#666", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
//               Join us today and unlock a new channel for growth and a broader patient base. A dedicated relationship manager is ready to assist you.
//             </p>
//             <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//               {["500+ certified partner labs in Odisha", "Dedicated relationship manager assigned", "Revenue-sharing, no upfront costs", "Go live in as little as 7 days"].map((pt, i) => (
//                 <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                   <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #00b5c8, #00c8dc)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
//                     <LineIconCheck size={12} stroke="#fff" />
//                   </div>
//                   <span style={{ fontSize: 14, color: "#666" }}>{pt}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Reveal>

//         {/* Form */}
//         <Reveal direction="right" delay={0.15} style={{ flex: "1 1 380px" }}>
//           <div style={{ flex: "1 1 380px", background: "#fff", borderRadius: 24, padding: "40px 36px", boxShadow: "0 16px 48px rgba(0,181,200,0.12)", border: "1.5px solid #e8eef3" }}>
//             {submitted ? (
//               <div style={{ textAlign: "center", padding: "20px 0" }}>
//                 <h3 style={{ color: "#00b5c8", fontWeight: 800, fontSize: 20, marginBottom: 10 }}>Application Submitted!</h3>
//                 <p style={{ color: "#666", fontSize: 14 }}>Our team will reach out within 24 hours to schedule your verification call.</p>
//               </div>
//             ) : (
//               <>
//                 <h3 style={{ fontWeight: 800, fontSize: 18, color: "#1a3c6e", marginBottom: 6 }}>Fill The Form</h3>
//                 <p style={{ fontSize: 13, color: "#666", marginBottom: 24 }}>Fill out the form below to get in touch with our team and explore partnership opportunities.</p>
//                 <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//                   {[
//                     { label: "Name", key: "name", placeholder: "Your full name", type: "text" },
//                     { label: "Email Address", key: "email", placeholder: "your@email.com", type: "email" },
//                     { label: "Phone Number", key: "phone", placeholder: "+91 XXXXX XXXXX", type: "tel" },
//                     { label: "City", key: "city", placeholder: "Your city", type: "text" },
//                   ].map((field) => (
//                     <div key={field.key}>
//                       <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{field.label}</label>
//                       <input
//                         type={field.type}
//                         placeholder={field.placeholder}
//                         value={formData[field.key]}
//                         onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
//                         style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e8eef3", borderRadius: 10, fontSize: 14, color: "#1a3c6e", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
//                         onFocus={e => e.currentTarget.style.borderColor = "#00b5c8"}
//                         onBlur={e => e.currentTarget.style.borderColor = "#e8eef3"}
//                       />
//                     </div>
//                   ))}
//                   <div>
//                     <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>State</label>
//                     <select
//                       value={formData.state}
//                       onChange={e => setFormData({ ...formData, state: e.target.value })}
//                       style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e8eef3", borderRadius: 10, fontSize: 14, color: "#1a3c6e", outline: "none", background: "#fff", cursor: "pointer" }}
//                     >
//                       <option>Odisha</option>
//                       <option>West Bengal</option>
//                       <option>Jharkhand</option>
//                       <option>Chhattisgarh</option>
//                     </select>
//                   </div>
//                   <button
//                     onClick={handleSubmit}
//                     style={{ marginTop: 8, padding: "15px 0", borderRadius: 50, background: "linear-gradient(135deg, #00b5c8, #00c8dc)", color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", boxShadow: "0 8px 24px rgba(0,181,200,0.35)", transition: "all 0.2s", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%" }}
//                     onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,181,200,0.45)"; }}
//                     onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,181,200,0.35)"; }}
//                   >
//                     Submit Application
//                     <LineIconArrowRight size={16} stroke="#fff" />
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// /* ─── Main Export ─── */
// export const Diagnostic = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="lt-home-type" style={{ fontFamily: '"Manrope", sans-serif', color: "#6d7e8e" }}>
//           <HeroSection />
//           <BenefitsSection />
//           <TrustedSection />
//           <StepsSection />
//           <TestimonialsSection />
//           <FAQSection />
//           <CTASection />
//           <NewsletterSection
//             title="Ready to Begin Your Journey to Wellness?"
//             text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//           />
//         </div>
//         <SiteFooter />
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
import {
  LineIconCheck,
  LineIconArrowRight,
  LineIconArrowLeft,
  LineIconStethoscope,
  LineIconHospital,
  LineIconHeart,
  LineIconClipboard,
  LineIconHandshake,
  LineIconMedal,
  LineIconStarFill,
  LineIconShield,
  LineIconClockLine,
  LineIconPhone,
  LineIconSearch,
  LineIconUsers,
  LineIconMoon,
  LineIconTrophy,
  LineIconFlask,
  LineIconPen,
  LineIconTrendUp,
  LineIconQuote,
  LineIconMail,
  LineIconMapPin,
  LineIconLock,
  LineIconPlus,
  LineIconX,
} from "../components/PageLineIcons";

/* Unsplash — section visuals (lab / diagnostics theme) */
const SECTION_IMG = {
  hero: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80&auto=format&fit=crop",
  benefits: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=900&q=80&auto=format&fit=crop",
  services: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80&auto=format&fit=crop",
  trusted: "https://images.unsplash.com/photo-1538108149393-fbbd73099215?w=900&q=80&auto=format&fit=crop",
  testimonials: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop",
  comparison: "https://images.unsplash.com/photo-1579165466949-5f78ee8d96f9?w=900&q=80&auto=format&fit=crop",
  faq: "https://images.unsplash.com/photo-1584820927498-cfe52129dd1e?w=900&q=80&auto=format&fit=crop",
  cta: "https://images.unsplash.com/photo-1516549655169-df83a0774518?w=900&q=80&auto=format&fit=crop",
  /** One image per partnership step */
  step1: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&auto=format&fit=crop",
  step2: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80&auto=format&fit=crop",
  step3: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=700&q=80&auto=format&fit=crop",
  step4: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80&auto=format&fit=crop",
};

/* Mint hero banner — aligned with Doctor / BabyCare `cr-hero` */
const docHero = {
  gradHero: "linear-gradient(140deg, #E6F7FD 0%, #D4F3FB 50%, #E8FBF6 100%)",
  dark: "#0d2535",
  gray: "#4A6572",
  accent: "#05bdec",
  accentHover: "#0ea5e9",
};

const diagnosticBannerHeroCss = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');
  @keyframes dg-cr-fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes dg-cr-float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-10px); }
  }
  .dg-page .cr-hero {
    background: ${docHero.gradHero};
    min-height: 460px;
    overflow: hidden;
    position: relative;
  }
  .dg-page .cr-hero::before {
    content: '';
    position: absolute;
    right: -60px; bottom: -60px;
    width: 340px; height: 340px;
    border-radius: 50%;
    background: rgba(5, 189, 236, 0.08);
    pointer-events: none;
  }
  .dg-page .cr-hero-inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 70px 28px;
    display: flex;
    align-items: center;
    gap: 48px;
  }
  .dg-page .cr-hero-copy { flex: 1; animation: dg-cr-fadeUp 0.7s ease both; }
  .dg-page .cr-hero-kicker {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(5, 189, 236, 0.12);
    border: 1px solid rgba(5, 189, 236, 0.22);
    color: ${docHero.accent};
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 6px 16px;
    border-radius: 50px;
    margin-bottom: 16px;
    font-family: 'Poppins', sans-serif;
  }
  .dg-page .cr-hero-copy h1 {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 800;
    line-height: 1.12;
    color: ${docHero.dark};
    margin-bottom: 16px;
  }
  .dg-page .cr-hero-copy h1 em {
    color: ${docHero.accent};
    font-style: normal;
  }
  .dg-page .cr-hero-copy p {
    font-size: 15.5px;
    color: ${docHero.gray};
    line-height: 1.75;
    max-width: 440px;
    margin-bottom: 28px;
  }
  .dg-page .cr-hero-img {
    flex: 0 0 400px;
    animation: dg-cr-float 4.5s ease-in-out infinite, dg-cr-fadeUp 0.9s ease both 0.15s;
  }
  .dg-page .cr-hero-img img {
    width: 100%;
    border-radius: 20px 20px 20px 60px;
    object-fit: cover;
    height: 320px;
    box-shadow: 0 20px 48px rgba(5, 189, 236, 0.22);
  }
  .dg-page .cr-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: ${docHero.accent};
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
  .dg-page .cr-btn:hover {
    background: ${docHero.accentHover};
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(5, 189, 236, 0.35);
  }
  .dg-page .cr-btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    color: ${docHero.dark};
    border: 2px solid rgba(5, 189, 236, 0.45);
    padding: 11px 26px;
    border-radius: 50px;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    text-decoration: none;
    transition: border-color 0.25s, background 0.25s, transform 0.2s;
  }
  .dg-page .cr-btn-outline:hover {
    background: rgba(5, 189, 236, 0.08);
    border-color: ${docHero.accent};
    transform: translateY(-2px);
  }
  .dg-page .cr-hero-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }
  .dg-page .cr-hero-badge-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #fff;
    border: 1px solid rgba(5, 189, 236, 0.18);
    border-radius: 10px;
    padding: 7px 12px;
    font-size: 12px;
    font-weight: 600;
    color: ${docHero.dark};
    box-shadow: 0 4px 14px rgba(5, 189, 236, 0.08);
  }
  .dg-page .cr-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
  @media (max-width: 820px) {
    .dg-page .cr-hero-inner { flex-direction: column; text-align: center; }
    .dg-page .cr-hero-img { display: none; }
    .dg-page .cr-hero-copy p { margin-left: auto; margin-right: auto; }
    .dg-page .cr-hero-badges { justify-content: center; }
    .dg-page .cr-hero-actions { justify-content: center; }
  }
  @media (prefers-reduced-motion: reduce) {
    .dg-page .cr-hero-img { animation: none !important; }
  }
`;

/* ════════════════════════════════════════════
   DESIGN TOKENS
   ════════════════════════════════════════════ */
const T = {
  cyan:    "#05bdec",
  teal:    "#16a392",
  navy:    "#0d2535",
  mid:     "#1a3c6e",
  soft:    "#f0fafd",
  /** Theme-forward light sections (no flat white / no cold blue) */
  bgSoft:  "linear-gradient(165deg, #f5fdfb 0%, #eefaf8 48%, #f0fafd 100%)",
  bgSoft2: "linear-gradient(160deg, #ecfbf8 0%, #f5fdfb 52%, #eef8fb 100%)",
  bgSoft3: "linear-gradient(155deg, #f0fafd 0%, #e8faf6 50%, #f4fdfb 100%)",
  grad:    "linear-gradient(135deg, #05bdec 0%, #16a392 100%)",
  grad2:   "linear-gradient(135deg, #0ea5a4 0%, #16a392 100%)",
  grad3:   "linear-gradient(160deg, #05bdec 0%, #0d9488 50%, #16a392 100%)",
  gradDark:"linear-gradient(135deg, #0d2535 0%, #0f3d38 100%)",
  gradServices: "linear-gradient(165deg, #0d2535 0%, #0f3d38 42%, #167f72 100%)",
  shadow:  "0 20px 60px rgba(5,189,236,.18)",
  radius:  "20px",
};

/* ════════════════════════════════════════════
   GLOBAL CSS
   ════════════════════════════════════════════ */
const globalCss = `
  :root {
    --mediplace-base:  #05bdec;
    --mediplace-black: #16a392;
  }
  .main-menu .main-menu__list>li>a,
  .stricky-header .main-menu__list>li>a,
  .main-menu .main-menu__list>li:hover>a,
  .main-menu .main-menu__list>li.current>a,
  .stricky-header .main-menu__list>li:hover>a,
  .stricky-header .main-menu__list>li.current>a { color:#000 !important; }

  .main-menu .main-menu__list>li.services-dropdown>a { font-weight:700; color:#16a392; }
  .main-menu .main-menu__list>li.services-dropdown>ul {
    width:560px; display:grid; grid-template-columns:1fr 1fr;
    gap:6px; padding:14px; border-radius:14px;
    border:1px solid rgba(5,189,236,.22);
    box-shadow:0 16px 36px rgba(5,189,236,.15);
  }
  .main-menu .main-menu__list>li.services-dropdown>ul>li { margin:0; }
  .main-menu .main-menu__list>li.services-dropdown>ul>li>a {
    border-radius:10px; min-height:42px; display:flex;
    align-items:center; padding:10px 12px; font-weight:600;
    line-height:1.35; color:#1f2b36; transition:all .25s;
  }
  .main-menu .main-menu__list>li.services-dropdown>ul>li>a:hover {
    background:linear-gradient(135deg,rgba(5,189,236,.14),rgba(22,163,146,.14));
    color:#16a392; transform:translateX(2px);
  }
  @media(max-width:1199px){
    .main-menu .main-menu__list>li.services-dropdown>ul{
      width:100%; display:block; padding:0; border:0; box-shadow:none;
    }
  }

  @keyframes floatUp   { 0%,100%{transform:translateY(0)}  50%{transform:translateY(-10px)} }
  @keyframes pulseRing { 0%{box-shadow:0 0 0 0 rgba(5,189,236,.5)} 70%{box-shadow:0 0 0 16px rgba(5,189,236,0)} 100%{box-shadow:0 0 0 0 rgba(5,189,236,0)} }
  @keyframes shimmer   { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes fadeSlideUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:none} }
  @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes dg-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  .dg-page.lt-home-type .cr-hero-img {
    flex: 0 0 min(400px, 42vw) !important;
  }
  .dg-page.lt-home-type .cr-hero-img img {
    width: 100% !important;
    height: 320px !important;
    max-width: 100% !important;
    max-height: none !important;
    min-width: 0 !important;
    min-height: 0 !important;
    border-radius: 20px 20px 20px 60px !important;
    object-fit: cover !important;
    box-shadow: 0 20px 48px rgba(5, 189, 236, 0.22) !important;
    border: none !important;
  }
  .dg-section-visual {
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 16px 40px rgba(5, 189, 236, 0.12);
  }
  .dg-section-visual img {
    display: block;
    width: 100%;
    height: 220px;
    object-fit: cover;
    animation: dg-float 5.5s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .dg-page.lt-home-type .cr-hero-img img { animation: none !important; }
    .dg-section-visual img { animation: none !important; }
    .dg-split-track { transition: none !important; opacity: 1 !important; transform: none !important; }
  }

  .dg-frame-circle {
    width: min(280px, 82vw);
    height: min(280px, 82vw);
    max-width: 300px;
    max-height: 300px;
    margin: 0 auto;
    border-radius: 50%;
    overflow: hidden;
    border: 4px solid rgba(5, 189, 236, 0.28);
    box-shadow: 0 22px 56px rgba(5, 189, 236, 0.2);
    flex-shrink: 0;
  }
  .dg-frame-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .dg-frame-square {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
    border-radius: 20px;
    overflow: hidden;
    border: 3px solid rgba(5, 189, 236, 0.22);
    box-shadow: 0 18px 48px rgba(5, 189, 236, 0.14);
  }
  .dg-frame-square img {
    width: 100%;
    height: 260px;
    object-fit: cover;
    display: block;
  }
  .dg-frame-dark.dg-frame-circle {
    border-color: rgba(255, 255, 255, 0.28);
    box-shadow: 0 22px 56px rgba(0, 0, 0, 0.35);
  }
  .dg-frame-dark.dg-frame-square {
    border-color: rgba(255, 255, 255, 0.22);
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.3);
  }
  .dg-split-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: clamp(28px, 4vw, 52px);
    margin-bottom: clamp(36px, 5vw, 52px);
  }
  .dg-split-track {
    will-change: transform, opacity;
  }

  .dg-fade-in { animation: fadeSlideUp .65s ease both; }
  .dg-fade-d1 { animation-delay:.1s; }
  .dg-fade-d2 { animation-delay:.22s; }
  .dg-fade-d3 { animation-delay:.34s; }
  .dg-fade-d4 { animation-delay:.46s; }
`;

/* ════════════════════════════════════════════
   INTERSECTION OBSERVER HOOK
   ════════════════════════════════════════════ */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ════════════════════════════════════════════
   REVEAL WRAPPER
   ════════════════════════════════════════════ */
function Reveal({ children, delay = 0, direction = "up", className = "", style = {} }) {
  const [ref, inView] = useInView();
  const transforms = {
    up:    "translateY(40px)",
    left:  "translateX(-40px)",
    right: "translateX(40px)",
    down:  "translateY(-40px)",
  };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[direction],
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* Alternating image / text: image on left → slides in from left, text from right. Image on right → the reverse. */
function SplitImageText({
  imageSrc,
  imageAlt,
  imageLeft = true,
  frame = "square",
  dark = false,
  marginBottom = 44,
  children,
}) {
  const [ref, inView] = useInView(0.12);
  const slide = 52;
  const imgHidden = imageLeft ? `translateX(-${slide}px)` : `translateX(${slide}px)`;
  const textHidden = imageLeft ? `translateX(${slide}px)` : `translateX(-${slide}px)`;
  const frameClass =
    frame === "circle"
      ? `dg-frame-circle${dark ? " dg-frame-dark" : ""}`
      : `dg-frame-square${dark ? " dg-frame-dark" : ""}`;

  return (
    <div ref={ref} className="dg-split-row" style={{ marginBottom }}>
      <div
        className="dg-split-track"
        style={{
          flex: "1 1 280px",
          display: "flex",
          justifyContent: "center",
          order: imageLeft ? 0 : 2,
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : imgHidden,
          transition: "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className={frameClass}>
          <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" />
        </div>
      </div>
      <div
        className="dg-split-track"
        style={{
          flex: "1 1 300px",
          minWidth: 0,
          order: imageLeft ? 1 : 0,
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : textHidden,
          transition: "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════
   SECTION HEADER HELPER
   ════════════════════════════════════════════ */
function SectionHead({ tag, tagIcon, title, highlight, sub, light = false, center = true }) {
  return (
    <Reveal>
      <div style={{ textAlign: center ? "center" : "left", marginBottom: 52 }}>
        {tag && (
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: light ? "rgba(255,255,255,.15)" : "rgba(5,189,236,.1)",
            border: `1px solid ${light ? "rgba(255,255,255,.25)" : "rgba(5,189,236,.22)"}`,
            borderRadius: 999, padding: "5px 16px", marginBottom: 14,
            color: light ? "#fff" : T.cyan, fontSize: 12, fontWeight: 800,
            letterSpacing: ".09em", textTransform: "uppercase",
          }}>
            {tagIcon && (typeof tagIcon === "string" ? <i className={tagIcon} style={{ fontSize: 11 }} /> : <span style={{ display: "inline-flex", alignItems: "center" }}>{tagIcon}</span>)}
            {tag}
          </div>
        )}
        <h2 style={{
          fontSize: "clamp(1.6rem,3.5vw,2.4rem)", fontWeight: 800, lineHeight: 1.2,
          color: light ? "#fff" : T.navy, marginBottom: 12,
        }}>
          {title} {highlight && <span style={{ color: light ? "rgba(255,255,255,.75)" : T.cyan }}>{highlight}</span>}
        </h2>
        {sub && (
          <p style={{
            color: light ? "rgba(255,255,255,.65)" : "#64748b",
            fontSize: 15, maxWidth: 560, margin: center ? "0 auto" : undefined, lineHeight: 1.75,
          }}>{sub}</p>
        )}
      </div>
    </Reveal>
  );
}

/* ════════════════════════════════════════════
   1. HERO SECTION (mint cr-hero — matches Doctor.jsx banner)
   ════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="cr-hero">
      <div className="cr-hero-inner">
        <div className="cr-hero-copy">
          <div className="cr-hero-kicker">
            <LineIconFlask size={18} stroke="currentColor" />
            Diagnostic Lab Partnership
          </div>
          <h1>
            Partner with Us to <em>Enhance Diagnostic</em>
            <br />
            Excellence in Odisha
          </h1>
          <p>
            Join our growing network of certified diagnostic labs and expand your reach to thousands of patients and doctors across Odisha.
          </p>
          <div className="cr-hero-actions">
            <a href="#apply" className="cr-btn">
              <LineIconHandshake size={17} stroke="#fff" />
              Apply Now
            </a>
            <a href="tel:+919090050151" className="cr-btn-outline">
              <LineIconPhone size={16} stroke="currentColor" />
              Call Us
            </a>
          </div>
          <div className="cr-hero-badges">
            <span className="cr-hero-badge-pill">
              <LineIconShield size={15} stroke={T.cyan} />
              ISO Certified
            </span>
            <span className="cr-hero-badge-pill">
              <LineIconMedal size={15} stroke={T.cyan} />
              NABH Accredited
            </span>
            <span className="cr-hero-badge-pill">
              <LineIconClockLine size={15} stroke={T.cyan} />
              24×7 Support
            </span>
          </div>
        </div>
        <div className="cr-hero-img">
          <img
            src={SECTION_IMG.hero}
            alt="Medical laboratory diagnostics"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   2. STATS BAR
   ════════════════════════════════════════════ */
const stats = [
  { val: "500+",  lbl: "Partner Labs",       Icon: LineIconHospital },
  { val: "10k+",  lbl: "Tests Per Month",    Icon: LineIconFlask },
  { val: "24/7",  lbl: "Technical Support",  Icon: LineIconMoon },
  { val: "7 Days", lbl: "Go-Live Turnaround", Icon: LineIconTrophy },
];

function StatsBar() {
  return (
    <section style={{ background: T.navy, padding: "52px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div style={{
                textAlign: "center", padding: "24px 16px",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,.07)" : "none",
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14, margin: "0 auto 14px",
                  background: T.grad, display: "flex", alignItems: "center",
                  justifyContent: "center", color: "#fff", fontSize: 20,
                  boxShadow: "0 8px 22px rgba(5,189,236,.32)",
                }}>
                  <s.Icon size={24} stroke="#fff" />
                </div>
                <div style={{
                  fontSize: "2.2rem", fontWeight: 900, lineHeight: 1,
                  background: T.grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>{s.val}</div>
                <div style={{ color: "rgba(255,255,255,.5)", fontSize: 13, fontWeight: 600, marginTop: 6, letterSpacing: ".04em" }}>{s.lbl}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   3. BENEFITS SECTION
   ════════════════════════════════════════════ */
const benefits = [
  { title: "Expand Your Business",    desc: "Access a large patient and doctor network, significantly increasing your lab's test volume and monthly revenue." },
  { title: "Seamless Integration",     desc: "Effortlessly receive test requests and share reports through our centralized, automated platform." },
  { title: "Boost Your Brand",         desc: "Enhance your lab's reputation by being part of a trusted, widely recognised healthcare ecosystem." },
  { title: "Dedicated Support",        desc: "Get a dedicated relationship manager available during business hours for all your partnership needs." },
  { title: "No Upfront Costs",         desc: "A transparent revenue-sharing model with zero initial investment — you earn from day one." },
  { title: "Compliance Assured",       desc: "We handle HIPAA-compliant data security so you can focus on diagnostic excellence without worry." },
];

const benefitIcons = [LineIconUsers, LineIconClipboard, LineIconStarFill, LineIconMedal, LineIconHandshake, LineIconShield];

const benefitGrads = [
  T.grad,
  "linear-gradient(135deg, #05bdec 0%, #0d9488 100%)",
  "linear-gradient(135deg, #16a392 0%, #05bdec 100%)",
  "linear-gradient(135deg, #14b8a6 0%, #16a392 100%)",
  "linear-gradient(135deg, #0d9488 0%, #05bdec 100%)",
  "linear-gradient(135deg, #16a392 0%, #0ea5a4 100%)",
];

function BenefitsSection() {
  return (
    <section style={{ padding: "90px 0", background: T.bgSoft }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <SectionHead
          tag="Why Partner?"
          tagIcon={<LineIconMedal size={14} stroke={T.cyan} />}
          title="Our Partnership"
          highlight="Benefits"
          sub="Discover how joining our certified network can help your lab grow, attract more patients, and streamline daily operations."
        />
        <SplitImageText
          imageSrc={SECTION_IMG.benefits}
          imageAlt="Laboratory partnership and certified diagnostics"
          imageLeft
          frame="circle"
        >
          <p style={{ color: "#4b6175", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Grow with a network built on trust, transparent economics, and clinical quality. Partner labs gain visibility,
            steady referrals, and operational support so you can focus on accurate results and patient care.
          </p>
        </SplitImageText>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {benefits.map((b, i) => {
            const Ico = benefitIcons[i];
            return (
              <Reveal key={i} delay={i * 0.08} direction="up">
                <div
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,.92) 0%, rgba(240,250,253,.85) 100%)",
                    border: "1.5px solid rgba(5,189,236,.15)",
                    borderRadius: 20, padding: "32px 28px",
                    transition: "transform .3s, box-shadow .3s, border-color .3s",
                    cursor: "default", position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "translateY(-7px)";
                    e.currentTarget.style.boxShadow = "0 20px 48px rgba(5,189,236,.14)";
                    e.currentTarget.style.borderColor = T.cyan;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "rgba(5,189,236,.15)";
                  }}
                >
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: benefitGrads[i], borderRadius: "20px 20px 0 0" }} />
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, marginBottom: 20,
                    background: benefitGrads[i], display: "flex", alignItems: "center",
                    justifyContent: "center", color: "#fff",
                    boxShadow: "0 8px 22px rgba(5,189,236,.22)",
                  }}>
                    {Ico === LineIconStarFill ? <Ico size={22} /> : <Ico size={24} stroke="#fff" />}
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, color: T.navy, marginBottom: 10 }}>{b.title}</h3>
                  <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.8 }}>{b.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   4. SERVICES WE SUPPORT
   ════════════════════════════════════════════ */
const services = [
  { Icon: LineIconFlask,       title: "Pathology & Haematology",   desc: "Complete blood counts, ESR, serology, and advanced biochemical profiling." },
  { Icon: LineIconHospital,    title: "Radiology & Imaging",        desc: "X-ray, MRI, CT scan, and ultrasound reports managed through our platform." },
  { Icon: LineIconSearch,      title: "Genetic & Molecular Tests",  desc: "PCR, RTPCR, genetic panels, and advanced genomic diagnostics." },
  { Icon: LineIconHeart,       title: "Cardiac Diagnostics",        desc: "ECG, echo, troponin levels, and complete cardiac risk profiling." },
  { Icon: LineIconClipboard,   title: "Microbiology & Culture",     desc: "Infection workups, antibiograms, and cultures for accurate treatment guidance." },
  { Icon: LineIconStethoscope, title: "Neurology Tests",            desc: "CSF analysis, nerve conduction studies, and neurological marker panels." },
];

function ServicesSection() {
  return (
    <section style={{ padding: "90px 0", background: T.gradServices, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -100, top: "50%", transform: "translateY(-50%)", width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(5,189,236,.1)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: -60, top: "50%", transform: "translateY(-50%)", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(22,163,146,.12)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 2 }}>
        <SectionHead
          tag="Diagnostic Services"
          tagIcon={<LineIconStethoscope size={15} stroke="#fff" />}
          title="Test Categories We"
          highlight="Support"
          sub="Our platform integrates seamlessly with labs offering a broad spectrum of diagnostic services."
          light
        />
        <SplitImageText
          imageSrc={SECTION_IMG.services}
          imageAlt="Hospital diagnostics and imaging services"
          imageLeft={false}
          frame="square"
          dark
          marginBottom={36}
        >
          <p style={{ color: "rgba(255,255,255,.78)", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            From pathology and imaging to molecular and cardiac testing, our integrations cover the full diagnostic spectrum.
            Your lab stays in sync with ordering physicians and patients through one connected workflow.
          </p>
        </SplitImageText>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 22 }}>
          {services.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                style={{
                  background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)",
                  borderRadius: 18, padding: "28px 24px",
                  transition: "transform .3s, background .3s, border-color .3s",
                  position: "relative", overflow: "hidden",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.background = "rgba(255,255,255,.1)";
                  e.currentTarget.style.borderColor = "rgba(5,189,236,.35)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.background = "rgba(255,255,255,.06)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.1)";
                }}
              >
                <div style={{
                  width: 50, height: 50, borderRadius: 14, marginBottom: 18,
                  background: T.grad, display: "flex", alignItems: "center",
                  justifyContent: "center", color: "#fff",
                  boxShadow: "0 8px 20px rgba(5,189,236,.3)",
                }}>
                  <s.Icon size={22} stroke="#fff" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,.58)", lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   5. TRUSTED LABS
   ════════════════════════════════════════════ */
function TrustedSection() {
  const partners = ["Crowned", "MediPath", "LabCore", "DiagnoPlus", "PathCare", "HealthX"];
  return (
    <section style={{ padding: "80px 0", background: T.bgSoft2 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        <SectionHead
          tag="Our Network"
          tagIcon={<LineIconHandshake size={15} stroke={T.cyan} />}
          title="Trusted by"
          highlight="Leading Labs"
          sub="We are proud to partner with Crowned and other top diagnostic providers across Odisha and beyond."
        />
        <SplitImageText
          imageSrc={SECTION_IMG.trusted}
          imageAlt="Trusted healthcare and laboratory network"
          imageLeft
          frame="square"
          marginBottom={28}
        >
          <p style={{ color: "#4b6175", fontSize: 16, lineHeight: 1.8, margin: "0 0 20px" }}>
            Leading names in diagnostics rely on our platform for referrals, reporting, and growth. Together we expand access
            to quality testing across communities.
          </p>
        </SplitImageText>
        <Reveal delay={0.1}>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 16 }}>
            {partners.map((name, i) => (
              <div key={i} style={{
                padding: "14px 32px", borderRadius: 14,
                border: "1.5px solid rgba(5,189,236,.2)",
                background: "linear-gradient(180deg, rgba(255,255,255,.95) 0%, rgba(240,250,253,.9) 100%)",
                color: T.navy, fontWeight: 800, fontSize: 15,
                boxShadow: "0 4px 16px rgba(5,189,236,.07)",
                transition: "all .3s", cursor: "default", display: "inline-flex", alignItems: "center", gap: 8,
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = T.cyan; e.currentTarget.style.color = T.cyan; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(5,189,236,.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(5,189,236,.2)"; e.currentTarget.style.color = T.navy; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(5,189,236,.07)"; }}
              >
                <LineIconFlask size={14} stroke={T.cyan} />
                {name}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 22, color: "#64748b", fontSize: 13 }}>Partnering with Odisha&apos;s most trusted diagnostics network.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   6. PARTNERSHIP STEPS (TIMELINE)
   ════════════════════════════════════════════ */
const steps = [
  {
    num: 1,
    Icon: LineIconPen,
    title: "Submit Application",
    desc: "Fill out our simple online form with your lab's details and certifications. It only takes a few minutes.",
    image: SECTION_IMG.step1,
    imageLeft: true,
    frame: "circle",
  },
  {
    num: 2,
    Icon: LineIconSearch,
    title: "Document & Site Verification",
    desc: "Our team reviews your documents and schedules a physical or virtual site visit for certification.",
    image: SECTION_IMG.step2,
    imageLeft: false,
    frame: "square",
  },
  {
    num: 3,
    Icon: LineIconHandshake,
    title: "Seamless Platform Integration",
    desc: "We guide your team through integrating your systems with our platform for a smooth, automated workflow.",
    image: SECTION_IMG.step3,
    imageLeft: true,
    frame: "square",
  },
  {
    num: 4,
    Icon: LineIconArrowRight,
    title: "Go Live & Start Earning",
    desc: "Once onboarded, begin accepting test bookings and serving new patients across Odisha immediately.",
    image: SECTION_IMG.step4,
    imageLeft: false,
    frame: "circle",
  },
];

function StepsSection() {
  return (
    <section style={{ padding: "90px 0", background: T.bgSoft3 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionHead
          tag="Onboarding Process"
          tagIcon={<LineIconClipboard size={14} stroke={T.cyan} />}
          title="A Simple Path to"
          highlight="Partnership"
          sub="Our streamlined 4-step process is designed to get your lab connected quickly and efficiently."
        />
        {steps.map((step, i) => {
          const StepIco = step.Icon;
          return (
            <SplitImageText
              key={step.num}
              imageSrc={step.image}
              imageAlt={`Step ${step.num}: ${step.title}`}
              imageLeft={step.imageLeft}
              frame={step.frame}
              marginBottom={i === steps.length - 1 ? 0 : 56}
            >
              <div
                style={{
                  background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
                  border: "1.5px solid rgba(5,189,236,.18)",
                  borderRadius: 20,
                  padding: "26px 28px",
                  boxShadow: "0 8px 28px rgba(5,189,236,.08)",
                  transition: "transform .3s, box-shadow .3s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 16px 36px rgba(5,189,236,.14)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(5,189,236,.08)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      background: T.grad,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 6px 16px rgba(5,189,236,.28)",
                      flexShrink: 0,
                    }}
                  >
                    <StepIco size={18} stroke="#fff" />
                  </div>
                  <span style={{ fontSize: 11, color: T.cyan, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>
                    Step {step.num}
                  </span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: T.navy, marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8, margin: 0 }}>{step.desc}</p>
              </div>
            </SplitImageText>
          );
        })}
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   7. TESTIMONIALS CAROUSEL
   ════════════════════════════════════════════ */
const testimonials = [
  { quote: "The partnership with 1 Way Healthcare has been a game-changer for our lab. Our patient base has increased significantly, and the system for test requests is incredibly efficient.", name: "Dr. Alok Mohapatra",  role: "Lab Director, Crest Diagnostics", avatar: "AM" },
  { quote: "The seamless integration with their platform has streamlined our workflow. We now focus more on diagnostic quality, freed from administrative overhead by their dedicated support team.", name: "Ms. Priti Patnaik",   role: "Operations Manager, Next Step Lab",  avatar: "PP" },
  { quote: "Joining their network doubled our monthly tests within the first quarter. The onboarding was smooth and the team was incredibly helpful throughout the entire process.",            name: "Dr. Ramesh Sahu",    role: "Chief Pathologist, DiagnoPlus",        avatar: "RS" },
];

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visible = [testimonials[current], testimonials[(current + 1) % testimonials.length]];

  const starRow = (
    <div style={{ display: "flex", gap: 4, marginBottom: 14 }}>
      {[0, 1, 2, 3, 4].map((k) => <LineIconStarFill key={k} size={15} />)}
    </div>
  );

  return (
    <section style={{ padding: "90px 0", background: T.bgSoft }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionHead
          tag="Success Stories"
          tagIcon={<LineIconHeart size={14} stroke={T.cyan} />}
          title="Hear From Labs in"
          highlight="Our Network"
          sub="Our partners appreciate the growth, flexibility, and support that 1 Way Healthcare provides."
        />

        <SplitImageText
          imageSrc={SECTION_IMG.testimonials}
          imageAlt="Healthcare partners and laboratory network"
          imageLeft={false}
          frame="circle"
          marginBottom={36}
        >
          <p style={{ color: "#4b6175", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Real outcomes from labs that scaled with us: faster turnarounds, happier teams, and measurable growth in test volumes.
            Swipe through partner stories below.
          </p>
        </SplitImageText>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button type="button" aria-label="Previous testimonial" onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
            style={{ width: 46, height: 46, borderRadius: "50%", border: `2px solid ${T.cyan}`, background: "rgba(255,255,255,.9)", color: T.cyan, cursor: "pointer", flexShrink: 0, transition: "all .2s", display: "flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.9)"; e.currentTarget.style.color = T.cyan; }}
          >
            <LineIconArrowLeft size={18} stroke="currentColor" />
          </button>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
            {visible.map((t, i) => (
              <div key={i} style={{
                background: "linear-gradient(165deg, rgba(255,255,255,.97) 0%, rgba(236,251,248,.88) 100%)",
                borderRadius: 20, padding: "32px 30px",
                boxShadow: "0 6px 28px rgba(5,189,236,.1)", border: "1.5px solid rgba(5,189,236,.15)",
                transition: "transform .3s, box-shadow .3s",
                position: "relative",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 44px rgba(5,189,236,.16)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(5,189,236,.1)"; }}
              >
                <div style={{ position: "absolute", top: 16, right: 20 }}>
                  <LineIconQuote size={44} />
                </div>
                {starRow}
                <p style={{ color: "#4b6175", fontSize: 15, lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 15, flexShrink: 0 }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14, color: T.navy }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: T.cyan, fontWeight: 600 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" aria-label="Next testimonial" onClick={() => setCurrent((current + 1) % testimonials.length)}
            style={{ width: 46, height: 46, borderRadius: "50%", border: `2px solid ${T.cyan}`, background: "rgba(255,255,255,.9)", color: T.cyan, cursor: "pointer", flexShrink: 0, transition: "all .2s", display: "flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={e => { e.currentTarget.style.background = T.cyan; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.9)"; e.currentTarget.style.color = T.cyan; }}
          >
            <LineIconArrowRight size={18} stroke="currentColor" />
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
          {testimonials.map((_, i) => (
            <button type="button" key={i} onClick={() => setCurrent(i)} style={{
              width: i === current ? 26 : 8, height: 8, borderRadius: 4,
              background: i === current ? T.cyan : "rgba(5,189,236,.25)",
              border: "none", cursor: "pointer", transition: "all .3s", padding: 0,
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   8. COMPARISON TABLE (new)
   ════════════════════════════════════════════ */
function ComparisonSection() {
  const rows = [
    { feature: "Upfront Setup Cost",         without: "High CAPEX",      with: "Zero Cost" },
    { feature: "Patient Acquisition",         without: "Self-managed",    with: "Platform-driven" },
    { feature: "Report Distribution",         without: "Manual / courier", with: "Instant Digital" },
    { feature: "Billing & Collections",       without: "In-house effort", with: "Automated" },
    { feature: "Quality Compliance Support",  without: "DIY",             with: "Dedicated Manager" },
    { feature: "Revenue Growth (Avg 1 Year)", without: "~10%",            with: "~220%" },
  ];
  return (
    <section style={{ padding: "90px 0", background: T.bgSoft2 }}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "0 24px" }}>
        <SectionHead
          tag="Why Switch?"
          tagIcon={<LineIconTrendUp size={15} stroke={T.cyan} />}
          title="With Us vs."
          highlight="Without Us"
          sub="See the clear difference our partnership platform makes for diagnostic labs across every key metric."
        />
        <SplitImageText
          imageSrc={SECTION_IMG.comparison}
          imageAlt="Partnership value for diagnostic labs"
          imageLeft
          frame="circle"
          marginBottom={28}
        >
          <p style={{ color: "#4b6175", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Side-by-side you can see how our network removes friction: lower upfront burden, faster reporting, and structured
            growth instead of going it alone.
          </p>
        </SplitImageText>
        <Reveal delay={0.1}>
          <div style={{ borderRadius: 20, overflow: "hidden", border: "1.5px solid rgba(5,189,236,.2)", boxShadow: "0 8px 32px rgba(5,189,236,.09)" }}>
            {/* header */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: T.gradDark }}>
              {["Feature", "Without Us", "With 1 Way"].map((h, i) => (
                <div key={i} style={{ padding: "16px 24px", color: i === 2 ? T.cyan : "rgba(255,255,255,.75)", fontWeight: 800, fontSize: 14, letterSpacing: ".04em", textAlign: i > 0 ? "center" : "left" }}>{h}</div>
              ))}
            </div>
            {rows.map((r, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", background: i % 2 === 0 ? "rgba(255,255,255,.95)" : "rgba(240,250,253,.75)", borderBottom: "1px solid rgba(5,189,236,.12)" }}>
                <div style={{ padding: "14px 24px", color: T.navy, fontWeight: 700, fontSize: 14 }}>{r.feature}</div>
                <div style={{ padding: "14px 24px", color: "#b45309", fontWeight: 600, fontSize: 14, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <LineIconX size={16} stroke="#b45309" />
                  {r.without}
                </div>
                <div style={{ padding: "14px 24px", color: T.teal, fontWeight: 700, fontSize: 14, textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <LineIconCheck size={16} stroke={T.teal} />
                  {r.with}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   9. FAQ SECTION
   ════════════════════════════════════════════ */
const faqs = [
  { q: "WHAT IS THE REVENUE MODEL?",                            a: "We work on a transparent revenue-sharing model — no upfront fees or hidden charges. You earn per test processed through our platform, and we take a small service commission." },
  { q: "HOW IS PATIENT DATA PRIVACY HANDLED?",                  a: "We follow strict HIPAA-compliant data security protocols. All patient data is encrypted, stored securely, and never shared with unauthorized parties." },
  { q: "WHAT ARE THE TECHNICAL REQUIREMENTS FOR INTEGRATION?",  a: "A computer with internet access and a modern browser is all you need. Our team handles the entire integration setup and provides full training to your staff." },
  { q: "WHAT KIND OF SUPPORT WILL I RECEIVE?",                  a: "Each partner lab is assigned a dedicated relationship manager available during business hours. We also provide 24/7 technical support for all platform-related issues." },
  { q: "HOW LONG DOES ONBOARDING TAKE?",                        a: "Most labs go live within 7 business days of submitting their verified documents. Complex integrations may take up to 14 days, and we stay with you every step." },
  { q: "CAN LABS OUTSIDE ODISHA APPLY?",                        a: "Yes! While our primary focus is Odisha, we also accept labs from West Bengal, Jharkhand, and Chhattisgarh. Expansion plans to more states are underway." },
];

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: "90px 0", background: T.bgSoft3 }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <SectionHead
          tag="FAQ"
          tagIcon={<LineIconClipboard size={14} stroke={T.cyan} />}
          title="Your Questions,"
          highlight="Answered"
          sub="Common questions from labs exploring our diagnostic partnership programme."
        />
        <SplitImageText
          imageSrc={SECTION_IMG.faq}
          imageAlt="Clinical partnership support and answers"
          imageLeft={false}
          frame="square"
          marginBottom={28}
        >
          <p style={{ color: "#4b6175", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Still deciding? These answers cover revenue share, data protection, integration, and timelines so you can move
            forward with clarity.
          </p>
        </SplitImageText>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div style={{ borderRadius: 16, overflow: "hidden", border: `1.5px solid ${open === i ? T.cyan : "rgba(5,189,236,.15)"}`, transition: "border-color .3s" }}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: "100%", textAlign: "left", padding: "18px 24px",
                    background: open === i ? T.grad : "linear-gradient(90deg, rgba(255,255,255,.98) 0%, rgba(240,250,253,.9) 100%)",
                    border: "none", cursor: "pointer",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    color: open === i ? "#fff" : T.navy, fontWeight: 700, fontSize: 14, letterSpacing: .4,
                    transition: "all .3s",
                  }}
                >
                  {f.q}
                  <span style={{ display: "inline-flex", transition: "transform .3s", transform: open === i ? "rotate(45deg)" : "none" }}>
                    {open === i ? <LineIconX size={20} stroke="#fff" /> : <LineIconPlus size={20} stroke={T.cyan} />}
                  </span>
                </button>
                <div style={{ maxHeight: open === i ? 220 : 0, overflow: "hidden", transition: "max-height .4s ease" }}>
                  <p style={{ padding: "16px 24px 22px", color: "#64748b", fontSize: 14, lineHeight: 1.8, margin: 0 }}>{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   10. CTA / FORM SECTION
   ════════════════════════════════════════════ */
function CTASection() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", city: "", labName: "", state: "Odisha" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  const inputStyle = {
    width: "100%", padding: "12px 16px",
    border: "1.5px solid #e2eef5", borderRadius: 12, fontSize: 14,
    color: T.navy, outline: "none", boxSizing: "border-box",
    transition: "border-color .2s", background: "#fff",
  };

  return (
    <section id="apply" style={{ padding: "90px 0", background: T.bgSoft }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
        <SplitImageText
          imageSrc={SECTION_IMG.cta}
          imageAlt="Diagnostic lab partnership application"
          imageLeft
          frame="circle"
          marginBottom={48}
        >
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(5,189,236,.1)", border: "1px solid rgba(5,189,236,.22)",
              borderRadius: 999, padding: "5px 16px", color: T.cyan,
              fontSize: 12, fontWeight: 800, letterSpacing: ".09em", textTransform: "uppercase", marginBottom: 18,
            }}>
              <LineIconHandshake size={14} stroke={T.cyan} /> Apply Now
            </div>
            <h2 style={{ fontSize: "clamp(1.6rem,3.5vw,2.3rem)", fontWeight: 900, color: T.navy, lineHeight: 1.2, marginBottom: 16 }}>
              Ready to <span style={{ color: T.cyan }}>Elevate Your Lab&apos;s Growth?</span>
            </h2>
            <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.8, margin: 0 }}>
              Join us today and unlock a new channel for growth and a broader patient base. A dedicated relationship manager is ready to assist you.
            </p>
          </div>
        </SplitImageText>

        <div style={{ display: "flex", gap: 48, flexWrap: "wrap", alignItems: "flex-start" }}>
        <Reveal direction="left" style={{ flex: "1 1 380px" }}>
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
              {[
                "500+ certified partner labs across Odisha",
                "Dedicated relationship manager assigned",
                "Revenue-sharing — zero upfront costs",
                "Go live in as little as 7 business days",
                "HIPAA-compliant data security guaranteed",
                "Free training and onboarding support",
              ].map((pt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <LineIconCheck size={13} stroke="#fff" />
                  </div>
                  <span style={{ fontSize: 14, color: "#4b6175", fontWeight: 600 }}>{pt}</span>
                </div>
              ))}
            </div>

            {/* contact strip */}
            <div style={{ background: T.gradDark, borderRadius: 16, padding: "22px 24px" }}>
              <div style={{ color: "rgba(255,255,255,.6)", fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 12 }}>
                Prefer to Talk Directly?
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { Ico: LineIconPhone, val: "+91 9090050151" },
                  { Ico: LineIconMail, val: "Info@waytohealthcare.com" },
                  { Ico: LineIconMapPin, val: "Khandagiri, Bhubaneswar - 30" },
                ].map((c, i) => {
                  const Ci = c.Ico;
                  return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(5,189,236,.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Ci size={15} stroke={T.cyan} />
                    </div>
                    <span style={{ color: "rgba(255,255,255,.8)", fontSize: 14, fontWeight: 600 }}>{c.val}</span>
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.12} style={{ flex: "1 1 380px" }}>
          <div style={{
            background: "linear-gradient(160deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
            borderRadius: 24, padding: "42px 38px", boxShadow: "0 20px 60px rgba(5,189,236,.13)", border: "1.5px solid rgba(5,189,236,.18)",
          }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: T.grad, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", color: "#fff" }}>
                  <LineIconCheck size={28} stroke="#fff" />
                </div>
                <h3 style={{ color: T.navy, fontWeight: 900, fontSize: 22, marginBottom: 10 }}>Application Submitted!</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.75 }}>Our team will reach out within 24 hours to schedule your verification call. Welcome to the 1 Way Healthcare family!</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontWeight: 900, fontSize: 20, color: T.navy, marginBottom: 6 }}>Partner Application Form</h3>
                <p style={{ fontSize: 13, color: "#64748b", marginBottom: 26, lineHeight: 1.6 }}>Fill out the form below. Our team will get in touch within 24 hours.</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { label: "Full Name",      key: "name",    placeholder: "Your full name",        type: "text" },
                    { label: "Lab Name",       key: "labName", placeholder: "Diagnostic lab name",   type: "text" },
                    { label: "Email Address",  key: "email",   placeholder: "your@email.com",        type: "email" },
                    { label: "Phone Number",   key: "phone",   placeholder: "+91 XXXXX XXXXX",       type: "tel" },
                    { label: "City",           key: "city",    placeholder: "Your city",             type: "text" },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 800, color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: .6 }}>{field.label}</label>
                      <input
                        type={field.type} placeholder={field.placeholder}
                        value={formData[field.key]}
                        onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                        style={inputStyle}
                        onFocus={e => e.currentTarget.style.borderColor = T.cyan}
                        onBlur={e => e.currentTarget.style.borderColor = "#e2eef5"}
                      />
                    </div>
                  ))}
                  <div>
                    <label style={{ display: "block", fontSize: 11, fontWeight: 800, color: "#94a3b8", marginBottom: 6, textTransform: "uppercase", letterSpacing: .6 }}>State</label>
                    <select
                      value={formData.state}
                      onChange={e => setFormData({ ...formData, state: e.target.value })}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      <option>Odisha</option>
                      <option>West Bengal</option>
                      <option>Jharkhand</option>
                      <option>Chhattisgarh</option>
                    </select>
                  </div>
                  <button
                    onClick={handleSubmit}
                    style={{
                      marginTop: 8, padding: "15px 0", borderRadius: 50,
                      background: T.grad, color: "#fff", fontWeight: 800,
                      fontSize: 15, border: "none", cursor: "pointer",
                      boxShadow: "0 10px 28px rgba(5,189,236,.35)",
                      transition: "all .25s", display: "inline-flex",
                      alignItems: "center", justifyContent: "center", gap: 10, width: "100%",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 36px rgba(5,189,236,.45)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(5,189,236,.35)"; }}
                  >
                    Submit Application
                    <LineIconArrowRight size={16} stroke="#fff" />
                  </button>
                  <p style={{ textAlign: "center", fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <LineIconLock size={13} stroke="#94a3b8" />Your information is securely protected.
                  </p>
                </div>
              </>
            )}
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════
   MAIN EXPORT
   ════════════════════════════════════════════ */
export const Diagnostic = () => (
  <>
    <CustomCursor />
    <style>{subpagesHomeAlignCss}</style>
    <style dangerouslySetInnerHTML={{ __html: diagnosticBannerHeroCss }} />
    <style dangerouslySetInnerHTML={{ __html: globalCss }} />
    <div className="page-wrapper">
      <SiteHeader />
      <div className="dg-page lt-home-type" style={{ fontFamily: '"Manrope", sans-serif', color: "#6d7e8e" }}>
        <HeroSection />
        <StatsBar />
        <BenefitsSection />
        <ServicesSection />
        <TrustedSection />
        <StepsSection />
        <TestimonialsSection />
        <ComparisonSection />
        <FAQSection />
        <CTASection />
        <NewsletterSection
          title="Ready to Begin Your Journey to Wellness?"
          text="Whether you are a patient, partner, or future team member, we are here to support your next step."
        />
      </div>
      <SiteFooter />
    </div>
  </>
);
