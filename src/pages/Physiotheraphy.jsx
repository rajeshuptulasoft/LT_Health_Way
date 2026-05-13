// import React, { useEffect } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";
// import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

// const PHYSIO_STYLESHEETS = [
//   "/assets/css/bootstrap.min.css",
//   "/assets/css/animate.min.css",
//   "/assets/css/custom-animate.css",
//   "/assets/css/swiper.min.css",
//   "/assets/css/font-awesome-all.css",
//   "/assets/css/jarallax.css",
//   "/assets/css/jquery.magnific-popup.css",
//   "/assets/css/odometer.min.css",
//   "/assets/css/flaticon.css",
//   "/assets/css/owl.carousel.min.css",
//   "/assets/css/owl.theme.default.min.css",
//   "/assets/css/nice-select.css",
//   "/assets/css/jquery-ui.css",
//   "/assets/css/twentytwenty.css",
//   "/assets/css/aos.css",
//   "/assets/css/timePicker.css",
//   "/assets/css/style.css",
//   "/assets/css/responsive.css",
// ];

// const PHYSIO_INLINE_CSS = `:root {
//             --mediplace-base: #05bdec;
//             --mediplace-base-rgb: 5, 189, 236;
//             --mediplace-black: #16a392;
//             --mediplace-black-rgb: 103, 148, 53;
//         }

//         .thm-btn {
//             background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
//             border: 0;
//             border-radius: 10px;
//             box-shadow: 0 10px 24px rgba(5, 189, 236, 0.25);
//             transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
//         }

//         .thm-btn:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 14px 26px rgba(103, 148, 53, 0.28);
//             filter: saturate(1.05);
//         }

//         .main-menu .main-menu__list>li>a,
//         .stricky-header .main-menu__list>li>a,
//         .main-menu .main-menu__list>li:hover>a,
//         .main-menu .main-menu__list>li.current>a,
//         .stricky-header .main-menu__list>li:hover>a,
//         .stricky-header .main-menu__list>li.current>a {
//             color: #000000 !important;
//         }

//         .main-menu .main-menu__list>li.services-dropdown>a {
//             font-weight: 700;
//             color: var(--mediplace-black);
//         }

//         .main-menu .main-menu__list>li.services-dropdown>ul {
//             width: 560px;
//             display: grid;
//             grid-template-columns: 1fr 1fr;
//             gap: 6px;
//             padding: 14px;
//             border-radius: 14px;
//             border: 1px solid rgba(5, 189, 236, 0.22);
//             box-shadow: 0 16px 36px rgba(5, 189, 236, 0.15);
//         }

//         .main-menu .main-menu__list>li.services-dropdown>ul>li {
//             margin: 0;
//         }

//         .main-menu .main-menu__list>li.services-dropdown>ul>li>a {
//             border-radius: 10px;
//             min-height: 42px;
//             display: flex;
//             align-items: center;
//             padding: 10px 12px;
//             font-weight: 600;
//             line-height: 1.35;
//             color: #1f2b36;
//             transition: all 0.25s ease;
//         }

//         .main-menu .main-menu__list>li.services-dropdown>ul>li>a:hover {
//             background: linear-gradient(135deg, rgba(5, 189, 236, 0.14), rgba(103, 148, 53, 0.14));
//             color: var(--mediplace-black);
//             transform: translateX(2px);
//         }

//         .about-three {
//             background: linear-gradient(135deg, rgba(5, 189, 236, 0.1) 0%, rgba(103, 148, 53, 0.12) 100%);
//             border-top: 1px solid rgba(5, 189, 236, 0.2);
//             border-bottom: 1px solid rgba(103, 148, 53, 0.2);
//         }

//         .about-three .section-title__tagline,
//         .about-three__content h4,
//         .about-three__points li {
//             color: #1a2b36;
//         }

//         .about-three__experience-box {
//             background: linear-gradient(135deg, #05bdec 0%, #679435 100%);
//             box-shadow: 0 12px 28px rgba(5, 189, 236, 0.25);
//         }

//         .services-three {
//             background: linear-gradient(180deg, rgba(5, 189, 236, 0.08) 0%, rgba(255, 255, 255, 1) 100%);
//         }

//         .services-three__single-inner,
//         .process-two__single,
//         .benefits-one__tab-buttons-single,
//         .blog-three__single {
//             border-radius: 14px;
//             border: 1px solid rgba(5, 189, 236, 0.2);
//             box-shadow: 0 10px 24px rgba(5, 189, 236, 0.09);
//             transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
//         }

//         .services-three__single-inner:hover,
//         .process-two__single:hover,
//         .benefits-one__tab-buttons-single:hover,
//         .blog-three__single:hover {
//             transform: translateY(-5px);
//             border-color: rgba(103, 148, 53, 0.45);
//             box-shadow: 0 16px 34px rgba(103, 148, 53, 0.16);
//         }

//         .services-three__icon span,
//         .process-two__count,
//         .benefits-one .tab-buttons .tab-btn.active-btn .benefits-one__tab-buttons-single,
//         .blog-three__date {
//             background: linear-gradient(135deg, #05bdec 0%, #679435 100%);
//             color: #ffffff;
//         }

//         .section-title__title span,
//         .services-three__title a:hover,
//         .benefits-one__content-right-title,
//         .blog-three__title a:hover {
//             color: #679435 !important;
//         }

//         .discount-one {
//             background: linear-gradient(130deg, rgba(5, 189, 236, 0.85) 0%, rgba(103, 148, 53, 0.9) 100%);
//         }

//         .site-footer-three {
//             background: linear-gradient(180deg, #0f1e2c 0%, #162d3d 55%, #1f3f2f 100%);
//         }

//         .site-footer-three a:hover,
//         .site-footer-three__newsletter-btn {
//             color: #05bdec !important;
//         }

//         @media (max-width: 1199px) {
//             .main-menu .main-menu__list>li.services-dropdown>ul {
//                 width: 100%;
//                 display: block;
//                 padding: 0;
//                 border: 0;
//                 box-shadow: none;
//             }
//         }

//         .lt-section {
//             padding: 110px 0;
//             background: #f8fafb;
//         }

//         .lt-section.alt {
//             background: #ffffff;
//         }

//         .lt-section.lt-why-section {
//             background: #fff3d9;
//         }

//         .lt-tag {
//             display: inline-block;
//             padding: 6px 14px;
//             border-radius: 999px;
//             background: #eaf8f6;
//             color: #149a8a;
//             font-size: 12px;
//             font-weight: 700;
//             letter-spacing: 0.04em;
//             text-transform: uppercase;
//             margin-bottom: 16px;
//         }

//         .lt-title {
//             font-size: 54px;
//             line-height: 1.08;
//             color: #0f2f4f;
//             margin: 0 0 14px;
//             font-weight: 700;
//         }

//         .lt-subtext {
//             color: #6d7e8e;
//             font-size: 17px;
//             line-height: 1.8;
//             max-width: 760px;
//             margin: 0 auto;
//         }

//         .lt-card {
//             background: #fff;
//             border: 1px solid #edf2f6;
//             border-radius: 20px;
//             box-shadow: 0 8px 28px rgba(10, 39, 71, 0.06);
//             transition: transform .25s ease, box-shadow .25s ease;
//         }

//         .lt-card:hover {
//             transform: translateY(-6px);
//             box-shadow: 0 16px 34px rgba(10, 39, 71, 0.1);
//         }

//         .lt-why-grid .lt-card {
//             text-align: center;
//             padding: 34px 24px 30px;
//             height: 100%;
//         }

//         .lt-icon {
//             width: 58px;
//             height: 58px;
//             margin: 0 auto 20px;
//             border-radius: 50%;
//             display: grid;
//             place-items: center;
//             color: #17b09b;
//             background: #eaf8f6;
//             font-size: 20px;
//         }

//         .lt-why-grid h4 {
//             font-size: 28px;
//             color: #123555;
//             margin: 0 0 12px;
//         }

//         .lt-why-grid p {
//             margin: 0;
//             color: #6d7e8e;
//             font-size: 16px;
//             line-height: 1.75;
//         }

//         .lt-services-header {
//             display: flex;
//             justify-content: space-between;
//             align-items: end;
//             gap: 20px;
//             margin-bottom: 36px;
//         }

//         .lt-nav {
//             display: flex;
//             gap: 12px;
//         }

//         .lt-nav .nav-btn {
//             width: 44px;
//             height: 44px;
//             border-radius: 50%;
//             border: 1px solid #d8e3ec;
//             background: #fff;
//             color: #2f4c67;
//             display: grid;
//             place-items: center;
//         }

//         .lt-nav .nav-btn.active {
//             color: #fff;
//             border-color: #16a392;
//             background: #16a392;
//         }

//         .lt-service-card {
//             overflow: hidden;
//             height: 100%;
//         }

//         .lt-services-slider {
//             padding: 8px 4px 18px;
//         }

//         .lt-services-slider .swiper-slide {
//             height: auto;
//         }

//         .lt-services-slider .lt-card {
//             height: 100%;
//         }

//         .lt-thumb {
//             height: 230px;
//             background: linear-gradient(145deg, #d8eff3 0%, #c8e4e9 100%);
//             border-bottom: 1px solid #ebf1f5;
//         }

//         .lt-thumb img {
//             width: 100%;
//             height: 100%;
//             object-fit: cover;
//             object-position: center center;
//             display: block;
//         }

//         .lt-service-content,
//         .lt-blog-content {
//             padding: 26px 24px 24px;
//         }

//         .lt-eyebrow {
//             margin: 0 0 10px;
//             color: #16a392;
//             font-size: 12px;
//             font-weight: 700;
//             text-transform: uppercase;
//             letter-spacing: .12em;
//         }

//         .lt-service-card h4,
//         .lt-blog-card h4 {
//             margin: 0 0 10px;
//             font-size: 34px;
//             line-height: 1.2;
//             color: #123555;
//         }

//         .lt-service-card p,
//         .lt-blog-card p,
//         .lt-who-content p {
//             margin: 0;
//             color: #6d7e8e;
//             font-size: 16px;
//             line-height: 1.8;
//         }

//         .lt-link {
//             display: inline-flex;
//             align-items: center;
//             gap: 8px;
//             margin-top: 14px;
//             color: #16a392;
//             font-size: 13px;
//             font-weight: 800;
//             letter-spacing: .08em;
//             text-transform: uppercase;
//         }

//         .lt-benefits-slider {
//             padding: 8px 4px 18px;
//         }

//         .lt-benefits-slider .swiper-slide {
//             height: auto;
//         }

//         .lt-benefits-slider .lt-card {
//             height: 100%;
//         }

//         .lt-benefits-points {
//             list-style: none;
//             padding: 0;
//             margin: 14px 0 0;
//             display: flex;
//             flex-direction: column;
//             gap: 10px;
//         }

//         .lt-benefits-points li {
//             display: flex;
//             align-items: flex-start;
//             gap: 10px;
//             color: #6d7e8e;
//             font-size: 14px;
//             line-height: 1.6;
//         }

//         .lt-benefits-points li i {
//             color: #16a392;
//             margin-top: 4px;
//             flex: 0 0 auto;
//         }

//         /* Benefits redesign: restore original layout, hide temporary slider */
//         section.benefits-one .section-title,
//         section.benefits-one .benefits-one__inner {
//             display: block;
//         }

//         section.benefits-one .lt-benefits-replacement {
//             display: none;
//         }

//         section.benefits-one {
//             background: #ffffff;
//         }

//         section.benefits-one .section-title__tagline {
//             color: #16a392;
//             font-weight: 700;
//             letter-spacing: .04em;
//         }

//         section.benefits-one .section-title__title,
//         section.benefits-one .benefits-one__content-right-title {
//             color: #123555;
//         }

//         section.benefits-one .benefits-one__tab-buttons-single {
//             border-radius: 18px;
//             border: 1px solid #edf2f6;
//             box-shadow: 0 8px 28px rgba(10, 39, 71, 0.06);
//             color: #123555;
//         }

//         section.benefits-one .tab-buttons .tab-btn.active-btn .benefits-one__tab-buttons-single {
//             background: #fff7ea;
//             border-color: rgba(22, 163, 146, 0.25);
//             box-shadow: 0 14px 32px rgba(22, 163, 146, 0.12);
//         }

//         .lt-benefit-tab-icon {
//             width: 52px;
//             height: 52px;
//             border-radius: 50%;
//             display: inline-grid;
//             place-items: center;
//             background: #eaf8f6;
//             color: #16a392;
//             font-size: 20px;
//         }

//         section.benefits-one .tab-buttons .tab-btn.active-btn .lt-benefit-tab-icon {
//             background: #16a392;
//             color: #ffffff;
//         }

//         section.benefits-one .benefits-one__tab-buttons-single span {
//             font-size: 16px;
//             font-weight: 700;
//             color: #123555;
//         }

//         section.benefits-one .benefits-one__content-right-text,
//         section.benefits-one .benefits-one__points li .text p {
//             color: #6d7e8e;
//         }

//         section.benefits-one .benefits-one__points li .icon span {
//             color: #16a392;
//         }

//         section.benefits-one .benefits-one__content-img img,
//         section.benefits-one .benefits-one__content-small-img img {
//             object-fit: cover;
//         }

//         .lt-gap-section {
//             background: linear-gradient(180deg, #f7fbfc 0%, #ffffff 100%);
//             position: relative;
//             overflow: hidden;
//         }

//         .lt-gap-section::before {
//             content: "";
//             position: absolute;
//             top: -120px;
//             right: -120px;
//             width: 320px;
//             height: 320px;
//             border-radius: 50%;
//             background: radial-gradient(circle, rgba(22, 163, 146, 0.14) 0%, rgba(22, 163, 146, 0) 70%);
//             pointer-events: none;
//         }

//         .lt-gap-layout {
//             display: grid;
//             grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
//             gap: 28px;
//             align-items: start;
//             position: relative;
//             z-index: 1;
//         }

//         .lt-gap-cards {
//             display: grid;
//             grid-template-columns: repeat(3, minmax(0, 1fr));
//             gap: 20px;
//         }

//         .lt-gap-card {
//             overflow: hidden;
//             cursor: pointer;
//             border-radius: 22px;
//             border: 1px solid #e8eef3;
//             transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
//         }

//         .lt-gap-card.is-active {
//             border-color: rgba(22, 163, 146, 0.3);
//             box-shadow: 0 16px 34px rgba(22, 163, 146, 0.12);
//             transform: translateY(-4px);
//         }

//         .lt-gap-card:hover {
//             transform: translateY(-4px);
//         }

//         .lt-gap-card .lt-thumb {
//             height: 240px;
//             border-bottom: 0;
//         }

//         .lt-gap-card .lt-service-content {
//             padding: 20px 20px 22px;
//         }

//         .lt-gap-card h4 {
//             font-size: 22px;
//             margin: 0 0 8px;
//             color: #123555;
//         }

//         .lt-gap-card p {
//             color: #6d7e8e;
//             margin: 0;
//             font-size: 15px;
//             line-height: 1.7;
//         }

//         .lt-gap-detail {
//             padding: 28px;
//             border-radius: 28px;
//             border: 1px solid #e8eef3;
//             box-shadow: 0 18px 40px rgba(10, 39, 71, 0.08);
//             background: #ffffff;
//             position: sticky;
//             top: 24px;
//         }

//         .lt-gap-detail-media {
//             border-radius: 22px;
//             overflow: hidden;
//             background: #eef5f7;
//             margin-bottom: 24px;
//         }

//         .lt-gap-detail-media img {
//             width: 100%;
//             height: 360px;
//             object-fit: cover;
//             display: block;
//         }

//         .lt-gap-detail h3 {
//             color: #123555;
//             font-size: 40px;
//             line-height: 1.15;
//             margin: 0 0 14px;
//         }

//         .lt-gap-detail p {
//             color: #6d7e8e;
//             font-size: 16px;
//             line-height: 1.85;
//             margin: 0;
//         }

//         .lt-gap-points {
//             list-style: none;
//             padding: 0;
//             margin: 18px 0 0;
//             display: grid;
//             gap: 10px;
//         }

//         .lt-gap-points li {
//             display: flex;
//             gap: 10px;
//             align-items: flex-start;
//             color: #6d7e8e;
//             font-size: 15px;
//             line-height: 1.65;
//         }

//         .lt-gap-points i {
//             color: #16a392;
//             margin-top: 4px;
//         }

//         .lt-about-values {
//             margin-top: 28px;
//         }

//         .lt-about-values .lt-card {
//             padding: 22px 20px;
//             height: 100%;
//         }

//         .lt-about-values h4 {
//             font-size: 20px;
//             color: #123555;
//             margin: 0 0 10px;
//         }

//         .lt-about-values p {
//             margin: 0;
//             color: #6d7e8e;
//             line-height: 1.7;
//         }

//         .lt-gap-topline {
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             gap: 20px;
//             margin-bottom: 16px;
//         }

//         .lt-gap-badge {
//             display: inline-flex;
//             align-items: center;
//             gap: 10px;
//             padding: 10px 14px;
//             background: #f2fbf8;
//             border: 1px solid rgba(22, 163, 146, 0.16);
//             border-radius: 999px;
//             color: #16a392;
//             font-size: 13px;
//             font-weight: 700;
//             letter-spacing: .04em;
//         }

//         .lt-gap-badge i {
//             font-size: 14px;
//         }

//         .lt-gap-stat {
//             min-width: 110px;
//             text-align: right;
//         }

//         .lt-gap-stat strong {
//             display: block;
//             color: #123555;
//             font-size: 32px;
//             line-height: 1;
//             margin-bottom: 6px;
//         }

//         .lt-gap-stat span {
//             color: #7f91a0;
//             font-size: 13px;
//             letter-spacing: .04em;
//         }

//         .lt-gap-detail.is-switching {
//             opacity: .82;
//             transform: translateY(2px);
//         }

//         .lt-blog-head {
//             display: flex;
//             justify-content: space-between;
//             gap: 24px;
//             align-items: center;
//             margin-bottom: 34px;
//         }

//         .lt-ghost-btn {
//             border: 1px solid #87c5ba;
//             color: #16a392;
//             background: #fff;
//             border-radius: 999px;
//             padding: 10px 20px;
//             font-size: 12px;
//             font-weight: 700;
//             letter-spacing: .08em;
//             text-transform: uppercase;
//         }

//         .lt-blog-meta {
//             margin: 0 0 12px;
//             color: #8da0b0;
//             font-size: 13px;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//         }

//         .lt-who-wrap {
//             display: grid;
//             gap: 36px;
//             grid-template-columns: 1fr 1fr;
//             align-items: center;
//         }

//         .lt-who-media {
//             background: linear-gradient(145deg, #d8eff3 0%, #c4dfe8 100%);
//             border-radius: 24px;
//             min-height: 390px;
//             position: relative;
//             overflow: hidden;
//             border: 1px solid #e8f0f3;
//         }

//         .lt-who-media img {
//             position: absolute;
//             left: 50%;
//             top: 50%;
//             transform: translate(-50%, -50%);
//             max-width: 240px;
//             width: 48%;
//             opacity: .95;
//             filter: drop-shadow(0 18px 24px rgba(8, 36, 62, .18));
//         }

//         .lt-who-content .lt-subtext {
//             margin: 0;
//             max-width: 100%;
//         }

//         .lt-testimonial-card {
//             padding: 32px 28px;
//             height: 100%;
//         }

//         .lt-quote {
//             color: #4f6578;
//             font-size: 18px;
//             line-height: 1.8;
//             margin: 0 0 22px;
//         }

//         .lt-author {
//             margin: 0;
//             color: #123555;
//             font-size: 24px;
//             font-weight: 700;
//         }

//         .lt-role {
//             margin: 4px 0 0;
//             color: #16a392;
//             text-transform: uppercase;
//             letter-spacing: .14em;
//             font-size: 11px;
//             font-weight: 700;
//         }

//         .lt-dots {
//             display: flex;
//             justify-content: center;
//             gap: 8px;
//             margin-top: 24px;
//         }

//         .lt-dots span {
//             width: 8px;
//             height: 8px;
//             border-radius: 50%;
//             background: #d5e0ea;
//         }

//         .lt-dots span.active {
//             background: #2b90ff;
//         }

//         @media (max-width: 991px) {
//             .lt-title {
//                 font-size: 40px;
//             }

//             .lt-services-header,
//             .lt-blog-head {
//                 flex-direction: column;
//                 align-items: flex-start;
//             }

//             .lt-who-wrap {
//                 grid-template-columns: 1fr;
//             }

//             .lt-gap-layout,
//             .lt-gap-cards {
//                 grid-template-columns: 1fr;
//             }

//             .lt-gap-card .lt-thumb {
//                 height: 240px;
//             }

//             .lt-gap-detail {
//                 position: static;
//             }

//             .lt-gap-topline {
//                 flex-direction: column;
//                 align-items: flex-start;
//             }

//             .lt-gap-stat {
//                 text-align: left;
//             }
//         }

//         .chat-icon {
//             position: fixed;
//             right: 31px;
//             bottom: 3%;
//             z-index: 99999999;
//         }

//         .chat-icon .chat-toggler {
//             cursor: pointer;
//             width: 55px;
//             height: 55px;
//             border: 0;
//             border-radius: 50%;
//             background: #05bdec;
//             color: #ffffff;
//             font-size: 24px;
//             box-shadow: 0 6px 9px rgb(0 0 0 / 5%), 0 4px 5px rgb(0 0 0 / 5%);
//         }

//         #whatsappbtn {
//             cursor: pointer;
//             position: fixed;
//             bottom: 3%;
//             left: 31px;
//             z-index: 99999999;
//             padding-top: 8px;
//             background: #4fcc5d;
//             border-radius: 50%;
//             width: 55px;
//             height: 55px;
//             text-align: center;
//             box-shadow: 0 6px 9px rgb(0 0 0 / 5%), 0 4px 5px rgb(0 0 0 / 5%);
//         }

//         #whatsappbtn img {
//             width: 38px;
//             height: 38px;
//             object-fit: contain;
//         }

//         #lt-chatbot {
//             position: fixed;
//             left: 31px;
//             bottom: 95px;
//             z-index: 99999998;
//             font-family: "Manrope", sans-serif;
//         }

//         .lt-chatbot-toggle {
//             width: 55px;
//             height: 55px;
//             border-radius: 50%;
//             border: 0;
//             background: #ff6b35;
//             color: #fff;
//             font-size: 22px;
//             cursor: pointer;
//             box-shadow: 0 6px 9px rgb(0 0 0 / 8%), 0 4px 5px rgb(0 0 0 / 6%);
//         }

//         .lt-chatbot-panel {
//             width: 320px;
//             height: 430px;
//             margin-bottom: 12px;
//             background: #fff;
//             border: 1px solid #dce8ef;
//             border-radius: 16px;
//             box-shadow: 0 18px 40px rgba(10, 39, 71, 0.18);
//             display: none;
//             flex-direction: column;
//             overflow: hidden;
//         }

//         .lt-chatbot-panel.is-open {
//             display: flex;
//         }

//         .lt-chatbot-header {
//             background: linear-gradient(135deg, #ff7f50 0%, #ff6b35 100%);
//             color: #fff;
//             padding: 12px 14px;
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//         }

//         .lt-chatbot-header h4 {
//             margin: 0;
//             font-size: 16px;
//             font-weight: 700;
//         }

//         .lt-chatbot-close {
//             border: 0;
//             background: transparent;
//             color: #fff;
//             font-size: 18px;
//             cursor: pointer;
//         }

//         .lt-chatbot-messages {
//             flex: 1;
//             overflow-y: auto;
//             padding: 12px;
//             background: #f5f8fb;
//         }

//         .lt-chatbot-msg {
//             max-width: 84%;
//             padding: 10px 12px;
//             border-radius: 12px;
//             margin-bottom: 10px;
//             font-size: 14px;
//             line-height: 1.5;
//         }

//         .lt-chatbot-msg.bot {
//             background: #fff;
//             border: 1px solid #dce8ef;
//             color: #1f2b36;
//         }

//         .lt-chatbot-msg.user {
//             margin-left: auto;
//             background: #ff6b35;
//             color: #fff;
//         }

//         .lt-chatbot-form {
//             display: flex;
//             gap: 8px;
//             padding: 10px;
//             border-top: 1px solid #e4edf3;
//             background: #fff;
//         }

//         .lt-chatbot-input {
//             flex: 1;
//             border: 1px solid #d6e3ec;
//             border-radius: 10px;
//             padding: 9px 10px;
//             font-size: 14px;
//         }

//         .lt-chatbot-send {
//             border: 0;
//             border-radius: 10px;
//             background: #ff6b35;
//             color: #fff;
//             padding: 0 14px;
//             font-size: 14px;
//             font-weight: 700;
//             cursor: pointer;
//         }

//         /* Visual polish */
//         body {
//             color: #25384a;
//             -webkit-font-smoothing: antialiased;
//             text-rendering: optimizeLegibility;
//         }

//         .lt-section {
//             padding: 96px 0;
//         }

//         .section-title {
//             margin-bottom: 42px;
//         }

//         .section-title__title {
//             font-size: clamp(30px, 4vw, 52px);
//             line-height: 1.15;
//         }

//         .lt-title {
//             font-size: clamp(34px, 4.3vw, 56px);
//             line-height: 1.12;
//         }

//         .lt-subtext {
//             max-width: 820px;
//         }

//         .lt-card,
//         .lt-gap-card,
//         .benefits-one__tab-buttons-single,
//         .process-two__single,
//         .blog-three__single {
//             border-radius: 18px;
//         }

//         .lt-service-card h4,
//         .lt-blog-card h4 {
//             font-size: clamp(22px, 2.2vw, 32px);
//         }

//         .lt-link {
//             text-decoration: none;
//         }

//         .lt-thumb img,
//         .lt-gap-detail-image img {
//             transition: transform .45s ease;
//         }

//         .lt-service-card:hover .lt-thumb img,
//         .lt-gap-card:hover .lt-thumb img {
//             transform: scale(1.04);
//         }

//         @media (max-width: 1199px) {
//             .lt-section {
//                 padding: 84px 0;
//             }
//         }

//         @media (max-width: 991px) {
//             .lt-services-header {
//                 align-items: flex-start;
//                 flex-direction: column;
//             }
//         }

//         @media (max-width: 767px) {
//             .lt-section {
//                 padding: 72px 0;
//             }

//             .lt-service-content,
//             .lt-blog-content {
//                 padding: 20px 18px 20px;
//             }
//         }

//         /* Physiotherapy landing design system */
//         .section {
//             padding: 90px 0;
//         }

//         .section-soft {
//             background: #f5fbfd;
//         }

//         .hero {
//             background: linear-gradient(130deg, #ecf9ff 0%, #f8fffd 55%, #eef7f4 100%);
//             border-top: 1px solid #e2edf3;
//             border-bottom: 1px solid #e2edf3;
//         }

//         .hero-grid {
//             display: grid;
//             grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
//             gap: 30px;
//             align-items: center;
//         }

//         .eyebrow {
//             display: inline-block;
//             margin-bottom: 14px;
//             background: rgba(22, 163, 146, 0.12);
//             color: #128a7b;
//             border: 1px solid rgba(22, 163, 146, 0.22);
//             border-radius: 999px;
//             padding: 7px 14px;
//             font-size: 12px;
//             font-weight: 800;
//             letter-spacing: .08em;
//             text-transform: uppercase;
//         }

//         .hero h1 {
//             font-size: clamp(34px, 4.5vw, 58px);
//             line-height: 1.08;
//             margin: 0 0 14px;
//             color: #113250;
//             font-weight: 800;
//         }

//         .hero p {
//             color: #607486;
//             font-size: 17px;
//             line-height: 1.75;
//         }

//         .hero-list {
//             margin: 18px 0 0;
//             padding: 0;
//             list-style: none;
//             display: grid;
//             gap: 10px;
//         }

//         .hero-list li {
//             display: flex;
//             align-items: flex-start;
//             gap: 12px;
//             padding-left: 0;
//             color: #20425b;
//             font-weight: 600;
//         }

//         .hero-list li i {
//             color: #00b5c8;
//             font-size: 18px;
//             margin-top: 2px;
//             flex-shrink: 0;
//         }

//         .hero-box {
//             background: #fff3d9;
//             border: 1px solid #dcebf3;
//             border-radius: 18px;
//             box-shadow: 0 18px 40px rgba(16, 42, 67, 0.08);
//             padding: 26px;
//         }

//         .hero-box h3 {
//             color: #123555;
//             margin-bottom: 2px;
//             font-size: 28px;
//         }

//         .grid-2,
//         .grid-3,
//         .grid-4 {
//             display: grid;
//             gap: 20px;
//         }

//         .grid-2 {
//             grid-template-columns: repeat(2, minmax(0, 1fr));
//         }

//         .grid-3 {
//             grid-template-columns: repeat(3, minmax(0, 1fr));
//         }

//         .grid-4 {
//             grid-template-columns: repeat(4, minmax(0, 1fr));
//         }

//         .card {
//             background: #fff;
//             border: 1px solid #e2edf3;
//             border-radius: 16px;
//             box-shadow: 0 10px 24px rgba(14, 41, 66, 0.06);
//             padding: 24px;
//             transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
//             height: 100%;
//         }

//         .card:hover {
//     transform: translateY(-6px);
//     box-shadow: 
//         0 8px 16px rgba(14, 41, 66, 0.08),
//         0 20px 40px rgba(14, 41, 66, 0.12);
//     border-color: #d0e3ef;
// }

//         .card h3 {
//             margin: 0 0 10px;
//             color: #123555;
//             font-size: 24px;
//             line-height: 1.25;
//         }

//         .card p {
//             margin: 0;
//             color: #667b8d;
//             line-height: 1.75;
//         }

//         .step {
//             text-align: center;
//         }

//         .step-number {
//             width: 46px;
//             height: 46px;
//             border-radius: 50%;
//             margin: 0 auto 14px;
//             display: grid;
//             place-items: center;
//             background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
//             color: #fff;
//             font-weight: 800;
//             font-size: 16px;
//         }

//         .faq-item {
//             background: #fff;
//             border: 1px solid #deebf2;
//             border-radius: 14px;
//             padding: 20px 22px;
//             box-shadow: 0 8px 20px rgba(14, 41, 66, 0.05);
//         }

//         .faq-item+.faq-item {
//             margin-top: 14px;
//         }

//         .faq-item h4 {
//             margin-bottom: 8px;
//             color: #143857;
//             font-size: 20px;
//         }

//         .faq-item summary {
//             list-style: none;
//             cursor: pointer;
//             display: flex;
//             align-items: center;
//             justify-content: space-between;
//             gap: 14px;
//             font-weight: 700;
//             color: #143857;
//             font-size: 20px;
//         }

//         .faq-item summary::-webkit-details-marker {
//             display: none;
//         }

//         .faq-item summary::after {
//             content: "+";
//             width: 28px;
//             height: 28px;
//             border-radius: 50%;
//             display: grid;
//             place-items: center;
//             font-size: 18px;
//             line-height: 1;
//             color: #16a392;
//             border: 1px solid rgba(22, 163, 146, 0.35);
//             flex: 0 0 auto;
//         }

//         .faq-item[open] summary::after {
//             content: "-";
//         }

//         .faq-item .faq-answer {
//             margin-top: 10px;
//             color: #667b8d;
//             line-height: 1.75;
//         }

//         .testimonial .name {
//             display: block;
//             margin-top: 12px;
//             color: #143857;
//             font-weight: 800;
//         }

//         .testimonial .meta {
//             display: block;
//             color: #6b8091;
//             font-size: 14px;
//             font-weight: 600;
//         }

//         .cta {
//             background: linear-gradient(130deg, #0ba8d0 0%, #128b75 100%);
//             color: #fff;
//             text-align: center;
//         }

//         .cta h2 {
//             color: #fff;
//             margin-bottom: 12px;
//             font-size: clamp(30px, 4vw, 48px);
//         }

//         .cta p {
//             color: rgba(255, 255, 255, .92);
//             max-width: 800px;
//             margin-left: auto;
//             margin-right: auto;
//         }

//         .btn.btn-primary {
//             background: #fff;
//             color: #117369;
//             border: 0;
//             border-radius: 10px;
//             display: inline-flex;
//             align-items: center;
//             justify-content: center;
//             padding: 12px 24px;
//             font-weight: 800;
//             box-shadow: 0 14px 28px rgba(8, 47, 41, 0.22);
//             text-decoration: none;
//         }

//         .btn.btn-primary:hover {
//             color: #0f6a61;
//             transform: translateY(-2px);
//         }

//         .form-box {
//             margin: 24px auto 0;
//             max-width: 520px;
//             background: #fff;
//             border: 1px solid #dceaf2;
//             border-radius: 14px;
//             box-shadow: 0 18px 34px rgba(10, 39, 71, 0.14);
//             padding: 22px;
//             text-align: left;
//         }

//         .field {
//             margin-bottom: 12px;
//         }

//         .field label {
//             display: block;
//             margin-bottom: 6px;
//             font-size: 14px;
//             font-weight: 700;
//             color: #2d4458;
//         }

//         .field input {
//             width: 100%;
//             border: 1px solid #cfe0ea;
//             border-radius: 10px;
//             padding: 10px 12px;
//             font-size: 14px;
//         }

//         @media (max-width: 991px) {
//             .section {
//                 padding: 72px 0;
//             }

//             .hero-grid,
//             .grid-4,
//             .grid-3,
//             .grid-2 {
//                 grid-template-columns: 1fr;
//             }
//         }

//         .ph-recovery-section {
//             background: linear-gradient(165deg, #e4f4ff 0%, #f0fdf7 42%, #edf3ff 100%) !important;
//         }

//         .ph-recovery-inner {
//             max-width: 960px;
//             margin: 0 auto;
//         }

//         .ph-recovery-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(152px, 1fr));
//             gap: 18px;
//             margin-top: 22px;
//         }

//         .ph-square-card {
//             aspect-ratio: 1;
//             max-width: 188px;
//             width: 100%;
//             margin: 0 auto;
//             padding: 16px 12px;
//             border-radius: 18px;
//             background: rgba(255, 255, 255, 0.92);
//             border: 1.5px solid rgba(0, 181, 200, 0.22);
//             box-shadow: 0 10px 28px rgba(5, 60, 100, 0.08);
//             display: flex;
//             flex-direction: column;
//             align-items: center;
//             justify-content: flex-start;
//             text-align: center;
//             transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease, background 0.28s ease;
//         }

//         .ph-square-card:hover {
//             transform: translateY(-8px) scale(1.02);
//             box-shadow: 0 18px 40px rgba(0, 181, 200, 0.22);
//             border-color: rgba(0, 181, 200, 0.55);
//             background: #fff;
//         }

//         .ph-square-card img {
//             width: 44px;
//             height: 44px;
//             object-fit: contain;
//             margin-bottom: 10px;
//         }

//         .ph-square-card h4 {
//             font-size: 14px;
//             font-weight: 800;
//             color: #113250;
//             margin: 0 0 6px;
//             line-height: 1.25;
//         }

//         .ph-square-card p {
//             font-size: 12px;
//             color: #5a7a90;
//             line-height: 1.5;
//             margin: 0;
//         }
// `;

// const PHYSIO_RECOVERY_CARDS = [
//   { img: "/assets/images/icon/surgery.png", title: "Post-Surgery Care", desc: "Rebuilding strength and mobility after your operation." },
//   { img: "/assets/images/icon/pain.png", title: "Chronic Pain Relief", desc: "Managing back, neck, and joint pain for a better quality of life." },
//   { img: "/assets/images/icon/elderly.png", title: "Elderly Care", desc: "Enhancing mobility, balance, and independence to prevent falls." },
//   { img: "/assets/images/icon/neuron.png", title: "Neurological Support", desc: "Aiding recovery from strokes and other neurological conditions." },
// ];

// export const Physiotheraphy = () => {
//   useEffect(() => {
//     document.title = "Physiotherapy | L.T Way to Healthcare";

//     PHYSIO_STYLESHEETS.forEach((href) => {
//       const existing = document.querySelector(`link[data-physio-css="${href}"]`);
//       if (existing) return;

//       const link = document.createElement("link");
//       link.rel = "stylesheet";
//       link.href = href;
//       link.setAttribute("data-physio-css", href);
//       document.head.appendChild(link);
//     });
//   }, []);

//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: PHYSIO_INLINE_CSS }} />
//       <style>{subpagesHomeAlignCss}</style>
//       <CustomCursor />




//     <div className="chat-icon"><button type="button" className="chat-toggler"><i className="fa fa-comment"></i></button></div>
//     <a id="whatsappbtn" href="https://api.whatsapp.com/send?phone=919090050151" target="_blank">
//         <img src="/assets/images/icon/whatsapp.png" alt="WhatsApp" />
//     </a>
//     <div id="lt-chatbot">
//         <div className="lt-chatbot-panel" id="ltChatPanel">
//             <div className="lt-chatbot-header">
//                 <h4>L.T Care Assistant</h4>
//                 <button type="button" className="lt-chatbot-close" id="ltChatClose"><i className="fas fa-times"></i></button>
//             </div>
//             <div className="lt-chatbot-messages" id="ltChatMessages">
//                 <div className="lt-chatbot-msg bot">Hi! Welcome to L.T Way to Healthcare. Ask me about services, appointments, contact, or operating hours.</div>
//             </div>
//             <form className="lt-chatbot-form" id="ltChatForm">
//                 <input className="lt-chatbot-input" id="ltChatInput" type="text" placeholder="Type your message..." autoComplete="off" />
//                 <button className="lt-chatbot-send" type="submit">Send</button>
//             </form>
//         </div>
//         <button type="button" className="lt-chatbot-toggle" id="ltChatToggle"><i className="fas fa-comments"></i></button>
//     </div>
//     {/* Chat Popup */}
//     <div id="chat-popup" className="chat-popup">
//         <div className="popup-inner">
//             <div className="close-chat"><i className="fa fa-times"></i></div>
//             <div className="chat-form">
//                 <p>Please fill out the form below and we will get back to you as soon as possible.</p>
//                 <form action="https://scriptfusions.mnsithub.com/html/mediplace/main-html/assets/inc/sendemail.php"
//                     method="POST" className="contact-form-validated">
//                     <div className="form-group">
//                         <input type="text" name="name" placeholder="Your Name" required />
//                     </div>
//                     <div className="form-group">
//                         <input type="email" name="email" placeholder="Your Email" required />
//                     </div>
//                     <div className="form-group">
//                         <textarea name="message" placeholder="Your Text" required></textarea>
//                     </div>
//                     <div className="form-group message-btn">
//                         <button type="submit" className="thm-btn">
//                             <span className="fas fa-arrow-right"></span>
//                             Submit Now
//                         </button>
//                     </div>
//                     <div className="result"></div>
//                 </form>
//             </div>
//         </div>
//     </div>



//     {/* Start sidebar widget content */}
//     <div className="xs-sidebar-group info-group info-sidebar">
//         <div className="xs-overlay xs-bg-black"></div>
//         <div className="xs-sidebar-widget">
//             <div className="sidebar-widget-container">
//                 <div className="widget-heading">
//                     <a href="#" className="close-side-widget">X</a>
//                 </div>
//                 <div className="sidebar-textwidget">
//                     <div className="sidebar-info-contents">
//                         <div className="content-inner">
//                             <div className="logo">
//                                 <a href="index.html"><img src="/assets/images/resources/ltwaytohealth.webp" alt="" /></a>
//                             </div>
//                             <div className="content-box">
//                                 <h4>About Us</h4>
//                                 <div className="inner-text">
//                                     <p>Receive Comprehensive Health Care at L.T Way to Healthcare, Bhubaneswar.
//                                     </p>
//                                 </div>
//                             </div>

//                             <div className="form-inner">
//                                 <h4>Get a free quote</h4>
//                                 <form
//                                     action="https://scriptfusions.mnsithub.com/html/mediplace/main-html/assets/inc/sendemail.php"
//                                     method="POST" className="contact-form-validated">
//                                     <div className="form-group">
//                                         <input type="text" name="name" placeholder="Name" required="" />
//                                     </div>
//                                     <div className="form-group">
//                                         <input type="email" name="email" placeholder="Email" required="" />
//                                     </div>
//                                     <div className="form-group">
//                                         <textarea name="message" placeholder="Message..." required=""></textarea>
//                                     </div>
//                                     <div className="form-group message-btn">
//                                         <button className="thm-btn" data-text="Submit Now +" type="submit"
//                                             data-loading-text="Please wait...">
//                                             <span className="fas fa-arrow-right"></span>
//                                             Submit Now
//                                         </button>
//                                     </div>
//                                     <div className="result"></div>
//                                 </form>
//                             </div>

//                             <div className="sidebar-contact-info">
//                                 <h4>Contact Info</h4>
//                                 <ul className="list-unstyled">
//                                     <li>
//                                         <span className="icon-pin"></span> Plot No 353/2324, Squre, Kolathia, Khandagiri,
//                                         Bhubaneswar, Odisha 751019, India
//                                     </li>
//                                     <li>
//                                         <span className="icon-phone-call"></span>
//                                         <a href="tel:+919090050151">+91 9090050151</a>
//                                     </li>
//                                     <li>
//                                         <i className="fas fa-envelope" aria-hidden="true" style={{ display: "inline-block", width: 25, textAlign: "center", color: "#fff" }} />
//                                         <a href="mailto:Info@waytohealthcare.com">Info@waytohealthcare.com</a>
//                                     </li>
//                                 </ul>
//                             </div>
//                             <div className="thm-social-link1">
//                                 <ul className="social-box list-unstyled">
//                                     <li>
//                                         <a href="#"><i className="icon-facebook-app-symbol" aria-hidden="true"></i></a>
//                                     </li>
//                                     <li>
//                                         <a href="#"><i className="icon-twitter" aria-hidden="true"></i></a>
//                                     </li>
//                                     <li>
//                                         <a href="#"><i className="icon-linkedin" aria-hidden="true"></i></a>
//                                     </li>
//                                     <li>
//                                         <a href="#"><i className="icon-instagram" aria-hidden="true"></i></a>
//                                     </li>
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
//     {/* End sidebar widget content */}






//     <FloatingSupport />
//       <div className="page-wrapper">
//         <SiteHeader />

//         <div className="hh-page lt-home-type">

//         <section className="oip-hero" style={{ position: "relative", overflow: "hidden" }}>
//             <div className="container">
//                 <div className="oip-hero-inner">
//                     <div className="oip-hero-text">
//                         <div className="oip-hero-kicker">Physiotherapy</div>
//                         <h1 style={{ marginBottom: 18 }}>
//                             Expert <span>Physiotherapy,</span><br />At Your Doorstep
//                         </h1>
//                         <p style={{ maxWidth: 560, marginBottom: 24 }}>
//                             Experience personalized, compassionate care from certified therapists in the comfort and convenience of your home.
//                         </p>
//                         <ul className="hero-list" style={{ marginBottom: 24 }}>
//                             <li><i className="fas fa-user-md" aria-hidden="true" />Certified professionals with in-home care expertise</li>
//                             <li><i className="fas fa-clipboard-check" aria-hidden="true" />Personalized treatment plans based on your goals</li>
//                             <li><i className="fas fa-calendar-alt" aria-hidden="true" />Flexible scheduling for Bhubaneswar and Cuttack</li>
//                         </ul>
//                         <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
//                             <a className="oip-cta-btn" href="#consultation" style={{ padding: "12px 28px", borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>Request Your Free Consultation</a>
//                             <a href="#" style={{ border: "2px solid #00b5c8", color: "#00b5c8", padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>Learn More</a>
//                         </div>
//                     </div>
//                     <div className="oip-hero-media">
//                         <div className="oip-hero-img">
//                             <img
//                                 src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
//                                 alt="Physiotherapy at home"
//                                 style={{ width: "100%", height: "100%", objectFit: "cover" }}
//                                 onError={(e) => { e.target.style.display = "none"; }}
//                             />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>

//         <section className="section ph-recovery-section" style={{ paddingTop: 56, paddingBottom: 64 }}>
//             <div className="container ph-recovery-inner">
//                 <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 8px" }}>
//                     <h3 style={{ fontSize: "clamp(22px, 2.8vw, 30px)", fontWeight: 800, color: "#113250", marginBottom: 12 }}>Your Path to Recovery Starts Here</h3>
//                     <p style={{ marginTop: 8, color: "#5a7a90", fontSize: 16, lineHeight: 1.75 }}>
//                         We bring specialized physiotherapy care to your doorstep. Our mission is to create highly personalized treatment plans that address your specific needs, helping you regain strength and live pain-free.
//                     </p>
//                 </div>
//                 <div className="ph-recovery-grid">
//                     {PHYSIO_RECOVERY_CARDS.map((c) => (
//                         <article key={c.title} className="ph-square-card">
//                             <img src={c.img} alt="" />
//                             <h4>{c.title}</h4>
//                             <p>{c.desc}</p>
//                         </article>
//                     ))}
//                 </div>
//             </div>
//         </section>

//         <section className="section">
//             <div className="container">
//                 <span className="eyebrow">At-Home Advantage</span>
//                 <h2>Skip the Clinic, Not the Care</h2>
//                 <div className="grid-3" style={{marginTop: '16px'}}>
//                     <article className="card">
//                         <h3>Skip the Clinic, Not the Care</h3>
//                         <p>Receive top-tier physiotherapy without the stress and inconvenience of travel or waiting rooms.</p>
//                     </article>
//                     <article className="card">
//                         <h3>Truly Personalised Sessions</h3>
//                         <p>Your therapist focuses entirely on you, tailoring every exercise and technique to your condition and home environment.</p>
//                     </article>
//                     <article className="card">
//                         <h3>Comfort Breeds Confidence</h3>
//                         <p>Recovering in a familiar, stress-free space reduces anxiety and can improve mobility and confidence.</p>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section section-soft">
//             <div className="container">
//                 <span className="eyebrow">How It Works</span>
//                 <h2>Getting Started is Simple</h2>
//                 <p>We have designed a straightforward and supportive process to begin your recovery journey.</p>
//                 <div className="grid-4" style={{marginTop: '18px'}}>
//                     <article className="card step">
//                         <div className="step-number">1</div>
//                         <h3>Initial Call</h3>
//                         <p>A quick, friendly call to listen to your needs and answer your questions.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">2</div>
//                         <h3>In-Home Assessment</h3>
//                         <p>A certified therapist visits for a comprehensive evaluation of your condition.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">3</div>
//                         <h3>Customised Plan</h3>
//                         <p>We design a unique therapy plan with clear and achievable mobility goals.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">4</div>
//                         <h3>Consistent Progress</h3>
//                         <p>Begin one-on-one sessions and track measurable improvements with expert support.</p>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section">
//             <div className="container">
//                 <span className="eyebrow">Testimonials</span>
//                 <h2>Stories From Our Community</h2>
//                 <div className="grid-3" style={{marginTop: '18px'}}>
//                     <article className="card testimonial">
//                         <p>"The convenience of having a skilled physiotherapist come to our Cuttack home for my mother's post-stroke recovery was invaluable. The team's compassion and expertise made a world of difference."</p>
//                         <span className="name">D. Nayak</span>
//                         <span className="meta">Family Member, Cuttack</span>
//                     </article>
//                     <article className="card testimonial">
//                         <p>"As an athlete recovering from a sports injury, I needed focused care. The in-home sessions in Bhubaneswar allowed me to recover faster in a comfortable environment. Highly recommended!"</p>
//                         <span className="name">V. Kumar</span>
//                         <span className="meta">Sports Injury Patient, Bhubaneswar</span>
//                     </article>
//                     <article className="card testimonial">
//                         <p>"My husband's mobility was limited due to arthritis. The weekly physiotherapy sessions at our home have greatly improved his quality of life. The therapist is wonderful and very knowledgeable."</p>
//                         <span className="name">P. Das</span>
//                         <span className="meta">Family Member, Cuttack</span>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section section-soft">
//             <div className="container">
//                 <span className="eyebrow">FAQ</span>
//                 <h2>Your Questions, Answered</h2>
//                 <div style={{marginTop: '18px'}}>
//                     <details className="faq-item" open>
//                         <summary>Are your physiotherapists certified?</summary>
//                         <p className="faq-answer">Absolutely. All of our physiotherapists are fully certified, hold relevant degrees, and have extensive experience in providing in-home care.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>What is the duration and cost of a session?</summary>
//                         <p className="faq-answer">A standard in-home session typically lasts between 45 to 60 minutes. For detailed pricing information, please contact us directly for a consultation.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>What areas in BBSR and Cuttack do you serve?</summary>
//                         <p className="faq-answer">We proudly serve most areas across Bhubaneswar and Cuttack. Contact our support team to confirm your exact location coverage.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>Do I need any special equipment?</summary>
//                         <p className="faq-answer">No. Our therapists bring all necessary portable equipment. If any specific aids or household items are needed, your therapist will guide you.</p>
//                     </details>
//                 </div>
//             </div>
//         </section>

      





//         </div>

//         {/* Newsletter One Start */}
//         <NewsletterSection
//             title="Ready to Begin Your Journey to Wellness?"
//             text="Whether you are a patient, partner, or future team member, we are here to support your next step."
//         />
//         {/* Newsletter One End */}

//         {/* Site Footer Three Start */}
//         <SiteFooter />
//         {/* Site Footer Three End */}




//     </div>{/* /.page-wrapper */}


//     <div className="mobile-nav__wrapper">
//         <div className="mobile-nav__overlay mobile-nav__toggler"></div>
//         {/* /.mobile-nav__overlay */}
//         <div className="mobile-nav__content">
//             <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times"></i></span>

//             <div className="logo-box">
//                 <a href="index.html" aria-label="logo image"><img
//                         src="/assets/images/resources/ltwaytohealth.webp" width="150" alt="L.T Way to Healthcare" /></a>
//             </div>
//             {/* /.logo-box */}
//             <div className="mobile-nav__container"></div>
//             {/* /.mobile-nav__container */}

//             <ul className="mobile-nav__contact list-unstyled">
//                 <li>
//                     <i className="fa fa-envelope"></i>
//                     <a href="mailto:Info@waytohealthcare.com">Info@waytohealthcare.com</a>
//                 </li>
//                 <li>
//                     <i className="fas fa-phone"></i>
//                     <a href="tel:(+91) 9090050151">(+91) 9090050151</a>
//                 </li>
//             </ul>{/* /.mobile-nav__contact */}
//             <div className="mobile-nav__top">
//                 <div className="mobile-nav__social">
//                     <a href="#" className="fab fa-twitter"></a>
//                     <a href="#" className="fab fa-facebook-square"></a>
//                     <a href="#" className="fab fa-pinterest-p"></a>
//                     <a href="#" className="fab fa-instagram"></a>
//                 </div>{/* /.mobile-nav__social */}
//             </div>{/* /.mobile-nav__top */}



//         </div>
//         {/* /.mobile-nav__content */}
//     </div>
//     {/* /.mobile-nav__wrapper */}

//     {/* Search Popup */}
//     <div className="search-popup">
//         <div className="color-layer"></div>
//         <button className="close-search"><span className="far fa-times fa-fw"></span></button>
//         <form method="post" action="https://scriptfusions.mnsithub.com/html/mediplace/main-html/blog.html">
//             <div className="form-group">
//                 <input type="search" name="search-field" value="" placeholder="Search Here" required="" />
//                 <button type="submit"><i className="fas fa-search"></i></button>
//             </div>
//         </form>
//     </div>
//     {/* End Search Popup */}

//     <a href="#" data-target="html" className="scroll-to-target scroll-to-top">
//         <span className="scroll-to-top__wrapper"><span className="scroll-to-top__inner"></span></span>
//         <span className="scroll-to-top__text"> Go Back Top</span>
//     </a>


    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    

    

//     </>
//   );
// };






import React, { useEffect, useRef } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingSupport } from "../components/FloatingSupport";
import { NewsletterSection } from "../components/NewsletterSection";
import { subpagesHomeAlignCss } from "../styles/subpagesHomeAlign";

const PHYSIO_STYLESHEETS = [
  "/assets/css/bootstrap.min.css",
  "/assets/css/animate.min.css",
  "/assets/css/custom-animate.css",
  "/assets/css/swiper.min.css",
  "/assets/css/font-awesome-all.css",
  "/assets/css/jarallax.css",
  "/assets/css/jquery.magnific-popup.css",
  "/assets/css/odometer.min.css",
  "/assets/css/flaticon.css",
  "/assets/css/owl.carousel.min.css",
  "/assets/css/owl.theme.default.min.css",
  "/assets/css/nice-select.css",
  "/assets/css/jquery-ui.css",
  "/assets/css/twentytwenty.css",
  "/assets/css/aos.css",
  "/assets/css/timePicker.css",
  "/assets/css/style.css",
  "/assets/css/responsive.css",
];

const PHYSIO_INLINE_CSS = `
  :root {
    --mediplace-base: #05bdec;
    --mediplace-base-rgb: 5, 189, 236;
    --mediplace-black: #16a392;
    --mediplace-black-rgb: 103, 148, 53;
  }

  /* ===== KEYFRAME ANIMATIONS ===== */
  @keyframes fadeSlideLeft {
    from { opacity: 0; transform: translateX(-60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeSlideRight {
    from { opacity: 0; transform: translateX(60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.88); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-10px); }
  }
  @keyframes pulse-ring {
    0%   { box-shadow: 0 0 0 0 rgba(5, 189, 236, 0.4); }
    70%  { box-shadow: 0 0 0 18px rgba(5, 189, 236, 0); }
    100% { box-shadow: 0 0 0 0 rgba(5, 189, 236, 0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes rotateSlowly {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes stepIconBounce {
    0%, 100% { transform: scale(1) rotate(0deg); }
    40%       { transform: scale(1.12) rotate(-5deg); }
    60%       { transform: scale(1.12) rotate(5deg); }
  }

  /* ===== ANIMATION CLASSES ===== */
  .ph-anim-left  { animation: fadeSlideLeft  0.8s cubic-bezier(.22,.68,0,1.2) both; }
  .ph-anim-right { animation: fadeSlideRight 0.8s cubic-bezier(.22,.68,0,1.2) both; }
  .ph-anim-up    { animation: fadeSlideUp    0.7s cubic-bezier(.22,.68,0,1.2) both; }
  .ph-anim-scale { animation: scaleIn        0.7s cubic-bezier(.22,.68,0,1.2) both; }
  .ph-delay-1 { animation-delay: 0.1s; }
  .ph-delay-2 { animation-delay: 0.2s; }
  .ph-delay-3 { animation-delay: 0.3s; }
  .ph-delay-4 { animation-delay: 0.4s; }
  .ph-delay-5 { animation-delay: 0.5s; }
  .ph-delay-6 { animation-delay: 0.6s; }
  .ph-float  { animation: float 4s ease-in-out infinite; }

  /* Intersection observer reveal */
  .ph-reveal { opacity: 0; transition: opacity 0.7s ease, transform 0.7s cubic-bezier(.22,.68,0,1.2); }
  .ph-reveal.from-left  { transform: translateX(-60px); }
  .ph-reveal.from-right { transform: translateX(60px); }
  .ph-reveal.from-bottom{ transform: translateY(40px); }
  .ph-reveal.from-scale { transform: scale(0.88); }
  .ph-reveal.is-visible { opacity: 1; transform: none; }

  /* ===== GLOBAL RESET ===== */
  body { color: #25384a; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }

  .thm-btn {
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    border: 0; border-radius: 10px;
    box-shadow: 0 10px 24px rgba(5,189,236,0.25);
    transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
  }
  .thm-btn:hover { transform: translateY(-2px); box-shadow: 0 14px 26px rgba(103,148,53,0.28); filter: saturate(1.05); }

  /* ===== HERO ===== */
  .oip-hero {
    background: linear-gradient(135deg, #e4f9ff 0%, #f0fff9 50%, #eef7fd 100%);
    padding: 80px 0 70px;
    border-bottom: 1px solid #dceef5;
    overflow: hidden;
    position: relative;
  }
  .oip-hero::before {
    content: "";
    position: absolute;
    top: -100px; right: -120px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(5,189,236,0.12) 0%, rgba(5,189,236,0) 70%);
    pointer-events: none;
  }
  .oip-hero::after {
    content: "";
    position: absolute;
    bottom: -80px; left: -80px;
    width: 320px; height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(22,163,146,0.1) 0%, rgba(22,163,146,0) 70%);
    pointer-events: none;
  }
  .oip-hero-inner {
    display: grid;
    grid-template-columns: minmax(0,1.1fr) minmax(0,0.9fr);
    gap: 40px;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .oip-hero-kicker {
    display: inline-block;
    padding: 6px 16px;
    background: rgba(22,163,146,0.12);
    border: 1px solid rgba(22,163,146,0.25);
    border-radius: 999px;
    color: #128a7b;
    font-size: 12px; font-weight: 800;
    letter-spacing: .1em; text-transform: uppercase;
    margin-bottom: 16px;
  }
  .oip-hero-text h1 {
    font-size: clamp(34px, 4.5vw, 58px);
    line-height: 1.08; font-weight: 800;
    color: #113250; margin: 0 0 14px;
  }
  .oip-hero-text h1 span { color: #05bdec; }
  .oip-hero-text p { color: #607486; font-size: 17px; line-height: 1.75; margin-bottom: 22px; }
  .hero-list { margin: 0 0 22px; padding: 0; list-style: none; display: grid; gap: 10px; }
  .hero-list li { display: flex; align-items: flex-start; gap: 12px; color: #20425b; font-weight: 600; font-size: 15px; }
  .hero-list li i { color: #05bdec; font-size: 18px; margin-top: 2px; flex-shrink: 0; }
  .oip-cta-btn {
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    color: #fff; padding: 13px 28px; border-radius: 10px;
    font-weight: 700; font-size: 15px; text-decoration: none;
    box-shadow: 0 10px 24px rgba(5,189,236,0.3);
    transition: transform .25s, box-shadow .25s;
    display: inline-block;
  }
  .oip-cta-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 30px rgba(5,189,236,0.4); color: #fff; }
  .oip-hero-img {
    width: 100%; height: 420px;
    border-radius: 24px; overflow: hidden;
    box-shadow: 0 24px 56px rgba(10,39,71,0.16);
    border: 3px solid rgba(255,255,255,0.8);
    animation: float 5s ease-in-out infinite;
  }

  /* ===== SECTION BASE ===== */
  .ph-section { padding: 90px 0; }
  .ph-section-soft { background: #f5fbfd; }
  .ph-eyebrow {
    display: inline-block; margin-bottom: 14px;
    padding: 6px 16px; border-radius: 999px;
    background: rgba(22,163,146,0.1); color: #128a7b;
    border: 1px solid rgba(22,163,146,0.22);
    font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase;
  }
  .ph-section-title {
    font-size: clamp(28px, 3.5vw, 44px);
    color: #0f2f4f; font-weight: 800; line-height: 1.12; margin: 0 0 14px;
  }
  .ph-section-sub { color: #607486; font-size: 16px; line-height: 1.8; max-width: 700px; }

  /* ===== RECOVERY CARDS ===== */
  .ph-recovery-section {
    background: linear-gradient(165deg, #e4f4ff 0%, #f0fdf7 42%, #edf3ff 100%);
    padding: 70px 0;
  }
  .ph-recovery-inner { max-width: 960px; margin: 0 auto; }
  .ph-recovery-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 18px; margin-top: 28px;
  }
  .ph-square-card {
    aspect-ratio: 1; max-width: 200px; width: 100%; margin: 0 auto;
    padding: 18px 14px; border-radius: 20px;
    background: rgba(255,255,255,0.92);
    border: 1.5px solid rgba(0,181,200,0.22);
    box-shadow: 0 10px 28px rgba(5,60,100,0.08);
    display: flex; flex-direction: column; align-items: center;
    justify-content: flex-start; text-align: center;
    transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease, background .28s ease;
  }
  .ph-square-card:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: 0 18px 40px rgba(0,181,200,0.22);
    border-color: rgba(0,181,200,0.55); background: #fff;
  }
  .ph-sq-icon {
    width: 58px; height: 58px; border-radius: 50%;
    background: linear-gradient(135deg, rgba(5,189,236,0.15) 0%, rgba(22,163,146,0.15) 100%);
    display: grid; place-items: center; margin-bottom: 12px;
    font-size: 24px; color: #05bdec;
    transition: transform .3s ease;
  }
  .ph-square-card:hover .ph-sq-icon { transform: scale(1.12) rotate(-5deg); animation: stepIconBounce 0.5s ease; }
  .ph-square-card h4 { font-size: 14px; font-weight: 800; color: #113250; margin: 0 0 6px; line-height: 1.25; }
  .ph-square-card p { font-size: 12px; color: #5a7a90; line-height: 1.5; margin: 0; }

  /* ===== ADVANTAGE CARDS ===== */
  .ph-advantage-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 22px; margin-top: 20px; }
  .ph-adv-card {
    background: #fff; border: 1px solid #e2edf3; border-radius: 18px;
    box-shadow: 0 10px 24px rgba(14,41,66,0.06); padding: 30px 24px;
    transition: transform .25s, box-shadow .25s, border-color .25s;
    height: 100%;
  }
  .ph-adv-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 40px rgba(14,41,66,0.12);
    border-color: rgba(5,189,236,0.3);
  }
  .ph-adv-icon {
    width: 56px; height: 56px; border-radius: 16px; margin-bottom: 18px;
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    display: grid; place-items: center; font-size: 22px; color: #fff;
    box-shadow: 0 8px 20px rgba(5,189,236,0.3);
    transition: transform .3s ease, box-shadow .3s ease;
  }
  .ph-adv-card:hover .ph-adv-icon { transform: rotate(-6deg) scale(1.1); box-shadow: 0 12px 28px rgba(5,189,236,0.4); }
  .ph-adv-card h3 { color: #123555; font-size: 20px; font-weight: 700; margin: 0 0 10px; }
  .ph-adv-card p { color: #667b8d; font-size: 15px; line-height: 1.75; margin: 0; }

  /* ===== ALTERNATING IMAGE-TEXT SECTIONS ===== */
  .ph-alt-section { padding: 90px 0; }
  .ph-alt-section:nth-child(even) { background: #f5fbfd; }
  .ph-alt-row {
    display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center;
  }
  .ph-alt-row.reverse { direction: rtl; }
  .ph-alt-row.reverse > * { direction: ltr; }

  /* Circle image wrapper */
  .ph-circle-img-wrap {
    position: relative; display: flex; align-items: center; justify-content: center;
  }
  .ph-circle-img {
    width: 380px; height: 380px; border-radius: 50%; overflow: hidden;
    border: 5px solid #fff;
    box-shadow: 0 24px 56px rgba(5,189,236,0.2), 0 0 0 12px rgba(5,189,236,0.08);
    position: relative; z-index: 2;
    transition: box-shadow .4s ease;
  }
  .ph-circle-img:hover { box-shadow: 0 30px 70px rgba(5,189,236,0.3), 0 0 0 16px rgba(5,189,236,0.12); }
  .ph-circle-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .5s ease; }
  .ph-circle-img:hover img { transform: scale(1.06); }

  /* Square image wrapper */
  .ph-square-img-wrap { position: relative; display: flex; align-items: center; justify-content: center; }
  .ph-square-img {
    width: 100%; max-width: 440px; border-radius: 24px; overflow: hidden;
    box-shadow: 0 24px 56px rgba(10,39,71,0.14);
    border: 3px solid rgba(255,255,255,0.9);
    position: relative; z-index: 2;
    transition: transform .4s ease, box-shadow .4s ease;
  }
  .ph-square-img:hover { transform: translateY(-6px); box-shadow: 0 34px 66px rgba(10,39,71,0.2); }
  .ph-square-img img { width: 100%; height: 360px; object-fit: cover; display: block; transition: transform .5s ease; }
  .ph-square-img:hover img { transform: scale(1.05); }

  /* Decorative blob behind image */
  .ph-img-blob {
    position: absolute; border-radius: 50%;
    background: linear-gradient(135deg, rgba(5,189,236,0.15) 0%, rgba(22,163,146,0.15) 100%);
    z-index: 1; animation: float 6s ease-in-out infinite;
  }
  .ph-img-blob-1 { width: 320px; height: 320px; top: -30px; left: -30px; }
  .ph-img-blob-2 { width: 280px; height: 280px; bottom: -20px; right: -20px; animation-delay: -3s; }

  /* Alt text side */
  .ph-alt-text {}
  .ph-alt-text h2 { font-size: clamp(26px, 3vw, 40px); color: #0f2f4f; font-weight: 800; margin: 14px 0 16px; line-height: 1.15; }
  .ph-alt-text p { color: #607486; font-size: 16px; line-height: 1.8; margin-bottom: 18px; }
  .ph-alt-points { list-style: none; padding: 0; margin: 0 0 24px; display: grid; gap: 12px; }
  .ph-alt-points li { display: flex; align-items: flex-start; gap: 12px; color: #2a3f55; font-size: 15px; line-height: 1.6; }
  .ph-alt-points li i { color: #16a392; font-size: 16px; margin-top: 3px; flex-shrink: 0; }

  /* ===== HOW IT WORKS STEPS ===== */
  .ph-steps-grid { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 22px; margin-top: 28px; }
  .ph-step-card {
    background: #fff; border: 1px solid #e2edf3; border-radius: 18px;
    padding: 28px 20px; text-align: center;
    box-shadow: 0 8px 24px rgba(14,41,66,0.07);
    transition: transform .25s, box-shadow .25s, border-color .25s;
    position: relative; overflow: hidden;
  }
  .ph-step-card::before {
    content: "";
    position: absolute; top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, #05bdec, #16a392);
    transform: scaleX(0); transform-origin: left;
    transition: transform .4s ease;
  }
  .ph-step-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(14,41,66,0.12); border-color: rgba(5,189,236,0.3); }
  .ph-step-card:hover::before { transform: scaleX(1); }
  .ph-step-num {
    width: 52px; height: 52px; border-radius: 50%; margin: 0 auto 16px;
    display: grid; place-items: center;
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    color: #fff; font-weight: 800; font-size: 18px;
    box-shadow: 0 8px 20px rgba(5,189,236,0.35);
    animation: pulse-ring 2s ease-in-out infinite;
  }
  .ph-step-img {
    width: 100%; height: 160px; border-radius: 12px; overflow: hidden; margin-bottom: 16px;
    border: 2px solid #edf5f8;
  }
  .ph-step-img img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .4s ease; }
  .ph-step-card:hover .ph-step-img img { transform: scale(1.08); }
  .ph-step-icon-wrap {
    width: 64px; height: 64px; border-radius: 18px; margin: 0 auto 16px;
    display: grid; place-items: center;
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    color: #fff; font-size: 26px;
    box-shadow: 0 8px 20px rgba(5,189,236,0.3);
    transition: transform .3s ease;
  }
  .ph-step-card:hover .ph-step-icon-wrap { transform: scale(1.1) rotate(-5deg); }
  .ph-step-card h3 { color: #123555; font-size: 18px; font-weight: 700; margin: 0 0 8px; }
  .ph-step-card p { color: #667b8d; font-size: 14px; line-height: 1.7; margin: 0; }

  /* ===== TESTIMONIALS ===== */
  .ph-testi-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 22px; margin-top: 24px; }
  .ph-testi-card {
    background: #fff; border: 1px solid #e2edf3; border-radius: 18px;
    padding: 28px 24px;
    box-shadow: 0 10px 28px rgba(14,41,66,0.07);
    transition: transform .25s, box-shadow .25s;
    position: relative;
  }
  .ph-testi-card::before {
    content: "\f10d";
    font-family: "Font Awesome 5 Free"; font-weight: 900;
    position: absolute; top: 18px; right: 22px;
    font-size: 32px; color: rgba(5,189,236,0.12);
  }
  .ph-testi-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(14,41,66,0.12); }
  .ph-testi-stars { color: #f5a623; margin-bottom: 14px; font-size: 15px; }
  .ph-testi-card p { color: #4a5f72; font-size: 15px; line-height: 1.8; margin: 0 0 18px; font-style: italic; }
  .ph-testi-author { display: flex; align-items: center; gap: 12px; }
  .ph-testi-avatar {
    width: 44px; height: 44px; border-radius: 50%;
    background: linear-gradient(135deg, #05bdec, #16a392);
    display: grid; place-items: center;
    color: #fff; font-weight: 800; font-size: 16px;
    flex-shrink: 0;
  }
  .ph-testi-name { font-weight: 800; color: #143857; font-size: 15px; }
  .ph-testi-role { color: #6b8091; font-size: 13px; font-weight: 600; }

  /* ===== FAQ ===== */
  .faq-item {
    background: #fff; border: 1px solid #deebf2; border-radius: 14px;
    padding: 0; box-shadow: 0 8px 20px rgba(14,41,66,0.05);
    overflow: hidden; transition: border-color .3s;
  }
  .faq-item+.faq-item { margin-top: 14px; }
  .faq-item:hover { border-color: rgba(5,189,236,0.35); }
  .faq-item summary {
    list-style: none; cursor: pointer;
    display: flex; align-items: center; justify-content: space-between;
    gap: 14px; font-weight: 700; color: #143857; font-size: 18px;
    padding: 20px 22px;
  }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary::after {
    content: "\f067"; font-family: "Font Awesome 5 Free"; font-weight: 900;
    width: 32px; height: 32px; border-radius: 50%;
    display: grid; place-items: center; font-size: 14px;
    color: #16a392; border: 1.5px solid rgba(22,163,146,0.35);
    flex: 0 0 auto; transition: transform .3s ease, background .3s ease;
  }
  .faq-item[open] summary::after {
    content: "\f068"; background: #16a392; color: #fff; border-color: #16a392;
    transform: rotate(180deg);
  }
  .faq-answer { margin: 0; color: #667b8d; line-height: 1.8; padding: 0 22px 20px; font-size: 15px; }

  /* ===== CTA SECTION ===== */
  .ph-cta {
    background: linear-gradient(130deg, #0ba8d0 0%, #128b75 100%);
    background-size: 200% 200%;
    animation: gradientShift 6s ease infinite;
    color: #fff; text-align: center; padding: 90px 0;
    position: relative; overflow: hidden;
  }
  .ph-cta::before {
    content: ""; position: absolute; top: -60px; left: 50%; transform: translateX(-50%);
    width: 500px; height: 500px; border-radius: 50%;
    background: rgba(255,255,255,0.05); pointer-events: none;
  }
  .ph-cta h2 { color: #fff; margin-bottom: 14px; font-size: clamp(28px, 4vw, 46px); font-weight: 800; position: relative; }
  .ph-cta p { color: rgba(255,255,255,.9); max-width: 720px; margin: 0 auto 28px; font-size: 17px; line-height: 1.75; position: relative; }
  .ph-cta-btn-white {
    background: #fff; color: #117369; border: 0; border-radius: 12px;
    padding: 14px 30px; font-weight: 800; font-size: 16px;
    box-shadow: 0 14px 28px rgba(8,47,41,0.22);
    text-decoration: none; display: inline-block;
    transition: transform .25s, box-shadow .25s;
    position: relative;
  }
  .ph-cta-btn-white:hover { transform: translateY(-3px); box-shadow: 0 20px 36px rgba(8,47,41,0.3); color: #0f6a61; }

  /* ===== STATS STRIP ===== */
  .ph-stats-strip {
    background: linear-gradient(135deg, #05bdec 0%, #16a392 100%);
    padding: 48px 0;
  }
  .ph-stats-inner { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 24px; text-align: center; }
  .ph-stat-item {}
  .ph-stat-num {
    font-size: clamp(32px, 4vw, 52px); font-weight: 800; color: #fff;
    line-height: 1; margin-bottom: 6px;
    background: linear-gradient(90deg, #fff 0%, rgba(255,255,255,.7) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    animation: shimmer 3s linear infinite;
  }
  .ph-stat-label { color: rgba(255,255,255,.85); font-size: 14px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
  .ph-stat-divider { border-right: 1px solid rgba(255,255,255,.25); }
  .ph-stat-divider:last-child { border-right: none; }

  /* ===== CHAT + FLOATING ===== */
  .chat-icon { position: fixed; right: 31px; bottom: 3%; z-index: 99999999; }
  .chat-icon .chat-toggler {
    cursor: pointer; width: 55px; height: 55px; border: 0; border-radius: 50%;
    background: #05bdec; color: #ffffff; font-size: 24px;
    box-shadow: 0 6px 9px rgb(0 0 0 / 5%), 0 4px 5px rgb(0 0 0 / 5%);
    animation: pulse-ring 2.5s ease-in-out infinite;
  }
  #whatsappbtn {
    cursor: pointer; position: fixed; bottom: 3%; left: 31px;
    z-index: 99999999; padding-top: 8px;
    background: #4fcc5d; border-radius: 50%; width: 55px; height: 55px;
    text-align: center; box-shadow: 0 6px 9px rgb(0 0 0 / 5%), 0 4px 5px rgb(0 0 0 / 5%);
  }
  #whatsappbtn img { width: 38px; height: 38px; object-fit: contain; }
  #lt-chatbot { position: fixed; left: 31px; bottom: 95px; z-index: 99999998; font-family: "Manrope", sans-serif; }
  .lt-chatbot-toggle {
    width: 55px; height: 55px; border-radius: 50%; border: 0;
    background: #ff6b35; color: #fff; font-size: 22px; cursor: pointer;
    box-shadow: 0 6px 9px rgb(0 0 0 / 8%);
  }
  .lt-chatbot-panel {
    width: 320px; height: 430px; margin-bottom: 12px; background: #fff;
    border: 1px solid #dce8ef; border-radius: 16px;
    box-shadow: 0 18px 40px rgba(10,39,71,0.18);
    display: none; flex-direction: column; overflow: hidden;
  }
  .lt-chatbot-panel.is-open { display: flex; }
  .lt-chatbot-header {
    background: linear-gradient(135deg, #ff7f50 0%, #ff6b35 100%); color: #fff;
    padding: 12px 14px; display: flex; justify-content: space-between; align-items: center;
  }
  .lt-chatbot-header h4 { margin: 0; font-size: 16px; font-weight: 700; }
  .lt-chatbot-close { border: 0; background: transparent; color: #fff; font-size: 18px; cursor: pointer; }
  .lt-chatbot-messages { flex: 1; overflow-y: auto; padding: 12px; background: #f5f8fb; }
  .lt-chatbot-msg { max-width: 84%; padding: 10px 12px; border-radius: 12px; margin-bottom: 10px; font-size: 14px; line-height: 1.5; }
  .lt-chatbot-msg.bot { background: #fff; border: 1px solid #dce8ef; color: #1f2b36; }
  .lt-chatbot-msg.user { margin-left: auto; background: #ff6b35; color: #fff; }
  .lt-chatbot-form { display: flex; gap: 8px; padding: 10px; border-top: 1px solid #e4edf3; background: #fff; }
  .lt-chatbot-input { flex: 1; border: 1px solid #d6e3ec; border-radius: 10px; padding: 9px 10px; font-size: 14px; }
  .lt-chatbot-send { border: 0; border-radius: 10px; background: #ff6b35; color: #fff; padding: 0 14px; font-size: 14px; font-weight: 700; cursor: pointer; }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 1199px) {
    .ph-steps-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 991px) {
    .ph-section { padding: 70px 0; }
    .oip-hero-inner, .ph-alt-row, .ph-advantage-grid, .ph-testi-grid { grid-template-columns: 1fr; }
    .ph-alt-row.reverse { direction: ltr; }
    .ph-circle-img { width: 280px; height: 280px; }
    .ph-stats-inner { grid-template-columns: repeat(2, 1fr); }
    .ph-steps-grid { grid-template-columns: 1fr 1fr; }
    .ph-recovery-grid { grid-template-columns: repeat(2, 1fr); }
    .ph-stat-divider:nth-child(2) { border-right: none; }
  }
  @media (max-width: 767px) {
    .ph-section { padding: 56px 0; }
    .ph-steps-grid { grid-template-columns: 1fr; }
    .ph-stats-inner { grid-template-columns: 1fr 1fr; gap: 16px; }
    .ph-recovery-grid { grid-template-columns: repeat(2, 1fr); }
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .ph-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .ph-img-animate.delay-1 { animation-delay: 0.2s; }
  .ph-img-animate.delay-2 { animation-delay: 0.4s; }
  .ph-img-animate.delay-3 { animation-delay: 0.6s; }
  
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

  /* Hero image hover effect */
  .oip-hero-img img,
  .ph-circle-img img,
  .ph-square-img img,
  .ph-step-img img {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), 
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  .oip-hero-img:hover img,
  .ph-circle-img:hover img,
  .ph-square-img:hover img,
  .ph-step-img:hover img {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(5, 189, 236, 0.3));
  }

  /* Image container glow effects */
  .ph-img-glow {
    position: relative;
    overflow: hidden;
  }

  .ph-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(5, 189, 236, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }

  /* Circle and square image special effects */
  .ph-circle-img-wrap,
  .ph-square-img-wrap {
    animation: containerPulse 3s ease-in-out infinite;
  }

  @keyframes containerPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.02); }
  }

  .ph-circle-img-wrap:hover,
  .ph-square-img-wrap:hover {
    animation: none;
  }

  /* Image blob animation */
  .ph-img-blob {
    animation: blobFloat 6s ease-in-out infinite;
  }

  .ph-img-blob-1 {
    animation-delay: 0s;
  }

  .ph-img-blob-2 {
    animation-delay: -2s;
  }

  @keyframes blobFloat {
    0%, 100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(15px, -15px) scale(1.05);
    }
    66% {
      transform: translate(-10px, 20px) scale(0.98);
    }
  }

  /* Step card image effects */
  .ph-step-img {
    overflow: hidden;
    border-radius: 16px 16px 0 0;
    position: relative;
  }

  .ph-step-img::after {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(5, 189, 236, 0.1), rgba(22, 163, 146, 0.1));
    opacity: 0;
    transition: opacity 0.6s ease;
    z-index: 1;
  }

  .ph-step-card:hover .ph-step-img::after {
    opacity: 1;
  }

  /* Alternative section images with parallax-like effect */
  .ph-alt-section img {
    object-fit: cover;
    object-position: center;
  }

  .ph-circle-img,
  .ph-square-img {
    overflow: hidden;
    border-radius: 20px;
  }
`;

const PHYSIO_RECOVERY_CARDS = [
  { icon: "flaticon-surgery", title: "Post-Surgery Care", desc: "Rebuilding strength and mobility after your operation." },
  { icon: "flaticon-pain", title: "Chronic Pain Relief", desc: "Managing back, neck, and joint pain for a better quality of life." },
  { icon: "flaticon-elderly", title: "Elderly Care", desc: "Enhancing mobility, balance, and independence to prevent falls." },
  { icon: "flaticon-neuron", title: "Neurological Support", desc: "Aiding recovery from strokes and other neurological conditions." },
];

const ALT_SECTIONS = [
  {
    imageLeft: true,
    imageType: "circle",
    img: "/assets/images/Physiotherapy/physiotherapy1.avif",
    imgAlt: "Certified physiotherapist",
    eyebrow: "Expert Care",
    title: "Skip the Clinic, Not the Care",
    desc: "Receive top-tier physiotherapy without the stress and inconvenience of travel or waiting rooms. Our certified professionals deliver the same clinical excellence—right at your doorstep.",
    points: [
      { icon: "flaticon-certificate", text: "Fully certified and experienced physiotherapists" },
      { icon: "flaticon-home", text: "In-home sessions tailored to your space and condition" },
      { icon: "flaticon-heart", text: "Compassionate, one-on-one undivided attention" },
    ],
    soft: false,
  },
  {
    imageLeft: false,
    imageType: "square",
    img: "/assets/images/Physiotherapy/physiotherapy2.jpg",
    imgAlt: "Personalised therapy session",
    eyebrow: "Personalised Plans",
    title: "Truly Personalised Sessions",
    desc: "Your therapist focuses entirely on you, tailoring every exercise and technique to your condition and home environment. No generic plans—just care designed specifically for your recovery goals.",
    points: [
      { icon: "flaticon-plan", text: "Custom treatment plans based on your assessment" },
      { icon: "flaticon-target", text: "Clear, measurable recovery milestones set together" },
      { icon: "flaticon-progress", text: "Continuous monitoring and plan adjustments" },
    ],
    soft: true,
  },
  {
    imageLeft: true,
    imageType: "circle",
    img: "/assets/images/Physiotherapy/physiotherapy3.jpg",
    imgAlt: "Comfortable home recovery",
    eyebrow: "Home Advantage",
    title: "Comfort Breeds Confidence",
    desc: "Recovering in a familiar, stress-free space reduces anxiety and can meaningfully improve mobility and confidence. Your home becomes your healing sanctuary.",
    points: [
      { icon: "flaticon-relax", text: "Reduced stress and anxiety compared to clinical settings" },
      { icon: "flaticon-family", text: "Family can participate in your recovery journey" },
      { icon: "flaticon-safe", text: "Familiar environment builds confidence faster" },
    ],
    soft: false,
  },
];

const STEP_DATA = [
  {
    num: 1,
    icon: "fas fa-phone-alt",
    img: "/assets/images/Physiotherapy/physiotherapy4.jpg",
    title: "Initial Call",
    desc: "A quick, friendly call to listen to your needs and answer your questions without any commitment.",
  },
  {
    num: 2,
    icon: "fas fa-clipboard-check",
    img: "/assets/images/Physiotherapy/physiotherapy5.jpg",
    title: "In-Home Assessment",
    desc: "A certified therapist visits for a comprehensive evaluation of your condition and environment.",
  },
  {
    num: 3,
    icon: "fas fa-tasks",
    img: "/assets/images/Physiotherapy/physiotherapy.jpg",
    title: "Customised Plan",
    desc: "We design a unique therapy plan with clear, achievable mobility goals tailored to you.",
  },
  {
    num: 4,
    icon: "fas fa-chart-line",
    img: "/assets/images/Physiotherapy/physiotherapy1.avif",
    title: "Consistent Progress",
    desc: "Begin one-on-one sessions and track measurable improvements with dedicated expert support.",
  },
];

const TESTIMONIALS = [
  {
    text: "The convenience of having a skilled physiotherapist come to our Cuttack home for my mother's post-stroke recovery was invaluable. The team's compassion and expertise made a world of difference.",
    name: "D. Nayak",
    role: "Family Member, Cuttack",
    initials: "DN",
  },
  {
    text: "As an athlete recovering from a sports injury, I needed focused care. The in-home sessions in Bhubaneswar allowed me to recover faster in a comfortable environment. Highly recommended!",
    name: "V. Kumar",
    role: "Sports Injury Patient, Bhubaneswar",
    initials: "VK",
  },
  {
    text: "My husband's mobility was limited due to arthritis. The weekly physiotherapy sessions at our home have greatly improved his quality of life. The therapist is wonderful and very knowledgeable.",
    name: "P. Das",
    role: "Family Member, Cuttack",
    initials: "PD",
  },
];

const FAQ_DATA = [
  { q: "Are your physiotherapists certified?", a: "Absolutely. All of our physiotherapists are fully certified, hold relevant degrees, and have extensive experience in providing in-home care.", open: true },
  { q: "What is the duration and cost of a session?", a: "A standard in-home session typically lasts between 45 to 60 minutes. For detailed pricing information, please contact us directly for a consultation." },
  { q: "What areas in BBSR and Cuttack do you serve?", a: "We proudly serve most areas across Bhubaneswar and Cuttack. Contact our support team to confirm your exact location coverage." },
  { q: "Do I need any special equipment?", a: "No. Our therapists bring all necessary portable equipment. If any specific aids or household items are needed, your therapist will guide you." },
  { q: "How soon can I book a session?", a: "We typically arrange an initial consultation within 24–48 hours of your call. Ongoing sessions are scheduled at a time that suits you best." },
];

export const Physiotheraphy = () => {
  const revealRefs = useRef([]);

  useEffect(() => {
    document.title = "Physiotherapy | L.T Way to Healthcare";

    PHYSIO_STYLESHEETS.forEach((href) => {
      const existing = document.querySelector(`link[data-physio-css="${href}"]`);
      if (existing) return;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.setAttribute("data-physio-css", href);
      document.head.appendChild(link);
    });

    // Intersection Observer for scroll reveals
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".ph-reveal").forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PHYSIO_INLINE_CSS }} />
      <style>{subpagesHomeAlignCss}</style>
      <CustomCursor />

      {/* Floating chat & whatsapp */}
      <div className="chat-icon">
        <button type="button" className="chat-toggler"><i className="fa fa-comment" /></button>
      </div>
      <a id="whatsappbtn" href="https://api.whatsapp.com/send?phone=919090050151" target="_blank" rel="noreferrer">
        <img src="/assets/images/icon/whatsapp.png" alt="WhatsApp" />
      </a>
      <div id="lt-chatbot">
        <div className="lt-chatbot-panel" id="ltChatPanel">
          <div className="lt-chatbot-header">
            <h4>L.T Care Assistant</h4>
            <button type="button" className="lt-chatbot-close" id="ltChatClose"><i className="fas fa-times" /></button>
          </div>
          <div className="lt-chatbot-messages" id="ltChatMessages">
            <div className="lt-chatbot-msg bot">Hi! Welcome to L.T Way to Healthcare. Ask me about services, appointments, contact, or operating hours.</div>
          </div>
          <form className="lt-chatbot-form" id="ltChatForm">
            <input className="lt-chatbot-input" id="ltChatInput" type="text" placeholder="Type your message..." autoComplete="off" />
            <button className="lt-chatbot-send" type="submit">Send</button>
          </form>
        </div>
        <button type="button" className="lt-chatbot-toggle" id="ltChatToggle"><i className="fas fa-comments" /></button>
      </div>

      {/* Sidebar */}
      <div className="xs-sidebar-group info-group info-sidebar">
        <div className="xs-overlay xs-bg-black" />
        <div className="xs-sidebar-widget">
          <div className="sidebar-widget-container">
            <div className="widget-heading">
              <a href="#" className="close-side-widget">X</a>
            </div>
            <div className="sidebar-textwidget">
              <div className="sidebar-info-contents">
                <div className="content-inner">
                  <div className="logo">
                    <a href="index.html"><img src="/assets/images/resources/ltwaytohealth.webp" alt="" /></a>
                  </div>
                  <div className="content-box">
                    <h4>About Us</h4>
                    <div className="inner-text">
                      <p>Receive Comprehensive Health Care at L.T Way to Healthcare, Bhubaneswar.</p>
                    </div>
                  </div>
                  <div className="form-inner">
                    <h4>Get a free quote</h4>
                    <form action="https://scriptfusions.mnsithub.com/html/mediplace/main-html/assets/inc/sendemail.php" method="POST" className="contact-form-validated">
                      <div className="form-group"><input type="text" name="name" placeholder="Name" required /></div>
                      <div className="form-group"><input type="email" name="email" placeholder="Email" required /></div>
                      <div className="form-group"><textarea name="message" placeholder="Message..." required /></div>
                      <div className="form-group message-btn">
                        <button className="thm-btn" type="submit"><span className="fas fa-arrow-right" /> Submit Now</button>
                      </div>
                      <div className="result" />
                    </form>
                  </div>
                  <div className="sidebar-contact-info">
                    <h4>Contact Info</h4>
                    <ul className="list-unstyled">
                      <li><span className="icon-pin" /> Plot No 353/2324, Squre, Kolathia, Khandagiri, Bhubaneswar, Odisha 751019, India</li>
                      <li><span className="icon-phone-call" /><a href="tel:+919090050151">+91 9090050151</a></li>
                      <li>
                        <i className="fas fa-envelope" aria-hidden="true" style={{ display: "inline-block", width: 25, textAlign: "center", color: "#fff" }} />
                        <a href="mailto:Info@waytohealthcare.com">Info@waytohealthcare.com</a>
                      </li>
                    </ul>
                  </div>
                  <div className="thm-social-link1">
                    <ul className="social-box list-unstyled">
                      <li><a href="#"><i className="icon-facebook-app-symbol" /></a></li>
                      <li><a href="#"><i className="icon-twitter" /></a></li>
                      <li><a href="#"><i className="icon-linkedin" /></a></li>
                      <li><a href="#"><i className="icon-instagram" /></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingSupport />

      <div className="page-wrapper">
        <SiteHeader />

        <div className="hh-page lt-home-type">

          {/* ===== HERO ===== */}
          <section className="oip-hero">
            <div className="container">
              <div className="oip-hero-inner">
                <div className="oip-hero-text ph-reveal from-left is-visible">
                  <div className="oip-hero-kicker">Physiotherapy</div>
                  <h1 style={{ marginBottom: 18 }}>
                    Expert <span>Physiotherapy,</span><br />At Your Doorstep
                  </h1>
                  <p style={{ maxWidth: 560, marginBottom: 24 }}>
                    Experience personalized, compassionate care from certified therapists in the comfort and convenience of your home.
                  </p>
                  <ul className="hero-list" style={{ marginBottom: 24 }}>
                    <li><i className="fas fa-user-md" aria-hidden="true" />Certified professionals with in-home care expertise</li>
                    <li><i className="fas fa-clipboard-check" aria-hidden="true" />Personalized treatment plans based on your goals</li>
                    <li><i className="fas fa-calendar-alt" aria-hidden="true" />Flexible scheduling for Bhubaneswar and Cuttack</li>
                  </ul>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    <a className="oip-cta-btn" href="#consultation">Request Your Free Consultation</a>
                    <a href="#" style={{ border: "2px solid #00b5c8", color: "#00b5c8", padding: "12px 28px", borderRadius: 6, fontWeight: 600, textDecoration: "none", fontSize: 15, display: "inline-block" }}>Learn More</a>
                  </div>
                </div>
                <div className="ph-reveal from-right is-visible" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div className="oip-hero-img">
                    <img
                      src="/assets/images/Physiotherapy/physiotherapy.jpg"
                      alt="Physiotherapy at home"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      className="ph-img-animate"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== STATS STRIP ===== */}
          <div className="ph-stats-strip">
            <div className="container">
              <div className="ph-stats-inner">
                {[
                  { num: "500+", label: "Patients Treated" },
                  { num: "98%", label: "Satisfaction Rate" },
                  { num: "10+", label: "Expert Therapists" },
                  { num: "2 Cities", label: "BBSR & Cuttack" },
                ].map((s, i) => (
                  <div key={i} className={`ph-stat-item ph-stat-divider ph-reveal from-bottom`} style={{ animationDelay: `${i * 0.12}s` }}>
                    <div className="ph-stat-num">{s.num}</div>
                    <div className="ph-stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== RECOVERY CARDS ===== */}
          <section className="ph-recovery-section">
            <div className="container ph-recovery-inner">
              <div className="ph-reveal from-bottom" style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 8px" }}>
                <h3 style={{ fontSize: "clamp(22px, 2.8vw, 32px)", fontWeight: 800, color: "#113250", marginBottom: 12 }}>
                  Your Path to Recovery Starts Here
                </h3>
                <p style={{ marginTop: 8, color: "#5a7a90", fontSize: 16, lineHeight: 1.75 }}>
                  We bring specialized physiotherapy care to your doorstep. Our mission is to create highly personalized treatment plans that address your specific needs, helping you regain strength and live pain-free.
                </p>
              </div>
              <div className="ph-recovery-grid">
                {[
                  { icon: "fas fa-procedures", title: "Post-Surgery Care", desc: "Rebuilding strength and mobility after your operation." },
                  { icon: "fas fa-band-aid", title: "Chronic Pain Relief", desc: "Managing back, neck, and joint pain for a better quality of life." },
                  { icon: "fas fa-walking", title: "Elderly Care", desc: "Enhancing mobility, balance, and independence to prevent falls." },
                  { icon: "fas fa-brain", title: "Neurological Support", desc: "Aiding recovery from strokes and other neurological conditions." },
                ].map((c, i) => (
                  <article key={c.title} className={`ph-square-card ph-reveal from-bottom`} style={{ transitionDelay: `${i * 0.1}s` }}>
                    <div className="ph-sq-icon">
                      <i className={c.icon} />
                    </div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ===== ALTERNATING IMAGE-TEXT SECTIONS ===== */}
          {ALT_SECTIONS.map((sec, idx) => (
            <section key={idx} className="ph-alt-section" style={{ background: sec.soft ? "#f5fbfd" : "#fff" }}>
              <div className="container">
                <div className={`ph-alt-row${!sec.imageLeft ? " reverse" : ""}`}>
                  {/* Image side */}
                  <div className={`ph-reveal ${sec.imageLeft ? "from-left" : "from-right"}`}>
                    {sec.imageType === "circle" ? (
                      <div className="ph-circle-img-wrap">
                        <div className="ph-img-blob ph-img-blob-1" />
                        <div className="ph-img-blob ph-img-blob-2" />
                        <div className="ph-circle-img">
                          <img src={sec.img} alt={sec.imgAlt} className="ph-img-animate" onError={(e) => { e.target.style.display = "none"; }} />
                        </div>
                      </div>
                    ) : (
                      <div className="ph-square-img-wrap">
                        <div className="ph-img-blob ph-img-blob-1" />
                        <div className="ph-square-img">
                          <img src={sec.img} alt={sec.imgAlt} className="ph-img-animate" onError={(e) => { e.target.style.display = "none"; }} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Text side */}
                  <div className={`ph-alt-text ph-reveal ${sec.imageLeft ? "from-right" : "from-left"}`}>
                    <span className="ph-eyebrow">{sec.eyebrow}</span>
                    <h2>{sec.title}</h2>
                    <p>{sec.desc}</p>
                    <ul className="ph-alt-points">
                      {sec.points.map((pt, pi) => (
                        <li key={pi}>
                          <i className={pt.icon} />
                          {pt.text}
                        </li>
                      ))}
                    </ul>
                    <a className="oip-cta-btn" href="#consultation" style={{ fontSize: 14, padding: "11px 24px" }}>
                      Book a Session <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* ===== ADVANTAGE CARDS ===== */}
          <section className="ph-section" style={{ background: "linear-gradient(180deg,#eaf8f6 0%,#fff 100%)" }}>
            <div className="container">
              <div className="ph-reveal from-bottom" style={{ textAlign: "center", marginBottom: 8 }}>
                <span className="ph-eyebrow">At-Home Advantage</span>
                <h2 className="ph-section-title" style={{ textAlign: "center" }}>Why Choose In-Home Physiotherapy?</h2>
                <p className="ph-section-sub" style={{ margin: "0 auto" }}>
                  Our at-home model is designed to remove every barrier between you and your recovery.
                </p>
              </div>
              <div className="ph-advantage-grid" style={{ marginTop: 28 }}>
                {[
                  { icon: "fas fa-home", title: "Skip the Clinic, Not the Care", desc: "Receive top-tier physiotherapy without the stress and inconvenience of travel or waiting rooms." },
                  { icon: "fas fa-user-check", title: "Truly Personalised Sessions", desc: "Your therapist focuses entirely on you, tailoring every exercise and technique to your condition and home environment." },
                  { icon: "fas fa-shield-alt", title: "Comfort Breeds Confidence", desc: "Recovering in a familiar, stress-free space reduces anxiety and can improve mobility and confidence." },
                ].map((a, i) => (
                  <article key={i} className={`ph-adv-card ph-reveal from-bottom`} style={{ transitionDelay: `${i * 0.15}s` }}>
                    <div className="ph-adv-icon"><i className={a.icon} /></div>
                    <h3>{a.title}</h3>
                    <p>{a.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ===== HOW IT WORKS ===== */}
          <section className="ph-section ph-section-soft">
            <div className="container">
              <div className="ph-reveal from-bottom" style={{ textAlign: "center" }}>
                <span className="ph-eyebrow">How It Works</span>
                <h2 className="ph-section-title" style={{ textAlign: "center" }}>A Simple Path to Partnership</h2>
                <p className="ph-section-sub" style={{ margin: "0 auto" }}>
                  We have designed a straightforward and supportive process to begin your recovery journey.
                </p>
              </div>
              <div className="ph-steps-grid">
                {STEP_DATA.map((step, i) => (
                  <article key={i} className={`ph-step-card ph-reveal from-bottom`} style={{ transitionDelay: `${i * 0.12}s` }}>
                    <div className="ph-step-img">
                      <img src={step.img} alt={step.title} className="ph-img-animate" onError={(e) => { e.target.style.display = "none"; }} />
                    </div>
                    <div className="ph-step-icon-wrap">
                      <i className={step.icon} />
                    </div>
                    <div className="ph-step-num">{step.num}</div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ===== ALTERNATING: Elderly care detail ===== */}
          <section className="ph-alt-section" style={{ background: "#fff" }}>
            <div className="container">
              <div className="ph-alt-row">
                <div className="ph-reveal from-left">
                  <div className="ph-circle-img-wrap">
                    <div className="ph-img-blob ph-img-blob-1" />
                    <div className="ph-img-blob ph-img-blob-2" />
                    <div className="ph-circle-img">
                      <img
                        src="/assets/images/Physiotherapy/physiotherapy4.jpg"
                        alt="Elderly physiotherapy care"
                        className="ph-img-animate"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    </div>
                  </div>
                </div>
                <div className="ph-alt-text ph-reveal from-right">
                  <span className="ph-eyebrow">Elderly Care</span>
                  <h2>Specialised Care for Every Age</h2>
                  <p>Our therapists are specially trained to work with elderly patients, helping them maintain independence, prevent falls, and enjoy a better quality of life—all within the safety and comfort of their own home.</p>
                  <ul className="ph-alt-points">
                    <li><i className="fas fa-balance-scale" />Balance and coordination training to prevent falls</li>
                    <li><i className="fas fa-dumbbell" />Gentle strength-building exercises for daily independence</li>
                    <li><i className="fas fa-heartbeat" />Pain management for arthritis and age-related conditions</li>
                    <li><i className="fas fa-smile" />Supportive, patient-centred approach for confidence</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ===== ALTERNATING: Sports injury ===== */}
          <section className="ph-alt-section" style={{ background: "#f5fbfd" }}>
            <div className="container">
              <div className="ph-alt-row reverse">
                <div className="ph-reveal from-right">
                  <div className="ph-square-img-wrap">
                    <div className="ph-img-blob ph-img-blob-1" />
                    <div className="ph-square-img">
                      <img
                        src="/assets/images/Physiotherapy/physiotherapy5.jpg"
                        alt="Sports injury rehabilitation"
                        className="ph-img-animate"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    </div>
                  </div>
                </div>
                <div className="ph-alt-text ph-reveal from-left">
                  <span className="ph-eyebrow">Sports Rehabilitation</span>
                  <h2>Get Back in the Game, Faster</h2>
                  <p>From acute sprains to complex ligament injuries, our sports rehabilitation programme is designed to get athletes back to their peak performance safely and efficiently with expert guidance at home.</p>
                  <ul className="ph-alt-points">
                    <li><i className="fas fa-running" />Sport-specific rehabilitation exercises and drills</li>
                    <li><i className="fas fa-stopwatch" />Accelerated return-to-sport timelines with safety</li>
                    <li><i className="fas fa-shield-virus" />Injury prevention training to reduce re-injury risk</li>
                  </ul>
                  <a className="oip-cta-btn" href="#consultation" style={{ fontSize: 14, padding: "11px 24px", marginTop: 8 }}>
                    Book Sports Rehab <i className="fas fa-arrow-right" style={{ marginLeft: 8 }} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ===== TESTIMONIALS ===== */}
          <section className="ph-section">
            <div className="container">
              <div className="ph-reveal from-bottom" style={{ textAlign: "center" }}>
                <span className="ph-eyebrow">Testimonials</span>
                <h2 className="ph-section-title" style={{ textAlign: "center" }}>Stories From Our Community</h2>
              </div>
              <div className="ph-testi-grid">
                {TESTIMONIALS.map((t, i) => (
                  <article key={i} className={`ph-testi-card ph-reveal from-bottom`} style={{ transitionDelay: `${i * 0.12}s` }}>
                    <div className="ph-testi-stars">
                      <i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" />
                    </div>
                    <p>"{t.text}"</p>
                    <div className="ph-testi-author">
                      <div className="ph-testi-avatar">{t.initials}</div>
                      <div>
                        <div className="ph-testi-name">{t.name}</div>
                        <div className="ph-testi-role">{t.role}</div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section className="ph-section ph-section-soft">
            <div className="container" style={{ maxWidth: 820 }}>
              <div className="ph-reveal from-bottom" style={{ textAlign: "center", marginBottom: 28 }}>
                <span className="ph-eyebrow">FAQ</span>
                <h2 className="ph-section-title" style={{ textAlign: "center" }}>Your Questions, Answered</h2>
              </div>
              {FAQ_DATA.map((f, i) => (
                <details key={i} className={`faq-item ph-reveal from-bottom`} style={{ transitionDelay: `${i * 0.08}s` }} open={f.open}>
                  <summary>{f.q}</summary>
                  <p className="faq-answer">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ===== CTA ===== */}
          <section className="ph-cta" id="consultation">
            <div className="container">
              <div className="ph-reveal from-bottom">
                <h2>Ready to Begin Your Recovery Journey?</h2>
                <p>Whether recovering from surgery, managing chronic pain, or supporting an elderly loved one—our certified physiotherapists are here to help, right at your door.</p>
                <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                  <a className="ph-cta-btn-white" href="tel:+919090050151">
                    <i className="fas fa-phone-alt" style={{ marginRight: 8 }} />Call +91 9090050151
                  </a>
                  <a href="https://api.whatsapp.com/send?phone=919090050151" target="_blank" rel="noreferrer"
                    style={{ background: "rgba(255,255,255,0.18)", border: "2px solid rgba(255,255,255,0.7)", color: "#fff", borderRadius: 12, padding: "14px 28px", fontWeight: 800, fontSize: 16, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <i className="fab fa-whatsapp" />WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </section>

        </div>{/* /.hh-page */}

        <NewsletterSection
          title="Ready to Begin Your Journey to Wellness?"
          text="Whether you are a patient, partner, or future team member, we are here to support your next step."
        />

        <SiteFooter />

      </div>{/* /.page-wrapper */}

      {/* Mobile Nav */}
      <div className="mobile-nav__wrapper">
        <div className="mobile-nav__overlay mobile-nav__toggler" />
        <div className="mobile-nav__content">
          <span className="mobile-nav__close mobile-nav__toggler"><i className="fa fa-times" /></span>
          <div className="logo-box">
            <a href="index.html" aria-label="logo image">
              <img src="/assets/images/resources/ltwaytohealth.webp" width="150" alt="L.T Way to Healthcare" />
            </a>
          </div>
          <div className="mobile-nav__container" />
          <ul className="mobile-nav__contact list-unstyled">
            <li><i className="fa fa-envelope" /><a href="mailto:Info@waytohealthcare.com">Info@waytohealthcare.com</a></li>
            <li><i className="fas fa-phone" /><a href="tel:(+91) 9090050151">(+91) 9090050151</a></li>
          </ul>
          <div className="mobile-nav__top">
            <div className="mobile-nav__social">
              <a href="#" className="fab fa-twitter" />
              <a href="#" className="fab fa-facebook-square" />
              <a href="#" className="fab fa-pinterest-p" />
              <a href="#" className="fab fa-instagram" />
            </div>
          </div>
        </div>
      </div>

      {/* Search Popup */}
      <div className="search-popup">
        <div className="color-layer" />
        <button className="close-search"><span className="far fa-times fa-fw" /></button>
        <form method="post" action="https://scriptfusions.mnsithub.com/html/mediplace/main-html/blog.html">
          <div className="form-group">
            <input type="search" name="search-field" defaultValue="" placeholder="Search Here" required />
            <button type="submit"><i className="fas fa-search" /></button>
          </div>
        </form>
      </div>

      <a href="#" data-target="html" className="scroll-to-target scroll-to-top">
        <span className="scroll-to-top__wrapper"><span className="scroll-to-top__inner" /></span>
        <span className="scroll-to-top__text">Go Back Top</span>
      </a>
    </>
  );
};
