import React, { useMemo, useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";
 
const doctors = [
  { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-1.jpg" },
  { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-7.jpg" },
  { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-2.jpg" },
  { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-6.jpg" },
  { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-8.jpg" },
  { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-3.jpg" },
  { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-9.jpg" },
  { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-4.jpg" },
  { dept: "dental", title: "Dental", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-5.jpg" },
  { dept: "neurology", title: "Neurology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-10.jpg" },
  { dept: "traumatology", title: "Traumatology", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-12.jpg" },
  { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-11.jpg" },
  { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-7.jpg" },
  { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-3.jpg" },
  { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-9.jpg" },
  { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-2.jpg" },
];
 
const replies = [
  {
    test: (value) => value.includes("service"),
    text: "We provide Home Nursing, Physiotherapy, Rehab, Emergency Critical Care, and specialist consultations.",
  },
  {
    test: (value) => value.includes("appointment") || value.includes("book"),
    text: "To book an appointment, please call +91 9090050151 or submit the contact form on this site.",
  },
  {
    test: (value) => value.includes("hour") || value.includes("timing"),
    text: "Operating hours: OPD Mon-Sat 10 AM to 5 PM. IPD and Emergency are available 24x7.",
  },
  {
    test: (value) => value.includes("location") || value.includes("address"),
    text: "We are at Plot No-353/2324, Near UCO Bank Kolathia Square, AMRI Hospital Road, Khandagiri, Bhubaneswar - 30.",
  },
  {
    test: (value) => value.includes("phone") || value.includes("call") || value.includes("contact"),
    text: "You can reach us at +91 9090050151 or email Info@waytohealthcare.com.",
  },
];
 
export const Doctor = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! Welcome to L.T Way to Healthcare. Ask me about services, appointments, contact, or operating hours.",
    },
  ]);
 
  const filteredDoctors = useMemo(() => {
    if (activeFilter === "all") return doctors;
    return doctors.filter((doctor) => doctor.dept === activeFilter);
  }, [activeFilter]);
 
  const getReply = (value) => {
    const normalized = value.toLowerCase();
    const matched = replies.find((reply) => reply.test(normalized));
    if (matched) return matched.text;
    return "Thanks for your message. Our team will guide you. You can also call +91 9090050151 for quick support.";
  };
 
  const onSubmitChat = (event) => {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
 
    setMessages((prev) => [...prev, { type: "user", text: trimmed }]);
    setChatInput("");
 
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { type: "bot", text: getReply(trimmed) }]);
    }, 300);
  };
 
  return (
    <>
      <style>{subpagesHomeAlignCss}</style>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root {
              --mediplace-base: #05bdec;
              --mediplace-black: #16a392;
            }
            .main-menu .main-menu__list>li>a,
            .stricky-header .main-menu__list>li>a,
            .main-menu .main-menu__list>li:hover>a,
            .main-menu .main-menu__list>li.current>a,
            .stricky-header .main-menu__list>li:hover>a,
            .stricky-header .main-menu__list>li.current>a {
              color: #000000 !important;
            }
            .main-menu .main-menu__list>li.services-dropdown>a {
              font-weight: 700;
              color: var(--mediplace-black);
            }
            .main-menu .main-menu__list>li.services-dropdown>ul {
              width: 560px;
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 6px;
              padding: 14px;
              border-radius: 14px;
              border: 1px solid rgba(5, 189, 236, 0.22);
              box-shadow: 0 16px 36px rgba(5, 189, 236, 0.15);
            }
            .main-menu .main-menu__list>li.services-dropdown>ul>li {
              margin: 0;
            }
            .main-menu .main-menu__list>li.services-dropdown>ul>li>a {
              border-radius: 10px;
              min-height: 42px;
              display: flex;
              align-items: center;
              padding: 10px 12px;
              font-weight: 600;
              line-height: 1.35;
              color: #1f2b36;
              transition: all 0.25s ease;
            }
            .main-menu .main-menu__list>li.services-dropdown>ul>li>a:hover {
              background: linear-gradient(135deg, rgba(5, 189, 236, 0.14), rgba(103, 148, 53, 0.14));
              color: var(--mediplace-black);
              transform: translateX(2px);
            }
            @media (max-width: 1199px) {
              .main-menu .main-menu__list>li.services-dropdown>ul {
                width: 100%;
                display: block;
                padding: 0;
                border: 0;
                box-shadow: none;
              }
            }
            .team-page__filter li {
              cursor: pointer;
            }
            .team-page__filter li.active .filter-text {
              color: var(--mediplace-base);
            }
            .doctor-page .team-page {
              background: #f7fbfd;
              padding: 90px 0;
            }
            .doctor-page .team-page__filter {
              display: flex;
              flex-wrap: wrap;
              gap: 10px;
              justify-content: center;
              margin-bottom: 34px;
            }
            .doctor-page .team-page__filter li {
              margin: 0;
            }
            .doctor-page .team-page__filter .filter-text {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              border: 1px solid #d8e5ee;
              border-radius: 999px;
              padding: 10px 16px;
              background: #fff;
              color: #35516a;
              font-weight: 700;
              transition: all .25s ease;
            }
            .doctor-page .team-page__filter li:hover .filter-text,
            .doctor-page .team-page__filter li.active .filter-text {
              border-color: rgba(5, 189, 236, 0.35);
              background: rgba(5, 189, 236, 0.12);
              transform: translateY(-2px);
            }
            .doctor-page .team-two__single {
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 12px 28px rgba(10, 39, 71, 0.09);
              transition: transform .25s ease, box-shadow .25s ease;
            }
            .doctor-page .team-two__single:hover {
              transform: translateY(-6px);
              box-shadow: 0 18px 36px rgba(10, 39, 71, 0.14);
            }
            .doctor-page .team-two__img img {
              transition: transform .35s ease;
            }
            .doctor-page .team-two__single:hover .team-two__img img {
              transform: scale(1.05);
            }
            .doctor-page .team-two__designation {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              font-weight: 700;
            }
            .chat-icon {
              position: fixed;
              right: 31px;
              bottom: 3%;
              z-index: 99999999;
            }
            .chat-icon .chat-toggler {
              cursor: pointer;
              width: 55px;
              height: 55px;
              border: 0;
              border-radius: 50%;
              background: #05bdec;
              color: #ffffff;
              font-size: 24px;
            }
            #whatsappbtn {
              cursor: pointer;
              position: fixed;
              bottom: 3%;
              left: 31px;
              z-index: 99999999;
              padding-top: 8px;
              background: #4fcc5d;
              border-radius: 50%;
              width: 55px;
              height: 55px;
              text-align: center;
            }
            #whatsappbtn img {
              width: 38px;
              height: 38px;
              object-fit: contain;
            }
            #lt-chatbot {
              position: fixed;
              left: 31px;
              bottom: 95px;
              z-index: 99999998;
              font-family: "Manrope", sans-serif;
            }
            .lt-chatbot-toggle {
              width: 55px;
              height: 55px;
              border-radius: 50%;
              border: 0;
              background: #ff6b35;
              color: #fff;
              font-size: 22px;
              cursor: pointer;
            }
            .lt-chatbot-panel {
              width: 320px;
              height: 430px;
              margin-bottom: 12px;
              background: #fff;
              border: 1px solid #dce8ef;
              border-radius: 16px;
              box-shadow: 0 18px 40px rgba(10, 39, 71, 0.18);
              display: none;
              flex-direction: column;
              overflow: hidden;
            }
            .lt-chatbot-panel.is-open {
              display: flex;
            }
            .lt-chatbot-header {
              background: linear-gradient(135deg, #ff7f50 0%, #ff6b35 100%);
              color: #fff;
              padding: 12px 14px;
              display: flex;
              justify-content: space-between;
              align-items: center;
            }
            .lt-chatbot-header h4 {
              margin: 0;
              font-size: 16px;
              font-weight: 700;
            }
            .lt-chatbot-close {
              border: 0;
              background: transparent;
              color: #fff;
              font-size: 18px;
              cursor: pointer;
            }
            .lt-chatbot-messages {
              flex: 1;
              overflow-y: auto;
              padding: 12px;
              background: #f5f8fb;
            }
            .lt-chatbot-msg {
              max-width: 84%;
              padding: 10px 12px;
              border-radius: 12px;
              margin-bottom: 10px;
              font-size: 14px;
              line-height: 1.5;
            }
            .lt-chatbot-msg.bot {
              background: #fff;
              border: 1px solid #dce8ef;
              color: #1f2b36;
            }
            .lt-chatbot-msg.user {
              margin-left: auto;
              background: #ff6b35;
              color: #fff;
            }
            .lt-chatbot-form {
              display: flex;
              gap: 8px;
              padding: 10px;
              border-top: 1px solid #e4edf3;
              background: #fff;
            }
            .lt-chatbot-input {
              flex: 1;
              border: 1px solid #d6e3ec;
              border-radius: 10px;
              padding: 9px 10px;
              font-size: 14px;
            }
            .lt-chatbot-send {
              border: 0;
              border-radius: 10px;
              background: #ff6b35;
              color: #fff;
              padding: 0 14px;
              font-size: 14px;
              font-weight: 700;
              cursor: pointer;
            }
          `,
        }}
      />
 
      <CustomCursor />
      <div className="chat-icon">
        <button type="button" className="chat-toggler">
          <i className="fa fa-comment" />
        </button>
      </div>
      <a id="whatsappbtn" href="https://api.whatsapp.com/send?phone=919090050151" target="_blank" rel="noreferrer">
        <img src="/assets/images/icon/whatsapp.png" alt="WhatsApp" />
      </a>
 
      <div id="lt-chatbot">
        <div className={`lt-chatbot-panel ${chatOpen ? "is-open" : ""}`}>
          <div className="lt-chatbot-header">
            <h4>L.T Care Assistant</h4>
            <button type="button" className="lt-chatbot-close" onClick={() => setChatOpen(false)}>
              <i className="fas fa-times" />
            </button>
          </div>
          <div className="lt-chatbot-messages">
            {messages.map((message, index) => (
              <div key={`${message.type}-${index}`} className={`lt-chatbot-msg ${message.type}`}>
                {message.text}
              </div>
            ))}
          </div>
          <form className="lt-chatbot-form" onSubmit={onSubmitChat}>
            <input
              className="lt-chatbot-input"
              type="text"
              placeholder="Type your message..."
              autoComplete="off"
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
            />
            <button className="lt-chatbot-send" type="submit">
              Send
            </button>
          </form>
        </div>
        <button type="button" className="lt-chatbot-toggle" onClick={() => setChatOpen((prev) => !prev)}>
          <i className="fas fa-comments" />
        </button>
      </div>
 
      <div className="page-wrapper">
        <SiteHeader />
        <div className="doctor-page lt-home-type">
 
        <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
          <div className="container">
            <div className="oip-hero-inner">
              <div className="oip-hero-text">
                <div className="oip-hero-kicker">Our Doctors</div>
                <h1>Meet Our <span>Specialist Team</span></h1>
                <p style={{ maxWidth: 560, marginBottom: 30 }}>
                  Explore our experienced specialists across departments. Select a category and connect with experts dedicated to your recovery.
                </p>
                <a href="#" className="thm-btn oip-cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
                  <i className="fas fa-user-md" />
                  Book Doctor Consultation
                </a>
              </div>
              <div className="oip-hero-media">
                <div className="oip-hero-img">
                  <img src="/assets/images/team/team-page-v1-2.jpg" alt="Specialist doctor" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </div>
            </div>
          </div>
        </section>
 
        <section className="team-page">
          <div className="container">
            <div className="team-page__filter-box">
              <ul className="team-page__filter team-page-one post-filter list-unstyled clearfix">
                <li className={activeFilter === "all" ? "active" : ""} onClick={() => setActiveFilter("all")}>
                  <span className="filter-text"><i className="fas fa-th-large" />All Departments</span>
                </li>
                <li className={activeFilter === "dental" ? "active" : ""} onClick={() => setActiveFilter("dental")}>
                  <span className="filter-text"><i className="fas fa-tooth" />Dental</span>
                </li>
                <li className={activeFilter === "traumatology" ? "active" : ""} onClick={() => setActiveFilter("traumatology")}>
                  <span className="filter-text"><i className="fas fa-bone" />Traumatology</span>
                </li>
                <li className={activeFilter === "pediatric" ? "active" : ""} onClick={() => setActiveFilter("pediatric")}>
                  <span className="filter-text"><i className="fas fa-baby" />Pediatric</span>
                </li>
                <li className={activeFilter === "neurology" ? "active" : ""} onClick={() => setActiveFilter("neurology")}>
                  <span className="filter-text"><i className="fas fa-brain" />Neurology</span>
                </li>
              </ul>
            </div>
            <div className="row filter-layout">
              {filteredDoctors.map((doctor, index) => (
                <div key={`${doctor.name}-${doctor.img}-${index}`} className={`col-xl-3 col-lg-6 col-md-6 filter-item ${doctor.dept}`}>
                  <div className="team-two__single">
                    <div className="team-two__img-box">
                      <div className="team-two__img">
                        <img src={doctor.img} alt="Image" />
                      </div>
                      <div className="team-two__arrow-and-social">
                        <div className="team-two__arrow">
                          <span className="fas fa-share-alt" />
                        </div>
                        <ul className="team-two__social list-unstyled">
                          <li><a href="#"><span className="fab fa-facebook-f" /></a></li>
                          <li><a href="#"><span className="fab fa-twitter" /></a></li>
                          <li><a href="#"><span className="fab fa-instagram" /></a></li>
                        </ul>
                      </div>
                    </div>
                    <div className="team-two__content">
                      <p className="team-two__designation"><i className="fas fa-stethoscope" />{doctor.title}</p>
                      <h3 className="team-two__name"><a href="#">{doctor.name}</a></h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
 
        <section className="newsletter-one">
          <div className="container">
            <div className="newsletter-one__inner">
              <div className="newsletter-one__img">
                <img src="/assets/images/resources/newsletter-one-img-1.png" alt="" />
              </div>
              <div className="newsletter-one__left">
                <div className="newsletter-one__title-box">
                  <h2 className="newsletter-one__title">Ready to Begin Your Journey to Wellness?</h2>
                  <p className="newsletter-one__text">
                    Whether you are a patient, partner, or future team member, we are here to support your next step.
                  </p>
                </div>
              </div>
              <div className="newsletter-one__form-box">
                <form className="newsletter-one__form">
                  <div className="newsletter-one__input">
                    <input type="email" placeholder="Email Address" />
                  </div>
                  <button type="submit" className="newsletter-one__btn">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </section>
        </div>
 
        <SiteFooter />
      </div>
    </>
  );
};



// import React, { useMemo, useState, useEffect, useRef } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// const doctors = [
//   { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-1.jpg", exp: "12 Years Exp.", rating: 4.9, patients: "1.2k+" },
//   { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-7.jpg", exp: "15 Years Exp.", rating: 4.8, patients: "2.1k+" },
//   { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-2.jpg", exp: "10 Years Exp.", rating: 4.9, patients: "980+" },
//   { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-6.jpg", exp: "8 Years Exp.", rating: 4.7, patients: "1.5k+" },
//   { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-8.jpg", exp: "11 Years Exp.", rating: 4.8, patients: "1.8k+" },
//   { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-3.jpg", exp: "9 Years Exp.", rating: 4.6, patients: "760+" },
//   { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-9.jpg", exp: "14 Years Exp.", rating: 4.9, patients: "2.3k+" },
//   { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-4.jpg", exp: "7 Years Exp.", rating: 4.7, patients: "620+" },
//   { dept: "dental", title: "Dental", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-5.jpg", exp: "13 Years Exp.", rating: 4.9, patients: "1.9k+" },
//   { dept: "neurology", title: "Neurology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-10.jpg", exp: "16 Years Exp.", rating: 4.8, patients: "2.7k+" },
//   { dept: "traumatology", title: "Traumatology", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-12.jpg", exp: "6 Years Exp.", rating: 4.6, patients: "540+" },
//   { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-11.jpg", exp: "18 Years Exp.", rating: 5.0, patients: "3.1k+" },
//   { dept: "traumatology", title: "Traumatology", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-7.jpg", exp: "11 Years Exp.", rating: 4.8, patients: "1.4k+" },
//   { dept: "dental", title: "Dental", name: "Dr. Sabrina Exe", img: "/assets/images/team/team-page-v1-3.jpg", exp: "9 Years Exp.", rating: 4.7, patients: "900+" },
//   { dept: "pediatric", title: "Pediatric", name: "Dr. Zubair Hasan", img: "/assets/images/team/team-page-v1-9.jpg", exp: "14 Years Exp.", rating: 4.9, patients: "1.1k+" },
//   { dept: "neurology", title: "Neurology", name: "Dr. Nusrat Jenny", img: "/assets/images/team/team-page-v1-2.jpg", exp: "10 Years Exp.", rating: 4.8, patients: "830+" },
// ];

// const deptMeta = {
//   all:          { icon: "fas fa-th-large",   label: "All Departments", color: "#05bdec" },
//   dental:       { icon: "fas fa-tooth",       label: "Dental",          color: "#14b8a6" },
//   traumatology: { icon: "fas fa-bone",        label: "Traumatology",    color: "#6366f1" },
//   pediatric:    { icon: "fas fa-baby",        label: "Pediatric",       color: "#f59e0b" },
//   neurology:    { icon: "fas fa-brain",       label: "Neurology",       color: "#ec4899" },
// };

// const whyUs = [
//   { icon: "fas fa-award",            title: "NABH Accredited",         desc: "Our facility meets the highest national standards for patient safety and quality healthcare delivery.",        gradient: "linear-gradient(135deg,#05bdec,#0ea5e9)" },
//   { icon: "fas fa-user-md",          title: "50+ Specialist Doctors",  desc: "A dedicated team of experienced specialists across 10+ departments, committed to your health and recovery.",  gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)" },
//   { icon: "fas fa-clock",            title: "24×7 Emergency Care",     desc: "Round-the-clock emergency and critical care services ensuring you are never alone in a medical crisis.",      gradient: "linear-gradient(135deg,#f59e0b,#f97316)" },
//   { icon: "fas fa-microscope",       title: "Advanced Diagnostics",    desc: "State-of-the-art diagnostic equipment for precise, fast, and reliable medical investigations.",               gradient: "linear-gradient(135deg,#14b8a6,#10b981)" },
//   { icon: "fas fa-home",             title: "Home Healthcare",         desc: "Professional nursing, physiotherapy, and rehabilitation services delivered right at your doorstep.",           gradient: "linear-gradient(135deg,#ec4899,#f43f5e)" },
//   { icon: "fas fa-hand-holding-heart", title: "Patient-First Care",   desc: "Every decision is guided by compassion, ethics, and an unwavering focus on patient well-being and dignity.",   gradient: "linear-gradient(135deg,#05bdec,#16a392)" },
// ];

// const stats = [
//   { value: "50+",   label: "Specialist Doctors",   icon: "fas fa-user-md" },
//   { value: "10k+",  label: "Patients Treated",      icon: "fas fa-heart-pulse" },
//   { value: "24/7",  label: "Emergency Support",     icon: "fas fa-ambulance" },
//   { value: "15+",   label: "Years of Excellence",   icon: "fas fa-trophy" },
// ];

// const testimonials = [
//   { name: "Priya Sharma",    dept: "Neurology",    text: "The neurology team diagnosed my condition quickly and with great care. I felt supported throughout my entire treatment journey.",              stars: 5, avatar: "PS" },
//   { name: "Ramesh Nayak",   dept: "Traumatology", text: "After my accident, the traumatology department handled my recovery with expertise and empathy. I am back to full health thanks to them.",    stars: 5, avatar: "RN" },
//   { name: "Anjali Mishra",  dept: "Pediatric",    text: "Dr. Zubair's pediatric ward made my child feel so comfortable. The care and attention were beyond our expectations. Truly wonderful team.", stars: 5, avatar: "AM" },
// ];

// const replies = [
//   { test: (v) => v.includes("service"),                                    text: "We provide Home Nursing, Physiotherapy, Rehab, Emergency Critical Care, and specialist consultations." },
//   { test: (v) => v.includes("appointment") || v.includes("book"),          text: "To book an appointment, please call +91 9090050151 or submit the contact form on this site." },
//   { test: (v) => v.includes("hour") || v.includes("timing"),               text: "Operating hours: OPD Mon-Sat 10 AM to 5 PM. IPD and Emergency are available 24×7." },
//   { test: (v) => v.includes("location") || v.includes("address"),          text: "We are at Plot No-353/2324, Near UCO Bank Kolathia Square, AMRI Hospital Road, Khandagiri, Bhubaneswar - 30." },
//   { test: (v) => v.includes("phone") || v.includes("call") || v.includes("contact"), text: "You can reach us at +91 9090050151 or email Info@waytohealthcare.com." },
// ];

// const css = `
//   /* ── Root ─────────────────────────────────── */
//   :root {
//     --lt-cyan:    #05bdec;
//     --lt-teal:    #16a392;
//     --lt-dark:    #0d2535;
//     --lt-mid:     #1f3c52;
//     --lt-soft:    #f0fafd;
//     --lt-grad:    linear-gradient(135deg, #05bdec 0%, #16a392 100%);
//     --lt-grad2:   linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%);
//     --lt-grad3:   linear-gradient(160deg, #05bdec 0%, #0d8fa8 50%, #16a392 100%);
//     --lt-shadow:  0 20px 60px rgba(5,189,236,.18);
//     --lt-radius:  20px;
//   }

//   /* ── Nav overrides ──────────────────────────*/
//   .main-menu .main-menu__list>li>a,
//   .stricky-header .main-menu__list>li>a,
//   .main-menu .main-menu__list>li:hover>a,
//   .main-menu .main-menu__list>li.current>a,
//   .stricky-header .main-menu__list>li:hover>a,
//   .stricky-header .main-menu__list>li.current>a { color:#000 !important; }

//   .main-menu .main-menu__list>li.services-dropdown>a { font-weight:700; color:var(--lt-teal); }
//   .main-menu .main-menu__list>li.services-dropdown>ul {
//     width:560px; display:grid; grid-template-columns:1fr 1fr;
//     gap:6px; padding:14px; border-radius:14px;
//     border:1px solid rgba(5,189,236,.22);
//     box-shadow:0 16px 36px rgba(5,189,236,.15);
//   }
//   .main-menu .main-menu__list>li.services-dropdown>ul>li { margin:0; }
//   .main-menu .main-menu__list>li.services-dropdown>ul>li>a {
//     border-radius:10px; min-height:42px; display:flex;
//     align-items:center; padding:10px 12px; font-weight:600;
//     line-height:1.35; color:#1f2b36; transition:all .25s;
//   }
//   .main-menu .main-menu__list>li.services-dropdown>ul>li>a:hover {
//     background:linear-gradient(135deg,rgba(5,189,236,.14),rgba(22,163,146,.14));
//     color:var(--lt-teal); transform:translateX(2px);
//   }
//   @media(max-width:1199px){
//     .main-menu .main-menu__list>li.services-dropdown>ul{
//       width:100%; display:block; padding:0; border:0; box-shadow:none;
//     }
//   }

//   /* ── Hero ───────────────────────────────────*/
//   .lt-hero {
//     position:relative; overflow:hidden;
//     background:var(--lt-grad3);
//     padding:100px 0 80px;
//     min-height:580px; display:flex; align-items:center;
//   }
//   .lt-hero::before {
//     content:""; position:absolute; inset:0;
//     background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
//     pointer-events:none;
//   }
//   .lt-hero__blob {
//     position:absolute; border-radius:50%; filter:blur(80px); opacity:.25; pointer-events:none;
//   }
//   .lt-hero__blob--1 { width:420px; height:420px; background:#0ea5e9; top:-120px; right:-80px; }
//   .lt-hero__blob--2 { width:300px; height:300px; background:#6366f1; bottom:-80px; left:10%; }

//   .lt-hero__inner {
//     display:grid; grid-template-columns:1fr 1fr;
//     gap:60px; align-items:center; position:relative; z-index:2;
//   }
//   @media(max-width:991px){ .lt-hero__inner{ grid-template-columns:1fr; text-align:center; } }

//   .lt-hero__kicker {
//     display:inline-flex; align-items:center; gap:8px;
//     background:rgba(255,255,255,.18); backdrop-filter:blur(8px);
//     border:1px solid rgba(255,255,255,.3);
//     border-radius:999px; padding:6px 16px;
//     color:#fff; font-size:13px; font-weight:700;
//     letter-spacing:.08em; text-transform:uppercase; margin-bottom:18px;
//   }
//   .lt-hero__kicker i { font-size:10px; }

//   .lt-hero h1 {
//     font-size:clamp(2rem,4.5vw,3.2rem); font-weight:800;
//     color:#fff; line-height:1.15; margin-bottom:20px;
//   }
//   .lt-hero h1 span {
//     background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.7) 100%);
//     -webkit-background-clip:text; -webkit-text-fill-color:transparent;
//     text-decoration:underline; text-decoration-color:rgba(255,255,255,.4);
//     text-underline-offset:6px;
//   }
//   .lt-hero__desc { color:rgba(255,255,255,.88); font-size:16px; line-height:1.7; margin-bottom:32px; max-width:520px; }

//   .lt-hero__actions { display:flex; flex-wrap:wrap; gap:14px; align-items:center; }
//   .lt-btn-primary {
//     display:inline-flex; align-items:center; gap:10px;
//     background:#fff; color:var(--lt-dark);
//     border-radius:12px; padding:14px 28px; font-weight:800; font-size:15px;
//     text-decoration:none; transition:all .25s; box-shadow:0 8px 24px rgba(0,0,0,.15);
//   }
//   .lt-btn-primary:hover { transform:translateY(-3px); box-shadow:0 16px 36px rgba(0,0,0,.2); color:var(--lt-teal); }
//   .lt-btn-ghost {
//     display:inline-flex; align-items:center; gap:10px;
//     border:2px solid rgba(255,255,255,.5); color:#fff;
//     border-radius:12px; padding:13px 26px; font-weight:700; font-size:15px;
//     text-decoration:none; transition:all .25s; backdrop-filter:blur(4px);
//   }
//   .lt-btn-ghost:hover { background:rgba(255,255,255,.15); border-color:#fff; transform:translateY(-3px); color:#fff; }

//   .lt-hero__badges { display:flex; flex-wrap:wrap; gap:12px; margin-top:28px; }
//   .lt-badge {
//     display:inline-flex; align-items:center; gap:8px;
//     background:rgba(255,255,255,.15); backdrop-filter:blur(6px);
//     border:1px solid rgba(255,255,255,.25); border-radius:10px;
//     padding:8px 14px; color:#fff; font-size:13px; font-weight:600;
//   }
//   .lt-badge i { color:rgba(255,255,255,.8); font-size:12px; }

//   .lt-hero__media { position:relative; }
//   .lt-hero__img-wrap {
//     position:relative; border-radius:28px; overflow:hidden;
//     box-shadow:0 30px 80px rgba(0,0,0,.3);
//     border:4px solid rgba(255,255,255,.25);
//   }
//   .lt-hero__img-wrap img { width:100%; height:460px; object-fit:cover; display:block; }
//   .lt-hero__float-card {
//     position:absolute; bottom:24px; left:-24px;
//     background:#fff; border-radius:16px; padding:14px 18px;
//     box-shadow:0 16px 40px rgba(0,0,0,.18);
//     display:flex; align-items:center; gap:12px; min-width:180px;
//   }
//   .lt-hero__float-icon {
//     width:44px; height:44px; border-radius:12px;
//     background:var(--lt-grad); display:flex; align-items:center; justify-content:center;
//     color:#fff; font-size:18px; flex-shrink:0;
//   }
//   .lt-hero__float-val { font-weight:800; font-size:20px; color:var(--lt-dark); line-height:1; }
//   .lt-hero__float-lbl { font-size:12px; color:#64748b; font-weight:600; margin-top:2px; }
//   .lt-hero__float-card2 {
//     position:absolute; top:24px; right:-20px;
//     background:var(--lt-grad); border-radius:14px; padding:12px 16px;
//     box-shadow:0 12px 32px rgba(5,189,236,.35);
//     color:#fff; min-width:150px;
//   }
//   .lt-hero__float-card2 .val { font-size:22px; font-weight:800; }
//   .lt-hero__float-card2 .lbl { font-size:12px; opacity:.85; font-weight:600; }
//   @media(max-width:991px){
//     .lt-hero__float-card, .lt-hero__float-card2 { display:none; }
//     .lt-hero__img-wrap img { height:320px; }
//   }

//   /* ── Stats Bar ──────────────────────────────*/
//   .lt-stats {
//     background:var(--lt-dark);
//     padding:50px 0;
//   }
//   .lt-stats__grid {
//     display:grid; grid-template-columns:repeat(4,1fr); gap:0;
//   }
//   @media(max-width:767px){ .lt-stats__grid{ grid-template-columns:repeat(2,1fr); } }
//   .lt-stat-item {
//     text-align:center; padding:24px 16px;
//     border-right:1px solid rgba(255,255,255,.08);
//     position:relative;
//   }
//   .lt-stat-item:last-child { border-right:0; }
//   .lt-stat-item__icon {
//     width:52px; height:52px; border-radius:14px;
//     background:var(--lt-grad); display:inline-flex; align-items:center;
//     justify-content:center; color:#fff; font-size:20px; margin-bottom:14px;
//     box-shadow:0 8px 20px rgba(5,189,236,.35);
//   }
//   .lt-stat-item__val {
//     font-size:2.4rem; font-weight:900; color:#fff; line-height:1;
//     background:var(--lt-grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent;
//   }
//   .lt-stat-item__lbl { font-size:13px; color:rgba(255,255,255,.55); font-weight:600; margin-top:6px; letter-spacing:.04em; }

//   /* ── Filter ─────────────────────────────────*/
//   .lt-filter-section {
//     background:var(--lt-soft); padding:70px 0 80px;
//   }
//   .lt-section-tag {
//     display:inline-flex; align-items:center; gap:8px;
//     border-radius:999px; padding:6px 16px; font-size:12px;
//     font-weight:800; letter-spacing:.1em; text-transform:uppercase;
//     background:rgba(5,189,236,.12); color:var(--lt-cyan); margin-bottom:14px;
//   }
//   .lt-section-title {
//     font-size:clamp(1.6rem,3.5vw,2.4rem); font-weight:800;
//     color:var(--lt-dark); line-height:1.2; margin-bottom:10px;
//   }
//   .lt-section-title span { color:var(--lt-cyan); }
//   .lt-section-sub { color:#64748b; font-size:15px; max-width:540px; margin:0 auto 40px; }

//   .lt-filters {
//     display:flex; flex-wrap:wrap; gap:10px;
//     justify-content:center; margin-bottom:48px;
//   }
//   .lt-filter-btn {
//     display:inline-flex; align-items:center; gap:8px;
//     border:2px solid #e2eef5; border-radius:999px;
//     padding:10px 20px; background:#fff; color:#35516a;
//     font-weight:700; font-size:14px; cursor:pointer;
//     transition:all .25s; position:relative; overflow:hidden;
//   }
//   .lt-filter-btn::before {
//     content:""; position:absolute; inset:0;
//     background:var(--lt-grad); opacity:0; transition:opacity .25s;
//   }
//   .lt-filter-btn:hover, .lt-filter-btn.active {
//     border-color:transparent; color:#fff;
//     transform:translateY(-3px); box-shadow:0 8px 20px rgba(5,189,236,.3);
//   }
//   .lt-filter-btn:hover::before, .lt-filter-btn.active::before { opacity:1; }
//   .lt-filter-btn i, .lt-filter-btn span { position:relative; z-index:1; }

//   /* ── Doctor Cards ───────────────────────────*/
//   .lt-doctors-grid {
//     display:grid;
//     grid-template-columns:repeat(4,1fr);
//     gap:24px;
//   }
//   @media(max-width:1199px){ .lt-doctors-grid{ grid-template-columns:repeat(3,1fr); } }
//   @media(max-width:767px){ .lt-doctors-grid{ grid-template-columns:repeat(2,1fr); } }
//   @media(max-width:479px){ .lt-doctors-grid{ grid-template-columns:1fr; } }

//   .lt-doc-card {
//     background:#fff; border-radius:var(--lt-radius);
//     overflow:hidden; box-shadow:0 4px 20px rgba(13,37,53,.07);
//     transition:transform .3s, box-shadow .3s;
//     position:relative;
//   }
//   .lt-doc-card:hover { transform:translateY(-8px); box-shadow:0 24px 56px rgba(5,189,236,.18); }

//   .lt-doc-card__img-wrap { position:relative; overflow:hidden; height:240px; }
//   .lt-doc-card__img-wrap img { width:100%; height:100%; object-fit:cover; transition:transform .4s; }
//   .lt-doc-card:hover .lt-doc-card__img-wrap img { transform:scale(1.07); }

//   .lt-doc-card__overlay {
//     position:absolute; inset:0;
//     background:linear-gradient(180deg, transparent 40%, rgba(13,37,53,.85) 100%);
//     opacity:0; transition:opacity .3s;
//     display:flex; align-items:flex-end; padding:16px;
//   }
//   .lt-doc-card:hover .lt-doc-card__overlay { opacity:1; }
//   .lt-doc-card__socials { display:flex; gap:8px; }
//   .lt-doc-card__social {
//     width:34px; height:34px; border-radius:10px;
//     background:rgba(255,255,255,.2); backdrop-filter:blur(4px);
//     border:1px solid rgba(255,255,255,.3); display:flex;
//     align-items:center; justify-content:center; color:#fff;
//     font-size:13px; text-decoration:none; transition:background .2s;
//   }
//   .lt-doc-card__social:hover { background:var(--lt-cyan); color:#fff; }

//   .lt-doc-card__dept-badge {
//     position:absolute; top:14px; left:14px;
//     background:var(--lt-grad); color:#fff;
//     border-radius:8px; padding:4px 12px;
//     font-size:11px; font-weight:800; letter-spacing:.06em;
//     text-transform:uppercase; box-shadow:0 4px 12px rgba(5,189,236,.35);
//   }

//   .lt-doc-card__body { padding:18px; }
//   .lt-doc-card__name {
//     font-size:16px; font-weight:800; color:var(--lt-dark);
//     margin-bottom:4px; line-height:1.3;
//   }
//   .lt-doc-card__name a { color:inherit; text-decoration:none; transition:color .2s; }
//   .lt-doc-card__name a:hover { color:var(--lt-cyan); }

//   .lt-doc-card__meta { display:flex; gap:10px; flex-wrap:wrap; margin-top:10px; }
//   .lt-doc-card__pill {
//     display:inline-flex; align-items:center; gap:5px;
//     background:var(--lt-soft); border-radius:8px;
//     padding:4px 10px; font-size:12px; font-weight:700; color:#35516a;
//   }
//   .lt-doc-card__pill i { color:var(--lt-cyan); font-size:11px; }

//   .lt-doc-card__rating {
//     display:flex; align-items:center; gap:5px; margin-top:12px;
//   }
//   .lt-doc-card__stars { color:#f59e0b; font-size:12px; }
//   .lt-doc-card__rval { font-weight:800; font-size:13px; color:var(--lt-dark); }

//   .lt-doc-card__book-btn {
//     display:flex; align-items:center; justify-content:center; gap:8px;
//     margin-top:14px; padding:10px; border-radius:12px;
//     background:var(--lt-grad); color:#fff;
//     font-weight:700; font-size:13px; text-decoration:none;
//     transition:opacity .2s, transform .2s; border:0; cursor:pointer; width:100%;
//   }
//   .lt-doc-card__book-btn:hover { opacity:.9; transform:translateY(-2px); color:#fff; }

//   /* ── Why Us ─────────────────────────────────*/
//   .lt-why {
//     padding:90px 0;
//     background:linear-gradient(160deg, var(--lt-dark) 0%, #0a1f30 100%);
//     position:relative; overflow:hidden;
//   }
//   .lt-why::before {
//     content:""; position:absolute; inset:0;
//     background:radial-gradient(ellipse at 70% 50%, rgba(5,189,236,.08) 0%, transparent 65%);
//     pointer-events:none;
//   }
//   .lt-why__grid {
//     display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-top:54px;
//   }
//   @media(max-width:991px){ .lt-why__grid{ grid-template-columns:repeat(2,1fr); } }
//   @media(max-width:575px){ .lt-why__grid{ grid-template-columns:1fr; } }

//   .lt-why__card {
//     background:rgba(255,255,255,.04); border:1px solid rgba(255,255,255,.08);
//     border-radius:20px; padding:32px 28px;
//     transition:transform .3s, background .3s, border-color .3s;
//     position:relative; overflow:hidden;
//   }
//   .lt-why__card::after {
//     content:""; position:absolute; bottom:0; left:0; right:0; height:3px;
//     background:var(--card-grad, var(--lt-grad)); opacity:0; transition:opacity .3s;
//   }
//   .lt-why__card:hover { transform:translateY(-6px); background:rgba(255,255,255,.07); border-color:rgba(5,189,236,.25); }
//   .lt-why__card:hover::after { opacity:1; }

//   .lt-why__icon {
//     width:58px; height:58px; border-radius:16px;
//     background:var(--card-grad, var(--lt-grad));
//     display:flex; align-items:center; justify-content:center;
//     color:#fff; font-size:22px; margin-bottom:20px;
//     box-shadow:0 8px 24px rgba(0,0,0,.25);
//   }
//   .lt-why__card-title { font-size:17px; font-weight:800; color:#fff; margin-bottom:10px; }
//   .lt-why__card-desc { font-size:14px; color:rgba(255,255,255,.55); line-height:1.7; }

//   /* ── Testimonials ───────────────────────────*/
//   .lt-testi { padding:90px 0; background:var(--lt-soft); }
//   .lt-testi__grid {
//     display:grid; grid-template-columns:repeat(3,1fr); gap:28px; margin-top:54px;
//   }
//   @media(max-width:991px){ .lt-testi__grid{ grid-template-columns:1fr; } }

//   .lt-testi__card {
//     background:#fff; border-radius:20px; padding:32px 28px;
//     box-shadow:0 8px 32px rgba(13,37,53,.07);
//     transition:transform .3s, box-shadow .3s; position:relative;
//   }
//   .lt-testi__card:hover { transform:translateY(-6px); box-shadow:0 20px 48px rgba(5,189,236,.14); }
//   .lt-testi__quote {
//     position:absolute; top:24px; right:28px;
//     font-size:56px; color:rgba(5,189,236,.1); line-height:1;
//     font-family:Georgia,serif; font-weight:700;
//   }
//   .lt-testi__stars { color:#f59e0b; font-size:14px; margin-bottom:14px; }
//   .lt-testi__text { color:#4b6175; font-size:15px; line-height:1.75; margin-bottom:22px; }
//   .lt-testi__author { display:flex; align-items:center; gap:14px; }
//   .lt-testi__avatar {
//     width:46px; height:46px; border-radius:50%;
//     background:var(--lt-grad); color:#fff; font-weight:800;
//     display:flex; align-items:center; justify-content:center; font-size:15px; flex-shrink:0;
//   }
//   .lt-testi__name { font-weight:800; color:var(--lt-dark); font-size:15px; }
//   .lt-testi__dept { font-size:13px; color:var(--lt-cyan); font-weight:600; }

//   /* ── Newsletter ─────────────────────────────*/
//   .lt-newsletter {
//     background:var(--lt-grad); padding:70px 0; position:relative; overflow:hidden;
//   }
//   .lt-newsletter::before {
//     content:""; position:absolute; inset:0;
//     background:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='40' cy='40' r='6'/%3E%3C/g%3E%3C/svg%3E");
//     pointer-events:none;
//   }
//   .lt-newsletter__inner {
//     display:grid; grid-template-columns:1fr 1fr;
//     gap:60px; align-items:center; position:relative; z-index:2;
//   }
//   @media(max-width:767px){ .lt-newsletter__inner{ grid-template-columns:1fr; text-align:center; } }

//   .lt-newsletter__tag {
//     display:inline-flex; align-items:center; gap:8px;
//     background:rgba(255,255,255,.2); border-radius:999px;
//     padding:5px 14px; color:#fff; font-size:12px; font-weight:700;
//     letter-spacing:.08em; text-transform:uppercase; margin-bottom:14px;
//   }
//   .lt-newsletter h2 { font-size:2rem; font-weight:800; color:#fff; line-height:1.25; margin-bottom:12px; }
//   .lt-newsletter p { color:rgba(255,255,255,.8); font-size:15px; line-height:1.65; }
//   .lt-newsletter__form { display:flex; gap:10px; }
//   @media(max-width:479px){ .lt-newsletter__form{ flex-direction:column; } }
//   .lt-newsletter__input {
//     flex:1; border:0; border-radius:12px; padding:14px 18px;
//     font-size:15px; outline:none; box-shadow:0 4px 16px rgba(0,0,0,.1);
//   }
//   .lt-newsletter__btn {
//     border:0; border-radius:12px; padding:14px 28px;
//     background:var(--lt-dark); color:#fff; font-weight:800;
//     font-size:15px; cursor:pointer; transition:opacity .2s, transform .2s;
//     white-space:nowrap;
//   }
//   .lt-newsletter__btn:hover { opacity:.85; transform:translateY(-2px); }

//   /* ── CTA Banner ─────────────────────────────*/
//   .lt-cta-banner {
//     background:linear-gradient(135deg, #0d2535 0%, #1f3c52 100%);
//     padding:70px 0;
//   }
//   .lt-cta-banner__inner { text-align:center; }
//   .lt-cta-banner h2 { font-size:2.2rem; font-weight:800; color:#fff; margin-bottom:14px; }
//   .lt-cta-banner p { color:rgba(255,255,255,.65); font-size:16px; margin-bottom:34px; max-width:560px; margin-left:auto; margin-right:auto; }
//   .lt-cta-banner__actions { display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }

//   /* ── Chatbot ────────────────────────────────*/
//   #lt-chatbot {
//     position:fixed; left:31px; bottom:95px; z-index:99999998;
//     font-family:"Manrope",sans-serif;
//   }
//   .lt-chatbot-toggle {
//     width:55px; height:55px; border-radius:50%; border:0;
//     background:linear-gradient(135deg,#ff7f50,#ff6b35);
//     color:#fff; font-size:22px; cursor:pointer;
//     box-shadow:0 8px 20px rgba(255,107,53,.4);
//     transition:transform .2s;
//   }
//   .lt-chatbot-toggle:hover { transform:scale(1.08); }
//   .lt-chatbot-panel {
//     width:320px; height:430px; margin-bottom:12px;
//     background:#fff; border:1px solid #dce8ef; border-radius:20px;
//     box-shadow:0 18px 60px rgba(10,39,71,.2);
//     display:none; flex-direction:column; overflow:hidden;
//   }
//   .lt-chatbot-panel.is-open { display:flex; }
//   .lt-chatbot-header {
//     background:linear-gradient(135deg,#ff7f50,#ff6b35);
//     color:#fff; padding:14px 16px;
//     display:flex; justify-content:space-between; align-items:center;
//   }
//   .lt-chatbot-header h4 { margin:0; font-size:15px; font-weight:800; }
//   .lt-chatbot-close { border:0; background:transparent; color:#fff; font-size:18px; cursor:pointer; }
//   .lt-chatbot-messages { flex:1; overflow-y:auto; padding:12px; background:#f5f8fb; }
//   .lt-chatbot-msg {
//     max-width:84%; padding:10px 12px; border-radius:12px;
//     margin-bottom:10px; font-size:14px; line-height:1.5;
//   }
//   .lt-chatbot-msg.bot { background:#fff; border:1px solid #dce8ef; color:#1f2b36; }
//   .lt-chatbot-msg.user { margin-left:auto; background:#ff6b35; color:#fff; }
//   .lt-chatbot-form {
//     display:flex; gap:8px; padding:10px;
//     border-top:1px solid #e4edf3; background:#fff;
//   }
//   .lt-chatbot-input {
//     flex:1; border:1px solid #d6e3ec; border-radius:10px;
//     padding:9px 10px; font-size:14px; outline:none;
//   }
//   .lt-chatbot-send {
//     border:0; border-radius:10px; background:linear-gradient(135deg,#ff7f50,#ff6b35);
//     color:#fff; padding:0 14px; font-size:14px; font-weight:800; cursor:pointer;
//   }

//   /* ── WhatsApp / Chat icon ───────────────────*/
//   .chat-icon { position:fixed; right:31px; bottom:3%; z-index:99999999; }
//   .chat-icon .chat-toggler {
//     cursor:pointer; width:55px; height:55px; border:0; border-radius:50%;
//     background:var(--lt-grad); color:#fff; font-size:22px;
//     box-shadow:0 8px 20px rgba(5,189,236,.4); transition:transform .2s;
//   }
//   .chat-icon .chat-toggler:hover { transform:scale(1.08); }
//   #whatsappbtn {
//     cursor:pointer; position:fixed; bottom:3%; left:31px; z-index:99999999;
//     padding-top:8px; background:#4fcc5d; border-radius:50%;
//     width:55px; height:55px; text-align:center;
//     box-shadow:0 8px 20px rgba(79,204,93,.4);
//   }
//   #whatsappbtn img { width:38px; height:38px; object-fit:contain; }

//   /* ── Animated fade-in ───────────────────────*/
//   @keyframes ltFadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:none; } }
//   .lt-fadein { animation:ltFadeUp .55s ease both; }
//   .lt-fadein-d1 { animation-delay:.1s; }
//   .lt-fadein-d2 { animation-delay:.2s; }
//   .lt-fadein-d3 { animation-delay:.3s; }
// `;

// export const Doctor = () => {
//   const [activeFilter, setActiveFilter] = useState("all");
//   const [chatOpen, setChatOpen]   = useState(false);
//   const [chatInput, setChatInput] = useState("");
//   const [messages, setMessages]   = useState([{
//     type: "bot",
//     text: "Hi! Welcome to L.T Way to Healthcare. Ask me about services, appointments, contact, or operating hours.",
//   }]);
//   const messagesEndRef = useRef(null);

//   const filteredDoctors = useMemo(() => {
//     if (activeFilter === "all") return doctors;
//     return doctors.filter((d) => d.dept === activeFilter);
//   }, [activeFilter]);

//   const getReply = (value) => {
//     const normalized = value.toLowerCase();
//     const matched = replies.find((r) => r.test(normalized));
//     return matched ? matched.text : "Thanks for your message. Our team will guide you. You can also call +91 9090050151 for quick support.";
//   };

//   const onSubmitChat = (e) => {
//     e.preventDefault();
//     const trimmed = chatInput.trim();
//     if (!trimmed) return;
//     setMessages((prev) => [...prev, { type: "user", text: trimmed }]);
//     setChatInput("");
//     window.setTimeout(() => {
//       setMessages((prev) => [...prev, { type: "bot", text: getReply(trimmed) }]);
//     }, 320);
//   };

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const renderStars = (rating) =>
//     Array.from({ length: 5 }, (_, i) => (
//       <i key={i} className={i < Math.floor(rating) ? "fas fa-star" : i < rating ? "fas fa-star-half-alt" : "far fa-star"} />
//     ));

//   return (
//     <>
//       <style>{subpagesHomeAlignCss}</style>
//       <style dangerouslySetInnerHTML={{ __html: css }} />

//       <CustomCursor />

//       {/* WhatsApp */}
//       <a id="whatsappbtn" href="https://api.whatsapp.com/send?phone=919090050151" target="_blank" rel="noreferrer">
//         <img src="/assets/images/icon/whatsapp.png" alt="WhatsApp" />
//       </a>

//       {/* Chat icon */}
//       <div className="chat-icon">
//         <button type="button" className="chat-toggler"><i className="fa fa-comment" /></button>
//       </div>

//       {/* Chatbot */}
//       <div id="lt-chatbot">
//         <div className={`lt-chatbot-panel ${chatOpen ? "is-open" : ""}`}>
//           <div className="lt-chatbot-header">
//             <h4>L.T Care Assistant</h4>
//             <button type="button" className="lt-chatbot-close" onClick={() => setChatOpen(false)}>
//               <i className="fas fa-times" />
//             </button>
//           </div>
//           <div className="lt-chatbot-messages">
//             {messages.map((msg, i) => (
//               <div key={i} className={`lt-chatbot-msg ${msg.type}`}>{msg.text}</div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>
//           <form className="lt-chatbot-form" onSubmit={onSubmitChat}>
//             <input
//               className="lt-chatbot-input" type="text"
//               placeholder="Type your message..." autoComplete="off"
//               value={chatInput} onChange={(e) => setChatInput(e.target.value)}
//             />
//             <button className="lt-chatbot-send" type="submit">Send</button>
//           </form>
//         </div>
//         <button type="button" className="lt-chatbot-toggle" onClick={() => setChatOpen((p) => !p)}>
//           <i className="fas fa-comments" />
//         </button>
//       </div>

//       <div className="page-wrapper">
//         <SiteHeader />

//         {/* ── Hero ─────────────────────────────── */}
//         <section className="lt-hero">
//           <div className="lt-hero__blob lt-hero__blob--1" />
//           <div className="lt-hero__blob lt-hero__blob--2" />
//           <div className="container">
//             <div className="lt-hero__inner">
//               <div className="lt-hero__text">
//                 <div className="lt-hero__kicker lt-fadein">
//                   <i className="fas fa-user-md" /> Our Medical Team
//                 </div>
//                 <h1 className="lt-fadein lt-fadein-d1">
//                   Meet Our <span>Specialist</span><br />Doctor Team
//                 </h1>
//                 <p className="lt-hero__desc lt-fadein lt-fadein-d2">
//                   Explore experienced specialists across multiple departments. Connect with experts who are dedicated to your recovery, comfort, and long-term wellness.
//                 </p>
//                 <div className="lt-hero__actions lt-fadein lt-fadein-d3">
//                   <a href="#doctors-section" className="lt-btn-primary">
//                     <i className="fas fa-search" /> Explore Doctors
//                   </a>
//                   <a href="tel:+919090050151" className="lt-btn-ghost">
//                     <i className="fas fa-phone-alt" /> Call Now
//                   </a>
//                 </div>
//                 <div className="lt-hero__badges lt-fadein lt-fadein-d3">
//                   <span className="lt-badge"><i className="fas fa-shield-alt" /> NABH Accredited</span>
//                   <span className="lt-badge"><i className="fas fa-clock" /> 24×7 Emergency</span>
//                   <span className="lt-badge"><i className="fas fa-star" /> 5-Star Rated</span>
//                 </div>
//               </div>

//               <div className="lt-hero__media">
//                 <div className="lt-hero__img-wrap">
//                   <img src="/assets/images/team/team-page-v1-2.jpg" alt="Specialist doctors" />
//                 </div>
//                 <div className="lt-hero__float-card">
//                   <div className="lt-hero__float-icon"><i className="fas fa-user-md" /></div>
//                   <div>
//                     <div className="lt-hero__float-val">50+</div>
//                     <div className="lt-hero__float-lbl">Specialist Doctors</div>
//                   </div>
//                 </div>
//                 <div className="lt-hero__float-card2">
//                   <div className="lbl">Patients Treated</div>
//                   <div className="val">10,000+</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── Stats Bar ────────────────────────── */}
//         <section className="lt-stats">
//           <div className="container">
//             <div className="lt-stats__grid">
//               {stats.map((s, i) => (
//                 <div key={i} className="lt-stat-item">
//                   <div className="lt-stat-item__icon"><i className={s.icon} /></div>
//                   <div className="lt-stat-item__val">{s.value}</div>
//                   <div className="lt-stat-item__lbl">{s.label}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── Doctor Filter & Grid ─────────────── */}
//         <section className="lt-filter-section" id="doctors-section">
//           <div className="container">
//             <div style={{ textAlign: "center" }}>
//               <div className="lt-section-tag"><i className="fas fa-stethoscope" /> Our Specialists</div>
//               <h2 className="lt-section-title">Find Your <span>Doctor</span></h2>
//               <p className="lt-section-sub">
//                 Filter by department to discover the right specialist for your healthcare needs.
//               </p>
//             </div>

//             <div className="lt-filters">
//               {Object.entries(deptMeta).map(([key, meta]) => (
//                 <button
//                   key={key}
//                   className={`lt-filter-btn ${activeFilter === key ? "active" : ""}`}
//                   onClick={() => setActiveFilter(key)}
//                   style={{ "--card-grad": meta.color }}
//                 >
//                   <i className={meta.icon} />
//                   <span>{meta.label}</span>
//                 </button>
//               ))}
//             </div>

//             <div className="lt-doctors-grid">
//               {filteredDoctors.map((doctor, index) => (
//                 <div key={`${doctor.name}-${doctor.img}-${index}`} className="lt-doc-card">
//                   <div className="lt-doc-card__img-wrap">
//                     <img src={doctor.img} alt={doctor.name} />
//                     <span className="lt-doc-card__dept-badge">{doctor.title}</span>
//                     <div className="lt-doc-card__overlay">
//                       <div className="lt-doc-card__socials">
//                         <a href="#" className="lt-doc-card__social"><i className="fab fa-facebook-f" /></a>
//                         <a href="#" className="lt-doc-card__social"><i className="fab fa-twitter" /></a>
//                         <a href="#" className="lt-doc-card__social"><i className="fab fa-instagram" /></a>
//                         <a href="#" className="lt-doc-card__social"><i className="fab fa-linkedin-in" /></a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="lt-doc-card__body">
//                     <h3 className="lt-doc-card__name"><a href="#">{doctor.name}</a></h3>
//                     <div className="lt-doc-card__meta">
//                       <span className="lt-doc-card__pill"><i className="fas fa-briefcase" />{doctor.exp}</span>
//                       <span className="lt-doc-card__pill"><i className="fas fa-users" />{doctor.patients}</span>
//                     </div>
//                     <div className="lt-doc-card__rating">
//                       <span className="lt-doc-card__stars">{renderStars(doctor.rating)}</span>
//                       <span className="lt-doc-card__rval">{doctor.rating}</span>
//                     </div>
//                     <a href="#" className="lt-doc-card__book-btn">
//                       <i className="fas fa-calendar-check" /> Book Appointment
//                     </a>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── Why Choose Us ────────────────────── */}
//         <section className="lt-why">
//           <div className="container" style={{ position: "relative", zIndex: 2 }}>
//             <div style={{ textAlign: "center" }}>
//               <div className="lt-section-tag" style={{ background: "rgba(5,189,236,.15)", color: "#05bdec" }}>
//                 <i className="fas fa-award" /> Why Choose Us
//               </div>
//               <h2 className="lt-section-title" style={{ color: "#fff" }}>
//                 Healthcare You Can <span>Trust</span>
//               </h2>
//               <p className="lt-section-sub" style={{ color: "rgba(255,255,255,.55)" }}>
//                 We combine clinical excellence with compassionate care to deliver outcomes that change lives.
//               </p>
//             </div>
//             <div className="lt-why__grid">
//               {whyUs.map((item, i) => (
//                 <div key={i} className="lt-why__card" style={{ "--card-grad": item.gradient }}>
//                   <div className="lt-why__icon" style={{ background: item.gradient }}>
//                     <i className={item.icon} />
//                   </div>
//                   <h4 className="lt-why__card-title">{item.title}</h4>
//                   <p className="lt-why__card-desc">{item.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── Testimonials ─────────────────────── */}
//         <section className="lt-testi">
//           <div className="container">
//             <div style={{ textAlign: "center" }}>
//               <div className="lt-section-tag"><i className="fas fa-heart" /> Patient Stories</div>
//               <h2 className="lt-section-title">What Our <span>Patients Say</span></h2>
//               <p className="lt-section-sub">
//                 Real stories from real patients who entrusted us with their health and well-being.
//               </p>
//             </div>
//             <div className="lt-testi__grid">
//               {testimonials.map((t, i) => (
//                 <div key={i} className="lt-testi__card">
//                   <div className="lt-testi__quote">"</div>
//                   <div className="lt-testi__stars">{renderStars(t.stars)}</div>
//                   <p className="lt-testi__text">{t.text}</p>
//                   <div className="lt-testi__author">
//                     <div className="lt-testi__avatar">{t.avatar}</div>
//                     <div>
//                       <div className="lt-testi__name">{t.name}</div>
//                       <div className="lt-testi__dept">{t.dept} Patient</div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ── CTA Banner ───────────────────────── */}
//         <section className="lt-cta-banner">
//           <div className="container">
//             <div className="lt-cta-banner__inner">
//               <h2>Ready to Book Your Consultation?</h2>
//               <p>
//                 Connect with our specialists today. Same-day appointments available for urgent cases.
//                 Your health is our priority — always.
//               </p>
//               <div className="lt-cta-banner__actions">
//                 <a href="#" className="lt-btn-primary" style={{ background: "var(--lt-grad)", color: "#fff" }}>
//                   <i className="fas fa-calendar-check" /> Book Appointment
//                 </a>
//                 <a href="tel:+919090050151" className="lt-btn-ghost">
//                   <i className="fas fa-phone-alt" /> +91 9090050151
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* ── Newsletter ───────────────────────── */}
//         <section className="lt-newsletter">
//           <div className="container">
//             <div className="lt-newsletter__inner">
//               <div>
//                 <div className="lt-newsletter__tag"><i className="fas fa-envelope" /> Stay Updated</div>
//                 <h2>Ready to Begin Your Journey to Wellness?</h2>
//                 <p>
//                   Subscribe for health tips, appointment reminders, and the latest updates from L.T Way to Healthcare.
//                 </p>
//               </div>
//               <div>
//                 <form className="lt-newsletter__form" onSubmit={(e) => e.preventDefault()}>
//                   <input className="lt-newsletter__input" type="email" placeholder="Enter your email address" />
//                   <button className="lt-newsletter__btn" type="submit">Subscribe</button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>

//         <SiteFooter />
//       </div>
//     </>
//   );
// };






 
// Share on WhatsApp
// WhatsApp Messenger: More than 2 billion people
//           in over 180 countries use WhatsApp to stay in touch with friends and
//           family, anytime and anywhere. WhatsApp is free and offers sim...
 