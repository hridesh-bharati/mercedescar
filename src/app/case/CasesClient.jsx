'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, User, Briefcase } from 'lucide-react';

export default function CasesClient({ initialCases = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    ...Array.from(
      new Set(initialCases.map((item) => item.category).filter(Boolean))
    ),
  ];

  const filteredCases =
    selectedCategory === 'All'
      ? initialCases
      : initialCases.filter((item) => item.category === selectedCategory);

  if (initialCases.length === 0) {
    return (
      <div className="text-center py-5 text-muted card border-0 shadow-sm rounded-4 p-5 bg-white">
        <Briefcase
          size={40}
          className="text-secondary mx-auto mb-3 opacity-50"
          aria-hidden="true"
        />
        <h2 className="fs-5 fw-bold text-dark mb-2">
          No Mercedes Case Studies Found
        </h2>
        <p className="small mb-3">
          Explore our specialist services or contact our Al Quoz workshop for documented repair examples.
        </p>
        <div className="mt-2 d-flex justify-content-center gap-2 flex-wrap">
          <Link
            href="/services"
            className="btn btn-danger btn-sm rounded-pill px-4 fw-bold"
          >
            View Services
          </Link>
          <Link
            href="/contact-us"
            className="btn btn-outline-dark btn-sm rounded-pill px-4 fw-bold"
          >
            Book Inspection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {categories.length > 2 && (
        <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                selectedCategory === cat ? 'btn-danger' : 'btn-outline-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="row g-4 text-start">
        {filteredCases.map((item, index) => {
          const imgUrl =
            item.imageUrl || item.image || '/images/servicesman.avif';
          const snippet = item.description
            ? `${item.description.slice(0, 95)}...`
            : '';

          return (
            <div
              className="col-lg-4 col-md-6"
              key={item.id}
              data-anim="up"
              data-anim-delay={Math.min(index * 100, 500)}
            >
              <div className="card border-0 glass-card h-100 shadow-sm overflow-hidden d-flex flex-column rounded-4 bg-white">
                <div
                  className="position-relative overflow-hidden"
                  style={{ height: '230px' }}
                >
                  <Link
                    href={`/case/${item.id}`}
                    aria-label={`View case study: ${item.title}`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${item.title || 'Mercedes case study'} — Mercedes-Benz repair in Dubai`}
                      width={416}
                      height={230}
                      sizes="(max-width: 767px) 94vw, (max-width: 991px) 46vw, 416px"
                      className="w-100 h-100 object-fit-cover"
                      style={{ transition: 'transform 0.4s ease' }}
                      priority={index < 3}
                    />
                  </Link>
                  <span className="position-absolute top-0 end-0 m-3 badge bg-danger text-white px-3 py-2 rounded-pill shadow-sm">
                    AED {item.price || '0'}
                  </span>
                </div>

                <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between bg-white bg-opacity-75">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-1 rounded-pill small fw-semibold">
                        {item.category || 'Repair'}
                      </span>
                      <span className="text-muted small d-flex align-items-center gap-1">
                        <Calendar size={13} aria-hidden="true" />{' '}
                        {item.startDate || 'Recent'}
                      </span>
                    </div>

                    <h2 className="fs-6 fw-bold mb-2">
                      <Link
                        href={`/case/${item.id}`}
                        className="text-dark text-decoration-none hover-danger"
                      >
                        {item.title}
                      </Link>
                    </h2>

                    <p className="text-muted small mb-3">{snippet}</p>
                  </div>

                  <div className="border-top pt-3 border-light-subtle d-flex align-items-center justify-content-between mt-auto">
                    <span className="text-secondary small d-flex align-items-center gap-1">
                      <User size={13} aria-hidden="true" />{' '}
                      {item.client || 'Client'}
                    </span>
                    <Link
                      href={`/case/${item.id}`}
                      className="btn btn-sm btn-outline-danger rounded-pill px-3 fw-bold d-flex align-items-center gap-1 shadow-sm"
                      aria-label={`View case study: ${item.title}`}
                    >
                      View Case <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
