import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { dbService } from '@/services/dbService';
import BlogsClient from './BlogsClient';
import './blogs.css';

async function getBlogs() {
  try {
    const res = await dbService.getAll('blogs');
    return res.success && res.data ? res.data : [];
  } catch (err) {
    console.error('Error fetching blogs:', err);
    return [];
  }
}

export default async function BlogsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const searchQuery =
    typeof resolvedSearchParams?.search === 'string'
      ? resolvedSearchParams.search
      : '';
  const blogs = await getBlogs();

  return (
    <>
      <Header />

      <main className="blogs-main">
        {/* ============ HERO BANNER ============ */}
        <section className="blogs-hero text-white position-relative">
          <div className="blogs-hero-bg"></div>
          <div className="blogs-hero-overlay"></div>
          <div className="container position-relative z-2 py-4">
            <div className="row">
              <div className="col-lg-8 text-start" data-anim="down">
                <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-dark bg-opacity-50 border border-light border-opacity-25 mb-2">
                  <span
                    style={{
                      width: '20px',
                      height: '2px',
                      background: '#D6241D',
                      display: 'inline-block',
                    }}
                  ></span>
                  <span className="small fw-bold tracking-wider text-danger">
                    MERCEDES BLOGS {searchQuery && `— Search: "${searchQuery}"`}
                  </span>
                </div>
                <h1 className="display-5 fw-bold mb-2">
                  Mercedes-Benz Blogs &amp; Guides
                  <span className="text-danger d-block fs-5 mt-2">
                    in Al Quoz, Dubai
                  </span>
                </h1>
                <p className="text-light opacity-75 small mb-3">
                  Practical maintenance articles, UAE summer cooling tips, XENTRY diagnostic insights, and AMG performance advice from Mercedes Garage Dubai.
                </p>
                <nav aria-label="Breadcrumb">
                  <ol className="breadcrumb mb-0 bg-dark bg-opacity-50 px-3 py-1 rounded-pill d-inline-flex align-items-center border border-light border-opacity-10 small">
                    <li className="breadcrumb-item">
                      <Link
                        href="/"
                        className="text-danger text-decoration-none fw-semibold"
                      >
                        Home
                      </Link>
                    </li>
                    <li
                      className="breadcrumb-item active text-light fw-semibold"
                      aria-current="page"
                    >
                      Blogs
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </section>

        {/* ============ BLOG CARDS GRID SECTION ============ */}
        <section className="py-5 position-relative overflow-hidden">
          <div className="blogs-glow blogs-glow-blue"></div>
          <div className="blogs-glow blogs-glow-pink"></div>

          <div className="container position-relative z-2">
            <div className="text-center mb-4">
              <h2 className="fw-bold text-dark fs-3 mb-2">
                Latest Mercedes Maintenance &amp; Repair Articles
              </h2>
              <p className="text-secondary small mb-0 mx-auto" style={{ maxWidth: '680px' }}>
                Written by our German car technicians in Al Quoz Industrial Area 2 to help Dubai owners protect their Mercedes-Benz, AMG, and Maybach vehicles.
              </p>
            </div>

            <BlogsClient initialBlogs={blogs} initialSearch={searchQuery} />
          </div>
        </section>

        {/* ============ UAE MAINTENANCE & AEO KNOWLEDGE SECTION ============ */}
        <section className="py-5 bg-white border-top">
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-7 text-start">
                <h2 className="fw-bold text-dark fs-4 mb-3">
                  Driving &amp; Maintaining a Mercedes-Benz in Dubai &amp; the UAE
                </h2>
                <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                  Extreme UAE ambient heat, stop-and-go Sheikh Zayed Road traffic, and fine desert dust place extra stress on engine cooling systems, AC compressors, rubber suspension bushings, and 7G-Tronic or 9G-Tronic transmissions. At Mercedes Garage Dubai (also operating as German Auto Expert in Al Quoz Industrial Area 2), every vehicle inspection uses factory XENTRY DAS diagnostics with online SCN coding and genuine Mercedes-Benz OEM parts backed by a 12-month warranty.
                </p>
                <p className="text-secondary small mb-4" style={{ lineHeight: '1.75' }}>
                  Whether you drive a G63 AMG in Downtown Dubai, an S-Class in Palm Jumeirah, or a daily C-Class or GLC between Dubai Marina and DIFC, our technical guides explain warning signs early before small faults become costly mechanical repairs. Need hands-on inspection? Visit Warehouse #S2, Al Quoz 20C Street, or arrange flatbed recovery anywhere in Dubai, Sharjah, or Abu Dhabi.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link href="/services" className="btn btn-danger btn-sm rounded-pill px-3 fw-bold">
                    Mercedes Services
                  </Link>
                  <Link href="/car-class/all" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    All Car Classes
                  </Link>
                  <Link href="/body-kits/amg-body-kits" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    AMG Body Kits
                  </Link>
                  <Link href="/models" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    Models Directory
                  </Link>
                  <Link href="/faqs" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    Workshop FAQs
                  </Link>
                  <Link href="/contact-us" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold">
                    Book Appointment
                  </Link>
                </div>
              </div>

              <div className="col-lg-5 text-start">
                <div className="p-4 rounded-4 bg-light border">
                  <h2 className="fw-bold text-dark fs-5 mb-3">
                    Quick Owner Answers in Dubai
                  </h2>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    How often should a Mercedes oil change happen in the UAE?
                  </h3>
                  <p className="text-secondary small mb-3">
                    In Dubai heat, we recommend synthetic MB 229.5 / 229.51 A-Service every 10,000 km or 6–8 months to protect turbochargers and timing components.
                  </p>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    Why book XENTRY diagnostics instead of a generic OBD2 scan?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Generic scanners miss manufacturer fault codes across AIRMATIC suspension, SAM control units, Distronic radar, and 9G-Tronic mechatronics that XENTRY DAS reads directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
