import React from "react";
import Link from "next/link";
import "./OfferBanner.css";

export default function OfferBanner({ onBookClick, href = "/contact-us" }) {
  return (
    <section className="offer-banner" aria-label="Exclusive Online Offer">
      <div className="offer-banner__inner container-fluid">
        <div className="row align-items-center g-3">
          {/* Left Column: Offer Text */}
          <div
            className="col-lg-6 text-center text-lg-start"
            data-anim="right"
            data-anim-delay="100"
          >
            <div className="offer-badge">
              <span className="offer-badge__content">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#ffffff"
                  aria-hidden="true"
                >
                  <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
                </svg>
                Exclusive Online Offer
              </span>
            </div>

            <h2 className="offer-headline">
              Get <span className="accent-red">10%</span> Off
            </h2>

            <div className="offer-sub">Your Mercedes-Benz Service</div>

            <p className="offer-copy">
              Book directly through our website and enjoy{" "}
              <span className="accent-red">10% off</span> eligible labour
              charges.
            </p>
          </div>

          {/* Vertical Divider */}
          <div className="col-lg-auto d-none d-lg-flex align-items-center">
            <div className="offer-divider" />
          </div>

          {/* Center-Right Column: Timer Stacked Above Pill Button */}
          <div
            className="col-lg d-flex flex-column align-items-center justify-content-center gap-2"
            data-anim="up"
            data-anim-delay="200"
          >
            <div className="d-flex align-items-center gap-3">
              <svg
                width="54"
                height="54"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <rect x="26" y="4" width="12" height="5" rx="1.5" fill="#e5e7eb" />
                <rect x="30" y="9" width="4" height="5" fill="#e5e7eb" />
                <path
                  d="M49 17l4-4"
                  stroke="#e5e7eb"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="32" cy="36" r="22" stroke="#e5e7eb" strokeWidth="3.2" />
                <path
                  d="M21 37l8.5 8.5L46 21"
                  stroke="#ff1e2d"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="offer-days text-start">
                30 Days
                <br />
                <span className="accent-red">Only</span>
              </div>
            </div>

            <Link
              href={href}
              className="btn offer-cta d-inline-flex align-items-center justify-content-center text-decoration-none"
              onClick={onBookClick}
            >
              Book Your Service Now &rarr;
            </Link>
          </div>

          {/* Far Right Column: Wheel Emblem */}
          <div
            className="col-lg-auto d-flex justify-content-center justify-content-lg-end"
            data-anim="left"
            data-anim-delay="300"
          >
            <img
              src="/images/wheel.svg"
              alt="Wheel emblem"
              width={90}
              height={90}
              className="offer-emblem"
            />
          </div>
        </div>
      </div>

      <p className="offer-disclaimer mb-0" data-anim="up" data-anim-delay="350">
        *Discount applies to labour charges only. Genuine OEM parts and other
        charges are excluded. Terms &amp; Conditions apply.
      </p>
    </section>
  );
}