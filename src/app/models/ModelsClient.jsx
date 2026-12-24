'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Car, ArrowRight } from 'lucide-react';

export default function ModelsClient({ initialModels = [] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [imageErrors, setImageErrors] = useState({});
  const observerTarget = useRef(null);

  const filteredModels = initialModels.filter(
    (item) =>
      item.modelName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.maker?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayedModels = filteredModels.slice(0, visibleCount);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          visibleCount < filteredModels.length
        ) {
          setVisibleCount((prev) => prev + 12);
        }
      },
      { threshold: 0.5 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [visibleCount, filteredModels.length]);

  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      <div className="row justify-content-center mb-5">
        <div className="col-12 col-md-6">
          <div className="input-group glass-card overflow-hidden p-1 shadow-sm">
            <span
              className="input-group-text bg-transparent border-0 ps-3"
              aria-hidden="true"
            >
              <Search size={18} className="text-muted" />
            </span>
            <input
              type="search"
              className="form-control border-0 py-2 small shadow-none bg-transparent text-dark"
              placeholder="Search Mercedes model (e.g. G63, S500, GLC)..."
              aria-label="Search Mercedes-Benz models"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
            />
          </div>
        </div>
      </div>

      {filteredModels.length === 0 ? (
        <div
          className="text-center py-5 glass-card border-0 p-5 mx-auto col-12 col-md-8 shadow-sm mb-5"
          data-anim="up"
        >
          <Car
            size={40}
            className="text-secondary opacity-50 mb-3 mx-auto"
            aria-hidden="true"
          />
          <h2 className="fs-6 fw-bold text-dark">
            No Mercedes Models Found
          </h2>
          <p className="small text-muted mb-3">
            Try searching another model or explore our dedicated Mercedes-Benz car class service divisions in Dubai.
          </p>
          <Link
            href="/car-class/all"
            className="btn btn-danger btn-sm rounded-pill px-4 fw-bold"
          >
            Browse All Classes
          </Link>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {displayedModels.map((item, index) => {
              const hasImage = item.imageUrl && !imageErrors[item.id];

              return (
                <div
                  className="col-12 col-md-6 col-lg-4"
                  key={item.id}
                  data-anim="up"
                  data-anim-delay={(index % 3) * 100}
                >
                  <div className="glass-card h-100 d-flex flex-column overflow-hidden p-3">
                    <div
                      className="position-relative"
                      style={{ height: '220px' }}
                    >
                      {hasImage ? (
                        <div className="w-100 h-100 rounded-4 overflow-hidden bg-white border border-white position-relative">
                          <Image
                            src={item.imageUrl}
                            alt={`Mercedes ${item.modelName} — service at our Al Quoz Dubai workshop`}
                            width={416}
                            height={220}
                            sizes="(max-width: 767px) 94vw, (max-width: 991px) 46vw, 416px"
                            className="w-100 h-100 object-fit-cover"
                            onError={() => handleImageError(item.id)}
                            priority={index < 3}
                          />
                        </div>
                      ) : (
                        <div className="w-100 h-100 rounded-4 bg-white border border-white d-flex align-items-center justify-content-center text-muted">
                          <Car
                            size={48}
                            className="opacity-25 text-danger"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                      <span className="position-absolute top-0 end-0 m-3 badge bg-dark text-white px-3 py-2 rounded-pill small shadow-sm">
                        {item.maker || 'Mercedes'}
                      </span>
                    </div>

                    <div className="card-body p-2 pt-3 d-flex flex-column">
                      <h2 className="fs-6 fw-bold text-dark mb-2">
                        Mercedes {item.modelName} Service
                      </h2>
                      <p className="text-muted small mb-3 flex-grow-1">
                        {item.desc ||
                          `Specialist maintenance, XENTRY diagnostics and repair for Mercedes ${item.modelName} at Mercedes Garage Dubai in Al Quoz.`}
                      </p>

                      <div className="pt-3 border-top border-white d-flex align-items-center justify-content-between mt-auto">
                        <Link
                          href="/contact-us"
                          className="text-danger text-decoration-none small fw-bold d-inline-flex align-items-center gap-1"
                        >
                          Book Service <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        <Link
                          href="/services"
                          className="text-dark text-decoration-none small fw-semibold"
                        >
                          View Services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {visibleCount < filteredModels.length && (
            <div ref={observerTarget} className="text-center mt-5 py-3">
              <div
                className="spinner-border spinner-border-sm text-danger"
                role="status"
              >
                <span className="visually-hidden">Loading more models...</span>
              </div>
              <p className="text-muted small mt-2">
                Loading more Mercedes models...
              </p>
            </div>
          )}
        </>
      )}
    </>
  );
}
