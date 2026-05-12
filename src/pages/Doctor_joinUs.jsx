// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// import { LineIconArrowRight } from "../components/PageLineIcons";

// /* Same hero shell + blobs + CTA as Hospital.jsx (.hp-hero); image frame size comes from subpagesHomeAlign (.hp-hero-img-wrap = min(610px,90vw)). */
// const doctorHpHeroCss = `
//   .hp-hero .hp-container {
//     max-width: 1140px;
//     margin: 0 auto;
//     padding: 0 20px;
//     display: flex;
//     align-items: center;
//     gap: 48px;
//   }
//   .hp-hero-text { flex: 1 1 50%; }
//   .hp-blob {
//     position: absolute;
//     border-radius: 50%;
//     background: rgba(0,180,216,0.12);
//     animation: hp-pulse 3s ease-in-out infinite;
//     pointer-events: none;
//   }
//   .hp-blob-1 { width: 90px; height: 90px; top: -20px; left: -30px; animation-delay: 0s; }
//   .hp-blob-2 { width: 55px; height: 55px; bottom: 20px; right: -15px; animation-delay: 1s; }
//   .hp-blob-3 { width: 35px; height: 35px; bottom: -10px; left: 40px; animation-delay: 2s; }
//   @keyframes hp-float {
//     0%, 100% { transform: translateY(0); }
//     50%       { transform: translateY(-12px); }
//   }
//   @keyframes hp-pulse {
//     0%, 100% { transform: scale(1); opacity: 0.7; }
//     50%       { transform: scale(1.15); opacity: 1; }
//   }
//   .hp-cta-btn {
//     display: inline-flex;
//     align-items: center;
//     margin-top: 8px;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     color: #fff;
//     padding: 13px 32px;
//     border-radius: 30px;
//     font-family: 'Nunito', sans-serif;
//     font-size: 14px;
//     font-weight: 700;
//     text-decoration: none;
//     border: none;
//     cursor: pointer;
//     box-shadow: 0 6px 20px rgba(0,119,182,0.25);
//     transition: transform 0.2s, box-shadow 0.2s;
//   }
//   .hp-cta-btn:hover {
//     transform: translateY(-2px);
//     box-shadow: 0 10px 28px rgba(0,119,182,0.35);
//   }
//   @media (max-width: 900px) {
//     .hp-hero .hp-container { flex-direction: column; }
//   }
// `;

// /* ─── Intersection Observer Hook (same as Diagnostic.jsx) ─── */
// function useInView(threshold = 0.15) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           obs.disconnect();
//         }
//       },
//       { threshold }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// /* ─── Animated Section Wrapper (same as Diagnostic.jsx) ─── */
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

// /* ─── Hero: same layout + image frame as Hospital.jsx (hp-hero, hp-container, hp-hero-img-wrap) ─── */
// function HeroSection() {
//   return (
//     <section className="hp-hero">
//       <div className="hp-container">
//         <div className="hp-hero-text">
//           <p style={{ color: "var(--mediplace-black)", fontWeight: 700, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
//             Physician Partnership
//           </p>
//           <h1 style={{ marginBottom: 20 }}>
//             Partner with Us to<br />
//             <span>Shape the Future of</span>
//             <br />
//             Healthcare in Odisha
//           </h1>
//           <p style={{ marginBottom: 24, maxWidth: 480 }}>
//             Join a thriving network of medical professionals, expand your practice, and connect with patients seeking your expertise—with flexible consultations and transparent support.
//           </p>
//           <a href="#apply" className="hp-cta-btn">
//             <i className="fas fa-stethoscope" style={{ marginRight: 8 }} aria-hidden />
//             Start Your Application
//           </a>
//         </div>
//         <div className="hp-hero-img-wrap" style={{ position: "relative" }}>
//           <div className="hp-blob hp-blob-1" />
//           <div className="hp-blob hp-blob-2" />
//           <div className="hp-blob hp-blob-3" />
//           <img
//             src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&q=80"
//             alt="Partner physician"
//             onError={e => {
//               e.target.src = "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&q=80";
//             }}
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// const benefits = [
//   { icon: "fas fa-globe", title: "Expand Your Reach", desc: "Connect with a growing patient community across Odisha and fill your appointment slots more easily." },
//   { icon: "fas fa-video", title: "Flexible Consultation Modes", desc: "Offer in-clinic and secure online video consultations on a schedule that works for you." },
//   { icon: "fas fa-clipboard-list", title: "Streamlined Practice Tools", desc: "Manage appointments with intuitive digital tools and reduce administrative overhead." },
//   { icon: "fas fa-handshake", title: "Grow Your Professional Network", desc: "Collaborate with specialists and GPs in a trusted ecosystem and strengthen your referral base." },
//   { icon: "fas fa-hand-holding-heart", title: "No Upfront Costs", desc: "Joining is free. We operate on a transparent revenue-sharing model aligned with your success." },
// ];

// function BenefitsSection() {
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 56 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>
//               Empowering Doctors, Enhancing Care
//             </h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Discover the advantages of joining Odisha&apos;s most dynamic healthcare network.</p>
//           </div>
//         </Reveal>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
//           {benefits.map((b, i) => (
//             <Reveal key={i} delay={i * 0.1} direction="up">
//               <div
//                 style={{
//                   background: "#f4f8fb",
//                   border: "1.5px solid #e8eef3",
//                   borderRadius: 20,
//                   padding: "32px 24px",
//                   transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
//                   cursor: "default",
//                 }}
//                 onMouseEnter={e => {
//                   e.currentTarget.style.transform = "translateY(-6px)";
//                   e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,181,200,0.15)";
//                   e.currentTarget.style.borderColor = "#00b5c8";
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.transform = "none";
//                   e.currentTarget.style.boxShadow = "none";
//                   e.currentTarget.style.borderColor = "#e8eef3";
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 52,
//                     height: 52,
//                     borderRadius: 14,
//                     background: "linear-gradient(135deg, rgba(0,181,200,0.14), rgba(22,163,146,0.12))",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     marginBottom: 14,
//                   }}
//                 >
//                   <i className={b.icon} style={{ fontSize: 22, color: "#00b5c8" }} aria-hidden />
//                 </div>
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

// function TrustedSection() {
//   return (
//     <section style={{ padding: "70px 0", background: "linear-gradient(180deg, #f4f8fb 0%, #fff 100%)" }}>
//       <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
//         <Reveal>
//           <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>Trusted by Leading Practices</h2>
//           <p style={{ color: "#666", fontSize: 15, marginBottom: 40 }}>
//             We partner with respected clinics and hospitals as we grow our physician network across Odisha.
//           </p>
//         </Reveal>
//         <Reveal delay={0.15}>
//           <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
//             {["CareFirst Clinic", "Metro Health", "Summit Medical", "Odisha Physicians"].map((name, i) => (
//               <div
//                 key={i}
//                 style={{
//                   padding: "14px 32px",
//                   borderRadius: 12,
//                   border: "1.5px solid #e8eef3",
//                   background: "#fff",
//                   color: "#1a3c6e",
//                   fontWeight: 700,
//                   fontSize: 15,
//                   boxShadow: "0 4px 16px rgba(0,181,200,0.08)",
//                   transition: "all 0.3s",
//                 }}
//                 onMouseEnter={e => {
//                   e.currentTarget.style.borderColor = "#00b5c8";
//                   e.currentTarget.style.color = "#00b5c8";
//                   e.currentTarget.style.transform = "scale(1.04)";
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.borderColor = "#e8eef3";
//                   e.currentTarget.style.color = "#1a3c6e";
//                   e.currentTarget.style.transform = "none";
//                 }}
//               >
//                 {name}
//               </div>
//             ))}
//           </div>
//           <p style={{ marginTop: 20, color: "#888", fontSize: 13 }}>Building Odisha&apos;s most trusted doctor network.</p>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// const steps = [
//   { num: 1, title: "Submit Application", desc: "Fill out our simple online form with your professional details and qualifications. It only takes a few minutes.", side: "left" },
//   { num: 2, title: "Document Verification", desc: "Our team will review your credentials and contact you within 48 hours to verify your documents efficiently.", side: "right" },
//   { num: 3, title: "Quick Onboarding", desc: "A dedicated onboarding coordinator will guide you through our platform setup in a single session.", side: "left" },
//   { num: 4, title: "Go Live & Start Consulting", desc: "Once your profile is live, set your schedule and begin accepting appointments from patients across Odisha.", side: "right" },
// ];

// function StepsSection() {
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 64 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>A Simple Path to Partnership</h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Our onboarding process is straightforward and designed to get you started with minimal hassle.</p>
//           </div>
//         </Reveal>

//         <div style={{ position: "relative" }}>
//           <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 3, background: "linear-gradient(180deg, #00b5c8, #b8eef5)", transform: "translateX(-50%)", borderRadius: 4 }} />

//           {steps.map((step, i) => (
//             <Reveal key={i} delay={i * 0.15} direction={step.side === "left" ? "left" : "right"}>
//               <div style={{ display: "flex", justifyContent: step.side === "left" ? "flex-start" : "flex-end", marginBottom: 48, position: "relative" }}>
//                 <div
//                   style={{
//                     position: "absolute",
//                     left: "50%",
//                     top: 24,
//                     transform: "translate(-50%, -50%)",
//                     width: 20,
//                     height: 20,
//                     borderRadius: "50%",
//                     background: "#00b5c8",
//                     border: "3px solid #fff",
//                     boxShadow: "0 0 0 4px rgba(0,181,200,0.2)",
//                     zIndex: 1,
//                   }}
//                 />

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

// const testimonials = [
//   {
//     quote: "The onboarding was seamless, and the support from the relationship manager is excellent. It has been a true partnership focused on mutual growth and better patient outcomes.",
//     name: "Dr. Priya Naik",
//     role: "Dermatologist, Bhubaneswar",
//   },
//   {
//     quote: "Joining this network was the best decision for my practice. My patient consultations have doubled and the platform's digital tools have made managing appointments incredibly straightforward.",
//     name: "Dr. Anita Sharma",
//     role: "General Physician, Bhubaneswar",
//   },
//   {
//     quote: "The flexible consultation modes allowed me to balance my clinic hours with online sessions. My reach has expanded far beyond what I imagined possible in just three months.",
//     name: "Dr. Rajan Mehta",
//     role: "Cardiologist, Cuttack",
//   },
//   {
//     quote: "Excellent platform with zero upfront cost. The revenue-sharing model is transparent and fair. Highly recommend this to any doctor looking to grow their practice in Odisha.",
//     name: "Dr. Suman Patel",
//     role: "Orthopedic Surgeon, Berhampur",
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
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>Hear From Doctors in Our Network</h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Our partners appreciate the growth, flexibility, and support that 1 Way Healthcare provides.</p>
//           </div>
//         </Reveal>

//         <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 16 }}>
//           <button
//             type="button"
//             onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
//             style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", fontSize: 18, cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }}
//             onMouseEnter={e => {
//               e.currentTarget.style.background = "#00b5c8";
//               e.currentTarget.style.color = "#fff";
//             }}
//             onMouseLeave={e => {
//               e.currentTarget.style.background = "#fff";
//               e.currentTarget.style.color = "#00b5c8";
//             }}
//           >
//             ‹
//           </button>

//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
//             {visible.map((t, i) => (
//               <div key={`${current}-${i}`} style={{ background: "#fff", borderRadius: 20, padding: "32px 28px", boxShadow: "0 4px 24px rgba(0,181,200,0.1)", border: "1.5px solid #e8eef3" }}>
//                 <div style={{ color: "#00b5c8", fontSize: 32, lineHeight: 1, marginBottom: 16, fontFamily: "Georgia, serif" }}>&quot;</div>
//                 <p style={{ color: "#666", fontSize: 15, lineHeight: 1.8, marginBottom: 24, fontStyle: "italic" }}>{t.quote}</p>
//                 <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                   <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #00b5c8, #00c8dc)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>{t.name.replace("Dr. ", "").charAt(0)}</div>
//                   <div>
//                     <div style={{ fontWeight: 700, fontSize: 14, color: "#1a3c6e" }}>{t.name}</div>
//                     <div style={{ fontSize: 12, color: "#666" }}>{t.role}</div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button
//             type="button"
//             onClick={() => setCurrent((current + 1) % testimonials.length)}
//             style={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", fontSize: 18, cursor: "pointer", flexShrink: 0, transition: "all 0.2s" }}
//             onMouseEnter={e => {
//               e.currentTarget.style.background = "#00b5c8";
//               e.currentTarget.style.color = "#fff";
//             }}
//             onMouseLeave={e => {
//               e.currentTarget.style.background = "#fff";
//               e.currentTarget.style.color = "#00b5c8";
//             }}
//           >
//             ›
//           </button>
//         </div>

//         <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
//           {testimonials.map((_, i) => (
//             <button
//               key={i}
//               type="button"
//               onClick={() => setCurrent(i)}
//               style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? "#00b5c8" : "#c5e8ec", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// const faqs = [
//   { q: "WHAT IS THE REVENUE MODEL?", a: "We operate on a transparent revenue-sharing model. There are no upfront costs or monthly fees. You earn per consultation, and we earn only when you do. Full details are shared during onboarding." },
//   { q: "HOW IS PATIENT DATA PRIVACY HANDLED?", a: "Patient data is encrypted end-to-end and stored on secure, compliant servers. We adhere strictly to applicable healthcare data privacy regulations to protect both doctors and patients." },
//   { q: "CAN I MANAGE MY OWN SCHEDULE AND AVAILABILITY?", a: "Absolutely. You have full control over your availability calendar. You can set clinic hours, block personal time, and toggle online consultations on or off at any time." },
//   { q: "WHAT KIND OF SUPPORT WILL I RECEIVE?", a: "You get a dedicated relationship manager, 24/7 technical support, and regular training sessions to help you get the most out of the platform." },
// ];

// function FAQSection() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section style={{ padding: "90px 0", background: "#fff" }}>
//       <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 24px" }}>
//         <Reveal>
//           <div style={{ textAlign: "center", marginBottom: 48 }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", marginBottom: 12 }}>Your Questions, Answered</h2>
//             <p style={{ color: "#666", fontSize: 16 }}>Here are some common questions from doctors considering our partnership.</p>
//           </div>
//         </Reveal>
//         <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//           {faqs.map((f, i) => (
//             <Reveal key={i} delay={i * 0.08}>
//               <div style={{ borderRadius: 14, overflow: "hidden", border: "1.5px solid #e8eef3", transition: "border-color 0.3s", borderColor: open === i ? "#00b5c8" : "#e8eef3" }}>
//                 <button
//                   type="button"
//                   onClick={() => setOpen(open === i ? null : i)}
//                   style={{
//                     width: "100%",
//                     textAlign: "left",
//                     padding: "18px 24px",
//                     background: open === i ? "linear-gradient(135deg, #00b5c8, #0097aa)" : "#f4f8fb",
//                     border: "none",
//                     cursor: "pointer",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     color: open === i ? "#fff" : "#1a3c6e",
//                     fontWeight: 700,
//                     fontSize: 14,
//                     letterSpacing: 0.5,
//                     transition: "all 0.3s",
//                   }}
//                 >
//                   {f.q}
//                   <span style={{ fontSize: 20, fontWeight: 400, transform: open === i ? "rotate(45deg)" : "none", transition: "transform 0.3s", color: open === i ? "#fff" : "#00b5c8" }}>+</span>
//                 </button>
//                 <div style={{ maxHeight: open === i ? 220 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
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

// function CTASection() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     specialty: "",
//     city: "",
//     state: "Odisha",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = e => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <section id="apply" style={{ padding: "90px 0", background: "linear-gradient(135deg, #f0fbfd 0%, #e8f7fa 100%)" }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", display: "flex", gap: 60, flexWrap: "wrap", alignItems: "center" }}>
//         <Reveal direction="left">
//           <div style={{ flex: "1 1 380px" }}>
//             <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#1a3c6e", lineHeight: 1.25, marginBottom: 16 }}>
//               Ready to <span style={{ color: "#00b5c8" }}>Transform Your Practice?</span>
//             </h2>
//             <p style={{ color: "#666", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
//               Join us today and be part of Odisha&apos;s healthcare evolution. A dedicated relationship manager is ready to assist you with onboarding.
//             </p>
//             <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
//               {[
//                 { icon: "fas fa-hospital", text: "500+ partner providers across Odisha" },
//                 { icon: "fas fa-user-tie", text: "Dedicated relationship manager" },
//                 { icon: "fas fa-balance-scale", text: "Revenue-sharing, no upfront costs" },
//                 { icon: "fas fa-rocket", text: "Go live in as little as 7 days" },
//               ].map((pt, i) => (
//                 <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                   <div style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(135deg, #00b5c8, #00c8dc)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(0,181,200,0.35)" }}>
//                     <i className={pt.icon} style={{ color: "#fff", fontSize: 15 }} aria-hidden />
//                   </div>
//                   <span style={{ fontSize: 14, color: "#666" }}>{pt.text}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Reveal>

//         <Reveal direction="right" delay={0.15}>
//           <div style={{ flex: "1 1 380px", background: "#fff", borderRadius: 24, padding: "40px 36px", boxShadow: "0 16px 48px rgba(0,181,200,0.12)", border: "1.5px solid #e8eef3" }}>
//             {submitted ? (
//               <div style={{ textAlign: "center", padding: "20px 0" }}>
//                 <h3 style={{ color: "#00b5c8", fontWeight: 800, fontSize: 20, marginBottom: 10 }}>Application Submitted!</h3>
//                 <p style={{ color: "#666", fontSize: 14 }}>Our team will reach out within 24 hours to schedule your onboarding call.</p>
//               </div>
//             ) : (
//               <>
//                 <h3 style={{ fontWeight: 800, fontSize: 18, color: "#1a3c6e", marginBottom: 6 }}>Fill The Form</h3>
//                 <p style={{ fontSize: 13, color: "#666", marginBottom: 24 }}>Fill in your details below and our team will be in touch within 24 hours.</p>
//                 <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//                   {[
//                     { label: "Name", key: "name", placeholder: "Your full name", type: "text" },
//                     { label: "Email Address", key: "email", placeholder: "your@email.com", type: "email" },
//                     { label: "Phone Number", key: "phone", placeholder: "+91 XXXXX XXXXX", type: "tel" },
//                   ].map(field => (
//                     <div key={field.key}>
//                       <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{field.label}</label>
//                       <input
//                         type={field.type}
//                         placeholder={field.placeholder}
//                         value={formData[field.key]}
//                         onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
//                         style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e8eef3", borderRadius: 10, fontSize: 14, color: "#1a3c6e", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}
//                         onFocus={e => {
//                           e.currentTarget.style.borderColor = "#00b5c8";
//                         }}
//                         onBlur={e => {
//                           e.currentTarget.style.borderColor = "#e8eef3";
//                         }}
//                       />
//                     </div>
//                   ))}
//                   <div>
//                     <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Specialty</label>
//                     <select
//                       value={formData.specialty}
//                       onChange={e => setFormData({ ...formData, specialty: e.target.value })}
//                       style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e8eef3", borderRadius: 10, fontSize: 14, color: "#1a3c6e", outline: "none", background: "#fff", cursor: "pointer" }}
//                     >
//                       <option value="">Select specialty</option>
//                       <option>General Physician</option>
//                       <option>Cardiologist</option>
//                       <option>Dermatologist</option>
//                       <option>Orthopedic</option>
//                       <option>Neurologist</option>
//                       <option>Other</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>City</label>
//                     <input
//                       type="text"
//                       placeholder="Your city"
//                       value={formData.city}
//                       onChange={e => setFormData({ ...formData, city: e.target.value })}
//                       style={{ width: "100%", padding: "12px 16px", border: "1.5px solid #e8eef3", borderRadius: 10, fontSize: 14, color: "#1a3c6e", outline: "none", boxSizing: "border-box" }}
//                       onFocus={e => {
//                         e.currentTarget.style.borderColor = "#00b5c8";
//                       }}
//                       onBlur={e => {
//                         e.currentTarget.style.borderColor = "#e8eef3";
//                       }}
//                     />
//                   </div>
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
//                       <option>Other</option>
//                     </select>
//                   </div>
//                   <button
//                     type="submit"
//                     style={{
//                       marginTop: 8,
//                       padding: "15px 0",
//                       borderRadius: 50,
//                       background: "linear-gradient(135deg, #00b5c8, #00c8dc)",
//                       color: "#fff",
//                       fontWeight: 700,
//                       fontSize: 15,
//                       border: "none",
//                       cursor: "pointer",
//                       boxShadow: "0 8px 24px rgba(0,181,200,0.35)",
//                       transition: "all 0.2s",
//                       display: "inline-flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       gap: 8,
//                       width: "100%",
//                     }}
//                     onMouseEnter={e => {
//                       e.currentTarget.style.transform = "translateY(-2px)";
//                       e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,181,200,0.45)";
//                     }}
//                     onMouseLeave={e => {
//                       e.currentTarget.style.transform = "none";
//                       e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,181,200,0.35)";
//                     }}
//                   >
//                     Submit Application
//                     <LineIconArrowRight size={16} stroke="#fff" />
//                   </button>
//                 </form>
//               </>
//             )}
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// export const Doctor_joinUs = () => {
//   return (
//     <>
//       <CustomCursor />
//       <style>{doctorHpHeroCss}</style>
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
  LineIconArrowRight,
  LineIconArrowLeft,
  LineIconStethoscope,
  LineIconUsers,
  LineIconClipboard,
  LineIconHandshake,
  LineIconHeart,
  LineIconTrendUp,
  LineIconHospital,
  LineIconBabyBottle,
  LineIconSearch,
  LineIconMoon,
  LineIconMedal,
  LineIconFlask,
  LineIconPen,
  LineIconShield,
  LineIconLock,
  LineIconPhone,
  LineIconCalendar,
  LineIconMail,
  LineIconStarFill,
  LineIconQuote,
  LineIconPlus,
  LineIconX,
  LineIconCheck,
  LineIconTrophy,
} from "../components/PageLineIcons";

/* Section imagery (Unsplash) — matches Diagnostic split-band pattern */
/* Slugs must match Unsplash exactly (same sources as Diagnostic.jsx where possible) */
const SECTION_IMG = {
  benefits: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=80&auto=format&fit=crop",
  specialties: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=900&q=80&auto=format&fit=crop",
  trusted: "https://images.unsplash.com/photo-1538108149393-fbbd73099215?w=900&q=80&auto=format&fit=crop",
  features: "https://images.unsplash.com/photo-1579165466949-5f78ee8d96f9?w=900&q=80&auto=format&fit=crop",
  testimonials: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&q=80&auto=format&fit=crop",
  faq: "https://images.unsplash.com/photo-1584820927498-cfe52129dd1e?w=900&q=80&auto=format&fit=crop",
  cta: "https://images.unsplash.com/photo-1516549655169-df83a0774518?w=900&q=80&auto=format&fit=crop",
  step1: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&q=80&auto=format&fit=crop",
  step2: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80&auto=format&fit=crop",
  step3: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&q=80&auto=format&fit=crop",
  step4: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&q=80&auto=format&fit=crop",
};

const SECTION_IMG_FALLBACK =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&q=80&auto=format&fit=crop";

/* Diagnostic-aligned split frames + tracks (sizes match Diagnostic.jsx dg-frame-*) */
const splitImageCss = `
  @keyframes fadeSlideUp { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:none} }
  .dg-split-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: clamp(28px, 4vw, 52px);
    margin-bottom: clamp(36px, 5vw, 52px);
  }
  .dg-split-track { will-change: transform, opacity; }
  @media (prefers-reduced-motion: reduce) {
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
`;

/* ─── Global Enhanced CSS ─── */
const doctorHpHeroCss = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');

  :root {
    --teal-1: #00b5c8;
    --teal-2: #00c8dc;
    --teal-3: #00dfe0;
    --navy-1: #0a2a5e;
    --navy-2: #1a3c6e;
    --navy-3: #1e4d8c;
    --grad-hero: linear-gradient(135deg, #0a2a5e 0%, #005f8f 50%, #00b5c8 100%);
    --grad-accent: linear-gradient(135deg, #00b5c8 0%, #00dfe0 60%, #16d9a5 100%);
    --grad-card: linear-gradient(145deg, #f0fbfd 0%, #e4f7fb 100%);
    --grad-cta: linear-gradient(135deg, #0a2a5e 0%, #00b5c8 100%);
    --grad-warm: linear-gradient(135deg, #ff6b6b 0%, #ffa94d 100%);
    --shadow-teal: 0 8px 32px rgba(0,181,200,0.25);
    --shadow-navy: 0 8px 32px rgba(10,42,94,0.18);
  }

  /* ── Hero ── */
  .hp-hero {
    background: var(--grad-hero);
    position: relative;
    overflow: hidden;
    padding: 100px 0 80px;
  }
  .hp-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 60% at 70% 50%, rgba(0,223,224,0.15) 0%, transparent 70%),
                radial-gradient(ellipse 40% 50% at 20% 80%, rgba(0,181,200,0.12) 0%, transparent 60%);
    pointer-events: none;
  }
  .hp-hero .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 28px;
    display: flex;
    align-items: center;
    gap: 56px;
    position: relative;
    z-index: 1;
  }
  .hp-hero-text { flex: 1 1 50%; }
  .hp-hero-text h1 {
    color: #fff;
    font-size: clamp(30px, 4vw, 52px);
    font-weight: 900;
    line-height: 1.15;
    margin-bottom: 20px;
    font-family: 'Playfair Display', serif;
  }
  .hp-hero-text h1 span {
    background: var(--grad-accent);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hp-hero-text p { color: rgba(255,255,255,0.82); font-size: 16px; line-height: 1.8; }

  /* hero image frame */
  .hp-hero-img-wrap {
    flex: 0 0 min(520px, 45vw);
    width: min(520px, 45vw);
    border-radius: 28px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 24px 60px rgba(0,0,0,0.35);
    border: 2px solid rgba(255,255,255,0.15);
  }
  .hp-hero-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* floating blobs */
  .hp-blob {
    position: absolute;
    border-radius: 50%;
    background: rgba(0,223,224,0.18);
    animation: hp-pulse 3s ease-in-out infinite;
    pointer-events: none;
  }
  .hp-blob-1 { width: 90px; height: 90px; top: -20px; left: -30px; animation-delay: 0s; }
  .hp-blob-2 { width: 55px; height: 55px; bottom: 20px; right: -15px; animation-delay: 1s; }
  .hp-blob-3 { width: 35px; height: 35px; bottom: -10px; left: 40px; animation-delay: 2s; }

  @keyframes hp-pulse {
    0%, 100% { transform: scale(1); opacity: 0.7; }
    50%       { transform: scale(1.18); opacity: 1; }
  }

  /* stat pills in hero */
  .hp-stat-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
  .hp-stat-pill {
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.22);
    backdrop-filter: blur(8px);
    border-radius: 50px;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
  }
  .hp-stat-pill span { color: var(--teal-3); font-size: 18px; font-weight: 800; }

  /* CTA btn */
  .hp-cta-btn {
    display: inline-flex;
    align-items: center;
    margin-top: 28px;
    background: var(--grad-accent);
    color: #0a2a5e;
    padding: 14px 36px;
    border-radius: 50px;
    font-family: 'Manrope', sans-serif;
    font-size: 14px;
    font-weight: 800;
    text-decoration: none;
    border: none;
    cursor: pointer;
    box-shadow: 0 8px 28px rgba(0,223,224,0.35);
    transition: transform 0.25s, box-shadow 0.25s;
    letter-spacing: 0.3px;
  }
  .hp-cta-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 36px rgba(0,223,224,0.45);
  }
  .hp-cta-btn .hp-cta-ico { margin-right: 9px; display: inline-block; vertical-align: middle; }

  /* trust bar */
  .trust-bar {
    background: linear-gradient(90deg, #0a2a5e 0%, #005f8f 50%, #0a2a5e 100%);
    padding: 20px 0;
    overflow: hidden;
  }
  .trust-bar-inner {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 28px;
    display: flex;
    gap: 40px;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  .trust-bar-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: rgba(255,255,255,0.85);
    font-size: 13px;
    font-weight: 600;
  }
  .trust-bar-item svg { color: var(--teal-2); flex-shrink: 0; }

  /* specialty tags cloud */
  .spec-cloud { display: flex; flex-wrap: wrap; gap: 10px; }
  .spec-tag {
    padding: 8px 18px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 700;
    border: 1.5px solid;
    cursor: default;
    transition: all 0.3s;
  }

  /* Why join — gradient cards */
  .why-card {
    border-radius: 22px;
    padding: 36px 28px;
    color: #fff;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .why-card::after {
    content: '';
    position: absolute;
    bottom: -20px;
    right: -20px;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: rgba(255,255,255,0.08);
  }
  .why-card:hover { transform: translateY(-6px); }

  /* steps timeline */
  .steps-dot {
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--grad-accent);
    border: 3px solid #fff;
    box-shadow: 0 0 0 5px rgba(0,181,200,0.22);
    z-index: 1;
  }

  /* number chip */
  .step-num {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--grad-accent);
    color: #0a2a5e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 14px;
    flex-shrink: 0;
  }

  /* testimonial card */
  .testi-card {
    background: #fff;
    border-radius: 22px;
    padding: 34px 30px;
    box-shadow: 0 6px 28px rgba(0,181,200,0.1);
    border: 1.5px solid #e8eef3;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .testi-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-teal); }

  /* FAQ */
  .faq-btn-open { background: var(--grad-cta) !important; color: #fff !important; }

  /* form input focus ring */
  .form-input:focus { border-color: var(--teal-1) !important; box-shadow: 0 0 0 3px rgba(0,181,200,0.15); }

  /* specialty icon row */
  .spec-icon-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 16px;
  }
  .spec-icon-card {
    background: linear-gradient(145deg, #f0fbfd, #e4f7fb);
    border: 1.5px solid #d0eef4;
    border-radius: 16px;
    padding: 20px 12px;
    text-align: center;
    cursor: default;
    transition: all 0.3s;
  }
  .spec-icon-card:hover {
    background: var(--grad-accent);
    border-color: var(--teal-1);
    transform: translateY(-4px);
    box-shadow: var(--shadow-teal);
  }
  .spec-icon-card:hover svg,
  .spec-icon-card:hover p { color: #0a2a5e !important; }

  /* counter strip */
  .counter-strip {
    background: var(--grad-cta);
    padding: 56px 0;
    position: relative;
    overflow: hidden;
  }
  .counter-strip::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 60% 80% at 80% 50%, rgba(0,223,224,0.18) 0%, transparent 70%);
    pointer-events: none;
  }
  .counter-grid {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 28px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 32px;
    position: relative;
    z-index: 1;
  }
  .counter-item { text-align: center; }
  .counter-item .num {
    font-family: 'Playfair Display', serif;
    font-size: clamp(38px, 5vw, 56px);
    font-weight: 800;
    background: var(--grad-accent);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1;
  }
  .counter-item .label { color: rgba(255,255,255,0.78); font-size: 14px; font-weight: 600; margin-top: 6px; }

  /* how it works icons */
  .hiw-icon {
    width: 64px;
    height: 64px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 18px;
    font-size: 26px;
    color: #fff;
  }

  @media (max-width: 900px) {
    .hp-hero .hp-container { flex-direction: column; }
    .hp-hero-img-wrap { width: 100%; max-width: 420px; flex: none; }
    .hp-hero-text h1 { font-size: clamp(26px, 6vw, 38px); }
  }
  @media (max-width: 600px) {
    .testi-grid { grid-template-columns: 1fr !important; }
    .counter-grid { grid-template-columns: 1fr 1fr; }
  }

  /* CTA: copy left, Join Our Doctor Network form fixed on the right (desktop) */
  .dj-cta-two-col {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 440px);
    gap: clamp(32px, 5vw, 64px);
    align-items: start;
    width: 100%;
  }
  @media (max-width: 960px) {
    .dj-cta-two-col {
      grid-template-columns: 1fr;
    }
  }
`;

/* ─── Intersection Observer Hook ─── */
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

function Reveal({ children, delay = 0, direction = "up", className = "" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(44px)", left: "translateX(-44px)", right: "translateX(44px)", down: "translateY(-44px)" };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[direction],
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* Same slide logic as Diagnostic.jsx SplitImageText */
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
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            onError={e => {
              if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
            }}
          />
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

/* ─── Hero ─── */
function HeroSection() {
  return (
    <section className="hp-hero">
      <div className="hp-container">
        <div className="hp-hero-text">
          <p style={{ color: "rgba(0,223,224,0.9)", fontWeight: 700, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
            Physician Partnership Program
          </p>
          <h1>
            Partner with Us to<br />
            <span>Shape the Future of</span>
            <br />
            Healthcare in Odisha
          </h1>
          <p>
            Join a thriving network of medical professionals, expand your practice, and connect with patients seeking your expertise—with flexible consultations, transparent support, and zero upfront cost.
          </p>
          <div className="hp-stat-pills">
            <div className="hp-stat-pill"><span>500+</span> Partner Doctors</div>
            <div className="hp-stat-pill"><span>48h</span> Onboarding</div>
            <div className="hp-stat-pill"><span>₹0</span> Joining Fee</div>
          </div>
          <a href="#apply" className="hp-cta-btn">
            <LineIconStethoscope size={18} stroke="#0a2a5e" className="hp-cta-ico" />
            Start Your Application
          </a>
        </div>

        <div className="hp-hero-img-wrap">
          <div className="hp-blob hp-blob-1" />
          <div className="hp-blob hp-blob-2" />
          <div className="hp-blob hp-blob-3" />
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=85"
            alt="Partner physician consultation"
            onError={e => { e.target.src = "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=85"; }}
            style={{ minHeight: 380 }}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Trust Bar ─── */
function TrustBar() {
  const items = [
    { Icon: LineIconShield, text: "NABH Compliant Platform" },
    { Icon: LineIconLock, text: "End-to-End Encrypted Data" },
    { Icon: LineIconMedal, text: "ISO 27001 Certified" },
    { Icon: LineIconPhone, text: "24/7 Dedicated Support" },
    { Icon: LineIconTrendUp, text: "Go Live in 7 Days" },
  ];
  return (
    <div className="trust-bar">
      <div className="trust-bar-inner">
        {items.map((item, i) => {
          const Ico = item.Icon;
          return (
            <div className="trust-bar-item" key={i}>
              <Ico size={18} stroke="currentColor" />
              {item.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Counter Strip ─── */
function CounterStrip() {
  const stats = [
    { num: "500+", label: "Partner Doctors" },
    { num: "1.2L+", label: "Patients Served" },
    { num: "28+", label: "Specialties" },
    { num: "15+", label: "Districts Covered" },
    { num: "98%", label: "Doctor Satisfaction" },
  ];
  return (
    <div className="counter-strip">
      <div className="counter-grid">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="counter-item">
              <div className="num">{s.num}</div>
              <div className="label">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ─── Benefits ─── */
const benefits = [
  { Icon: LineIconUsers, title: "Expand Your Reach", desc: "Connect with a growing patient community across Odisha and fill your appointment slots more easily.", grad: "linear-gradient(135deg,#00b5c8,#00dfe0)" },
  { Icon: LineIconStethoscope, title: "Flexible Consultation Modes", desc: "Offer in-clinic and secure online video consultations on a schedule that works for you.", grad: "linear-gradient(135deg,#0a2a5e,#1e4d8c)" },
  { Icon: LineIconClipboard, title: "Streamlined Practice Tools", desc: "Manage appointments with intuitive digital tools and reduce administrative overhead.", grad: "linear-gradient(135deg,#16d9a5,#00b5c8)" },
  { Icon: LineIconHandshake, title: "Grow Your Network", desc: "Collaborate with specialists and GPs in a trusted ecosystem and strengthen your referral base.", grad: "linear-gradient(135deg,#005f8f,#00b5c8)" },
  { Icon: LineIconHeart, title: "No Upfront Costs", desc: "Joining is free. We operate on a transparent revenue-sharing model aligned with your success.", grad: "linear-gradient(135deg,#ff6b6b,#ffa94d)" },
  { Icon: LineIconTrendUp, title: "Analytics Dashboard", desc: "Track your consultation stats, patient reviews, and earnings in real-time via your personal dashboard.", grad: "linear-gradient(135deg,#6c63ff,#a78bfa)" },
];

function BenefitsSection() {
  return (
    <section style={{ padding: "90px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ background: "linear-gradient(135deg,#00b5c8,#16d9a5)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#0a2a5e", letterSpacing: 1, textTransform: "uppercase" }}>Why Join Us</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>Empowering Doctors, Enhancing Care</h2>
            <p style={{ color: "#666", fontSize: 16, maxWidth: 540, margin: "0 auto" }}>Discover the advantages of joining Odisha's most dynamic healthcare network.</p>
          </div>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.benefits}
          imageAlt="Doctors collaborating in a clinical setting"
          imageLeft
          frame="square"
          marginBottom={52}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Grow your practice with digital tools, flexible consult modes, and a transparent partnership—built for clinicians who want reach without extra overhead.
            </p>
          </div>
        </SplitImageText>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {benefits.map((b, i) => {
            const BIcon = b.Icon;
            return (
            <Reveal key={i} delay={i * 0.08} direction="up">
              <div
                className="why-card"
                style={{ background: b.grad, boxShadow: "0 10px 32px rgba(0,0,0,0.18)" }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <BIcon size={26} stroke="#fff" />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 10 }}>{b.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.82)", lineHeight: 1.8 }}>{b.desc}</p>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Specialties We Welcome ─── */
const specialties = [
  { Icon: LineIconHeart, label: "Cardiology" },
  { Icon: LineIconMoon, label: "Neurology" },
  { Icon: LineIconHospital, label: "Orthopedics" },
  { Icon: LineIconBabyBottle, label: "Pediatrics" },
  { Icon: LineIconMedal, label: "Dentistry" },
  { Icon: LineIconSearch, label: "Ophthalmology" },
  { Icon: LineIconFlask, label: "Pulmonology" },
  { Icon: LineIconUsers, label: "Gynecology" },
  { Icon: LineIconStethoscope, label: "General Medicine" },
  { Icon: LineIconClipboard, label: "Pathology" },
  { Icon: LineIconTrophy, label: "Oncology" },
  { Icon: LineIconPen, label: "Dermatology" },
];

function SpecialtiesSection() {
  return (
    <section style={{ padding: "90px 0", background: "linear-gradient(180deg,#f0fbfd 0%,#fff 100%)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ background: "linear-gradient(135deg,#0a2a5e,#1e4d8c)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>Specialties</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>All Specialties Welcome</h2>
            <p style={{ color: "#666", fontSize: 16 }}>From general medicine to super-specialties—every doctor has a place in our network.</p>
          </div>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.specialties}
          imageAlt="Medical professional reviewing patient care"
          imageLeft={false}
          frame="circle"
          marginBottom={48}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Super-specialists and GPs list alongside verified profiles—so patients find the right expertise while you keep control of your schedule.
            </p>
          </div>
        </SplitImageText>

        <div className="spec-icon-row">
          {specialties.map((sp, i) => {
            const SIco = sp.Icon;
            return (
            <Reveal key={i} delay={i * 0.05}>
              <div className="spec-icon-card">
                <span style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                  <SIco size={28} stroke="#00b5c8" />
                </span>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#0a2a5e", margin: 0, transition: "color 0.3s" }}>{sp.label}</p>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Trusted Partners ─── */
function TrustedSection() {
  const partners = ["CareFirst Clinic", "Metro Health", "Summit Medical", "Odisha Physicians", "Apollo Partner", "Medanta Ally"];
  return (
    <section style={{ padding: "70px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 28px", textAlign: "center" }}>
        <Reveal>
          <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 800, color: "#0a2a5e", marginBottom: 12 }}>Trusted by Leading Practices</h2>
          <p style={{ color: "#666", fontSize: 15, marginBottom: 28 }}>We partner with respected clinics and hospitals as we grow our physician network across Odisha.</p>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.trusted}
          imageAlt="Hospital corridor and clinical environment"
          imageLeft
          frame="square"
          marginBottom={40}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
              textAlign: "left",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Align with institutions patients already trust—and tap into referrals from a growing statewide network.
            </p>
          </div>
        </SplitImageText>
        <Reveal delay={0.15}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            {partners.map((name, i) => (
              <div
                key={i}
                style={{ padding: "14px 28px", borderRadius: 50, border: "1.5px solid #e8eef3", background: "linear-gradient(135deg,#f0fbfd,#e8f7fa)", color: "#0a2a5e", fontWeight: 700, fontSize: 14, boxShadow: "0 4px 14px rgba(0,181,200,0.08)", transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#00b5c8,#00dfe0)"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.borderColor = "transparent"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg,#f0fbfd,#e8f7fa)"; e.currentTarget.style.color = "#0a2a5e"; e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "#e8eef3"; }}
              >
                {name}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 20, color: "#888", fontSize: 13 }}>Building Odisha's most trusted doctor network.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── How It Works (Diagnostic-style split rows + frames) ─── */
const steps = [
  {
    num: 1,
    Icon: LineIconPen,
    title: "Submit Application",
    desc: "Fill out our simple online form with your professional details and qualifications. It only takes a few minutes.",
    image: SECTION_IMG.step1,
    imageLeft: true,
    frame: "circle",
    grad: "linear-gradient(135deg,#00b5c8,#00dfe0)",
  },
  {
    num: 2,
    Icon: LineIconSearch,
    title: "Document Verification",
    desc: "Our team reviews your credentials and contacts you within 48 hours to verify your documents efficiently.",
    image: SECTION_IMG.step2,
    imageLeft: false,
    frame: "square",
    grad: "linear-gradient(135deg,#0a2a5e,#1e4d8c)",
  },
  {
    num: 3,
    Icon: LineIconCalendar,
    title: "Quick Onboarding",
    desc: "A dedicated coordinator guides you through the platform setup in a single focused session.",
    image: SECTION_IMG.step3,
    imageLeft: true,
    frame: "square",
    grad: "linear-gradient(135deg,#16d9a5,#00b5c8)",
  },
  {
    num: 4,
    Icon: LineIconArrowRight,
    title: "Go Live & Start Consulting",
    desc: "Profile live—set your schedule and begin accepting appointments from patients across Odisha.",
    image: SECTION_IMG.step4,
    imageLeft: false,
    frame: "circle",
    grad: "linear-gradient(135deg,#ff6b6b,#ffa94d)",
  },
];

function StepsSection() {
  return (
    <section style={{ padding: "90px 0", background: "linear-gradient(180deg,#f0fbfd 0%,#e8f7fa 100%)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ background: "linear-gradient(135deg,#00b5c8,#16d9a5)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#0a2a5e", letterSpacing: 1, textTransform: "uppercase" }}>Onboarding</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>A Simple Path to Partnership</h2>
            <p style={{ color: "#666", fontSize: 16 }}>Straightforward onboarding designed to get you started with minimal hassle.</p>
          </div>
        </Reveal>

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
                  <div className="step-num" style={{ background: step.grad }}>{step.num}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(0,181,200,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <StepIco size={22} stroke="#00b5c8" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontSize: 10, color: "#00b5c8", fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", margin: 0 }}>Step {step.num}</p>
                      <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0a2a5e", margin: 0 }}>{step.title}</h3>
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, margin: 0 }}>{step.desc}</p>
              </div>
            </SplitImageText>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Platform Features ─── */
const features = [
  { Icon: LineIconCalendar, title: "Smart Appointment Scheduling", desc: "AI-assisted scheduling lets patients book the right slot. You get calendar sync, automated reminders, and zero no-shows." },
  { Icon: LineIconPhone, title: "HD Video Consultations", desc: "Bank-grade encrypted video calls with screen-share, prescription writing, and session recording for clinical safety." },
  { Icon: LineIconClipboard, title: "Digital Prescriptions", desc: "Issue e-prescriptions in seconds. Auto-filled patient history, drug interaction alerts, and digital delivery to patients." },
  { Icon: LineIconTrendUp, title: "Revenue Analytics", desc: "Real-time dashboard showing your earnings, consultation trends, and patient retention metrics month-over-month." },
  { Icon: LineIconMail, title: "Patient Communication Hub", desc: "Structured follow-up messages, lab report sharing, and query resolution—all within a secure in-app channel." },
  { Icon: LineIconStarFill, title: "Reputation Builder", desc: "Verified patient reviews, rating badges, and SEO-boosted doctor profiles that attract quality patients organically." },
];

function FeaturesSection() {
  return (
    <section style={{ padding: "90px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ background: "linear-gradient(135deg,#6c63ff,#a78bfa)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>Platform Features</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>Everything You Need to Practise Smarter</h2>
            <p style={{ color: "#666", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>A complete digital practice suite built for India's modern physicians.</p>
          </div>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.features}
          imageAlt="Healthcare professional using digital tools"
          imageLeft={false}
          frame="square"
          marginBottom={52}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              One workspace for scheduling, secure telehealth, prescriptions, and analytics—so you spend less time on admin and more time with patients.
            </p>
          </div>
        </SplitImageText>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {features.map((f, i) => {
            const FIcon = f.Icon;
            return (
            <Reveal key={i} delay={i * 0.07}>
              <div
                style={{ background: "linear-gradient(145deg,#f4f8fb,#edf7fa)", border: "1.5px solid #e8eef3", borderRadius: 20, padding: "28px 24px", transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,181,200,0.18)"; e.currentTarget.style.borderColor = "#00b5c8"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e8eef3"; }}
              >
                <div style={{ width: 54, height: 54, borderRadius: 16, background: "linear-gradient(135deg,#00b5c8,#0a2a5e)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, boxShadow: "0 6px 18px rgba(0,181,200,0.3)" }}>
                  {f.Icon === LineIconStarFill ? (
                    <LineIconStarFill size={22} fill="#fff" />
                  ) : (
                    <FIcon size={22} stroke="#fff" />
                  )}
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0a2a5e", marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, margin: 0 }}>{f.desc}</p>
              </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
const testimonials = [
  { quote: "The onboarding was seamless, and the support from the relationship manager is excellent. A true partnership focused on mutual growth and better patient outcomes.", name: "Dr. Priya Naik", role: "Dermatologist, Bhubaneswar", rating: 5 },
  { quote: "Joining this network was the best decision for my practice. My consultations doubled and the digital tools make managing appointments incredibly straightforward.", name: "Dr. Anita Sharma", role: "General Physician, Bhubaneswar", rating: 5 },
  { quote: "Flexible consultation modes let me balance clinic hours with online sessions. My reach has expanded far beyond what I imagined in just three months.", name: "Dr. Rajan Mehta", role: "Cardiologist, Cuttack", rating: 5 },
  { quote: "Excellent platform with zero upfront cost. The revenue-sharing model is transparent and fair. Highly recommend to any doctor growing their practice in Odisha.", name: "Dr. Suman Patel", role: "Orthopedic Surgeon, Berhampur", rating: 5 },
];

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visible = [testimonials[current], testimonials[(current + 1) % testimonials.length]];
  return (
    <section style={{ padding: "90px 0", background: "linear-gradient(180deg,#f4f8fb 0%,#e8f7fa 100%)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ background: "linear-gradient(135deg,#ff6b6b,#ffa94d)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>Doctor Stories</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>Hear From Doctors in Our Network</h2>
            <p style={{ color: "#666", fontSize: 16 }}>Our partners appreciate the growth, flexibility, and support that 1 Way Healthcare provides.</p>
          </div>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.testimonials}
          imageAlt="Doctor consulting with a patient"
          imageLeft
          frame="circle"
          marginBottom={44}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Real feedback from physicians who use our platform daily—from onboarding speed to growth in consultations.
            </p>
          </div>
        </SplitImageText>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button type="button" aria-label="Previous testimonial" onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)}
            style={{ width: 46, height: 46, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", cursor: "pointer", flexShrink: 0, transition: "all 0.25s", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#00b5c8,#00dfe0)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#00b5c8"; }}>
            <LineIconArrowLeft size={18} stroke="currentColor" />
          </button>

          <div className="testi-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1 }}>
            {visible.map((t, i) => (
              <div key={`${current}-${i}`} className="testi-card">
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <LineIconStarFill key={s} size={13} fill="#ffb800" />
                  ))}
                </div>
                <LineIconQuote size={36} stroke="rgba(0,181,200,0.2)" />
                <p style={{ color: "#555", fontSize: 15, lineHeight: 1.85, marginBottom: 24, marginTop: 8, fontStyle: "italic" }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#00b5c8,#0a2a5e)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 17, flexShrink: 0 }}>
                    {t.name.replace("Dr. ", "").charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "#0a2a5e" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" aria-label="Next testimonial" onClick={() => setCurrent((current + 1) % testimonials.length)}
            style={{ width: 46, height: 46, borderRadius: "50%", border: "2px solid #00b5c8", background: "#fff", color: "#00b5c8", cursor: "pointer", flexShrink: 0, transition: "all 0.25s", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#00b5c8,#00dfe0)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#00b5c8"; }}>
            <LineIconArrowRight size={18} stroke="currentColor" />
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
          {testimonials.map((_, i) => (
            <button key={i} type="button" onClick={() => setCurrent(i)}
              style={{ width: i === current ? 26 : 8, height: 8, borderRadius: 4, background: i === current ? "linear-gradient(90deg,#00b5c8,#16d9a5)" : "#c5e8ec", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
const faqs = [
  { q: "WHAT IS THE REVENUE MODEL?", a: "We operate on a transparent revenue-sharing model. There are no upfront costs or monthly fees. You earn per consultation, and we earn only when you do. Full details are shared during onboarding." },
  { q: "HOW IS PATIENT DATA PRIVACY HANDLED?", a: "Patient data is encrypted end-to-end and stored on secure, compliant servers. We adhere strictly to applicable healthcare data privacy regulations to protect both doctors and patients." },
  { q: "CAN I MANAGE MY OWN SCHEDULE AND AVAILABILITY?", a: "Absolutely. You have full control over your availability calendar. You can set clinic hours, block personal time, and toggle online consultations on or off at any time." },
  { q: "WHAT KIND OF SUPPORT WILL I RECEIVE?", a: "You get a dedicated relationship manager, 24/7 technical support, and regular training sessions to help you get the most out of the platform." },
  { q: "IS THERE A MINIMUM CONSULTATION COMMITMENT?", a: "No. You set your own pace. Whether you want to take 2 consultations a week or 20 a day, the platform adapts to your availability and goals completely." },
  { q: "WHAT HAPPENS AFTER I SUBMIT MY APPLICATION?", a: "Our onboarding team contacts you within 24 hours to schedule a call, verify documents, and set up your profile. You can be live and accepting patients within 7 working days." },
];

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <section style={{ padding: "90px 0", background: "#fff" }}>
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 28px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span style={{ background: "linear-gradient(135deg,#0a2a5e,#00b5c8)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: 1, textTransform: "uppercase" }}>FAQ</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 800, color: "#0a2a5e", marginTop: 14, marginBottom: 12 }}>Your Questions, Answered</h2>
            <p style={{ color: "#666", fontSize: 16 }}>Common questions from doctors considering our partnership.</p>
          </div>
        </Reveal>

        <SplitImageText
          imageSrc={SECTION_IMG.faq}
          imageAlt="Doctor discussing care with a patient"
          imageLeft={false}
          frame="square"
          marginBottom={40}
        >
          <div
            style={{
              background: "linear-gradient(145deg, rgba(255,255,255,.98) 0%, rgba(236,251,248,.92) 100%)",
              border: "1.5px solid rgba(5,189,236,.18)",
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: "0 8px 28px rgba(5,189,236,.08)",
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "#475569", lineHeight: 1.75 }}>
              Revenue model, privacy, scheduling, and support—clear answers before you apply.
            </p>
          </div>
        </SplitImageText>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <div style={{ borderRadius: 16, overflow: "hidden", border: `1.5px solid ${open === i ? "#00b5c8" : "#e8eef3"}`, transition: "border-color 0.3s" }}>
                <button type="button" onClick={() => setOpen(open === i ? null : i)}
                  style={{ width: "100%", textAlign: "left", padding: "18px 24px", background: open === i ? "linear-gradient(135deg,#0a2a5e,#00b5c8)" : "#f4f8fb", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, color: open === i ? "#fff" : "#0a2a5e", fontWeight: 700, fontSize: 13, letterSpacing: 0.5, transition: "all 0.3s" }}>
                  <span style={{ flex: 1 }}>{f.q}</span>
                  <span style={{ display: "inline-flex", flexShrink: 0 }}>
                    {open === i ? (
                      <LineIconX size={20} stroke={open === i ? "#fff" : "#00b5c8"} />
                    ) : (
                      <LineIconPlus size={20} stroke="#00b5c8" />
                    )}
                  </span>
                </button>
                <div style={{ maxHeight: open === i ? 240 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                  <p style={{ padding: "16px 24px 22px", color: "#666", fontSize: 14, lineHeight: 1.85, margin: 0 }}>{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA / Apply Form ─── */
function CTASection() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", specialty: "", city: "", state: "Odisha" });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    border: "1.5px solid #e8eef3",
    borderRadius: 10,
    fontSize: 14,
    color: "#0a2a5e",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.25s, box-shadow 0.25s",
    fontFamily: "Manrope, sans-serif",
  };

  return (
    <section id="apply" style={{ padding: "100px 0", background: "linear-gradient(135deg,#0a2a5e 0%,#005f8f 50%,#00b5c8 100%)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 55% 70% at 80% 50%,rgba(0,223,224,0.18) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", position: "relative", zIndex: 1 }}>
        <div className="dj-cta-two-col">

        <Reveal direction="left">
          <div style={{ minWidth: 0 }}>
            <div style={{ maxWidth: 300, marginBottom: 22 }}>
              <div className="dg-frame-circle dg-frame-dark" style={{ margin: "0 auto 0 0" }}>
                <img
                  src={SECTION_IMG.cta}
                  alt="Healthcare partnership"
                  loading="lazy"
                  decoding="async"
                  onError={e => {
                    if (e.target.src !== SECTION_IMG_FALLBACK) e.target.src = SECTION_IMG_FALLBACK;
                  }}
                />
              </div>
            </div>
            <span style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", padding: "6px 20px", borderRadius: 50, fontSize: 12, fontWeight: 700, color: "rgba(0,223,224,0.9)", letterSpacing: 1, textTransform: "uppercase", display: "inline-block", marginBottom: 20 }}>Apply Now</span>
            <h2 style={{ fontSize: "clamp(24px,3vw,40px)", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: 16, fontFamily: "Playfair Display, serif" }}>
              Ready to <span style={{ background: "linear-gradient(135deg,#00dfe0,#16d9a5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Transform Your Practice?</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 15, lineHeight: 1.85, marginBottom: 32 }}>
              Partner with Odisha&apos;s growing digital health network—secure onboarding and transparent economics. Join us today; a dedicated relationship manager is ready to assist you with onboarding.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { Icon: LineIconHospital, text: "500+ partner providers across Odisha" },
                { Icon: LineIconUsers, text: "Dedicated relationship manager" },
                { Icon: LineIconClipboard, text: "Revenue-sharing, no upfront costs" },
                { Icon: LineIconTrendUp, text: "Go live in as little as 7 days" },
                { Icon: LineIconShield, text: "NABH compliant & fully secure" },
              ].map((pt, i) => {
                const PtIco = pt.Icon;
                return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg,#00b5c8,#00dfe0)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(0,181,200,0.4)" }}>
                    <PtIco size={18} stroke="#0a2a5e" />
                  </div>
                  <span style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{pt.text}</span>
                </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.15}>
          <div style={{ width: "100%", maxWidth: 440, justifySelf: "end", background: "#fff", borderRadius: 28, padding: "44px 38px", boxShadow: "0 24px 64px rgba(0,0,0,0.25)", border: "1.5px solid rgba(255,255,255,0.2)" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "30px 0" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#00b5c8,#16d9a5)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <LineIconCheck size={32} stroke="#fff" />
                </div>
                <h3 style={{ color: "#0a2a5e", fontWeight: 900, fontSize: 22, marginBottom: 10 }}>Application Submitted!</h3>
                <p style={{ color: "#666", fontSize: 14, lineHeight: 1.7 }}>Our team will reach out within 24 hours to schedule your onboarding call. Welcome aboard!</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontWeight: 900, fontSize: 20, color: "#0a2a5e", marginBottom: 6 }}>Join Our Doctor Network</h3>
                <p style={{ fontSize: 13, color: "#888", marginBottom: 26 }}>Fill in your details and our team will be in touch within 24 hours.</p>
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { label: "Full Name", key: "name", placeholder: "Dr. Full Name", type: "text" },
                    { label: "Email Address", key: "email", placeholder: "your@email.com", type: "email" },
                    { label: "Phone Number", key: "phone", placeholder: "+91 XXXXX XXXXX", type: "tel" },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}>{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} value={formData[field.key]}
                        onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                        style={inputStyle}
                        onFocus={e => { e.currentTarget.style.borderColor = "#00b5c8"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,181,200,0.14)"; }}
                        onBlur={e => { e.currentTarget.style.borderColor = "#e8eef3"; e.currentTarget.style.boxShadow = "none"; }} />
                    </div>
                  ))}
                  {[
                    { label: "Specialty", key: "specialty", isSelect: true, options: ["Select specialty", "General Physician", "Cardiologist", "Dermatologist", "Orthopedic", "Neurologist", "Pediatrician", "Gynecologist", "Other"] },
                    { label: "State", key: "state", isSelect: true, options: ["Odisha", "West Bengal", "Jharkhand", "Chhattisgarh", "Other"] },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}>{field.label}</label>
                      <select value={formData[field.key]} onChange={e => setFormData({ ...formData, [field.key]: e.target.value })} style={{ ...inputStyle, background: "#fff", cursor: "pointer" }}>
                        {field.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                  <div>
                    <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#666", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.6 }}>City</label>
                    <input type="text" placeholder="Your city" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} style={inputStyle}
                      onFocus={e => { e.currentTarget.style.borderColor = "#00b5c8"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,181,200,0.14)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "#e8eef3"; e.currentTarget.style.boxShadow = "none"; }} />
                  </div>
                  <button type="submit" style={{ marginTop: 8, padding: "15px 0", borderRadius: 50, background: "linear-gradient(135deg,#0a2a5e,#00b5c8)", color: "#fff", fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer", boxShadow: "0 10px 28px rgba(0,181,200,0.4)", transition: "all 0.25s", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", letterSpacing: 0.3 }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,181,200,0.5)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(0,181,200,0.4)"; }}>
                    Submit Application
                    <LineIconArrowRight size={16} stroke="#fff" />
                  </button>
                </form>
              </>
            )}
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Page Export ─── */
export const Doctor_joinUs = () => {
  return (
    <>
      <CustomCursor />
      <style>{doctorHpHeroCss}</style>
      <style>{splitImageCss}</style>
      <style>{subpagesHomeAlignCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="lt-home-type" style={{ fontFamily: '"Manrope", sans-serif', color: "#6d7e8e" }}>
          <HeroSection />
          <TrustBar />
          <CounterStrip />
          <BenefitsSection />
          <SpecialtiesSection />
          <TrustedSection />
          <StepsSection />
          <FeaturesSection />
          <TestimonialsSection />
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
};
