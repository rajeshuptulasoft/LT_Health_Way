// import React, { useState } from "react";
// import { SiteFooter } from "../components/SiteFooter";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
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

// export const OrthoIpd = () => {
//   const [active, setActive] = useState(0);
//   const [openFaq, setOpenFaq] = useState(null);

//   const testimonials = [
//     {
//       initials: "A.K.",
//       name: "A. Kumar",
//       role: "Parent of Patient, Cuttack",
//       text: "We were so worried about my son's sports injury, but the doctors in your department in Cuttack were amazing. They gave us a clear plan and the recovery has been remarkable. We are so thankful for their expertise.",
//     },
//     {
//       initials: "R.P.",
//       name: "R. Panda",
//       role: "Spinal Surgery Patient, Puri",
//       text: "The care after my spinal surgery was exceptional. The nurses were attentive and compassionate, and the physical therapy sessions were invaluable. I'm now pain-free and regaining my independence.",
//     },
//     {
//       initials: "S.M.",
//       name: "S. Mohanty",
//       role: "Patient, Bhubaneswar",
//       text: "After my knee replacement surgery I was nervous about recovery. The orthopaedic team here provided outstanding post-operative care and rehabilitation. I'm walking freely again thanks to their dedicated support.",
//     },
//   ];

//   const faqs = [
//     {
//       q: "What conditions do you treat in your orthopaedic department?",
//       a: "Our Ortho IPD treats a comprehensive range of bone, joint, and musculoskeletal conditions including fractures, joint replacement (knee, hip, shoulder), sports injuries, spinal disorders (disc herniation, scoliosis, stenosis), ligament and tendon injuries, arthritis, bone infections, and congenital bone deformities. Both surgical and non-surgical treatment options are available.",
//     },
//     {
//       q: "What is the admission process for the department?",
//       a: "Admission begins with an outpatient consultation with one of our orthopaedic surgeons. Following assessment and any required diagnostic imaging, a treatment plan is discussed. If surgery or inpatient care is recommended, our team will guide you through the pre-admission process including blood tests, anaesthesia review, and scheduling. Emergency admissions are also handled 24/7.",
//     },
//     {
//       q: "Do you offer rehabilitation services?",
//       a: "Yes, comprehensive rehabilitation is a core part of our orthopaedic care. We have dedicated physiotherapists and occupational therapists who begin rehabilitation programmes from the first day post-surgery. Our rehab programmes are tailored to each patient's surgery and recovery goals, covering mobility, strength, pain management, and independent living skills.",
//     },
//     {
//       q: "What type of technology do you use for diagnosis?",
//       a: "Our department uses the latest diagnostic imaging including digital X-ray, CT scanning, MRI, and ultrasound for musculoskeletal assessment. We also use arthroscopic technology for minimally invasive diagnostic procedures. Bone density scanning (DEXA) is available for osteoporosis assessment. All imaging is reviewed by specialist radiologists working alongside our orthopaedic team.",
//     },
//   ];

//   return (
//     <>
//       <CustomCursor />
//       <style>{subpagesHomeAlignCss}</style>
//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="oip-page lt-home-type">

//         {/* ══ HERO ══ */}
//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//           <div className="container">
//             <div className="oip-hero-inner">
//               <div className="oip-hero-text">
//                 <div className="oip-hero-kicker">Ortho IPD</div>
//                 <h1 style={{ marginBottom: 18 }}>
//                   Advanced <span>Orthopedic Care,</span><br />In a Healing Environment
//                 </h1>
//                 <p style={{ maxWidth: 560, marginBottom: 32 }}>
//                   Our dedicated indoor patient department provides specialized diagnostics, advanced surgical care, and expert rehabilitation for a full spectrum of orthopaedic conditions.
//                 </p>
//                 <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//                   <a href="#" className="oip-cta-btn" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>Request Admission Information</a>
//                   <a href="#" style={{ border: `2px solid ${S.teal}`, color: S.teal, padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>Learn More</a>
//                 </div>
//               </div>
//               <div className="oip-hero-media">
//               <div className="oip-hero-img">
//                 <img
//                   src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
//                   alt="Orthopaedic care department"
//                   style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                   onError={(e) => { e.target.style.display = "none"; }}
//                 />
//               </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ══ SECTION 2 — Advanced Diagnostics + 2×2 Services ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
//               {/* Left */}
//               <div>
//                 <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 16 }}>
//                   Advanced Diagnostics and Expert Surgical Care
//                 </h2>
//                 <p style={{ color: S.gray, lineHeight: 1.8, marginBottom: 28 }}>
//                   Our orthopaedic department is equipped with state-of-the-art facilities and staffed by a highly experienced team of surgeons and medical professionals, dedicated to treating a broad spectrum of bone and joint conditions.
//                 </p>
//                 {[
//                   { label: "Specialised Surgical Team", desc: "Our team includes board-certified orthopaedic surgeons and highly trained nurses." },
//                   { label: "Advanced Diagnostics", desc: "We utilise modern imaging and diagnostic tools to ensure accurate assessments." },
//                   { label: "Comprehensive Rehabilitation", desc: "We provide expert post-operative physical therapy for a successful recovery." },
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
//                         <circle cx="12" cy="8" r="4" fill={S.teal} opacity=".8" />
//                         <path d="M5 21c0-4 3.1-7 7-7s7 3 7 7" stroke={S.teal} strokeWidth="1.8" fill="none" strokeLinecap="round" />
//                         <path d="M9 14l-2 5M15 14l2 5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Joint Replacement Surgery",
//                     desc: "Specialised procedures for knee, hip, and shoulder joint replacement.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M12 3v18M6 7l6-4 6 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" />
//                         <path d="M4 12h4m8 0h4" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                         <circle cx="12" cy="12" r="3" fill={S.teal} opacity=".6" />
//                       </svg>
//                     ),
//                     title: "Fracture Management",
//                     desc: "Expert care for all types of fractures, from diagnosis to complete healing.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H13z" fill={S.teal} />
//                       </svg>
//                     ),
//                     title: "Sports Injury Treatment",
//                     desc: "Specialised care for athletes, including ligament and tendon repairs.",
//                   },
//                   {
//                     icon: (
//                       <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                         <path d="M12 3C10 3 8 4.5 8 7s1.5 5 4 5 4-2.5 4-5-2-4-4-4z" fill={S.teal} opacity=".7" />
//                         <path d="M12 12v10M9 15l3 2 3-2M9 19l3 2 3-2" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" />
//                       </svg>
//                     ),
//                     title: "Spinal Disorder Care",
//                     desc: "Advanced diagnostics and treatment for back pain, disc issues, and other spinal conditions.",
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

//         {/* ══ SECTION 3 — Advantages of Our Orthopaedic Department ══ */}
//         <section style={{ padding: "80px 0", background: S.lightGray }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>The Advantages of Our Orthopedic Department</h2>
//               <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
//                 We provide a comprehensive, dedicated environment for orthopaedic care, ensuring the best possible outcomes for our patients.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
//               {[
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <circle cx="12" cy="12" r="9" stroke={S.teal} strokeWidth="2" fill="none" />
//                       <path d="M12 7v5l3 3" stroke={S.teal} strokeWidth="2" strokeLinecap="round" />
//                     </svg>
//                   ),
//                   title: "24/7 Expert Surgical Monitoring",
//                   desc: "Our in-house team of orthopaedic surgeons and specialised nurses provides continuous post-operative monitoring and immediate response to any changes in a patient's condition.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <circle cx="9" cy="7" r="3" fill={S.teal} />
//                       <circle cx="17" cy="9" r="2.5" fill={S.teal} opacity=".6" />
//                       <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill={S.teal} />
//                       <path d="M17 15c2.2 0 4 1.5 4 4" stroke={S.teal} strokeWidth="1.5" fill="none" strokeLinecap="round" />
//                     </svg>
//                   ),
//                   title: "Collaborative Specialist Care",
//                   desc: "Patients benefit from a multidisciplinary team, including surgeons, physiotherapists, and nurses that all work together on a single, comprehensive treatment plan.",
//                 },
//                 {
//                   icon: (
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
//                       <path d="M12 21s-8-4.5-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 5.5-8 10-8 10z" fill={S.teal} opacity=".8" />
//                       <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
//                     </svg>
//                   ),
//                   title: "Rapid Rehabilitation & Recovery",
//                   desc: "Our in-house physical therapy programmes are designed for a swift recovery, helping patients regain strength and mobility quickly and safely.",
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

//         {/* ══ SECTION 4 — Your Path to Quality Orthopaedic Care (4-step) ══ */}
//         <section style={{ padding: "80px 0", background: "#fff" }}>
//           <div className="container">
//             <div style={{ textAlign: "center", marginBottom: 50 }}>
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Your Path to Quality Orthopedic Care</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 We've designed a clear and supportive process to ensure a smooth transition for patients and their families.
//               </p>
//             </div>
//             <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, position: "relative" }}>
//               <div style={{ position: "absolute", top: 27, left: "12%", right: "12%", height: 2, background: `linear-gradient(to right,${S.teal},${S.tealDark})`, opacity: 0.22, zIndex: 0 }} />
//               {[
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.25 1z" fill={S.teal} /></svg>),
//                   title: "Initial Consultation",
//                   desc: "A comprehensive discussion to understand the patient's condition, medical history, and specific needs.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={S.teal} strokeWidth="1.8" fill="none" /><path d="M8 8h8M8 12h8M8 16h5" stroke={S.teal} strokeWidth="1.5" strokeLinecap="round" /></svg>),
//                   title: "Admission & Evaluation",
//                   desc: "Our team reviews medical records and performs a thorough evaluation to create a personalised treatment plan.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill={S.teal} opacity=".2" /><path d="M7 12l3 3 7-7" stroke={S.teal} strokeWidth="2" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Dedicated Treatment",
//                   desc: "The patient is admitted to our operations department, where they receive continuous care, manage, and monitoring.",
//                 },
//                 {
//                   icon: (<svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14.93-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M20 12a8 8 0 0 1-14.93 4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M19 4v4h-4" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /><path d="M5 20v-4H9" stroke={S.teal} strokeWidth="1.8" strokeLinecap="round" fill="none" /></svg>),
//                   title: "Recovery & Rehabilitation",
//                   desc: "We work closely with the patient and provide expert physical therapy to ensure a smooth and full recovery.",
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
//               <h2 style={{ fontSize: "clamp(22px,3vw,34px)", fontWeight: 700, color: S.blue, marginBottom: 14 }}>Stories of Successful Recovery</h2>
//               <p style={{ color: S.gray, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
//                 Hear from patients and families who have found compassionate and expert orthopaedic care in our dedicated department.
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
//                 We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our department.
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
//               Ready to Take the Next Step Towards<br />
//               <span style={{ color: S.teal }}>Mobility and Health?</span>
//             </h2>
//             <p style={{ color: S.gray, maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
//               Our expert orthopaedic team is here to provide the compassionate and advanced care you need. Contact us today to discuss your treatment options or to book a consultation.
//             </p>
//             <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
//               <a
//                 href="#"
//                 style={{ display: "inline-block", background: S.teal, color: "#fff", padding: "15px 40px", borderRadius: 7, fontWeight: 700, fontSize: 16, textDecoration: "none", boxShadow: `0 8px 24px rgba(0,181,200,0.35)`, transition: "transform 0.2s, box-shadow 0.2s" }}
//                 onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,181,200,0.45)`; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,181,200,0.35)`; }}
//               >
//                 Request Admission Information
//               </a>
//               <a
//                 href="tel:+918080000000"
//                 style={{ display: "inline-block", border: `2px solid ${S.teal}`, color: S.teal, padding: "15px 40px", borderRadius: 7, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
//                 onMouseEnter={(e) => { e.currentTarget.style.background = S.teal; e.currentTarget.style.color = "#fff"; }}
//                 onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = S.teal; }}
//               >
//                 Call Us Now
//               </a>
//             </div>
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
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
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

  .oip-cta-primary {
    background: linear-gradient(135deg,#00b5c8,#0097aa);
    color:#fff; border:none;
    padding:14px 36px; border-radius:10px;
    font-weight:700; font-size:15px;
    cursor:pointer; text-decoration:none;
    display:inline-block;
    transition: transform 0.2s, box-shadow 0.2s;
    box-shadow: 0 6px 22px rgba(0,181,200,0.35);
  }
  .oip-cta-primary:hover {
    transform:translateY(-3px);
    box-shadow: 0 12px 30px rgba(0,181,200,0.5);
  }
  .oip-cta-outline {
    border:2px solid #00b5c8; color:#00b5c8;
    padding:12px 30px; border-radius:8px;
    font-weight:600; font-size:15px;
    text-decoration:none; display:inline-block;
    transition: background 0.25s, color 0.25s, transform 0.2s;
  }
  .oip-cta-outline:hover { background:#00b5c8; color:#fff; transform:translateY(-2px); }

  .oip-service-card {
    background:#fff; border-radius:16px; padding:30px 22px;
    text-align:center; box-shadow:0 4px 24px rgba(0,0,0,0.07);
    transition: transform 0.3s, box-shadow 0.3s;
    border-top:3px solid transparent;
  }
  .oip-service-card:hover {
    transform:translateY(-8px);
    box-shadow:0 18px 44px rgba(0,181,200,0.2);
    border-top-color:#00b5c8;
  }
  .oip-adv-slide {
    display:flex; gap:16px; align-items:flex-start;
    background:#fff; border-radius:14px; padding:20px 22px;
    box-shadow:0 4px 18px rgba(0,0,0,0.06);
    transition:transform 0.25s; cursor:default;
  }
  .oip-adv-slide:hover { transform:translateX(6px); }

  .oip-step-card { transition: transform 0.3s; }
  .oip-step-card:hover { transform:translateY(-6px); }
  .oip-step-img { transition: transform 0.4s; }
  .oip-step-card:hover .oip-step-img { transform:scale(1.08); }

  .oip-img-circle {
    border-radius:50%; overflow:hidden;
    box-shadow: 0 0 0 0 rgba(0,181,200,0.4);
    animation: dotPulse 3.5s ease-in-out infinite;
  }
  .oip-img-square {
    border-radius:20px; overflow:hidden;
    box-shadow:0 20px 60px rgba(0,0,0,0.14);
  }
  .oip-img-blob {
    border-radius:60% 40% 55% 45% / 50% 60% 40% 50%;
    overflow:hidden;
    box-shadow:0 20px 60px rgba(0,181,200,0.22);
  }
  .oip-stat-badge {
    position:absolute; background:#fff; border-radius:14px;
    padding:12px 18px; box-shadow:0 8px 28px rgba(0,0,0,0.12);
    display:flex; align-items:center; gap:10px;
    animation:fadeUp 1s ease forwards;
  }
  .oip-feature-row {
    display:flex; gap:14px; align-items:flex-start; margin-bottom:18px;
  }
  .oip-feature-icon {
    width:38px; height:38px; border-radius:10px;
    background:#e6f9fb; display:flex; align-items:center;
    justify-content:center; flex-shrink:0;
  }
  .oip-faq-btn {
    width:100%; background:none; border:none; padding:20px 0;
    cursor:pointer; display:flex; justify-content:space-between;
    align-items:center; text-align:left;
  }
`;

export const OrthoIpd = () => {
  const [active, setActive] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      initials: "A.K.",
      name: "A. Kumar",
      role: "Parent of Patient, Cuttack",
      text: "We were so worried about my son's sports injury, but the doctors in your department in Cuttack were amazing. They gave us a clear plan and the recovery has been remarkable. We are so thankful for their expertise.",
    },
    {
      initials: "R.P.",
      name: "R. Panda",
      role: "Spinal Surgery Patient, Puri",
      text: "The care after my spinal surgery was exceptional. The nurses were attentive and compassionate, and the physical therapy sessions were invaluable. I'm now pain-free and regaining my independence.",
    },
    {
      initials: "S.M.",
      name: "S. Mohanty",
      role: "Patient, Bhubaneswar",
      text: "After my knee replacement surgery I was nervous about recovery. The orthopaedic team here provided outstanding post-operative care and rehabilitation. I'm walking freely again thanks to their dedicated support.",
    },
  ];

  const faqs = [
    {
      q: "What conditions do you treat in your orthopaedic department?",
      a: "Our Ortho IPD treats a comprehensive range of bone, joint, and musculoskeletal conditions including fractures, joint replacement (knee, hip, shoulder), sports injuries, spinal disorders (disc herniation, scoliosis, stenosis), ligament and tendon injuries, arthritis, bone infections, and congenital bone deformities. Both surgical and non-surgical treatment options are available.",
    },
    {
      q: "What is the admission process for the department?",
      a: "Admission begins with an outpatient consultation with one of our orthopaedic surgeons. Following assessment and any required diagnostic imaging, a treatment plan is discussed. If surgery or inpatient care is recommended, our team will guide you through the pre-admission process including blood tests, anaesthesia review, and scheduling. Emergency admissions are also handled 24/7.",
    },
    {
      q: "Do you offer rehabilitation services?",
      a: "Yes, comprehensive rehabilitation is a core part of our orthopaedic care. We have dedicated physiotherapists and occupational therapists who begin rehabilitation programmes from the first day post-surgery. Our rehab programmes are tailored to each patient's surgery and recovery goals, covering mobility, strength, pain management, and independent living skills.",
    },
    {
      q: "What type of technology do you use for diagnosis?",
      a: "Our department uses the latest diagnostic imaging including digital X-ray, CT scanning, MRI, and ultrasound for musculoskeletal assessment. We also use arthroscopic technology for minimally invasive diagnostic procedures. Bone density scanning (DEXA) is available for osteoporosis assessment. All imaging is reviewed by specialist radiologists working alongside our orthopaedic team.",
    },
  ];

  return (
    <>
      <CustomCursor />
      <style>{subpagesHomeAlignCss}</style>
      <style>{extraCss}</style>
      <div className="page-wrapper">
        <SiteHeader />
        <div className="oip-page lt-home-type">

          {/* ══════════════════════════════════════════
              HERO
          ══════════════════════════════════════════ */}
          <section style={{
            position:"relative", overflow:"hidden",
            background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 45%,#006e80 100%)",
            padding:"100px 0 80px",
          }}>
            <div style={{ position:"absolute",top:-60,right:-60,width:320,height:320,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-80,left:-40,width:280,height:280,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center" }}>

                {/* LEFT — text */}
                <div style={{ animation:"fadeUp 0.9s ease both" }}>
                  <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 16px",marginBottom:20 }}>
                    <i className="fas fa-bone" style={{ color:S.teal,fontSize:13 }} />
                    <span style={{ color:S.teal,fontWeight:600,fontSize:13,letterSpacing:"0.05em" }}>Ortho IPD</span>
                  </div>
                  <h1 style={{ color:"#fff",fontSize:"clamp(28px,4vw,52px)",fontWeight:800,lineHeight:1.18,marginBottom:18 }}>
                    Advanced{" "}
                    <span style={{
                      background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",
                      WebkitBackgroundClip:"text",
                      WebkitTextFillColor:"transparent",
                      backgroundClip:"text",
                    }}>
                      Orthopedic Care,
                    </span>
                    <br />In a Healing Environment
                  </h1>
                  <p style={{ color:"rgba(255,255,255,0.75)",maxWidth:520,marginBottom:36,lineHeight:1.8,fontSize:16 }}>
                    Our dedicated indoor patient department provides specialized diagnostics, advanced surgical care, and expert rehabilitation for a full spectrum of orthopaedic conditions.
                  </p>
                  <div style={{ display:"flex",gap:14,flexWrap:"wrap" }}>
                    <a href="#" className="oip-cta-primary">
                      <i className="fas fa-file-medical" style={{ marginRight:8 }} />Request Admission Information
                    </a>
                    <a href="#" className="oip-cta-outline" style={{ color:"rgba(255,255,255,0.9)",borderColor:"rgba(255,255,255,0.35)" }}>
                      <i className="fas fa-info-circle" style={{ marginRight:8 }} />Learn More
                    </a>
                  </div>

                  {/* mini stats */}
                  <div style={{ display:"flex",gap:28,marginTop:44,flexWrap:"wrap" }}>
                    {[
                      { icon:"fa-user-doctor", val:"40+",  label:"Ortho Surgeons" },
                      { icon:"fa-clock",       val:"24/7", label:"Surgical Monitoring" },
                      { icon:"fa-person-walking", val:"8000+", label:"Surgeries Done" },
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
                    <div className="oip-img-circle" style={{ width:"100%",height:"100%",border:"4px solid rgba(0,181,200,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                        alt="Orthopaedic care department"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div className="oip-stat-badge" style={{ bottom:28,left:-28 }}>
                      <i className="fas fa-shield-heart" style={{ color:S.teal,fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>Expert Surgeons</div>
                        <div style={{ fontSize:11,color:S.gray }}>Board-Certified Team</div>
                      </div>
                    </div>
                    <div className="oip-stat-badge" style={{ top:28,right:-28 }}>
                      <i className="fas fa-award" style={{ color:"#f59e0b",fontSize:22 }} />
                      <div>
                        <div style={{ fontWeight:700,fontSize:13,color:S.blue }}>NABH Accredited</div>
                        <div style={{ fontSize:11,color:S.gray }}>Certified Department</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 2 — Advanced Diagnostics
              LEFT image · RIGHT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT image — square */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="oip-img-square" style={{ width:"100%",maxWidth:460,aspectRatio:"4/3" }}>
                      <img
                        src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&q=80"
                        alt="Advanced orthopaedic diagnostics"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",bottom:-20,left:-20,width:110,height:110,borderRadius:16,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14,zIndex:0 }} />
                    <div style={{ position:"absolute",top:-16,right:-16,width:76,height:76,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2 }}>
                      <i className="fas fa-x-ray" style={{ color:S.teal,fontSize:26 }} />
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT text */}
                <SlideIn from="right" delay={0.1}>
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-stethoscope" style={{ marginRight:6 }} />Surgical Excellence
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16,lineHeight:1.25 }}>
                      Advanced Diagnostics and Expert Surgical Care
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:28,fontSize:15 }}>
                      Our orthopaedic department is equipped with state-of-the-art facilities and staffed by a highly experienced team of surgeons and medical professionals, dedicated to treating a broad spectrum of bone and joint conditions.
                    </p>
                    {[
                      { icon:"fa-user-doctor",    label:"Specialised Surgical Team",       desc:"Our team includes board-certified orthopaedic surgeons and highly trained nurses." },
                      { icon:"fa-microscope",     label:"Advanced Diagnostics",            desc:"We utilise modern imaging and diagnostic tools to ensure accurate assessments." },
                      { icon:"fa-person-walking", label:"Comprehensive Rehabilitation",    desc:"We provide expert post-operative physical therapy for a successful recovery." },
                    ].map((f,i) => (
                      <div key={i} className="oip-feature-row">
                        <div className="oip-feature-icon">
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

              {/* 4-service cards */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:22,marginTop:64 }}>
                {[
                  { icon:"fa-joint",           title:"Joint Replacement Surgery",  desc:"Specialised procedures for knee, hip, and shoulder joint replacement.",         grad:"linear-gradient(135deg,#e6f9fb,#b8f0f7)" },
                  { icon:"fa-bone",            title:"Fracture Management",        desc:"Expert care for all types of fractures, from diagnosis to complete healing.",   grad:"linear-gradient(135deg,#fff3e0,#ffe0b2)" },
                  { icon:"fa-person-running",  title:"Sports Injury Treatment",    desc:"Specialised care for athletes, including ligament and tendon repairs.",         grad:"linear-gradient(135deg,#f3e5f5,#e1bee7)" },
                  { icon:"fa-spine",           title:"Spinal Disorder Care",       desc:"Advanced diagnostics and treatment for back pain, disc issues, and spinal conditions.", grad:"linear-gradient(135deg,#e8f5e9,#c8e6c9)" },
                ].map((s,i) => (
                  <AnimatedSection key={i} delay={i*0.1}>
                    <div className="oip-service-card">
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

          {/* ══════════════════════════════════════════
              SECTION 3 — Advantages
              RIGHT image · LEFT text
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:`linear-gradient(135deg,#f0fbfd 0%,${S.lightGray} 100%)` }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT text */}
                <SlideIn from="left">
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-star" style={{ marginRight:6 }} />Our Advantages
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:16 }}>
                      The Advantages of Our Orthopedic Department
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.9,marginBottom:34,fontSize:15 }}>
                      We provide a comprehensive, dedicated environment for orthopaedic care, ensuring the best possible outcomes for our patients.
                    </p>
                    <div style={{ display:"flex",flexDirection:"column",gap:20 }}>
                      {[
                        { icon:"fa-clock",        title:"24/7 Expert Surgical Monitoring",  desc:"Our in-house team of orthopaedic surgeons and specialised nurses provides continuous post-operative monitoring and immediate response to any changes in a patient's condition." },
                        { icon:"fa-people-group", title:"Collaborative Specialist Care",    desc:"Patients benefit from a multidisciplinary team, including surgeons, physiotherapists, and nurses that all work together on a single, comprehensive treatment plan." },
                        { icon:"fa-heart-circle-check", title:"Rapid Rehabilitation & Recovery", desc:"Our in-house physical therapy programmes are designed for a swift recovery, helping patients regain strength and mobility quickly and safely." },
                      ].map((b,i) => (
                        <div key={i} className="oip-adv-slide">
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
                    <div className="oip-img-blob" style={{ width:440,height:440 }}>
                      <img
                        src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=700&q=80"
                        alt="Collaborative orthopaedic care"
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

          {/* ══════════════════════════════════════════
              SECTION 4 — 4-Step Path (with images)
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <AnimatedSection>
                <div style={{ textAlign:"center",marginBottom:60 }}>
                  <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                    <i className="fas fa-route" style={{ marginRight:6 }} />Patient Journey
                  </div>
                  <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
                    Your Path to Quality Orthopedic Care
                  </h2>
                  <p style={{ color:S.gray,maxWidth:480,margin:"0 auto",lineHeight:1.8 }}>
                    We've designed a clear and supportive process to ensure a smooth transition for patients and their families.
                  </p>
                </div>
              </AnimatedSection>

              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24,position:"relative" }}>
                <div style={{ position:"absolute",top:80,left:"12%",right:"12%",height:3,background:`linear-gradient(to right,${S.teal},${S.tealDark})`,opacity:0.2,borderRadius:2,zIndex:0 }} />
                {[
                  { icon:"fa-phone-volume",       title:"Initial Consultation",     desc:"A comprehensive discussion to understand the patient's condition, medical history, and specific needs.",                                   img:"https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80", bg:"#e6f9fb" },
                  { icon:"fa-clipboard-list",     title:"Admission & Evaluation",   desc:"Our team reviews medical records and performs a thorough evaluation to create a personalised treatment plan.",                            img:"https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=400&q=80", bg:"#fff3e0" },
                  { icon:"fa-scalpel",            title:"Dedicated Treatment",      desc:"The patient is admitted to our operations department, where they receive continuous care, manage, and monitoring.",                       img:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80", bg:"#f3e5f5" },
                  { icon:"fa-person-walking-with-cane", title:"Recovery & Rehabilitation", desc:"We work closely with the patient and provide expert physical therapy to ensure a smooth and full recovery.",                      img:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80", bg:"#e8f5e9" },
                ].map((s,i) => (
                  <AnimatedSection key={i} delay={i*0.12}>
                    <div className="oip-step-card" style={{ background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,0.08)",position:"relative",zIndex:1 }}>
                      <div style={{ width:"100%",height:140,overflow:"hidden",position:"relative" }}>
                        <img
                          className="oip-step-img"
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

          {/* ══════════════════════════════════════════
              SECTION 5 — Testimonials
              LEFT image · RIGHT slider
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 60%,#006e80 100%)",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(0,181,200,0.1)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-60,width:260,height:260,borderRadius:"50%",background:"rgba(0,181,200,0.07)",pointerEvents:"none" }} />

            <div className="container" style={{ position:"relative",zIndex:1 }}>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"center" }}>

                {/* LEFT — circle image */}
                <SlideIn from="left">
                  <div style={{ position:"relative",display:"flex",justifyContent:"center" }}>
                    <div className="oip-img-circle" style={{ width:400,height:400,border:"4px solid rgba(0,181,200,0.5)" }}>
                      <img
                        src="https://images.unsplash.com/photo-1530026405186-ed1f139313f4?w=600&q=80"
                        alt="Orthopaedic patient recovery"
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
                      <i className="fas fa-quote-left" style={{ marginRight:6 }} />Patient Stories
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:"#fff",marginBottom:14 }}>
                      Stories of Successful Recovery
                    </h2>
                    <p style={{ color:"rgba(255,255,255,0.65)",lineHeight:1.8,marginBottom:34 }}>
                      Hear from patients and families who have found compassionate and expert orthopaedic care in our dedicated department.
                    </p>

                    <div style={{ background:"rgba(255,255,255,0.08)",backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.15)",borderRadius:16,padding:"28px 28px 24px" }}>
                      <i className="fas fa-quote-left" style={{ color:S.teal,fontSize:24,marginBottom:14,display:"block" }} />
                      <p style={{ color:"rgba(255,255,255,0.88)",fontSize:15,lineHeight:1.9,marginBottom:24 }}>
                        {testimonials[active].text}
                      </p>
                      <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                        <div style={{ width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"#fff",fontSize:13 }}>
                          {testimonials[active].initials}
                        </div>
                        <div>
                          <div style={{ fontWeight:700,color:"#fff",fontSize:14 }}>{testimonials[active].name}</div>
                          <div style={{ color:S.teal,fontSize:12 }}>{testimonials[active].role}</div>
                        </div>
                      </div>
                    </div>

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

          {/* ══════════════════════════════════════════
              SECTION 6 — FAQ
              RIGHT image · LEFT FAQ
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"#fff" }}>
            <div className="container">
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:70,alignItems:"start" }}>

                {/* LEFT — FAQ */}
                <SlideIn from="left">
                  <div>
                    <div style={{ color:S.teal,fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>
                      <i className="fas fa-circle-question" style={{ marginRight:6 }} />FAQs
                    </div>
                    <h2 style={{ fontSize:"clamp(22px,3vw,34px)",fontWeight:800,color:S.blue,marginBottom:14 }}>
                      Your Questions, Answered
                    </h2>
                    <p style={{ color:S.gray,lineHeight:1.8,marginBottom:36,fontSize:15 }}>
                      We are here to provide clarity and reassurance. Here are answers to some of the most common questions about our department.
                    </p>
                    <div>
                      {faqs.map((f,i) => (
                        <div key={i} style={{ borderBottom:"1px solid #e8eef3" }}>
                          <button className="oip-faq-btn" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                            <span style={{ fontWeight:600,color:openFaq===i?S.teal:S.blue,fontSize:15,transition:"color 0.2s" }}>{f.q}</span>
                            <span style={{ width:28,height:28,borderRadius:"50%",background:openFaq===i?S.teal:S.tealLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginLeft:16,transition:"background 0.2s" }}>
                              <i className={`fas fa-chevron-${openFaq===i?"up":"down"}`} style={{ color:openFaq===i?"#fff":S.teal,fontSize:11 }} />
                            </span>
                          </button>
                          {openFaq===i && (
                            <div style={{ paddingBottom:20,color:S.gray,lineHeight:1.8,fontSize:14,animation:"fadeUp 0.3s ease" }}>
                              {f.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </SlideIn>

                {/* RIGHT image — square */}
                <SlideIn from="right" delay={0.1}>
                  <div style={{ position:"relative",display:"flex",justifyContent:"center",alignItems:"center" }}>
                    <div className="oip-img-square" style={{ width:"100%",maxWidth:440,aspectRatio:"3/4" }}>
                      <img
                        src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80"
                        alt="Orthopaedic FAQ"
                        style={{ width:"100%",height:"100%",objectFit:"cover" }}
                        onError={(e)=>{ e.target.style.display="none"; }}
                      />
                    </div>
                    <div style={{ position:"absolute",top:-16,left:-16,width:88,height:88,borderRadius:20,background:`linear-gradient(135deg,${S.teal},${S.tealDark})`,opacity:0.14 }} />
                    <div style={{ position:"absolute",bottom:-16,right:-16,width:68,height:68,borderRadius:14,background:S.tealLight,border:`2px solid ${S.teal}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
                      <i className="fas fa-headset" style={{ color:S.teal,fontSize:24 }} />
                    </div>
                  </div>
                </SlideIn>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 7 — CTA
          ══════════════════════════════════════════ */}
          <section style={{ padding:"90px 0",background:"linear-gradient(135deg,#0a2a52 0%,#1a3c6e 50%,#006e80 100%)",textAlign:"center",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(0,181,200,0.12)",pointerEvents:"none" }} />
            <div style={{ position:"absolute",bottom:-60,left:-40,width:240,height:240,borderRadius:"50%",background:"rgba(0,181,200,0.08)",pointerEvents:"none" }} />

            <div className="container" style={{ position:"relative",zIndex:1 }}>
              <AnimatedSection>
                <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,181,200,0.18)",border:"1px solid rgba(0,181,200,0.4)",borderRadius:30,padding:"6px 18px",marginBottom:22 }}>
                  <i className="fas fa-hospital" style={{ color:S.teal,fontSize:13 }} />
                  <span style={{ color:S.teal,fontWeight:600,fontSize:13 }}>Take the Next Step</span>
                </div>
                <h2 style={{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,color:"#fff",marginBottom:14,lineHeight:1.2 }}>
                  Ready to Take the Next Step Towards
                  <br />
                  <span style={{ background:"linear-gradient(90deg,#00b5c8,#4dd9e8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
                    Mobility and Health?
                  </span>
                </h2>
                <p style={{ color:"rgba(255,255,255,0.65)",maxWidth:520,margin:"0 auto 40px",lineHeight:1.8,fontSize:16 }}>
                  Our expert orthopaedic team is here to provide the compassionate and advanced care you need. Contact us today to discuss your treatment options or to book a consultation.
                </p>
                <div style={{ display:"flex",gap:18,justifyContent:"center",flexWrap:"wrap" }}>
                  <a href="#" className="oip-cta-primary" style={{ fontSize:16,padding:"15px 42px" }}>
                    <i className="fas fa-file-medical" style={{ marginRight:10 }} />Request Admission Information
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