// src/components/home/Welcome.jsx
'use client';

import Image from 'next/image';
import './Welcome.css';

export default function Welcome() {
  const benefits = [
    'Free Annual Safety Analysis',
    'Complimentary Car Wash',
    'Priority AMG & Styling Consultations',
    '15% Discount on Paint Booth Work',
  ];

  return (
    <section className="welcome-section" id="welcome">
      {/* Ambient Lighting & Pattern */}
      <div className="welcome-pattern" aria-hidden="true"></div>
      <div className="welcome-glow-orb welcome-glow-orb--red" aria-hidden="true"></div>
      <div className="welcome-glow-orb welcome-glow-orb--blue" aria-hidden="true"></div>
      <div className="welcome-glow-orb welcome-glow-orb--pink" aria-hidden="true"></div>

      <div className="container welcome-container">
        <div className="row align-items-center g-5">

          {/* Left Text Column */}
          <div className="col-lg-7">
            {/* Badge */}
            <div className="welcome-badge" data-aos="fade-down" data-anim-delay="100">
              <span className="welcome-badge-dash"></span>
              <span className="welcome-badge-text">ABOUT OUR MERCEDES WORKSHOP</span>
            </div>

            {/* Heading */}
            <h2 className="welcome-heading" data-aos="fade-right" data-anim-delay="200">
              Welcome To{' '}
              <span className="welcome-heading-accent">
                Mercedes Garage Dubai
              </span>
            </h2>

            {/* Paragraph */}
            <p className="welcome-paragraph" data-aos="fade-up" data-anim-delay="300">
              Mercedes Garage Dubai provides specialist diagnostics, scheduled
              servicing, and mechanical repairs at our Al Quoz workshop. From
              routine maintenance to engine and transmission rebuilds, our
              certified German car technicians keep your vehicle performing
              safely across Dubai.
            </p>

            {/* Subheading */}
            <h3 className="welcome-subheading" data-aos="fade-up" data-anim-delay="400">
              Exclusive Membership Benefits
            </h3>

            {/* Benefits Grid (Staggered animation) */}
            <div className="welcome-benefits-grid">
              {benefits.map((benefit, index) => (
                <div
                  className="welcome-benefit-card"
                  key={index}
                  data-aos="zoom-in-up"
                  data-aos-delay={450 + index * 100}
                >
                  <span className="benefit-icon" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="benefit-text">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Column */}
          <div className="col-lg-5" data-aos="fade-left" data-anim-delay="300">
            <div className="welcome-image-wrapper">
              <div className="image-frame-glow" aria-hidden="true"></div>
              <div className="welcome-image-box">
                <Image
                  src="/images/mechanic-car.avif"
                  alt="Certified Mercedes-Benz mechanic servicing a car at our Al Quoz Dubai workshop"
                  width={600}
                  height={700}
                  sizes="(max-width: 991px) 92vw, 480px"
                  className="welcome-img"
                  loading="lazy"
                  quality={70}
                />
                <div
                  className="experience-badge"
                  data-aos="fade-up"
                  data-anim-delay="600"
                  data-aos-anchor-placement="top-bottom"
                >
                  <span className="exp-number">15+</span>
                  <span className="exp-text">Years of Mercedes Excellence</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

