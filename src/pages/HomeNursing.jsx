// import React, { useEffect } from "react";
// import { SiteHeader } from "../components/SiteHeader";
// import { CustomCursor } from "../components/CustomCursor";
// import { SiteFooter } from "../components/SiteFooter";
// import { FloatingSupport } from "../components/FloatingSupport";
// import { NewsletterSection } from "../components/NewsletterSection";

// const HOME_NURSING_STYLESHEETS = [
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

// const HOME_NURSING_INLINE_CSS = `:root {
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
//         }`;

// export const HomeNursing = () => {
//   useEffect(() => {
//     document.title = "Home Nursing | L.T Way to Healthcare";

//     HOME_NURSING_STYLESHEETS.forEach((href) => {
//       const existing = document.querySelector(`link[data-home-nursing-css="${href}"]`);
//       if (existing) return;

//       const link = document.createElement("link");
//       link.rel = "stylesheet";
//       link.href = href;
//       link.setAttribute("data-home-nursing-css", href);
//       document.head.appendChild(link);
//     });
//   }, []);

//   return (
//     <>
//       <style dangerouslySetInnerHTML={{ __html: HOME_NURSING_INLINE_CSS }} />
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

        


//         <section className="section hero">
//             <div className="container hero-grid">
//                 <div>
//                     <span className="eyebrow">Home Nursing</span>
//                     <h1>Compassionate Home Nursing Care</h1>
//                     <p>
//                         Receive professional, personalized medical and nursing support from our certified team, all in the comfort of your own home.
//                     </p>
//                     <ul className="hero-list">
//                         <li><i className="fas fa-user-nurse" aria-hidden="true" />Certified nurses — highly skilled, licensed nursing professionals</li>
//                         <li><i className="fas fa-notes-medical" aria-hidden="true" />Customized care plans tailored to your health needs and goals</li>
//                         <li><i className="fas fa-calendar-alt" aria-hidden="true" />Flexible scheduling that fits your daily routine</li>
//                     </ul>
//                     <p style={{marginTop: '18px'}}>
//                         <a className="btn btn-primary" href="contact.html">Request Admission Information</a>
//                     </p>
//                 </div>
//                 <div className="hero-box">
//                     <h3>Your Health is Our Priority</h3>
//                     <p style={{marginTop: '8px'}}>
//                         We bring professional nursing care directly to your home, ensuring comfort, dignity, and personalized attention. Our services are designed to support your recovery and well-being with compassionate care.
//                     </p>
//                     <div className="grid-2" style={{marginTop: '16px'}}>
//                         <div className="card">
//                             <div className="lt-icon"><img src="/assets/images/icon/surgery.png" alt="" style={{height: '50px', width: '50px'}} /></div>
//                             <h3>Post-Operative Care</h3>
//                             <p>Expert care for a smooth and comfortable recovery after surgery.</p>
//                         </div>
//                         <div className="card">
//                             <div className="lt-icon"><img src="/assets/images/icon/pain.png" alt="" style={{height: '50px', width: '50px'}} /></div>
//                             <h3>Chronic Disease Care</h3>
//                             <p>Specialized support for conditions like diabetes, COPD, and heart disease.</p>
//                         </div>
//                         <div className="card">
//                             <div className="lt-icon"><img src="/assets/images/icon/elderly.png" alt="" style={{height: '50px', width: '50px'}} /></div>
//                             <h3>Elderly &amp; Palliative Care</h3>
//                             <p>Compassionate nursing care and support for seniors and those with limited mobility.</p>
//                         </div>
//                         <div className="card">
//                             <div className="lt-icon"><img src="/assets/images/icon/neuron.png" alt="" style={{height: '50px', width: '50px'}} /></div>
//                             <h3>Advanced Wound Care</h3>
//                             <p>Professional wound assessment, cleaning, and dressing at home.</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>

//         <section className="section">
//             <div className="container">
//                 <span className="eyebrow">Why Choose Us</span>
//                 <h2>The At-Home Nursing Advantage</h2>
//                 <p style={{maxWidth: '760px', margin: '0 auto 8px', textAlign: 'center', color: '#5a6b7a'}}>Discover the significant benefits of receiving compassionate and professional nursing care in the place you feel most comfortable—your home.</p>
//                 <div className="grid-3" style={{marginTop: '16px'}}>
//                     <article className="card">
//                         <h3>Unmatched Convenience</h3>
//                         <p>Eliminate the stress and time of travel to a clinic. Our certified nurses provide expert care at your doorstep, on your schedule.</p>
//                     </article>
//                     <article className="card">
//                         <h3>Focused, One-on-One Care</h3>
//                         <p>Your dedicated nurse provides undivided attention, creating a personalized care plan that adapts to your environment and evolving needs.</p>
//                     </article>
//                     <article className="card">
//                         <h3>Healing in a Familiar Space</h3>
//                         <p>Recover and manage your health with greater peace of mind. Your home environment promotes comfort, reduces anxiety, and can lead to faster healing.</p>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section section-soft">
//             <div className="container">
//                 <span className="eyebrow">How It Works</span>
//                 <h2>Getting Started is Simple</h2>
//                 <p>We've created a straightforward and supportive process to begin your journey to comprehensive home nursing care.</p>
//                 <div className="grid-4" style={{marginTop: '18px'}}>
//                     <article className="card step">
//                         <div className="step-number">1</div>
//                         <h3>Initial Consultation</h3>
//                         <p>A friendly call to understand your needs and discuss how our services can help.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">2</div>
//                         <h3>In-Home Assessment</h3>
//                         <p>A nurse visits to conduct a detailed evaluation of the patient's condition and environment.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">3</div>
//                         <h3>Personalized Care Plan</h3>
//                         <p>We collaborate with you and your family to design a custom care plan with clear goals.</p>
//                     </article>
//                     <article className="card step">
//                         <div className="step-number">4</div>
//                         <h3>Consistent, Quality Care</h3>
//                         <p>Our professional nurses begin providing care, with regular follow-ups to ensure continuous improvement.</p>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section">
//             <div className="container">
//                 <span className="eyebrow">Testimonials</span>
//                 <h2>Stories of Healing and Care</h2>
//                 <p style={{maxWidth: '720px', margin: '0 auto 8px', textAlign: 'center', color: '#5a6b7a'}}>Read what our clients and their families have to say about our compassionate home nursing services.</p>
//                 <div className="grid-3" style={{marginTop: '18px'}}>
//                     <article className="card testimonial">
//                         <p>"The peace of mind knowing my father was receiving expert care at home in Bhubaneswar was priceless. The nurse was not only professional but incredibly kind and patient."</p>
//                         <span className="name">S. Kar</span>
//                         <span className="meta">Family Member, Bhubaneswar</span>
//                     </article>
//                     <article className="card testimonial">
//                         <p>"After my operation, I needed professional wound care at home. The nurse from this service was a lifesaver. She was meticulous, gentle, and explained every step. A fantastic service!"</p>
//                         <span className="name">J. Patra</span>
//                         <span className="meta">Patient, Cuttack</span>
//                     </article>
//                     <article className="card testimonial">
//                         <p>"Their home nursing for my elderly mother has been a game-changer. The nurse's empathy and professional expertise have greatly improved her quality of life and my peace of mind."</p>
//                         <span className="name">R. Mohanty</span>
//                         <span className="meta">Family Member, Puri</span>
//                     </article>
//                 </div>
//             </div>
//         </section>

//         <section className="section section-soft">
//             <div className="container">
//                 <span className="eyebrow">FAQ</span>
//                 <h2>Your Questions, Answered</h2>
//                 <p style={{maxWidth: '720px', margin: '0 auto 8px', textAlign: 'center', color: '#5a6b7a'}}>Here are answers to some common questions. If you have others, please don't hesitate to contact us.</p>
//                 <div style={{marginTop: '18px'}}>
//                     <details className="faq-item" open>
//                         <summary>What services does a home nurse provide?</summary>
//                         <p className="faq-answer">Our home nurses provide a wide range of services, including medication administration, wound care, post-operative support, vital sign monitoring, and management of chronic diseases like diabetes and hypertension.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>Are your nurses certified and experienced?</summary>
//                         <p className="faq-answer">Yes. All our nurses are fully licensed and hold relevant certifications. They have extensive experience in providing professional, compassionate care in home environments.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>Do you offer 24/7 home nursing care?</summary>
//                         <p className="faq-answer">We offer flexible scheduling, including hourly, daily, and long-term care plans. For specific needs, please contact us for a consultation to discuss your requirements.</p>
//                     </details>
//                     <details className="faq-item">
//                         <summary>How do you manage patient safety at home?</summary>
//                         <p className="faq-answer">Patient safety is our top priority. Our nurses follow strict protocols, and we conduct thorough in-home assessments to identify and mitigate any potential risks. We also maintain clear communication with family members.</p>
//                     </details>
//                 </div>
//             </div>
//         </section>

      





//         {/* Newsletter One Start */}
//         <NewsletterSection
//             id="consultation"
//             title="Ready to Discuss a Compassionate Care Plan?"
//             text="Our expert geriatric team is here to provide the compassionate and specialized care your loved one deserves. Contact us today to discuss admission or book a consultation."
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





import React, { useState, useEffect, useRef } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { CustomCursor } from "../components/CustomCursor";
import { SiteFooter } from "../components/SiteFooter";
import { FloatingSupport } from "../components/FloatingSupport";
import { NewsletterSection } from "../components/NewsletterSection";

/* ── Design tokens ── */
const S = {
  teal: "#05bdec",
  tealDark: "#0097aa",
  green: "#16a392",
  greenDark: "#128a7b",
  blue: "#113250",
  gray: "#607486",
  lightGray: "#f5fbfd",
  white: "#ffffff",
};

/* ── Animation + Design CSS ── */
const HN_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .hn-page * { box-sizing: border-box; }
  .hn-page { font-family: 'Plus Jakarta Sans', sans-serif; color: #25384a; }

  /* ── Keyframes ── */
  @keyframes hn-fadeUp {
    from { opacity: 0; transform: translateY(44px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes hn-slideLeft {
    from { opacity: 0; transform: translateX(-72px) rotate(-2deg); }
    to   { opacity: 1; transform: translateX(0) rotate(0deg); }
  }
  @keyframes hn-slideRight {
    from { opacity: 0; transform: translateX(72px) rotate(2deg); }
    to   { opacity: 1; transform: translateX(0) rotate(0deg); }
  }
  @keyframes hn-scaleIn {
    from { opacity: 0; transform: scale(0.82); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes hn-floatY {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-14px); }
  }
  @keyframes hn-floatSlow {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-9px); }
  }
  @keyframes hn-pulse {
    0%   { transform: scale(1);   opacity: 0.55; }
    100% { transform: scale(1.55); opacity: 0; }
  }
  @keyframes hn-rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes hn-badgePop {
    0%   { opacity: 0; transform: scale(0) rotate(-12deg); }
    65%  { opacity: 1; transform: scale(1.08) rotate(3deg); }
    100% { opacity: 1; transform: scale(1) rotate(0deg); }
  }
  @keyframes hn-shimmer {
    0%   { background-position: -500px 0; }
    100% { background-position: 500px 0; }
  }

  /* ── Scroll reveal ── */
  .hn-reveal          { opacity: 0; }
  .hn-reveal.visible  { animation: hn-fadeUp 0.78s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hn-rl              { opacity: 0; }
  .hn-rl.visible      { animation: hn-slideLeft 0.82s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hn-rr              { opacity: 0; }
  .hn-rr.visible      { animation: hn-slideRight 0.82s cubic-bezier(0.22,1,0.36,1) forwards; }
  .hn-d1 { animation-delay: 0.08s !important; }
  .hn-d2 { animation-delay: 0.18s !important; }
  .hn-d3 { animation-delay: 0.28s !important; }
  .hn-d4 { animation-delay: 0.38s !important; }

  /* ── Hero ── */
  .hn-hero {
    min-height: 90vh;
    background: linear-gradient(130deg, #061d36 0%, #0c3558 45%, #0d5c5c 100%);
    display: flex; align-items: center;
    position: relative; overflow: hidden;
  }
  .hn-hero::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='70' height='70' viewBox='0 0 70 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2305bdec' fill-opacity='0.05'%3E%3Ccircle cx='35' cy='35' r='5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
  }
  .hn-hero-kicker {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(5,189,236,0.15); border: 1px solid rgba(5,189,236,0.35);
    color: #6de8ff; font-size: 12px; font-weight: 700;
    padding: 7px 16px; border-radius: 100px; margin-bottom: 20px;
    letter-spacing: 0.6px; text-transform: uppercase;
    animation: hn-slideLeft 0.7s 0.2s both;
  }
  .hn-hero h1 {
    font-size: clamp(30px, 4.8vw, 58px); font-weight: 800;
    color: #fff; line-height: 1.1; margin-bottom: 18px;
    animation: hn-slideLeft 0.7s 0.35s both;
  }
  .hn-hero h1 span { color: #6de8ff; }
  .hn-hero > .container > .hn-hero-grid > div:first-child > p {
    color: rgba(255,255,255,0.78); font-size: 16px; line-height: 1.85;
    animation: hn-slideLeft 0.7s 0.5s both;
  }
  .hn-hero-list {
    margin: 20px 0 32px; padding: 0; list-style: none;
    display: flex; flex-direction: column; gap: 12px;
    animation: hn-slideLeft 0.7s 0.6s both;
  }
  .hn-hero-list li {
    display: flex; align-items: flex-start; gap: 12px;
    color: rgba(255,255,255,0.85); font-weight: 500; font-size: 15px;
  }
  .hn-hero-list li i {
    color: #6de8ff; font-size: 16px; margin-top: 2px; flex-shrink: 0;
  }

  /* hero image area */
  .hn-hero-img-wrap {
    position: relative; display: flex; justify-content: center;
    animation: hn-slideRight 0.85s 0.4s both;
  }
  .hn-hero-circle {
    width: 420px; height: 420px; border-radius: 50%;
    overflow: hidden; position: relative; margin: auto;
    border: 4px solid rgba(5,189,236,0.35);
    box-shadow: 0 0 60px rgba(5,189,236,0.25);
    animation: hn-floatY 4s ease-in-out infinite;
  }
  .hn-hero-circle img { width: 100%; height: 100%; object-fit: cover; }
  .hn-pulse-ring {
    position: absolute; inset: -14px; border-radius: 50%;
    border: 2px solid rgba(5,189,236,0.35);
    animation: hn-pulse 2.4s ease-out infinite;
  }
  .hn-pulse-ring:nth-child(2) { animation-delay: 1.2s; }
  .hn-hero-badge {
    position: absolute; background: #fff; border-radius: 14px;
    padding: 10px 16px; box-shadow: 0 8px 28px rgba(0,0,0,0.18);
    display: flex; align-items: center; gap: 10px;
    opacity: 0; animation: hn-badgePop 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards;
  }
  .hn-hero-badge .bi { font-size: 20px; color: #05bdec; }
  .hn-hero-badge .bt { font-size: 12px; font-weight: 700; color: #113250; line-height: 1.25; }
  .hn-hero-badge .bs { font-size: 11px; color: #607486; }

  /* hero info box */
  .hn-info-box {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(5,189,236,0.2);
    backdrop-filter: blur(8px);
    border-radius: 20px; padding: 28px;
    animation: hn-slideRight 0.7s 0.55s both;
  }
  .hn-info-box h3 { color: #fff; font-size: 22px; font-weight: 800; margin-bottom: 10px; }
  .hn-info-box p  { color: rgba(255,255,255,0.75); font-size: 14px; line-height: 1.8; margin-bottom: 18px; }
  .hn-mini-card {
    background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
    border-radius: 12px; padding: 16px; transition: background 0.2s;
  }
  .hn-mini-card:hover { background: rgba(5,189,236,0.18); }
  .hn-mini-card i { font-size: 22px; color: #6de8ff; margin-bottom: 8px; }
  .hn-mini-card h4 { color: #fff; font-size: 13px; font-weight: 700; margin-bottom: 4px; }
  .hn-mini-card p  { color: rgba(255,255,255,0.65); font-size: 12px; line-height: 1.6; margin: 0; }

  /* CTA hero btn */
  .hn-cta-primary {
    display: inline-flex; align-items: center; gap: 9px;
    background: linear-gradient(135deg, #05bdec, #16a392);
    color: #fff; padding: 14px 32px; border-radius: 10px;
    font-weight: 700; font-size: 15px; text-decoration: none;
    box-shadow: 0 10px 30px rgba(5,189,236,0.4);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hn-cta-primary:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(5,189,236,0.55); }

  /* ── Shared section layout ── */
  .hn-section { padding: 90px 0; }
  .hn-section-soft { background: #f5fbfd; }
  .hn-section-white { background: #fff; }

  .hn-section-label {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(22,163,146,0.1); color: #16a392;
    font-size: 12px; font-weight: 700; padding: 5px 14px;
    border-radius: 100px; letter-spacing: 0.6px;
    text-transform: uppercase; margin-bottom: 14px;
  }
  .hn-section h2 {
    font-size: clamp(24px, 3.2vw, 40px); font-weight: 800;
    color: #113250; margin-bottom: 14px; line-height: 1.2;
  }
  .hn-section-sub {
    color: #607486; font-size: 15px; line-height: 1.85;
    max-width: 600px; margin: 0 auto;
  }

  /* ── Alt row image-text ── */
  .hn-alt-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 68px; align-items: center;
    padding: 90px 0;
  }
  .hn-alt-row.rev { direction: rtl; }
  .hn-alt-row.rev > * { direction: ltr; }
  @media (max-width: 900px) {
    .hn-alt-row { grid-template-columns: 1fr; gap: 40px; padding: 60px 0; }
    .hn-alt-row.rev { direction: ltr; }
    .hn-hero-circle { width: 280px; height: 280px; }
  }

  /* ── Image shapes ── */
  .hn-img-circle {
    width: 420px; max-width: 100%; height: 420px;
    border-radius: 50%; overflow: hidden; margin: auto;
    box-shadow: 0 24px 64px rgba(5,189,236,0.22);
    border: 4px solid rgba(5,189,236,0.2);
    animation: hn-floatY 4.5s ease-in-out infinite;
  }
  .hn-img-circle img { width: 100%; height: 100%; object-fit: cover; }

  .hn-img-square {
    width: 420px; max-width: 100%; height: 380px;
    border-radius: 28px; overflow: hidden; margin: auto;
    box-shadow: 0 24px 64px rgba(22,163,146,0.2);
    border: 4px solid rgba(22,163,146,0.18);
    animation: hn-floatSlow 5s ease-in-out infinite;
  }
  .hn-img-square img { width: 100%; height: 100%; object-fit: cover; }

  /* deco blobs */
  .hn-deco-circle {
    position: absolute; border-radius: 50%;
    background: rgba(5,189,236,0.09); pointer-events: none;
  }
  .hn-deco-square {
    position: absolute; border-radius: 10px;
    background: rgba(22,163,146,0.09); pointer-events: none;
  }

  /* ── Feature check list ── */
  .hn-check {
    display: flex; gap: 14px; align-items: flex-start; margin-bottom: 18px;
  }
  .hn-check-icon {
    width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, #05bdec, #16a392);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 11px; margin-top: 1px;
    box-shadow: 0 4px 10px rgba(5,189,236,0.3);
  }

  /* ── Why cards ── */
  .hn-card {
    background: #fff; border: 1px solid rgba(5,189,236,0.12);
    border-radius: 18px; padding: 32px 26px;
    box-shadow: 0 8px 28px rgba(14,41,66,0.06);
    transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
    position: relative; overflow: hidden;
  }
  .hn-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, #05bdec, #16a392);
    transform: scaleX(0); transition: transform 0.3s;
  }
  .hn-card:hover::before { transform: scaleX(1); }
  .hn-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(5,189,236,0.18);
    border-color: rgba(22,163,146,0.3);
  }
  .hn-icon-circle {
    width: 58px; height: 58px; border-radius: 50%;
    background: linear-gradient(135deg, #e6f9fb, #c8f4f9);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 18px; font-size: 22px; color: #05bdec;
    box-shadow: 0 4px 14px rgba(5,189,236,0.22);
    transition: transform 0.3s;
  }
  .hn-card:hover .hn-icon-circle { transform: rotate(-8deg) scale(1.1); }

  /* ── Process steps ── */
  .hn-step-card {
    background: #fff; border-radius: 18px; padding: 28px 18px 24px;
    text-align: center;
    box-shadow: 0 6px 24px rgba(14,41,66,0.07);
    border: 1px solid rgba(5,189,236,0.1);
    transition: transform 0.25s, box-shadow 0.25s;
    position: relative;
  }
  .hn-step-card:hover { transform: translateY(-8px); box-shadow: 0 18px 44px rgba(5,189,236,0.2); }
  .hn-step-num {
    position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
    width: 30px; height: 30px; border-radius: 50%;
    background: linear-gradient(135deg, #05bdec, #16a392);
    color: #fff; font-size: 12px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 12px rgba(5,189,236,0.4);
  }
  .hn-step-img {
    width: 88px; height: 88px; border-radius: 16px; overflow: hidden;
    margin: 0 auto 16px;
    border: 3px solid rgba(5,189,236,0.2);
    box-shadow: 0 6px 18px rgba(5,189,236,0.15);
  }
  .hn-step-img img { width: 100%; height: 100%; object-fit: cover; }
  .hn-step-icon {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px; font-size: 22px; color: #05bdec;
    border: 2px solid rgba(5,189,236,0.2);
  }
  .hn-step-card h3 { color: #113250; font-size: 16px; font-weight: 700; margin-bottom: 10px; }
  .hn-step-card p  { color: #607486; font-size: 13px; line-height: 1.65; margin: 0; }

  /* ── Stats banner ── */
  .hn-stats {
    background: linear-gradient(130deg, #061d36 0%, #0c3558 50%, #0d5c5c 100%);
    padding: 68px 0; position: relative; overflow: hidden;
  }
  .hn-stats::after {
    content: ''; position: absolute; bottom: -60px; right: -60px;
    width: 280px; height: 280px; border-radius: 50%;
    background: rgba(5,189,236,0.1); pointer-events: none;
  }
  .hn-stat-val { font-size: 42px; font-weight: 800; color: #6de8ff; line-height: 1; }
  .hn-stat-lbl { color: rgba(255,255,255,0.7); font-size: 14px; margin-top: 6px; font-weight: 500; }
  .hn-stat-icon {
    width: 56px; height: 56px; border-radius: 50%;
    background: rgba(5,189,236,0.18);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px; font-size: 22px; color: #6de8ff;
    border: 1px solid rgba(109,232,255,0.2);
  }

  /* ── Testimonials ── */
  .hn-test-card {
    background: #fff; border-radius: 18px; padding: 34px 28px;
    box-shadow: 0 8px 30px rgba(14,41,66,0.08);
    border: 1px solid rgba(5,189,236,0.1);
    transition: transform 0.25s, box-shadow 0.25s;
    position: relative;
  }
  .hn-test-card:hover { transform: translateY(-5px); box-shadow: 0 18px 46px rgba(5,189,236,0.18); }
  .hn-test-card::before {
    content: '"'; font-size: 90px; font-family: Georgia, serif;
    color: rgba(5,189,236,0.12); position: absolute;
    top: -8px; left: 18px; line-height: 1;
  }

  /* ── FAQ ── */
  .hn-faq {
    border-bottom: 1px solid #e2edf3;
  }
  .hn-faq-btn {
    width: 100%; background: none; border: none; padding: 22px 16px;
    cursor: pointer; display: flex; justify-content: space-between;
    align-items: center; text-align: left; border-radius: 8px;
    transition: background 0.2s;
  }
  .hn-faq-btn:hover { background: rgba(5,189,236,0.04); }
  .hn-faq-q { font-weight: 600; color: #113250; font-size: 15px; }
  .hn-faq-ico {
    width: 32px; height: 32px; border-radius: 50%;
    background: rgba(5,189,236,0.1); color: #05bdec;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; font-size: 13px;
    transition: background 0.2s, transform 0.3s;
  }
  .hn-faq-ico.open { background: #05bdec; color: #fff; transform: rotate(45deg); }
  .hn-faq-ans {
    padding: 0 16px 22px; color: #607486; font-size: 14px;
    line-height: 1.85; animation: hn-fadeUp 0.3s ease;
  }

  /* ── CTA ── */
  .hn-cta {
    background: linear-gradient(130deg, #061d36 0%, #0a3a5a 50%, #0d5c5c 100%);
    padding: 90px 0; text-align: center; position: relative; overflow: hidden;
  }
  .hn-cta h2 { color: #fff; font-size: clamp(26px, 3.5vw, 42px); font-weight: 800; margin-bottom: 16px; }
  .hn-cta p  { color: rgba(255,255,255,0.8); max-width: 540px; margin: 0 auto 36px; font-size: 15px; line-height: 1.85; }

  /* rotating deco ring */
  .hn-rotate-ring {
    position: absolute; inset: -30px; border-radius: 50%;
    border: 2px dashed rgba(5,189,236,0.25);
    animation: hn-rotateSlow 22s linear infinite;
  }

  /* ===== IMAGE ANIMATIONS ===== */
  .hn-img-animate {
    animation: imageReveal 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  .hn-img-animate.delay-1 { animation-delay: 0.2s; }
  .hn-img-animate.delay-2 { animation-delay: 0.4s; }
  .hn-img-animate.delay-3 { animation-delay: 0.6s; }
  .hn-img-animate.delay-4 { animation-delay: 0.8s; }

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
  .hn-img-container img,
  img[class*="hn-img"] {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1),
                filter 0.6s ease,
                box-shadow 0.6s ease;
  }

  .hn-img-container:hover img,
  img[class*="hn-img"]:hover {
    transform: scale(1.08) rotate(1deg);
    filter: brightness(1.1) drop-shadow(0 20px 40px rgba(5, 189, 236, 0.3));
  }

  /* Image glow effect */
  .hn-img-glow {
    position: relative;
    overflow: hidden;
  }

  .hn-img-glow::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(5, 189, 236, 0.15) 0%, transparent 60%);
    pointer-events: none;
    z-index: 2;
  }

  /* Step images special effects */
  .hn-step-img {
    overflow: hidden;
    border-radius: 16px;
    position: relative;
  }

  .hn-step-img::after {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(135deg, rgba(5, 189, 236, 0.1), rgba(22, 163, 146, 0.1));
    opacity: 0;
    transition: opacity 0.6s ease;
    z-index: 1;
  }

  .hn-step-img:hover::after {
    opacity: 1;
  }

  /* grid helpers */
  .hn-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
  .hn-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
  .hn-grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 22px; }
  @media (max-width: 960px) {
    .hn-grid-4, .hn-grid-3 { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 620px) {
    .hn-grid-4, .hn-grid-3, .hn-grid-2 { grid-template-columns: 1fr; }
  }
`;

/* ── useScrollReveal ── */
const useScrollReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".hn-reveal, .hn-rl, .hn-rr");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.14 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/* ═══════════════════════════════════════════
   SECTION 1 — Hero
═══════════════════════════════════════════ */
const HeroSection = () => (
  <section className="hn-hero">
    <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(5,189,236,0.07)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -100, left: -60, width: 320, height: 320, borderRadius: "50%", background: "rgba(22,163,146,0.07)", pointerEvents: "none" }} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
        {/* Left — Text */}
        <div>
          <div className="hn-hero-kicker">
            <i className="fas fa-user-nurse" /> Home Nursing
          </div>
          <h1 style={{ fontSize: "clamp(30px,4.8vw,58px)", fontWeight: 800, color: "#fff", lineHeight: 1.1, marginBottom: 18, animation: "hn-slideLeft 0.7s 0.35s both" }}>
            Compassionate <span style={{ color: "#6de8ff" }}>Home Nursing</span> Care
          </h1>
          <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 16, lineHeight: 1.85, animation: "hn-slideLeft 0.7s 0.5s both" }}>
            Receive professional, personalized medical and nursing support from our certified team, all in the comfort of your own home.
          </p>
          <ul className="hn-hero-list">
            <li><i className="fas fa-user-nurse" />Certified nurses — highly skilled, licensed nursing professionals</li>
            <li><i className="fas fa-notes-medical" />Customized care plans tailored to your health needs and goals</li>
            <li><i className="fas fa-calendar-alt" />Flexible scheduling that fits your daily routine</li>
          </ul>
          {/* Trust strip */}
          <div style={{ display: "flex", gap: 20, marginBottom: 30, flexWrap: "wrap", animation: "hn-slideLeft 0.7s 0.7s both" }}>
            {[
              { icon: "fa-shield-halved", text: "Certified Nurses" },
              { icon: "fa-clock", text: "24/7 Available" },
              { icon: "fa-star", text: "Trusted Care" },
            ].map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 500 }}>
                <i className={`fas ${b.icon}`} style={{ color: "#6de8ff", fontSize: 14 }} /> {b.text}
              </div>
            ))}
          </div>
          <div style={{ animation: "hn-slideLeft 0.7s 0.8s both" }}>
            <a href="contact.html" className="hn-cta-primary">
              <i className="fas fa-calendar-check" /> Request Admission Information
            </a>
          </div>
        </div>

        {/* Right — Image + info box stacked */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {/* Image circle */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div className="hn-rotate-ring" style={{ position: "absolute", inset: -28, width: "auto", height: "auto", top: -28, left: "calc(50% - 238px)", borderRadius: "50%", width: 476, height: 476 }} />
            <div className="hn-pulse-ring" />
            <div className="hn-pulse-ring" style={{ animationDelay: "1.2s" }} />
            <div className="hn-hero-circle" style={{ width: 400, height: 400 }}>
              <img
                src="/assets/images/Home Nursing/home nursing.avif"
                alt="Home Nursing Care"
                className="hn-img-animate"
                onError={(e) => { e.target.src = "/assets/images/Home Nursing/home nursing3.jpg"; }}
              />
            </div>
            {/* badges */}
            <div className="hn-hero-badge" style={{ position: "absolute", bottom: 20, left: -10, animationDelay: "1.3s" }}>
              <i className="fas fa-shield-halved bi" />
              <div><div className="bt">100% Certified</div><div className="bs">Licensed Professionals</div></div>
            </div>
            <div className="hn-hero-badge" style={{ position: "absolute", top: 30, right: -10, animationDelay: "1.55s" }}>
              <i className="fas fa-clock bi" />
              <div><div className="bt">24/7 Support</div><div className="bs">Round-the-clock care</div></div>
            </div>
          </div>

          {/* Info box */}
          <div className="hn-info-box">
            <h3>Your Health is Our Priority</h3>
            <p>We bring professional nursing care directly to your home, ensuring comfort, dignity, and personalized attention.</p>
            <div className="hn-grid-2">
              {[
                { icon: "fa-kit-medical", title: "Post-Operative Care", desc: "Expert care for a smooth recovery after surgery." },
                { icon: "fa-heart-pulse", title: "Chronic Disease Care", desc: "Specialized support for diabetes, COPD, and more." },
                { icon: "fa-person-cane", title: "Elderly & Palliative Care", desc: "Compassionate nursing for seniors with limited mobility." },
                { icon: "fa-bandage", title: "Advanced Wound Care", desc: "Professional wound assessment and dressing at home." },
              ].map((c, i) => (
                <div key={i} className="hn-mini-card">
                  <i className={`fas ${c.icon}`} />
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 2 — Why Choose Us (Image LEFT · Text RIGHT)
═══════════════════════════════════════════ */
const WhySection = () => {
  const benefits = [
    { icon: "fa-house-medical", title: "Unmatched Convenience", desc: "Eliminate the stress and time of travel to a clinic. Our certified nurses provide expert care at your doorstep, on your schedule." },
    { icon: "fa-user-doctor", title: "Focused, One-on-One Care", desc: "Your dedicated nurse provides undivided attention, creating a personalized care plan that adapts to your environment and evolving needs." },
    { icon: "fa-heart", title: "Healing in a Familiar Space", desc: "Recover and manage your health with greater peace of mind. Your home environment promotes comfort, reduces anxiety, and can lead to faster healing." },
  ];

  return (
    <section className="hn-section hn-section-white" style={{ padding: 0 }}>
      <div className="container">
        <div className="hn-alt-row">
          {/* LEFT — Image (circle) */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hn-rl">
            <div className="hn-deco-circle" style={{ width: 340, height: 340, top: -30, left: -30 }} />
            <div className="hn-deco-square" style={{ width: 90, height: 90, bottom: 10, left: 10, transform: "rotate(18deg)", borderRadius: 18 }} />
            <div className="hn-img-circle">
              <img
                src="/assets/images/Home Nursing/home nursing3.jpg"
                alt="Nursing care at home"
                className="hn-img-animate"
                onError={(e) => { e.target.src = "/assets/images/Home Nursing/home nursing4.jpg"; }}
              />
            </div>
            {/* floating badge */}
            <div style={{ position: "absolute", bottom: 40, right: 0, background: "#fff", borderRadius: 12, padding: "12px 18px", boxShadow: "0 8px 28px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10, animation: "hn-badgePop 0.6s 0.5s both" }}>
              <i className="fas fa-star" style={{ color: "#f5a623", fontSize: 20 }} />
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Top-Rated Service</div>
                <div style={{ color: S.gray, fontSize: 11 }}>Trusted by 10,000+ families</div>
              </div>
            </div>
          </div>

          {/* RIGHT — Text */}
          <div className="hn-rr">
            <div className="hn-section-label"><i className="fas fa-heart-pulse" /> Why Choose Us</div>
            <h2>The At-Home Nursing Advantage</h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 30, fontSize: 15 }}>
              Discover the significant benefits of receiving compassionate and professional nursing care in the place you feel most comfortable — your home.
            </p>
            {benefits.map((b, i) => (
              <div key={i} className="hn-check" style={{ alignItems: "flex-start", padding: "16px 18px", borderRadius: 14, background: S.lightGray, marginBottom: 16, transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateX(6px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(5,189,236,0.14)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateX(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ width: 46, height: 46, borderRadius: 12, background: "linear-gradient(135deg,#05bdec,#16a392)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, flexShrink: 0, boxShadow: "0 6px 16px rgba(5,189,236,0.3)" }}>
                  <i className={`fas ${b.icon}`} />
                </div>
                <div style={{ marginLeft: 14 }}>
                  <strong style={{ color: S.blue, display: "block", marginBottom: 4, fontSize: 15 }}>{b.title}</strong>
                  <span style={{ color: S.gray, fontSize: 13 }}>{b.desc}</span>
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
   SECTION 3 — Services Grid
═══════════════════════════════════════════ */
const ServicesSection = () => {
  const services = [
    { icon: "fa-kit-medical", title: "Post-Operative Care", desc: "Expert care for a smooth and comfortable recovery after surgery.", grad: "linear-gradient(135deg,#e6f9fb,#c8f4f9)" },
    { icon: "fa-heart-pulse", title: "Chronic Disease Management", desc: "Specialized support for conditions like diabetes, COPD, and heart disease.", grad: "linear-gradient(135deg,#e8f4ff,#c8dff9)" },
    { icon: "fa-person-cane", title: "Elderly & Palliative Care", desc: "Compassionate nursing care and support for seniors and those with limited mobility.", grad: "linear-gradient(135deg,#f0ffe8,#cef4c4)" },
    { icon: "fa-bandage", title: "Advanced Wound Care", desc: "Professional wound assessment, cleaning, and dressing at home.", grad: "linear-gradient(135deg,#f8e6fb,#e8c8f9)" },
    { icon: "fa-syringe", title: "Medication Administration", desc: "Safe and accurate administration of injections, IVs, and prescribed medications.", grad: "linear-gradient(135deg,#fff8e6,#f9e9c8)" },
    { icon: "fa-lungs", title: "Respiratory Therapy", desc: "Breathing exercises and respiratory support for patients with lung conditions.", grad: "linear-gradient(135deg,#f5e6ff,#ddc8f9)" },
  ];

  return (
    <section className="hn-section hn-section-soft">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hn-section-label hn-reveal" style={{ display: "inline-flex" }}><i className="fas fa-stethoscope" /> Our Services</div>
          <h2 className="hn-reveal hn-d1">Comprehensive Home Nursing Services</h2>
          <p className="hn-reveal hn-d2 hn-section-sub" style={{ margin: "0 auto" }}>
            From post-operative recovery to chronic disease management, our certified nurses deliver expert care for every health need.
          </p>
        </div>
        <div className="hn-grid-3">
          {services.map((s, i) => (
            <div key={i} className={`hn-card hn-reveal hn-d${(i % 3) + 1}`} style={{ textAlign: "left", display: "flex", gap: 18, alignItems: "flex-start" }}>
              <div style={{ width: 56, height: 56, borderRadius: 14, background: s.grad, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 22, color: S.teal, boxShadow: "0 4px 14px rgba(5,189,236,0.18)", transition: "transform 0.3s" }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "rotate(-8deg) scale(1.1)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "none"}
              >
                <i className={`fas ${s.icon}`} />
              </div>
              <div>
                <h3 style={{ color: S.blue, fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: S.gray, fontSize: 13, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 4 — Stats Banner
═══════════════════════════════════════════ */
const StatsBanner = () => {
  const stats = [
    { val: "5,000+", lbl: "Patients Served", icon: "fa-users" },
    { val: "100%", lbl: "Certified Nurses", icon: "fa-certificate" },
    { val: "24/7", lbl: "Care Available", icon: "fa-clock" },
    { val: "15+", lbl: "Years Experience", icon: "fa-award" },
  ];
  return (
    <section className="hn-stats">
      <div style={{ position: "absolute", top: -40, left: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(5,189,236,0.1)", pointerEvents: "none" }} />
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div className="hn-grid-4">
          {stats.map((s, i) => (
            <div key={i} className={`hn-reveal hn-d${i + 1}`} style={{ textAlign: "center" }}>
              <div className="hn-stat-icon"><i className={`fas ${s.icon}`} /></div>
              <div className="hn-stat-val">{s.val}</div>
              <div className="hn-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 5 — How It Works (Text LEFT · Image RIGHT)
═══════════════════════════════════════════ */
const ProcessSection = () => {
  const steps = [
    { img: "/assets/images/Home Nursing/home nursing1.avif", icon: "fa-phone-volume", grad: "linear-gradient(135deg,#e6f9fb,#c8f4f9)", title: "Initial Consultation", desc: "A friendly call to understand your needs and discuss how our services can help." },
    { img: "/assets/images/Home Nursing/home nursing2.avif", icon: "fa-house-medical-circle-check", grad: "linear-gradient(135deg,#e8f4ff,#c8dff9)", title: "In-Home Assessment", desc: "A nurse visits to conduct a detailed evaluation of the patient's condition and environment." },
    { img: "/assets/images/Home Nursing/home nursing4.jpg", icon: "fa-notes-medical", grad: "linear-gradient(135deg,#f0ffe8,#cef4c4)", title: "Personalized Care Plan", desc: "We collaborate with you and your family to design a custom care plan with clear goals." },
    { img: "/assets/images/Home Nursing/home nursing5.jpg", icon: "fa-heart-circle-check", grad: "linear-gradient(135deg,#fff8e6,#f9e9c8)", title: "Consistent, Quality Care", desc: "Our professional nurses begin providing care, with regular follow-ups to ensure continuous improvement." },
  ];

  return (
    <section className="hn-section hn-section-white" style={{ padding: 0 }}>
      <div className="container">
        <div className="hn-alt-row rev">
          {/* LEFT — Text + steps */}
          <div className="hn-rl">
            <div className="hn-section-label"><i className="fas fa-route" /> How It Works</div>
            <h2>Getting Started is Simple</h2>
            <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 36, fontSize: 15 }}>
              We've created a straightforward and supportive process to begin your journey to comprehensive home nursing care.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {steps.map((s, i) => (
                <div key={i} className="hn-step-card" style={{ zIndex: 1 }}>
                  <div className="hn-step-num">{i + 1}</div>
                  <div className="hn-step-img">
                    <img src={s.img} alt={s.title} className="hn-img-animate" onError={(e) => { e.target.src = "/assets/images/Home Nursing/home nursing6.jpg"; }} />
                  </div>
                  <div className="hn-step-icon" style={{ background: s.grad }}>
                    <i className={`fas ${s.icon}`} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Image */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hn-rr">
            <div className="hn-deco-square" style={{ width: 110, height: 110, top: 20, right: -10, transform: "rotate(14deg)", borderRadius: 20 }} />
            <div className="hn-deco-circle" style={{ width: 200, height: 200, bottom: -20, right: 20 }} />
            <div className="hn-img-square" style={{ borderRadius: "40% 60% 60% 40% / 50% 50% 60% 40%" }}>
              <img
                src="/assets/images/Home Nursing/home nursing6.jpg"
                alt="Nursing process"
                className="hn-img-animate"
                style={{ borderRadius: "40% 60% 60% 40% / 50% 50% 60% 40%" }}
                onError={(e) => { e.target.src = "/assets/images/Home Nursing/home nursing2.avif"; }}
              />
            </div>
            {/* badge */}
            <div style={{ position: "absolute", bottom: 40, left: -10, background: "#fff", borderRadius: 12, padding: "12px 18px", boxShadow: "0 8px 28px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10, animation: "hn-badgePop 0.6s 0.6s both" }}>
              <i className="fas fa-circle-check" style={{ color: S.green, fontSize: 20 }} />
              <div>
                <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Simple Process</div>
                <div style={{ color: S.gray, fontSize: 11 }}>Start in just 4 steps</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 6 — Elderly Care (Image LEFT · Text RIGHT)
═══════════════════════════════════════════ */
const ElderlySection = () => (
  <section className="hn-section hn-section-soft" style={{ padding: 0 }}>
    <div className="container">
      <div className="hn-alt-row">
        {/* LEFT — Image */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center" }} className="hn-rl">
          <div className="hn-deco-circle" style={{ width: 280, height: 280, top: -20, left: -20 }} />
          <div className="hn-deco-square" style={{ width: 80, height: 80, bottom: 20, left: 20, transform: "rotate(-16deg)", borderRadius: 16 }} />
          <div className="hn-img-circle" style={{ borderColor: "rgba(22,163,146,0.3)" }}>
            <img
              src="/assets/images/Home Nursing/home nursing7.jpg"
              alt="Elderly home nursing care"
              className="hn-img-animate"
              onError={(e) => { e.target.src = "/assets/images/Home Nursing/home nursing1.avif"; }}
            />
          </div>
          <div style={{ position: "absolute", top: 30, right: -5, background: "#fff", borderRadius: 12, padding: "12px 18px", boxShadow: "0 8px 28px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: 10, animation: "hn-badgePop 0.6s 0.5s both" }}>
            <i className="fas fa-person-cane" style={{ color: S.green, fontSize: 20 }} />
            <div>
              <div style={{ fontWeight: 700, color: S.blue, fontSize: 13 }}>Elderly Specialists</div>
              <div style={{ color: S.gray, fontSize: 11 }}>Senior care experts</div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div className="hn-rr">
          <div className="hn-section-label"><i className="fas fa-house-medical" /> Elderly & Palliative</div>
          <h2>Compassionate Care<br />for Your Loved Ones</h2>
          <p style={{ color: S.gray, lineHeight: 1.85, marginBottom: 28, fontSize: 15 }}>
            Our elderly and palliative care nurses are specially trained to provide dignified, compassionate support for seniors and those nearing end of life. We ensure every patient receives the warmth and respect they deserve.
          </p>
          {[
            { icon: "fa-person-cane", text: "Specialist support for seniors with limited mobility" },
            { icon: "fa-heart", text: "Palliative and end-of-life care with full dignity" },
            { icon: "fa-pills", text: "Daily medication management and monitoring" },
            { icon: "fa-people-arrows", text: "Family coordination and caregiver education" },
            { icon: "fa-stethoscope", text: "Regular vital sign checks and health monitoring" },
          ].map((f, i) => (
            <div key={i} className="hn-check">
              <div className="hn-check-icon"><i className={`fas ${f.icon}`} style={{ fontSize: 11 }} /></div>
              <span style={{ color: S.gray, fontSize: 14 }}>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   SECTION 7 — Testimonials
═══════════════════════════════════════════ */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const testimonials = [
    { init: "S.K.", name: "S. Kar", role: "Family Member, Bhubaneswar", text: "The peace of mind knowing my father was receiving expert care at home in Bhubaneswar was priceless. The nurse was not only professional but incredibly kind and patient." },
    { init: "J.P.", name: "J. Patra", role: "Patient, Cuttack", text: "After my operation, I needed professional wound care at home. The nurse from this service was a lifesaver. She was meticulous, gentle, and explained every step. A fantastic service!" },
    { init: "R.M.", name: "R. Mohanty", role: "Family Member, Puri", text: "Their home nursing for my elderly mother has been a game-changer. The nurse's empathy and professional expertise have greatly improved her quality of life and my peace of mind." },
  ];

  return (
    <section className="hn-section hn-section-white">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hn-section-label hn-reveal" style={{ display: "inline-flex" }}><i className="fas fa-comments" /> Patient Stories</div>
          <h2 className="hn-reveal hn-d1">Stories of Healing and Care</h2>
          <p className="hn-reveal hn-d2 hn-section-sub" style={{ margin: "0 auto" }}>
            Read what our clients and their families have to say about our compassionate home nursing services.
          </p>
        </div>
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative" }}>
          <div className="hn-grid-2" style={{ maxWidth: 900 }}>
            {[active, (active + 1) % testimonials.length].map((idx) => {
              const t = testimonials[idx];
              return (
                <div key={idx} className="hn-test-card">
                  <div style={{ color: S.teal, fontSize: 13, marginBottom: 14, display: "flex", gap: 3 }}>
                    {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star" />)}
                  </div>
                  <p style={{ color: S.gray, fontSize: 14, lineHeight: 1.85, marginBottom: 24 }}>{t.text}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg,#e6f9fb,#c8f4f9)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: S.teal, fontSize: 13, border: `2px solid ${S.teal}30` }}>{t.init}</div>
                    <div>
                      <div style={{ fontWeight: 700, color: S.blue, fontSize: 14 }}>{t.name}</div>
                      <div style={{ color: S.teal, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                        <i className="fas fa-location-dot" style={{ fontSize: 10 }} /> {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Arrows */}
          {[-1, 1].map((dir, i) => (
            <button key={i}
              onClick={() => setActive((p) => (p + dir + testimonials.length) % testimonials.length)}
              style={{ position: "absolute", top: "50%", [dir === -1 ? "left" : "right"]: -56, transform: "translateY(-50%)", background: "linear-gradient(135deg,#05bdec,#16a392)", border: "none", color: "#fff", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(5,189,236,0.35)", transition: "transform 0.2s" }}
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
   SECTION 8 — FAQ
═══════════════════════════════════════════ */
const FAQSection = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: "What services does a home nurse provide?", a: "Our home nurses provide a wide range of services, including medication administration, wound care, post-operative support, vital sign monitoring, and management of chronic diseases like diabetes and hypertension." },
    { q: "Are your nurses certified and experienced?", a: "Yes. All our nurses are fully licensed and hold relevant certifications. They have extensive experience in providing professional, compassionate care in home environments." },
    { q: "Do you offer 24/7 home nursing care?", a: "We offer flexible scheduling, including hourly, daily, and long-term care plans. For specific needs, please contact us for a consultation to discuss your requirements." },
    { q: "How do you manage patient safety at home?", a: "Patient safety is our top priority. Our nurses follow strict protocols, and we conduct thorough in-home assessments to identify and mitigate any potential risks. We also maintain clear communication with family members." },
  ];

  return (
    <section className="hn-section hn-section-soft">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div className="hn-section-label hn-reveal" style={{ display: "inline-flex" }}><i className="fas fa-circle-question" /> FAQ</div>
          <h2 className="hn-reveal hn-d1">Your Questions, Answered</h2>
          <p className="hn-reveal hn-d2 hn-section-sub" style={{ margin: "0 auto" }}>
            Here are answers to some common questions. If you have others, please don't hesitate to contact us.
          </p>
        </div>
        <div style={{ maxWidth: 740, margin: "0 auto" }}>
          {faqs.map((f, i) => (
            <div key={i} className={`hn-faq hn-reveal hn-d${i + 1}`}>
              <button className="hn-faq-btn" onClick={() => setOpen(open === i ? null : i)}>
                <span className="hn-faq-q">{f.q}</span>
                <div className={`hn-faq-ico ${open === i ? "open" : ""}`}><i className="fas fa-plus" /></div>
              </button>
              {open === i && <div className="hn-faq-ans">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════
   SECTION 9 — CTA
═══════════════════════════════════════════ */
const CTASection = () => (
  <section className="hn-cta">
    <div style={{ position: "absolute", top: -70, right: -70, width: 300, height: 300, borderRadius: "50%", background: "rgba(5,189,236,0.12)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: -80, left: -60, width: 340, height: 340, borderRadius: "50%", background: "rgba(22,163,146,0.1)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", top: 40, left: "28%", width: 80, height: 80, borderRadius: 16, background: "rgba(5,189,236,0.1)", transform: "rotate(20deg)", pointerEvents: "none" }} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#05bdec,#16a392)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 28, color: "#fff", boxShadow: "0 12px 32px rgba(5,189,236,0.4)", animation: "hn-floatY 3s ease-in-out infinite" }}>
        <i className="fas fa-user-nurse" />
      </div>
      <h2 className="hn-reveal">Ready to Discuss a <span style={{ color: "#6de8ff" }}>Compassionate Care Plan?</span></h2>
      <p className="hn-reveal hn-d1">Our expert nursing team is here to provide the compassionate and specialized care your loved one deserves. Contact us today to discuss admission or book a consultation.</p>
      <div className="hn-reveal hn-d2" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <a href="contact.html" className="hn-cta-primary" style={{ padding: "16px 42px", fontSize: 16 }}>
          <i className="fas fa-calendar-check" /> Request Consultation
        </a>
        <a href="tel:+919090050151"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid rgba(5,189,236,0.5)", color: "#6de8ff", padding: "16px 42px", borderRadius: 10, fontWeight: 700, fontSize: 16, textDecoration: "none", transition: "background 0.2s, color 0.2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(5,189,236,0.2)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        >
          <i className="fas fa-phone" /> Call Us — 24/7
        </a>
      </div>
      {/* Trust strip */}
      <div className="hn-reveal hn-d3" style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 44, flexWrap: "wrap" }}>
        {[
          { icon: "fa-shield-halved", text: "Certified Nurses" },
          { icon: "fa-lock", text: "Patient Privacy" },
          { icon: "fa-rotate-left", text: "Flexible Plans" },
          { icon: "fa-headset", text: "24/7 Support" },
        ].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.72)", fontSize: 13, fontWeight: 500 }}>
            <i className={`fas ${t.icon}`} style={{ color: "#6de8ff", fontSize: 15 }} /> {t.text}
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════
   ROOT EXPORT
═══════════════════════════════════════════ */
export const HomeNursing = () => {
  useScrollReveal();

  useEffect(() => {
    document.title = "Home Nursing | L.T Way to Healthcare";
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: HN_CSS }} />
      <CustomCursor />
      <FloatingSupport />

      {/* WhatsApp */}
      <a id="whatsappbtn" href="https://api.whatsapp.com/send?phone=919090050151" target="_blank"
        style={{ cursor: "pointer", position: "fixed", bottom: "3%", left: 31, zIndex: 99999999, paddingTop: 8, background: "#4fcc5d", borderRadius: "50%", width: 55, height: 55, textAlign: "center", boxShadow: "0 6px 9px rgba(0,0,0,0.05)" }}>
        <img src="/assets/images/icon/whatsapp.png" alt="WhatsApp" style={{ width: 38, height: 38, objectFit: "contain" }} />
      </a>

      <div className="page-wrapper">
        <SiteHeader />

        <div className="hn-page">
          <HeroSection />
          <WhySection />
          <ServicesSection />
          <StatsBanner />
          <ProcessSection />
          <ElderlySection />
          <TestimonialsSection />
          <FAQSection />
          <CTASection />
        </div>

        <NewsletterSection
          id="consultation"
          title="Ready to Discuss a Compassionate Care Plan?"
          text="Our expert geriatric team is here to provide the compassionate and specialized care your loved one deserves. Contact us today to discuss admission or book a consultation."
        />
        <SiteFooter />
      </div>
    </>
  );
};