'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Search } from 'lucide-react';

export default function BlogsClient({ initialBlogs = [], initialSearch = '' }) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredBlogs = initialBlogs.filter((blog) => {
    if (!normalizedQuery) return true;
    const titleMatch = blog.title?.toLowerCase().includes(normalizedQuery);
    const categoryMatch = blog.category?.toLowerCase().includes(normalizedQuery);
    const contentMatch = blog.content?.toLowerCase().includes(normalizedQuery);
    return titleMatch || categoryMatch || contentMatch;
  });

  return (
    <>
      <div className="row justify-content-center mb-4">
        <div className="col-12 col-md-7 col-lg-6">
          <div className="input-group glass-card bg-white rounded-pill overflow-hidden p-1 shadow-sm border">
            <span
              className="input-group-text bg-transparent border-0 ps-3"
              aria-hidden="true"
            >
              <Search size={18} className="text-muted" />
            </span>
            <input
              type="search"
              className="form-control border-0 py-2 small shadow-none bg-transparent text-dark"
              placeholder="Search Mercedes maintenance guides (e.g. AC, XENTRY, AMG)..."
              aria-label="Search Mercedes-Benz blog articles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="text-center py-5 text-muted card border-0 shadow-sm rounded-4 p-5 bg-white bg-opacity-75">
          <h3 className="fs-5 fw-bold text-dark mb-2">
            No Matching Mercedes Blog Posts Found
          </h3>
          <p className="small mb-0">
            Try searching with a different keyword or browse our repair services in Al Quoz, Dubai.
          </p>
          <div className="mt-3 d-flex justify-content-center gap-2 flex-wrap">
            {normalizedQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="btn btn-outline-dark btn-sm rounded-pill px-4"
              >
                Clear Search
              </button>
            )}
            <Link
              href="/services"
              className="btn btn-danger btn-sm rounded-pill px-4"
            >
              Explore Mercedes Services
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {filteredBlogs.map((blog, index) => {
            const { id, title, category, date, imageUrl, image, content } = blog;
            const blogImage = imageUrl || image || '/images/servicesman.avif';
            const blogSnippet = content ? `${content.slice(0, 100)}...` : '';

            return (
              <div
                className="col-lg-4 col-md-6"
                key={id || index}
                data-anim="up"
                data-anim-delay={Math.min(index * 100, 500)}
              >
                <div className="card border-0 glass-card h-100 shadow-sm overflow-hidden d-flex flex-column text-start">
                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: '220px' }}
                  >
                    <Link href={`/blogs/${id}`} aria-label={`Read ${title}`}>
                      <Image
                        src={blogImage}
                        alt={`${title} — Mercedes-Benz blog in Dubai`}
                        width={416}
                        height={220}
                        sizes="(max-width: 767px) 94vw, (max-width: 991px) 46vw, 416px"
                        className="w-100 h-100 object-fit-cover transition-transform hover-scale"
                        style={{ transition: 'transform 0.4s ease' }}
                        priority={index < 3}
                      />
                    </Link>
                  </div>

                  <div className="p-4 d-flex flex-column justify-content-between flex-grow-1 bg-white bg-opacity-60">
                    <div>
                      <h3 className="fs-6 fw-bold mb-2">
                        <Link
                          href={`/blogs/${id}`}
                          className="text-dark text-decoration-none hover-danger"
                        >
                          {title}
                        </Link>
                      </h3>
                      <p className="text-muted small mb-3">{blogSnippet}</p>
                    </div>

                    <div className="border-top pt-3 border-light-subtle d-flex align-items-center justify-content-between mt-auto">
                      <span className="text-muted small">
                        {date || 'Mar 2025'}
                      </span>
                      <div className="d-flex align-items-center gap-2">
                        {category && (
                          <span className="text-danger small fw-semibold">
                            {category}
                          </span>
                        )}
                        <Link
                          href={`/blogs/${id}`}
                          className="bg-danger text-white rounded-circle p-1 d-inline-flex align-items-center justify-content-center shadow-sm"
                          aria-label={`Read more about ${title}`}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
