// import React, { useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
// import { LineIconCheck } from "../components/PageLineIcons";

// /* ─── Inline styles (no extra CSS file needed) ─── */
// const styles = `
//   @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Playfair+Display:wght@700;800&display=swap');

//   .hp-root * { box-sizing: border-box; }

//   /* ── Hero ── */
//   .hp-hero {
//     padding: 80px 0 60px;
//     background: #fff;
//     overflow: hidden;
//   }
//   .hp-hero .hp-container {
//     max-width: 1140px;
//     margin: 0 auto;
//     padding: 0 20px;
//     display: flex;
//     align-items: center;
//     gap: 48px;
//   }
//   .hp-hero-text { flex: 1 1 50%; }
//   .hp-hero-text h1 {
//     font-family: 'Playfair Display', serif;
//     font-size: clamp(28px, 4vw, 46px);
//     line-height: 1.2;
//     color: #222;
//     margin: 0 0 20px;
//   }
//   .hp-hero-text h1 span { color: #00b4d8; }
//   .hp-hero-text p {
//     font-family: 'Nunito', sans-serif;
//     font-size: 15px;
//     color: #666;
//     line-height: 1.7;
//     max-width: 440px;
//   }
//   .hp-hero-img-wrap {
//     flex: 1 1 45%;
//     position: relative;
//   }
//   .hp-hero-img-wrap img {
//     width: 100%;
//     border-radius: 16px;
//     display: block;
//     object-fit: cover;
//     animation: hp-float 4s ease-in-out infinite;
//     box-shadow: 0 20px 60px rgba(0,180,216,0.18);
//   }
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

//   /* ── Stats row ── */
//   .hp-stats {
//     background: #f7fbfe;
//     padding: 56px 0;
//   }
//   .hp-stats .hp-container {
//     max-width: 1140px;
//     margin: 0 auto;
//     padding: 0 20px;
//     display: grid;
//     grid-template-columns: repeat(4, 1fr);
//     gap: 24px;
//     text-align: center;
//   }
//   .hp-stat-card {
//     background: #fff;
//     border-radius: 14px;
//     padding: 30px 20px;
//     box-shadow: 0 4px 24px rgba(0,0,0,0.06);
//     transition: transform 0.3s, box-shadow 0.3s;
//   }
//   .hp-stat-card:hover {
//     transform: translateY(-6px);
//     box-shadow: 0 12px 40px rgba(0,180,216,0.15);
//   }
//   .hp-stat-icon {
//     width: 54px; height: 54px;
//     border-radius: 50%;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     display: flex; align-items: center; justify-content: center;
//     margin: 0 auto 14px;
//     font-size: 22px;
//     color: #fff;
//   }
//   .hp-stat-number {
//     font-family: 'Playfair Display', serif;
//     font-size: 32px;
//     font-weight: 800;
//     color: #0077b6;
//     line-height: 1;
//   }
//   .hp-stat-label {
//     font-family: 'Nunito', sans-serif;
//     font-size: 13px;
//     color: #888;
//     margin-top: 6px;
//   }

//   /* ── Services grid ── */
//   .hp-services {
//     padding: 72px 0;
//     background: #fff;
//   }
//   .hp-services .hp-container {
//     max-width: 1140px;
//     margin: 0 auto;
//     padding: 0 20px;
//   }
//   .hp-section-header {
//     text-align: center;
//     margin-bottom: 48px;
//   }
//   .hp-tag {
//     display: inline-block;
//     background: #e8f7fb;
//     color: #00b4d8;
//     font-family: 'Nunito', sans-serif;
//     font-size: 12px;
//     font-weight: 700;
//     letter-spacing: 1.5px;
//     text-transform: uppercase;
//     padding: 4px 14px;
//     border-radius: 20px;
//     margin-bottom: 12px;
//   }
//   .hp-section-header h2 {
//     font-family: 'Playfair Display', serif;
//     font-size: clamp(22px, 3vw, 36px);
//     color: #1a2e44;
//     margin: 0;
//   }
//   .hp-section-header h2 span { color: #00b4d8; }
//   .hp-services-grid {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 24px;
//   }
//   .hp-service-card {
//     border: 1px solid #e8f0f5;
//     border-radius: 16px;
//     padding: 28px 24px;
//     transition: all 0.3s;
//     position: relative;
//     overflow: hidden;
//   }
//   .hp-service-card::before {
//     content: '';
//     position: absolute;
//     top: 0; left: 0; right: 0;
//     height: 3px;
//     background: linear-gradient(90deg,#00b4d8,#0077b6);
//     transform: scaleX(0);
//     transition: transform 0.3s;
//     transform-origin: left;
//   }
//   .hp-service-card:hover::before { transform: scaleX(1); }
//   .hp-service-card:hover {
//     box-shadow: 0 8px 32px rgba(0,180,216,0.12);
//     transform: translateY(-4px);
//   }
//   .hp-service-card .s-icon { font-size: 24px; margin-bottom: 14px; color: #00b4d8; }
//   .hp-service-card h3 {
//     font-family: 'Nunito', sans-serif;
//     font-size: 16px; font-weight: 800;
//     color: #1a2e44; margin: 0 0 8px;
//   }
//   .hp-service-card p {
//     font-family: 'Nunito', sans-serif;
//     font-size: 13px; color: #888; line-height: 1.6; margin: 0;
//   }

//   /* ── Testimonials ── */
//   .hp-testimonials {
//     background: #f7fbfe;
//     padding: 72px 0;
//     overflow: hidden;
//   }
//   .hp-testimonials .hp-container {
//     max-width: 1140px;
//     margin: 0 auto;
//     padding: 0 20px;
//     position: relative;
//   }
//   .hp-testi-track-wrap { overflow: hidden; border-radius: 16px; }
//   .hp-testi-track {
//     display: flex;
//     transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
//   }
//   .hp-testi-card {
//     flex: 0 0 100%;
//     background: #fff;
//     border-radius: 16px;
//     padding: 40px 40px 36px;
//     box-shadow: 0 4px 32px rgba(0,0,0,0.07);
//     display: flex;
//     gap: 32px;
//     align-items: flex-start;
//   }
//   .hp-testi-avatar-placeholder {
//     width: 72px; height: 72px; border-radius: 50%;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     display: flex; align-items: center; justify-content: center;
//     color: #fff; font-size: 26px; font-family: 'Playfair Display', serif;
//     border: 3px solid #00b4d8; flex-shrink: 0;
//   }
//   .hp-testi-body { flex: 1; }
//   .hp-testi-quote {
//     font-size: 40px; color: #00b4d8; line-height: 1;
//     font-family: 'Playfair Display', serif; margin-bottom: 8px;
//   }
//   .hp-testi-text {
//     font-family: 'Nunito', sans-serif;
//     font-size: 15px; color: #555; line-height: 1.75;
//     margin: 0 0 18px; font-style: italic;
//   }
//   .hp-testi-name {
//     font-family: 'Nunito', sans-serif;
//     font-size: 15px; font-weight: 800; color: #1a2e44;
//   }
//   .hp-testi-role {
//     font-family: 'Nunito', sans-serif;
//     font-size: 12px; color: #00b4d8; margin-top: 2px;
//   }
//   .hp-testi-stars { color: #f4a400; font-size: 15px; margin-bottom: 4px; }
//   .hp-arrow {
//     position: absolute;
//     top: 50%; transform: translateY(-50%);
//     background: #fff; border: none; border-radius: 50%;
//     width: 44px; height: 44px;
//     box-shadow: 0 4px 18px rgba(0,0,0,0.12);
//     cursor: pointer; font-size: 18px;
//     display: flex; align-items: center; justify-content: center;
//     color: #0077b6;
//     transition: background 0.2s, color 0.2s;
//     z-index: 10;
//   }
//   .hp-arrow:hover { background: #00b4d8; color: #fff; }
//   .hp-arrow-left  { left: -22px; }
//   .hp-arrow-right { right: -22px; }
//   .hp-dots { display: flex; justify-content: center; gap: 8px; margin-top: 24px; }
//   .hp-dot {
//     width: 8px; height: 8px; border-radius: 50%;
//     background: #cde; border: none; cursor: pointer;
//     transition: background 0.3s, width 0.3s;
//     padding: 0;
//   }
//   .hp-dot.hp-dot-active { background: #00b4d8; width: 22px; border-radius: 4px; }

//   /* ── Why Partner ── */
//   .hp-why { background: #fff; padding: 72px 0; }
//   .hp-why .hp-container {
//     max-width: 1140px; margin: 0 auto; padding: 0 20px;
//     display: flex; gap: 56px; align-items: center;
//   }
//   .hp-why-img { flex: 1 1 45%; position: relative; }
//   .hp-why-img img {
//     width: 100%; border-radius: 16px;
//     box-shadow: 0 16px 48px rgba(0,0,0,0.1);
//     animation: hp-float 5s ease-in-out infinite;
//   }
//   .hp-why-badge {
//     position: absolute; bottom: -16px; right: -16px;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     color: #fff; padding: 16px 22px; border-radius: 14px;
//     font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700;
//     box-shadow: 0 8px 24px rgba(0,119,182,0.3);
//   }
//   .hp-why-badge span {
//     font-size: 26px; font-family: 'Playfair Display', serif; display: block;
//   }
//   .hp-why-text { flex: 1 1 50%; }
//   .hp-why-text h2 {
//     font-family: 'Playfair Display', serif;
//     font-size: clamp(22px,3vw,36px);
//     color: #1a2e44; margin: 0 0 20px;
//   }
//   .hp-why-text h2 span { color: #00b4d8; }
//   .hp-why-list { list-style: none; padding: 0; margin: 0 0 28px; }
//   .hp-why-list li {
//     display: flex; align-items: flex-start; gap: 12px;
//     font-family: 'Nunito', sans-serif; font-size: 14px; color: #555;
//     padding: 10px 0; border-bottom: 1px solid #f0f4f8;
//   }
//   .hp-why-list li:last-child { border-bottom: none; }
//   .hp-check {
//     width: 22px; height: 22px; border-radius: 50%;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     color: #fff; font-size: 12px;
//     display: flex; align-items: center; justify-content: center;
//     flex-shrink: 0; margin-top: 1px;
//   }
//   .hp-cta-btn {
//     display: inline-block;
//     background: linear-gradient(135deg,#00b4d8,#0077b6);
//     color: #fff; padding: 13px 32px; border-radius: 30px;
//     font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700;
//     text-decoration: none; border: none; cursor: pointer;
//     box-shadow: 0 6px 20px rgba(0,119,182,0.25);
//     transition: transform 0.2s, box-shadow 0.2s;
//   }
//   .hp-cta-btn:hover {
//     transform: translateY(-2px);
//     box-shadow: 0 10px 28px rgba(0,119,182,0.35);
//   }

//   /* ── Fade in on scroll ── */
//   .hp-fade { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
//   .hp-fade.hp-visible { opacity: 1; transform: translateY(0); }

//   /* ── Responsive ── */
//   @media (max-width: 900px) {
//     .hp-hero .hp-container,
//     .hp-why .hp-container { flex-direction: column; }
//     .hp-stats .hp-container { grid-template-columns: repeat(2,1fr); }
//     .hp-services-grid { grid-template-columns: repeat(2,1fr); }
//     .hp-testi-card { flex-direction: column; }
//     .hp-arrow-left  { left: 4px; }
//     .hp-arrow-right { right: 4px; }
//   }
//   @media (max-width: 600px) {
//     .hp-stats .hp-container,
//     .hp-services-grid { grid-template-columns: 1fr; }
//     .hp-why-badge { position: static; margin-top: 16px; display: inline-block; }
//   }
// `;

// const hospitalStyles = `${styles}\n${subpagesHomeAlignCss}`;

// /* ── Testimonial data ── */
// const testimonials = [
//   {
//     name: "Dr. Priya Sharma",
//     role: "Neurologist, Apollo Hospitals",
//     text: "Partnering with this healthcare network has transformed our patient care capabilities. The seamless referral system and collaborative approach to neurological treatments have significantly improved outcomes for our patients.",
//     stars: 5,
//     initial: "P",
//   },
//   {
//     name: "Mr. Rajesh Mohanty",
//     role: "CEO, Sunrise Diagnostics",
//     text: "The integration was smooth and the support team is outstanding. Our diagnostic partnership has allowed us to serve three times more patients in Bhubaneswar while maintaining the highest quality standards.",
//     stars: 5,
//     initial: "R",
//   },
//   {
//     name: "Dr. Anita Patel",
//     role: "Director, NeuroWell Clinic",
//     text: "What sets this network apart is their genuine commitment to patient-first care. The shared resources and training programs have elevated our entire clinical team's expertise enormously.",
//     stars: 5,
//     initial: "A",
//   },
// ];

// /* ── FadeSection ── */
// function FadeSection({ children, delay = 0 }) {
//   const ref = useRef(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           el.classList.add("hp-visible");
//           obs.disconnect();
//         }
//       },
//       { threshold: 0.12 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, []);
//   return (
//     <div ref={ref} className="hp-fade" style={{ transitionDelay: `${delay}ms` }}>
//       {children}
//     </div>
//   );
// }

// /* ── AnimatedCounter ── */
// function AnimatedCounter({ target }) {
//   const [count, setCount] = useState(0);
//   const ref = useRef(null);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           obs.disconnect();
//           let cur = 0;
//           const step = Math.max(1, Math.ceil(target / 60));
//           const timer = setInterval(() => {
//             cur += step;
//             if (cur >= target) { setCount(target); clearInterval(timer); }
//             else setCount(cur);
//           }, 25);
//         }
//       },
//       { threshold: 0.5 }
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [target]);
//   return <span ref={ref}>{count.toLocaleString()}</span>;
// }

// export const Hospital = () => {
//   const [slide, setSlide] = useState(0);
//   const total = testimonials.length;

//   const prev = () => setSlide((s) => (s - 1 + total) % total);
//   const next = () => setSlide((s) => (s + 1) % total);

//   useEffect(() => {
//     const t = setInterval(() => {
//       setSlide((s) => (s + 1) % total);
//     }, 5500);
//     return () => clearInterval(t);
//   }, [total]);

//   return (
//     <>
//       <CustomCursor />
//       <style>{hospitalStyles}</style>

//       <div className="page-wrapper">
//         <SiteHeader />
//         <div className="hp-root lt-home-type">

//         {/* ══ HERO ══ */}
//         <section className="hp-hero">
//           <div className="hp-container">
//             <div className="hp-hero-text">
//               <FadeSection delay={0}>
//                 <h1>
//                   Specialized <span>Neurological Care</span>,<br />
//                   In a Healing Environment
//                 </h1>
//                 <p>
//                   Our dedicated indoor patient department provides advanced diagnostics
//                   and expert treatment for a wide range of neurological conditions,
//                   ensuring compassionate and professional care for every patient.
//                 </p>
//               </FadeSection>
//             </div>

//             <FadeSection delay={150}>
//               <div className="hp-hero-img-wrap">
//                 <div className="hp-blob hp-blob-1" />
//                 <div className="hp-blob hp-blob-2" />
//                 <div className="hp-blob hp-blob-3" />
//                 <img
//                   src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80"
//                   alt="Doctor consulting patient"
//                 />
//               </div>
//             </FadeSection>
//           </div>
//         </section>

//         {/* ══ STATS ══ */}
//         <section className="hp-stats">
//           <div className="hp-container">
//             {[
//               { icon: "fas fa-hospital", value: 120, suffix: "+", label: "Partner Hospitals" },
//               { icon: "fas fa-user-md", value: 450, suffix: "+", label: "Expert Doctors" },
//               { icon: "fas fa-smile", value: 15000, suffix: "+", label: "Patients Served" },
//               { icon: "fas fa-award", value: 18, suffix: " Yrs", label: "Years of Excellence" },
//             ].map((s, i) => (
//               <FadeSection key={i} delay={i * 80}>
//                 <div className="hp-stat-card">
//                   <div className="hp-stat-icon"><i className={s.icon} aria-hidden /></div>
//                   <div className="hp-stat-number">
//                     <AnimatedCounter target={s.value} />{s.suffix}
//                   </div>
//                   <div className="hp-stat-label">{s.label}</div>
//                 </div>
//               </FadeSection>
//             ))}
//           </div>
//         </section>

//         {/* ══ SERVICES ══ */}
//         <section className="hp-services">
//           <div className="hp-container">
//             <FadeSection>
//               <div className="hp-section-header">
//                 <span className="hp-tag">Our Specialties</span>
//                 <h2>Comprehensive <span>Neurological</span> Services</h2>
//               </div>
//             </FadeSection>
//             <div className="hp-services-grid">
//               {[
//                 { icon: "fas fa-heartbeat", title: "Home Nursing", desc: "Professional nursing care delivered to your doorstep with clinical precision and warmth." },
//                 { icon: "fas fa-clipboard-list", title: "Patient Nexus", desc: "A unified patient coordination platform for seamless hospital-partner communication." },
//                 { icon: "fas fa-hands-helping", title: "Physiotherapy", desc: "Evidence-based rehabilitation programs tailored for neurological recovery journeys." },
//                 { icon: "fas fa-exclamation-triangle", title: "Emergency Critical Care", desc: "24/7 rapid-response teams with advanced life support infrastructure on standby." },
//                 { icon: "fas fa-vial", title: "Lab Test / Blood Tests", desc: "In-house and partner lab integrations for fast, accurate diagnostic reporting." },
//                 { icon: "fas fa-laptop-medical", title: "Nexus OPD Consultation", desc: "Virtual and in-person OPD sessions connected across our partner network." },
//               ].map((svc, i) => (
//                 <FadeSection key={i} delay={i * 60}>
//                   <div className="hp-service-card">
//                     <div className="s-icon"><i className={svc.icon} aria-hidden /></div>
//                     <h3>{svc.title}</h3>
//                     <p>{svc.desc}</p>
//                   </div>
//                 </FadeSection>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ TESTIMONIALS ══ */}
//         <section className="hp-testimonials">
//           <div className="hp-container">
//             <FadeSection>
//               <div className="hp-section-header">
//                 <span className="hp-tag">Testimonials</span>
//                 <h2>What Our <span>Partners</span> Say</h2>
//               </div>
//             </FadeSection>

//             <div style={{ position: "relative" }}>
//               <button className="hp-arrow hp-arrow-left" onClick={prev} aria-label="Previous">&#8249;</button>

//               <div className="hp-testi-track-wrap">
//                 <div
//                   className="hp-testi-track"
//                   style={{ transform: `translateX(-${slide * 100}%)` }}
//                 >
//                   {testimonials.map((t, i) => (
//                     <div className="hp-testi-card" key={i}>
//                       <div className="hp-testi-avatar-placeholder">{t.initial}</div>
//                       <div className="hp-testi-body">
//                         <div className="hp-testi-stars" aria-hidden>
//                           {Array.from({ length: t.stars }).map((_, si) => (
//                             <i key={si} className="fas fa-star" style={{ marginRight: 2 }} />
//                           ))}
//                         </div>
//                         <div className="hp-testi-quote">"</div>
//                         <p className="hp-testi-text">{t.text}</p>
//                         <div className="hp-testi-name">{t.name}</div>
//                         <div className="hp-testi-role">{t.role}</div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <button className="hp-arrow hp-arrow-right" onClick={next} aria-label="Next">&#8250;</button>
//             </div>

//             <div className="hp-dots">
//               {testimonials.map((_, i) => (
//                 <button
//                   key={i}
//                   className={`hp-dot${i === slide ? " hp-dot-active" : ""}`}
//                   onClick={() => setSlide(i)}
//                   aria-label={`Go to slide ${i + 1}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ══ WHY PARTNER ══ */}
//         <section className="hp-why">
//           <div className="hp-container">
//             <FadeSection delay={0}>
//               <div className="hp-why-img">
//                 <img
//                   src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80"
//                   alt="Healthcare team collaborating"
//                 />
//                 <div className="hp-why-badge">
//                   <span>100%</span> Patient Satisfaction
//                 </div>
//               </div>
//             </FadeSection>

//             <FadeSection delay={150}>
//               <div className="hp-why-text">
//                 <span className="hp-tag">Why Partner With Us</span>
//                 <h2>Building a Stronger <span>Healthcare</span> Ecosystem</h2>
//                 <ul className="hp-why-list">
//                   {[
//                     "Advanced diagnostic and treatment infrastructure available 24/7",
//                     "Dedicated partner liaison team for seamless coordination",
//                     "Shared EMR & patient management systems for real-time updates",
//                     "Ongoing training programs and CME sessions for partner staff",
//                     "Transparent revenue-sharing and referral models",
//                     "Accredited by leading national & international health bodies",
//                   ].map((item, i) => (
//                     <li key={i}>
//                       <span className="hp-check"><LineIconCheck size={11} stroke="#fff" /></span>
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//                 <button className="hp-cta-btn">Become a Partner</button>
//               </div>
//             </FadeSection>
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

// export default Hospital;




import React, { useState, useEffect, useRef } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
import { LineIconCheck } from "../components/PageLineIcons";

/* ─── Inline styles ─── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Playfair+Display:wght@700;800&display=swap');

  .hp-root * { box-sizing: border-box; }

  /* ── Hero ── */
  .hp-hero {
    padding: 80px 0 60px;
    background: linear-gradient(135deg, #f0faff 0%, #e8f7fb 50%, #fff 100%);
    overflow: hidden;
  }
  .hp-hero .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    align-items: center;
    gap: 48px;
  }
  .hp-hero-text { flex: 1 1 50%; }
  .hp-hero-text h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 4vw, 46px);
    line-height: 1.2;
    color: #222;
    margin: 0 0 20px;
  }
  .hp-hero-text h1 span { color: #00b4d8; }
  .hp-hero-text p {
    font-family: 'Nunito', sans-serif;
    font-size: 15px;
    color: #666;
    line-height: 1.7;
    max-width: 440px;
  }
  .hp-hero-img-wrap {
    flex: 1 1 45%;
    position: relative;
  }
  .hp-hero-img-wrap img {
    width: 100%;
    border-radius: 16px;
    display: block;
    object-fit: cover;
    animation: hp-float 4s ease-in-out infinite;
    box-shadow: 0 20px 60px rgba(0,180,216,0.18);
  }
  .hp-blob {
    position: absolute;
    border-radius: 50%;
    background: rgba(0,180,216,0.12);
    animation: hp-pulse 3s ease-in-out infinite;
    pointer-events: none;
  }
  .hp-blob-1 { width: 90px; height: 90px; top: -20px; left: -30px; animation-delay: 0s; }
  .hp-blob-2 { width: 55px; height: 55px; bottom: 20px; right: -15px; animation-delay: 1s; }
  .hp-blob-3 { width: 35px; height: 35px; bottom: -10px; left: 40px; animation-delay: 2s; }

  @keyframes hp-float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-12px); }
  }
  @keyframes hp-pulse {
    0%, 100% { transform: scale(1); opacity: 0.7; }
    50%       { transform: scale(1.15); opacity: 1; }
  }

  /* ── Stats row ── */
  .hp-stats {
    background: linear-gradient(135deg, #0077b6 0%, #00b4d8 50%, #0096c7 100%);
    padding: 56px 0;
  }
  .hp-stats .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    text-align: center;
  }
  .hp-stat-card {
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.25);
    border-radius: 14px;
    padding: 30px 20px;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .hp-stat-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.15);
    background: rgba(255,255,255,0.22);
  }
  .hp-stat-icon {
    width: 54px; height: 54px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    border: 2px solid rgba(255,255,255,0.4);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px;
    font-size: 22px;
    color: #fff;
  }
  .hp-stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 800;
    color: #fff;
    line-height: 1;
  }
  .hp-stat-label {
    font-family: 'Nunito', sans-serif;
    font-size: 13px;
    color: rgba(255,255,255,0.8);
    margin-top: 6px;
  }

  /* ── Services grid ── */
  .hp-services {
    padding: 72px 0;
    background: #fff;
  }
  .hp-services .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
  }
  .hp-section-header {
    text-align: center;
    margin-bottom: 48px;
  }
  .hp-tag {
    display: inline-block;
    background: #e8f7fb;
    color: #00b4d8;
    font-family: 'Nunito', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 4px 14px;
    border-radius: 20px;
    margin-bottom: 12px;
  }
  .hp-section-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px, 3vw, 36px);
    color: #1a2e44;
    margin: 0;
  }
  .hp-section-header h2 span { color: #00b4d8; }
  .hp-services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .hp-service-card {
    border: 1px solid #e8f0f5;
    border-radius: 16px;
    padding: 28px 24px;
    transition: all 0.3s;
    position: relative;
    overflow: hidden;
    background: #fff;
  }
  .hp-service-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg,#00b4d8,#0077b6);
    transform: scaleX(0);
    transition: transform 0.3s;
    transform-origin: left;
  }
  .hp-service-card:hover::before { transform: scaleX(1); }
  .hp-service-card:hover {
    box-shadow: 0 8px 32px rgba(0,180,216,0.12);
    transform: translateY(-4px);
  }
  .hp-service-card .s-icon { font-size: 24px; margin-bottom: 14px; color: #00b4d8; }
  .hp-service-card h3 {
    font-family: 'Nunito', sans-serif;
    font-size: 16px; font-weight: 800;
    color: #1a2e44; margin: 0 0 8px;
  }
  .hp-service-card p {
    font-family: 'Nunito', sans-serif;
    font-size: 13px; color: #888; line-height: 1.6; margin: 0;
  }

  /* ── Testimonials ── */
  .hp-testimonials {
    background: linear-gradient(135deg, #f0faff 0%, #e8f7fb 100%);
    padding: 72px 0;
    overflow: hidden;
  }
  .hp-testimonials .hp-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
    position: relative;
  }
  .hp-testi-track-wrap { overflow: hidden; border-radius: 16px; }
  .hp-testi-track {
    display: flex;
    transition: transform 0.5s cubic-bezier(0.4,0,0.2,1);
  }
  .hp-testi-card {
    flex: 0 0 100%;
    background: #fff;
    border-radius: 16px;
    padding: 40px 40px 36px;
    box-shadow: 0 4px 32px rgba(0,0,0,0.07);
    display: flex;
    gap: 32px;
    align-items: flex-start;
  }
  .hp-testi-avatar-placeholder {
    width: 72px; height: 72px; border-radius: 50%;
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 26px; font-family: 'Playfair Display', serif;
    border: 3px solid #00b4d8; flex-shrink: 0;
  }
  .hp-testi-body { flex: 1; }
  .hp-testi-quote {
    font-size: 40px; color: #00b4d8; line-height: 1;
    font-family: 'Playfair Display', serif; margin-bottom: 8px;
  }
  .hp-testi-text {
    font-family: 'Nunito', sans-serif;
    font-size: 15px; color: #555; line-height: 1.75;
    margin: 0 0 18px; font-style: italic;
  }
  .hp-testi-name {
    font-family: 'Nunito', sans-serif;
    font-size: 15px; font-weight: 800; color: #1a2e44;
  }
  .hp-testi-role {
    font-family: 'Nunito', sans-serif;
    font-size: 12px; color: #00b4d8; margin-top: 2px;
  }
  .hp-testi-stars { color: #f4a400; font-size: 15px; margin-bottom: 4px; }
  .hp-arrow {
    position: absolute;
    top: 50%; transform: translateY(-50%);
    background: #fff; border: none; border-radius: 50%;
    width: 44px; height: 44px;
    box-shadow: 0 4px 18px rgba(0,0,0,0.12);
    cursor: pointer; font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    color: #0077b6;
    transition: background 0.2s, color 0.2s;
    z-index: 10;
  }
  .hp-arrow:hover { background: #00b4d8; color: #fff; }
  .hp-arrow-left  { left: -22px; }
  .hp-arrow-right { right: -22px; }
  .hp-dots { display: flex; justify-content: center; gap: 8px; margin-top: 24px; }
  .hp-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #cde; border: none; cursor: pointer;
    transition: background 0.3s, width 0.3s;
    padding: 0;
  }
  .hp-dot.hp-dot-active { background: #00b4d8; width: 22px; border-radius: 4px; }

  /* ── Why Partner ── */
  .hp-why { background: #fff; padding: 72px 0; }
  .hp-why .hp-container {
    max-width: 1140px; margin: 0 auto; padding: 0 20px;
    display: flex; gap: 56px; align-items: center;
  }
  .hp-why-img { flex: 1 1 45%; position: relative; }
  .hp-why-img img {
    width: 100%; border-radius: 16px;
    box-shadow: 0 16px 48px rgba(0,0,0,0.1);
    animation: hp-float 5s ease-in-out infinite;
  }
  .hp-why-badge {
    position: absolute; bottom: -16px; right: -16px;
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    color: #fff; padding: 16px 22px; border-radius: 14px;
    font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700;
    box-shadow: 0 8px 24px rgba(0,119,182,0.3);
  }
  .hp-why-badge span {
    font-size: 26px; font-family: 'Playfair Display', serif; display: block;
  }
  .hp-why-text { flex: 1 1 50%; }
  .hp-why-text h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px,3vw,36px);
    color: #1a2e44; margin: 0 0 20px;
  }
  .hp-why-text h2 span { color: #00b4d8; }
  .hp-why-list { list-style: none; padding: 0; margin: 0 0 28px; }
  .hp-why-list li {
    display: flex; align-items: flex-start; gap: 12px;
    font-family: 'Nunito', sans-serif; font-size: 14px; color: #555;
    padding: 10px 0; border-bottom: 1px solid #f0f4f8;
  }
  .hp-why-list li:last-child { border-bottom: none; }
  .hp-check {
    width: 22px; height: 22px; border-radius: 50%;
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    color: #fff; font-size: 12px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; margin-top: 1px;
  }
  .hp-cta-btn {
    display: inline-block;
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    color: #fff; padding: 13px 32px; border-radius: 30px;
    font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 700;
    text-decoration: none; border: none; cursor: pointer;
    box-shadow: 0 6px 20px rgba(0,119,182,0.25);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hp-cta-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(0,119,182,0.35);
  }

  /* ── Fade in on scroll ── */
  .hp-fade { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
  .hp-fade.hp-visible { opacity: 1; transform: translateY(0); }

  /* ── Slide from left ── */
  .hp-slide-left { opacity: 0; transform: translateX(-60px); transition: opacity 0.75s ease, transform 0.75s ease; }
  .hp-slide-left.hp-visible { opacity: 1; transform: translateX(0); }

  /* ── Slide from right ── */
  .hp-slide-right { opacity: 0; transform: translateX(60px); transition: opacity 0.75s ease, transform 0.75s ease; }
  .hp-slide-right.hp-visible { opacity: 1; transform: translateX(0); }

  /* ══════════════════════════════════════
     NEW SECTIONS
  ══════════════════════════════════════ */

  /* ── Feature Highlight (alternating) ── */
  .hp-feature-section {
    padding: 80px 0;
  }
  .hp-feature-section:nth-child(even) {
    background: linear-gradient(135deg, #f0faff 0%, #e8f7fb 100%);
  }
  .hp-feature-section:nth-child(odd) {
    background: #fff;
  }
  .hp-feature-section .hp-container {
    max-width: 1140px; margin: 0 auto; padding: 0 20px;
    display: flex; gap: 60px; align-items: center;
  }
  .hp-feature-section .hp-container.reverse { flex-direction: row-reverse; }

  /* Image side */
  .hp-feat-img-wrap {
    flex: 1 1 45%;
    position: relative;
  }
  /* Circle image */
  .hp-feat-img-circle {
    width: 340px; height: 340px;
    border-radius: 50%;
    overflow: hidden;
    border: 6px solid #00b4d8;
    box-shadow: 0 20px 60px rgba(0,180,216,0.2);
    margin: 0 auto;
    animation: hp-float 5s ease-in-out infinite;
    position: relative;
    z-index: 2;
  }
  .hp-feat-img-circle img { width: 100%; height: 100%; object-fit: cover; }

  /* Square image */
  .hp-feat-img-square {
    width: 320px; height: 300px;
    border-radius: 20px;
    overflow: hidden;
    border: 5px solid #0077b6;
    box-shadow: 0 20px 60px rgba(0,119,182,0.18);
    margin: 0 auto;
    animation: hp-float 4.5s ease-in-out infinite;
    position: relative;
    z-index: 2;
  }
  .hp-feat-img-square img { width: 100%; height: 100%; object-fit: cover; }

  /* Decorative shapes behind images */
  .hp-feat-deco {
    position: absolute;
    border-radius: 50%;
    background: rgba(0,180,216,0.1);
    z-index: 1;
    animation: hp-pulse 4s ease-in-out infinite;
    pointer-events: none;
  }
  .hp-feat-deco-1 { width: 120px; height: 120px; top: -20px; left: -10px; animation-delay: 0.3s; }
  .hp-feat-deco-2 { width: 70px; height: 70px; bottom: 10px; right: 0; animation-delay: 1s; }
  .hp-feat-deco-sq {
    position: absolute;
    border-radius: 10px;
    background: rgba(0,119,182,0.08);
    z-index: 1;
    animation: hp-float 6s ease-in-out infinite;
    pointer-events: none;
  }
  .hp-feat-deco-sq-1 { width: 80px; height: 80px; top: -15px; right: 20px; animation-delay: 0.5s; }
  .hp-feat-deco-sq-2 { width: 50px; height: 50px; bottom: -10px; left: 30px; animation-delay: 1.5s; }

  /* badge on feature images */
  .hp-feat-badge {
    position: absolute; bottom: -8px; left: 50%; transform: translateX(-50%);
    background: linear-gradient(135deg,#00b4d8,#0077b6);
    color: #fff; padding: 8px 18px; border-radius: 20px;
    font-family: 'Nunito', sans-serif; font-size: 12px; font-weight: 700;
    box-shadow: 0 6px 18px rgba(0,119,182,0.3);
    white-space: nowrap; z-index: 5;
  }

  /* Text side */
  .hp-feat-text { flex: 1 1 50%; }
  .hp-feat-text h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(22px,3vw,34px);
    color: #1a2e44; margin: 0 0 16px;
  }
  .hp-feat-text h2 span { color: #00b4d8; }
  .hp-feat-text p {
    font-family: 'Nunito', sans-serif;
    font-size: 14px; color: #666; line-height: 1.8; margin: 0 0 24px;
  }
  .hp-feat-list { list-style: none; padding: 0; margin: 0 0 28px; }
  .hp-feat-list li {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Nunito', sans-serif; font-size: 14px; color: #555;
    padding: 7px 0;
  }
  .hp-feat-list li i { color: #00b4d8; font-size: 14px; width: 18px; }

  /* ── Steps / Partnership Path ── */
  .hp-steps {
    padding: 80px 0;
    background: linear-gradient(135deg, #0077b6 0%, #00b4d8 60%, #0096c7 100%);
  }
  .hp-steps .hp-container {
    max-width: 1140px; margin: 0 auto; padding: 0 20px;
  }
  .hp-steps .hp-section-header .hp-tag {
    background: rgba(255,255,255,0.2);
    color: #fff;
  }
  .hp-steps .hp-section-header h2 { color: #fff; }
  .hp-steps .hp-section-header h2 span { color: #caf0f8; }

  .hp-steps-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 28px;
    margin-top: 48px;
  }
  .hp-step-card {
    background: rgba(255,255,255,0.12);
    border: 1px solid rgba(255,255,255,0.2);
    backdrop-filter: blur(10px);
    border-radius: 18px;
    padding: 28px 20px;
    text-align: center;
    transition: transform 0.3s, background 0.3s;
    position: relative;
    overflow: hidden;
  }
  .hp-step-card::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0; height: 3px;
    background: rgba(255,255,255,0.4);
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s;
  }
  .hp-step-card:hover::after { transform: scaleX(1); }
  .hp-step-card:hover {
    transform: translateY(-8px);
    background: rgba(255,255,255,0.2);
  }
  .hp-step-img {
    width: 80px; height: 80px; border-radius: 50%;
    overflow: hidden;
    border: 3px solid rgba(255,255,255,0.5);
    margin: 0 auto 16px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  }
  .hp-step-img img { width: 100%; height: 100%; object-fit: cover; }
  .hp-step-num {
    position: absolute; top: 14px; left: 14px;
    width: 28px; height: 28px; border-radius: 50%;
    background: rgba(255,255,255,0.9);
    color: #0077b6; font-family: 'Playfair Display', serif;
    font-size: 14px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
  }
  .hp-step-icon { font-size: 28px; color: #fff; margin-bottom: 14px; }
  .hp-step-card h3 {
    font-family: 'Nunito', sans-serif; font-size: 15px; font-weight: 800;
    color: #fff; margin: 0 0 8px;
  }
  .hp-step-card p {
    font-family: 'Nunito', sans-serif; font-size: 12px;
    color: rgba(255,255,255,0.8); line-height: 1.6; margin: 0;
  }

  /* ── Advanced Tech section ── */
  .hp-tech {
    padding: 80px 0;
    background: #fff;
  }
  .hp-tech .hp-container {
    max-width: 1140px; margin: 0 auto; padding: 0 20px;
  }
  .hp-tech-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
    margin-top: 48px;
  }
  .hp-tech-card {
    border-radius: 20px;
    overflow: hidden;
    position: relative;
    height: 260px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .hp-tech-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 48px rgba(0,180,216,0.2);
  }
  .hp-tech-card img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.5s;
  }
  .hp-tech-card:hover img { transform: scale(1.06); }
  .hp-tech-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,50,80,0.85) 0%, rgba(0,50,80,0.2) 60%, transparent 100%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 24px;
  }
  .hp-tech-card-overlay i { font-size: 26px; color: #00b4d8; margin-bottom: 8px; }
  .hp-tech-card-overlay h3 {
    font-family: 'Playfair Display', serif;
    font-size: 20px; color: #fff; margin: 0 0 6px;
  }
  .hp-tech-card-overlay p {
    font-family: 'Nunito', sans-serif;
    font-size: 13px; color: rgba(255,255,255,0.8); line-height: 1.5; margin: 0;
  }

  /* ── Emergency CTA Banner ── */
  .hp-emergency {
    background: linear-gradient(135deg, #d00000 0%, #e63946 50%, #c1121f 100%);
    padding: 48px 0;
  }
  .hp-emergency .hp-container {
    max-width: 1140px; margin: 0 auto; padding: 0 20px;
    display: flex; align-items: center; justify-content: space-between; gap: 32px;
  }
  .hp-emergency-left { display: flex; align-items: center; gap: 20px; }
  .hp-emergency-icon {
    width: 64px; height: 64px; border-radius: 50%;
    background: rgba(255,255,255,0.15);
    border: 2px solid rgba(255,255,255,0.4);
    display: flex; align-items: center; justify-content: center;
    font-size: 26px; color: #fff;
    animation: hp-pulse 2s ease-in-out infinite;
  }
  .hp-emergency-text h3 {
    font-family: 'Playfair Display', serif;
    font-size: 24px; color: #fff; margin: 0 0 6px;
  }
  .hp-emergency-text p {
    font-family: 'Nunito', sans-serif;
    font-size: 14px; color: rgba(255,255,255,0.85); margin: 0;
  }
  .hp-emergency-btn {
    background: #fff; color: #d00000;
    padding: 14px 32px; border-radius: 30px;
    font-family: 'Nunito', sans-serif; font-size: 15px; font-weight: 800;
    border: none; cursor: pointer;
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
    transition: transform 0.2s, box-shadow 0.2s;
    white-space: nowrap;
  }
  .hp-emergency-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 28px rgba(0,0,0,0.2);
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .hp-hero .hp-container,
    .hp-why .hp-container,
    .hp-feature-section .hp-container,
    .hp-feature-section .hp-container.reverse { flex-direction: column; }
    .hp-stats .hp-container { grid-template-columns: repeat(2,1fr); }
    .hp-services-grid { grid-template-columns: repeat(2,1fr); }
    .hp-steps-grid { grid-template-columns: repeat(2,1fr); }
    .hp-tech-grid { grid-template-columns: 1fr; }
    .hp-testi-card { flex-direction: column; }
    .hp-arrow-left  { left: 4px; }
    .hp-arrow-right { right: 4px; }
    .hp-feat-img-circle,
    .hp-feat-img-square { width: 260px; height: 260px; }
    .hp-emergency .hp-container { flex-direction: column; text-align: center; }
    .hp-emergency-left { flex-direction: column; text-align: center; }
  }
  @media (max-width: 600px) {
    .hp-stats .hp-container,
    .hp-services-grid,
    .hp-steps-grid { grid-template-columns: 1fr; }
    .hp-why-badge { position: static; margin-top: 16px; display: inline-block; }
  }
`;

const hospitalStyles = `${styles}\n${subpagesHomeAlignCss}`;

/* ── Testimonial data ── */
const testimonials = [
  {
    name: "Dr. Priya Sharma",
    role: "Neurologist, Apollo Hospitals",
    text: "Partnering with this healthcare network has transformed our patient care capabilities. The seamless referral system and collaborative approach to neurological treatments have significantly improved outcomes for our patients.",
    stars: 5,
    initial: "P",
  },
  {
    name: "Mr. Rajesh Mohanty",
    role: "CEO, Sunrise Diagnostics",
    text: "The integration was smooth and the support team is outstanding. Our diagnostic partnership has allowed us to serve three times more patients in Bhubaneswar while maintaining the highest quality standards.",
    stars: 5,
    initial: "R",
  },
  {
    name: "Dr. Anita Patel",
    role: "Director, NeuroWell Clinic",
    text: "What sets this network apart is their genuine commitment to patient-first care. The shared resources and training programs have elevated our entire clinical team's expertise enormously.",
    stars: 5,
    initial: "A",
  },
];

/* ── FadeSection ── */
function FadeSection({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("hp-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="hp-fade" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ── SlideSection (left or right) ── */
function SlideSection({ children, direction = "left", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("hp-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const cls = direction === "left" ? "hp-slide-left" : "hp-slide-right";
  return (
    <div ref={ref} className={cls} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ── AnimatedCounter ── */
function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          obs.disconnect();
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const timer = setInterval(() => {
            cur += step;
            if (cur >= target) { setCount(target); clearInterval(timer); }
            else setCount(cur);
          }, 25);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export const Hospital = () => {
  const [slide, setSlide] = useState(0);
  const total = testimonials.length;

  const prev = () => setSlide((s) => (s - 1 + total) % total);
  const next = () => setSlide((s) => (s + 1) % total);

  useEffect(() => {
    const t = setInterval(() => {
      setSlide((s) => (s + 1) % total);
    }, 5500);
    return () => clearInterval(t);
  }, [total]);

  return (
    <>
      <CustomCursor />
      <style>{hospitalStyles}</style>

      <div className="page-wrapper">
        <SiteHeader />
        <div className="hp-root lt-home-type">

        {/* ══ HERO ══ */}
        <section className="hp-hero">
          <div className="hp-container">
            <div className="hp-hero-text">
              <FadeSection delay={0}>
                <h1>
                  Specialized <span>Neurological Care</span>,<br />
                  In a Healing Environment
                </h1>
                <p>
                  Our dedicated indoor patient department provides advanced diagnostics
                  and expert treatment for a wide range of neurological conditions,
                  ensuring compassionate and professional care for every patient.
                </p>
              </FadeSection>
            </div>

            <FadeSection delay={150}>
              <div className="hp-hero-img-wrap">
                <div className="hp-blob hp-blob-1" />
                <div className="hp-blob hp-blob-2" />
                <div className="hp-blob hp-blob-3" />
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&q=80"
                  alt="Doctor consulting patient"
                />
              </div>
            </FadeSection>
          </div>
        </section>

        {/* ══ STATS ══ */}
        <section className="hp-stats">
          <div className="hp-container">
            {[
              { icon: "fas fa-hospital", value: 120, suffix: "+", label: "Partner Hospitals" },
              { icon: "fas fa-user-md", value: 450, suffix: "+", label: "Expert Doctors" },
              { icon: "fas fa-smile", value: 15000, suffix: "+", label: "Patients Served" },
              { icon: "fas fa-award", value: 18, suffix: " Yrs", label: "Years of Excellence" },
            ].map((s, i) => (
              <FadeSection key={i} delay={i * 80}>
                <div className="hp-stat-card">
                  <div className="hp-stat-icon"><i className={s.icon} aria-hidden /></div>
                  <div className="hp-stat-number">
                    <AnimatedCounter target={s.value} />{s.suffix}
                  </div>
                  <div className="hp-stat-label">{s.label}</div>
                </div>
              </FadeSection>
            ))}
          </div>
        </section>

        {/* ══ SERVICES ══ */}
        <section className="hp-services">
          <div className="hp-container">
            <FadeSection>
              <div className="hp-section-header">
                <span className="hp-tag">Our Specialties</span>
                <h2>Comprehensive <span>Neurological</span> Services</h2>
              </div>
            </FadeSection>
            <div className="hp-services-grid">
              {[
                { icon: "fas fa-heartbeat", title: "Home Nursing", desc: "Professional nursing care delivered to your doorstep with clinical precision and warmth." },
                { icon: "fas fa-clipboard-list", title: "Patient Nexus", desc: "A unified patient coordination platform for seamless hospital-partner communication." },
                { icon: "fas fa-hands-helping", title: "Physiotherapy", desc: "Evidence-based rehabilitation programs tailored for neurological recovery journeys." },
                { icon: "fas fa-exclamation-triangle", title: "Emergency Critical Care", desc: "24/7 rapid-response teams with advanced life support infrastructure on standby." },
                { icon: "fas fa-vial", title: "Lab Test / Blood Tests", desc: "In-house and partner lab integrations for fast, accurate diagnostic reporting." },
                { icon: "fas fa-laptop-medical", title: "Nexus OPD Consultation", desc: "Virtual and in-person OPD sessions connected across our partner network." },
              ].map((svc, i) => (
                <FadeSection key={i} delay={i * 60}>
                  <div className="hp-service-card">
                    <div className="s-icon"><i className={svc.icon} aria-hidden /></div>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                  </div>
                </FadeSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FEATURE 1 — Image LEFT (circle) · Text RIGHT ══ */}
        <section className="hp-feature-section" style={{ background: "linear-gradient(135deg,#f0faff 0%,#e8f7fb 100%)" }}>
          <div className="hp-container">
            {/* Image slides from LEFT */}
            <SlideSection direction="left" delay={0}>
              <div className="hp-feat-img-wrap">
                <div className="hp-feat-deco hp-feat-deco-1" />
                <div className="hp-feat-deco hp-feat-deco-2" />
                <div className="hp-feat-img-circle">
                  <img
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80"
                    alt="Advanced Neurology Care"
                  />
                </div>
                <div className="hp-feat-badge">
                  <i className="fas fa-brain" style={{ marginRight: 6 }} />
                  Advanced Brain Care
                </div>
              </div>
            </SlideSection>

            {/* Text slides from RIGHT */}
            <SlideSection direction="right" delay={150}>
              <div className="hp-feat-text">
                <span className="hp-tag">Neurology Excellence</span>
                <h2>World-Class <span>Brain & Spine</span> Treatment</h2>
                <p>
                  Our neurological centre is equipped with the most advanced diagnostic
                  tools and staffed by internationally trained specialists. From complex
                  epilepsy management to minimally invasive spine surgeries, we deliver
                  precision care that transforms lives.
                </p>
                <ul className="hp-feat-list">
                  <li><i className="fas fa-check-circle" /> Epilepsy monitoring &amp; management</li>
                  <li><i className="fas fa-check-circle" /> Stroke intervention within golden hour</li>
                  <li><i className="fas fa-check-circle" /> Minimally invasive spine procedures</li>
                  <li><i className="fas fa-check-circle" /> Memory disorders &amp; dementia care</li>
                </ul>
                <button className="hp-cta-btn">
                  <i className="fas fa-arrow-right" style={{ marginRight: 8 }} />
                  Explore Neurology
                </button>
              </div>
            </SlideSection>
          </div>
        </section>

        {/* ══ FEATURE 2 — Text LEFT · Image RIGHT (square) ══ */}
        <section className="hp-feature-section" style={{ background: "#fff" }}>
          <div className="hp-container reverse">
            {/* Image slides from RIGHT */}
            <SlideSection direction="right" delay={0}>
              <div className="hp-feat-img-wrap">
                <div className="hp-feat-deco-sq hp-feat-deco-sq-1" />
                <div className="hp-feat-deco-sq hp-feat-deco-sq-2" />
                <div className="hp-feat-img-square">
                  <img
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80"
                    alt="Rehabilitation Physiotherapy"
                  />
                </div>
                <div className="hp-feat-badge">
                  <i className="fas fa-running" style={{ marginRight: 6 }} />
                  Rehab Excellence
                </div>
              </div>
            </SlideSection>

            {/* Text slides from LEFT */}
            <SlideSection direction="left" delay={150}>
              <div className="hp-feat-text">
                <span className="hp-tag">Rehabilitation</span>
                <h2>Restoring Lives Through <span>Physiotherapy</span></h2>
                <p>
                  Our rehabilitation department is dedicated to helping patients
                  regain strength, mobility, and independence after neurological
                  events, surgeries, or injuries. Evidence-based therapies are
                  combined with compassionate one-on-one sessions.
                </p>
                <ul className="hp-feat-list">
                  <li><i className="fas fa-check-circle" /> Post-stroke motor rehabilitation</li>
                  <li><i className="fas fa-check-circle" /> Parkinson's physical therapy</li>
                  <li><i className="fas fa-check-circle" /> Paediatric neuro-developmental therapy</li>
                  <li><i className="fas fa-check-circle" /> Sports injury recovery programs</li>
                </ul>
                <button className="hp-cta-btn">
                  <i className="fas fa-arrow-right" style={{ marginRight: 8 }} />
                  View Rehab Programs
                </button>
              </div>
            </SlideSection>
          </div>
        </section>

        {/* ══ FEATURE 3 — Image LEFT (circle) · Text RIGHT ══ */}
        <section className="hp-feature-section" style={{ background: "linear-gradient(135deg,#f0faff 0%,#e8f7fb 100%)" }}>
          <div className="hp-container">
            {/* Image slides from LEFT */}
            <SlideSection direction="left" delay={0}>
              <div className="hp-feat-img-wrap">
                <div className="hp-feat-deco hp-feat-deco-1" />
                <div className="hp-feat-deco hp-feat-deco-2" />
                <div className="hp-feat-img-circle">
                  <img
                    src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=600&q=80"
                    alt="Home Nursing Care"
                  />
                </div>
                <div className="hp-feat-badge">
                  <i className="fas fa-home" style={{ marginRight: 6 }} />
                  Care at Home
                </div>
              </div>
            </SlideSection>

            {/* Text slides from RIGHT */}
            <SlideSection direction="right" delay={150}>
              <div className="hp-feat-text">
                <span className="hp-tag">Home Nursing</span>
                <h2>Hospital-Grade Care <span>At Your Doorstep</span></h2>
                <p>
                  Our trained home nursing team brings clinical excellence directly
                  to patients who require ongoing care after discharge or those who
                  prefer the comfort of their own home during recovery. Every nurse
                  is certified and supervised by senior physicians.
                </p>
                <ul className="hp-feat-list">
                  <li><i className="fas fa-check-circle" /> IV medication &amp; drip administration</li>
                  <li><i className="fas fa-check-circle" /> Post-operative wound care</li>
                  <li><i className="fas fa-check-circle" /> Vital monitoring &amp; reporting</li>
                  <li><i className="fas fa-check-circle" /> Palliative &amp; elder care support</li>
                </ul>
                <button className="hp-cta-btn">
                  <i className="fas fa-arrow-right" style={{ marginRight: 8 }} />
                  Book Home Nursing
                </button>
              </div>
            </SlideSection>
          </div>
        </section>

        {/* ══ FEATURE 4 — Text LEFT · Image RIGHT (square) ══ */}
        <section className="hp-feature-section" style={{ background: "#fff" }}>
          <div className="hp-container reverse">
            {/* Image slides from RIGHT */}
            <SlideSection direction="right" delay={0}>
              <div className="hp-feat-img-wrap">
                <div className="hp-feat-deco-sq hp-feat-deco-sq-1" />
                <div className="hp-feat-deco-sq hp-feat-deco-sq-2" />
                <div className="hp-feat-img-square">
                  <img
                    src="https://images.unsplash.com/photo-1576671081837-49000212a370?w=600&q=80"
                    alt="Diagnostics Lab"
                  />
                </div>
                <div className="hp-feat-badge">
                  <i className="fas fa-flask" style={{ marginRight: 6 }} />
                  Fast Results
                </div>
              </div>
            </SlideSection>

            {/* Text slides from LEFT */}
            <SlideSection direction="left" delay={150}>
              <div className="hp-feat-text">
                <span className="hp-tag">Diagnostics</span>
                <h2>Accurate <span>Lab &amp; Diagnostic</span> Services</h2>
                <p>
                  We offer a comprehensive range of pathology, radiology, and
                  speciality diagnostic services integrated directly into the
                  partner network. Real-time results are accessible by your
                  care team immediately, accelerating treatment decisions.
                </p>
                <ul className="hp-feat-list">
                  <li><i className="fas fa-check-circle" /> MRI, CT &amp; PET scan facilities</li>
                  <li><i className="fas fa-check-circle" /> Full blood panel &amp; biochemistry</li>
                  <li><i className="fas fa-check-circle" /> EEG &amp; nerve conduction studies</li>
                  <li><i className="fas fa-check-circle" /> Digital reports within 2 hours</li>
                </ul>
                <button className="hp-cta-btn">
                  <i className="fas fa-arrow-right" style={{ marginRight: 8 }} />
                  Book a Lab Test
                </button>
              </div>
            </SlideSection>
          </div>
        </section>

        {/* ══ EMERGENCY CTA BANNER ══ */}
        <section className="hp-emergency">
          <div className="hp-container">
            <div className="hp-emergency-left">
              <div className="hp-emergency-icon">
                <i className="fas fa-ambulance" aria-hidden />
              </div>
              <div className="hp-emergency-text">
                <h3>24/7 Emergency Critical Care</h3>
                <p>Rapid-response neurological emergency teams on standby round the clock.</p>
              </div>
            </div>
            <button className="hp-emergency-btn">
              <i className="fas fa-phone-alt" style={{ marginRight: 8 }} />
              Call Emergency Now
            </button>
          </div>
        </section>

        {/* ══ ADVANCED TECHNOLOGY ══ */}
        <section className="hp-tech">
          <div className="hp-container">
            <FadeSection>
              <div className="hp-section-header">
                <span className="hp-tag">Technology</span>
                <h2>Powered by <span>Advanced</span> Medical Technology</h2>
              </div>
            </FadeSection>
            <div className="hp-tech-grid">
              {[
                {
                  img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=700&q=80",
                  icon: "fas fa-brain",
                  title: "MRI & Neuro Imaging",
                  desc: "High-resolution 3T MRI scanners for precise neurological diagnosis and surgical planning.",
                },
                {
                  img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=700&q=80",
                  icon: "fas fa-laptop-medical",
                  title: "Shared EMR Platform",
                  desc: "Real-time electronic medical records accessible across all partner hospitals for seamless care.",
                },
                {
                  img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=700&q=80",
                  icon: "fas fa-video",
                  title: "Tele-Neurology OPD",
                  desc: "Connect patients with top neurologists via secure high-definition video consultations.",
                },
                {
                  img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=700&q=80",
                  icon: "fas fa-robot",
                  title: "AI-Assisted Diagnostics",
                  desc: "AI-powered imaging analysis tools that assist clinicians in faster, more accurate diagnoses.",
                },
              ].map((tc, i) => (
                <FadeSection key={i} delay={i * 100}>
                  <div className="hp-tech-card">
                    <img src={tc.img} alt={tc.title} />
                    <div className="hp-tech-card-overlay">
                      <i className={tc.icon} aria-hidden />
                      <h3>{tc.title}</h3>
                      <p>{tc.desc}</p>
                    </div>
                  </div>
                </FadeSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══ PARTNERSHIP STEPS ══ */}
        <section className="hp-steps">
          <div className="hp-container">
            <FadeSection>
              <div className="hp-section-header">
                <span className="hp-tag">How It Works</span>
                <h2>A Simple Path to <span>Partnership</span></h2>
              </div>
            </FadeSection>
            <div className="hp-steps-grid">
              {[
                {
                  img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&q=80",
                  icon: "fas fa-file-signature",
                  num: "1",
                  title: "Apply Online",
                  desc: "Fill out our short partnership interest form and share details about your facility.",
                },
                {
                  img: "https://images.unsplash.com/photo-1560264280-88b68371db39?w=300&q=80",
                  icon: "fas fa-handshake",
                  num: "2",
                  title: "Meet Our Team",
                  desc: "A dedicated liaison will schedule an orientation call to walk you through the benefits.",
                },
                {
                  img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&q=80",
                  icon: "fas fa-network-wired",
                  num: "3",
                  title: "System Integration",
                  desc: "Our IT team connects your facility with our shared EMR and referral management platform.",
                },
                {
                  img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80",
                  icon: "fas fa-rocket",
                  num: "4",
                  title: "Go Live & Grow",
                  desc: "Start referring patients, accessing resources, and growing your practice with our network.",
                },
              ].map((step, i) => (
                <FadeSection key={i} delay={i * 100}>
                  <div className="hp-step-card">
                    <div className="hp-step-num">{step.num}</div>
                    <div className="hp-step-img">
                      <img src={step.img} alt={step.title} />
                    </div>
                    <div className="hp-step-icon">
                      <i className={step.icon} aria-hidden />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </FadeSection>
              ))}
            </div>
          </div>
        </section>

        {/* ══ TESTIMONIALS ══ */}
        <section className="hp-testimonials">
          <div className="hp-container">
            <FadeSection>
              <div className="hp-section-header">
                <span className="hp-tag">Testimonials</span>
                <h2>What Our <span>Partners</span> Say</h2>
              </div>
            </FadeSection>

            <div style={{ position: "relative" }}>
              <button className="hp-arrow hp-arrow-left" onClick={prev} aria-label="Previous">&#8249;</button>

              <div className="hp-testi-track-wrap">
                <div
                  className="hp-testi-track"
                  style={{ transform: `translateX(-${slide * 100}%)` }}
                >
                  {testimonials.map((t, i) => (
                    <div className="hp-testi-card" key={i}>
                      <div className="hp-testi-avatar-placeholder">{t.initial}</div>
                      <div className="hp-testi-body">
                        <div className="hp-testi-stars" aria-hidden>
                          {Array.from({ length: t.stars }).map((_, si) => (
                            <i key={si} className="fas fa-star" style={{ marginRight: 2 }} />
                          ))}
                        </div>
                        <div className="hp-testi-quote">"</div>
                        <p className="hp-testi-text">{t.text}</p>
                        <div className="hp-testi-name">{t.name}</div>
                        <div className="hp-testi-role">{t.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="hp-arrow hp-arrow-right" onClick={next} aria-label="Next">&#8250;</button>
            </div>

            <div className="hp-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`hp-dot${i === slide ? " hp-dot-active" : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══ WHY PARTNER ══ */}
        <section className="hp-why">
          <div className="hp-container">
            <FadeSection delay={0}>
              <div className="hp-why-img">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80"
                  alt="Healthcare team collaborating"
                />
                <div className="hp-why-badge">
                  <span>100%</span> Patient Satisfaction
                </div>
              </div>
            </FadeSection>

            <FadeSection delay={150}>
              <div className="hp-why-text">
                <span className="hp-tag">Why Partner With Us</span>
                <h2>Building a Stronger <span>Healthcare</span> Ecosystem</h2>
                <ul className="hp-why-list">
                  {[
                    "Advanced diagnostic and treatment infrastructure available 24/7",
                    "Dedicated partner liaison team for seamless coordination",
                    "Shared EMR & patient management systems for real-time updates",
                    "Ongoing training programs and CME sessions for partner staff",
                    "Transparent revenue-sharing and referral models",
                    "Accredited by leading national & international health bodies",
                  ].map((item, i) => (
                    <li key={i}>
                      <span className="hp-check"><LineIconCheck size={11} stroke="#fff" /></span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="hp-cta-btn">
                  <i className="fas fa-handshake" style={{ marginRight: 8 }} />
                  Become a Partner
                </button>
              </div>
            </FadeSection>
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

export default Hospital;