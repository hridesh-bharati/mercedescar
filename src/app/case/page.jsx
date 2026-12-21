import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { dbService } from '@/services/dbService';
import CasesClient from './CasesClient';

async function getCases() {
  try {
    const res = await dbService.getAll('cases');
    return res.success && res.data ? res.data : [];
  } catch (err) {
    console.error('Error fetching cases:', err);
    return [];
  }
}

export default async function CasesPage() {
  const cases = await getCases();

  return (
    <>
      <Header />

      <main className="bg-light py-5">
        {/* ============ HERO BANNER ============ */}
        <section className="bg-dark text-white py-5 mb-5 position-relative overflow-hidden rounded-4 mx-3 mx-md-4 shadow-sm">
          <div className="container position-relative z-2 py-4">
            <div className="row">
              <div className="col-lg-8 text-start" data-anim="down">
                <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-danger bg-opacity-25 border border-danger border-opacity-50 mb-3">
                  <span
                    style={{
                      width: '20px',
                      height: '2px',
                      background: '#D6241D',
                      display: 'inline-block',
                    }}
                  ></span>
                  <span className="small fw-bold tracking-wider text-danger">
                    MERCEDES PORTFOLIO &amp; CASE STUDIES
                  </span>
                </div>
                <h1 className="display-5 fw-bold mb-2">
                  Mercedes-Benz Case Studies
                  <span className="text-danger d-block fs-5 mt-2">
                    &amp; Projects in Al Quoz, Dubai
                  </span>
                </h1>
                <p className="text-secondary small mb-3">
                  Explore how our specialist technicians diagnose, repair and
                  restore Mercedes-Benz vehicles with precision at our Al Quoz
                  workshop in Dubai.
                </p>
                <nav aria-label="Breadcrumb">
                  <ol className="breadcrumb mb-0 bg-white bg-opacity-10 px-3 py-1 rounded-pill d-inline-flex align-items-center border border-light border-opacity-10 small">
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
                      Case Studies
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CASES GRID ============ */}
        <div className="container pb-5">
          <CasesClient initialCases={cases} />
        </div>

        {/* ============ DUBAI CASE STUDIES OVERVIEW & AEO ============ */}
        <section className="py-5 bg-white border-top">
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-7 text-start">
                <h2 className="fw-bold text-dark fs-4 mb-3">
                  Documented Mercedes-Benz Repairs &amp; Facelift Builds in Dubai
                </h2>
                <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                  Every repair and conversion case study completed at Mercedes Garage Dubai (German Auto Expert) in Al Quoz Industrial Area 2 follows a strict 4-step inspection workflow: full XENTRY DAS fault scanning with online SCN coding, an upfront itemized estimate in AED, factory-torque OEM installation, and a quality-control road test across Dubai roads.
                </p>
                <p className="text-secondary small mb-4" style={{ lineHeight: '1.75' }}>
                  From M157/M177 V8 Biturbo cooling overhauls and 9G-Tronic mechatronic repairs to AIRMATIC suspension rebuilds and W205-to-W206 or G63 AMG widebody conversions, all documented work carries a 12-month parts and labor warranty for owners in Dubai, Sharjah, and Abu Dhabi. Each portfolio entry details the customer symptom—such as warm cabin AC airflow in peak summer, check-engine misfire warnings, jerky downshifts, or sagging overnight suspension—alongside the exact diagnostic root cause, genuine Bosch, Lemförder, Bilstein, or Mercedes-Benz factory components installed, and transparent AED pricing approved prior to repairs. Flatbed vehicle pickup and recovery are also coordinated from Downtown Dubai, Dubai Marina, Palm Jumeirah, DIFC, and Dubai Hills Estate directly into our Al Quoz bays.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link href="/services" className="btn btn-danger btn-sm rounded-pill px-3 fw-bold">
                    Repair Services
                  </Link>
                  <Link href="/work-process" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    4-Step Work Process
                  </Link>
                  <Link href="/body-kits/mercedes-facelift" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    Facelift Conversions
                  </Link>
                  <Link href="/gallery" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    Workshop Gallery
                  </Link>
                  <Link href="/contact-us" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold">
                    Request an Estimate
                  </Link>
                </div>
              </div>

              <div className="col-lg-5 text-start">
                <div className="p-4 rounded-4 bg-light border">
                  <h2 className="fw-bold text-dark fs-5 mb-3">
                    Workshop Case FAQ
                  </h2>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    What repair types are handled most often in Al Quoz?
                  </h3>
                  <p className="text-secondary small mb-3">
                    High-ambient AC compressor rebuilds, coolant pipe replacements, AIRMATIC strut swaps, 7G/9G-Tronic transmission servicing, and AMG body kit paint-booth installations.
                  </p>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    Do repairs include pre- and post-scan XENTRY reports?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Yes. Owners receive digital diagnostic summaries before repair approval and clear confirmation of resolved fault codes at delivery.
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
