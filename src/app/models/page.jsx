import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { dbService } from '@/services/dbService';
import ModelsClient from './ModelsClient';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercedesgaragedubai.com';

async function getModels() {
  try {
    const res = await dbService.getAll('car_models');
    return res.success && res.data ? res.data : [];
  } catch (err) {
    console.error('Error fetching models:', err);
    return [];
  }
}

export default async function CarModelsCatalog() {
  const models = await getModels();

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mercedes-Benz Models Serviced in Dubai',
    description:
      'Complete list of Mercedes-Benz models serviced by Mercedes Garage Dubai in Al Quoz.',
    itemListElement: models.slice(0, 50).map((model, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `Mercedes ${model.modelName}`,
      url: `${SITE_URL}/contact-us`,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Mercedes Models',
        item: `${SITE_URL}/models`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([itemListJsonLd, breadcrumbJsonLd]),
        }}
      />
      <Header />

      <main className="contact-main position-relative py-5 min-vh-100">
        <div className="contact-glow contact-glow-blue"></div>
        <div className="contact-glow contact-glow-pink"></div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="text-center mb-4" data-anim="down">
            <h1 className="fw-bold text-dark display-6 mb-2">
              Mercedes-Benz Models Service in Dubai
            </h1>
            <p className="text-muted small mx-auto" style={{ maxWidth: '680px' }}>
              Explore our Mercedes-Benz model catalog — specialist repair,
              servicing and maintenance for every sedan, coupe, SUV, Maybach, EQ, and AMG model at our Al Quoz workshop in Dubai.
            </p>
          </div>

          <ModelsClient initialModels={models} />

          {/* UAE Mercedes Class Directory & AEO */}
          <section className="mt-5 p-4 p-md-5 rounded-4 bg-white shadow-sm border text-start">
            <div className="row g-4">
              <div className="col-lg-7">
                <h2 className="fw-bold text-dark fs-4 mb-3">
                  Exclusive Mercedes-Benz, AMG, Maybach &amp; EQ Care in Al Quoz, Dubai
                </h2>
                <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                  Mercedes Garage Dubai (German Auto Expert) focuses 100% exclusively on Mercedes-Benz engineering at Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai. From compact A-Class and C-Class daily commuters to S-Class executive sedans, G63 AMG SUVs, V12 Maybach models, and Mercedes-EQ electric vehicles, our certified technicians pair factory XENTRY DAS diagnostics and online SCN coding with genuine OEM parts and a 12-month warranty.
                </p>
                <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                  Select a class division below or book a model-specific inspection with flatbed pickup across Downtown Dubai, Dubai Marina, Palm Jumeirah, DIFC, Business Bay, Dubai Hills Estate, Sharjah, and Abu Dhabi. Whether your vehicle requires a 2–3 hour Service A synthetic oil change (MB 229.5 / 229.51 / 229.52 specification), major Service B spark plug and brake fluid renewal, high-ambient UAE summer air-conditioning optimization, or a full Pre-Purchase Inspection (PPI) before buying a used car in Dubai, every job begins with a documented XENTRY health check and clear itemized AED estimate approved by you before any wrench turns.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link href="/car-class/g-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    G-Class &amp; G63
                  </Link>
                  <Link href="/car-class/s-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    S-Class
                  </Link>
                  <Link href="/car-class/c-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    C-Class
                  </Link>
                  <Link href="/car-class/e-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    E-Class
                  </Link>
                  <Link href="/car-class/amg" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                    Mercedes-AMG
                  </Link>
                  <Link href="/services" className="btn btn-danger btn-sm rounded-pill px-3 fw-bold">
                    All Services
                  </Link>
                  <Link href="/contact-us" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold">
                    Book Service
                  </Link>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="p-4 rounded-4 bg-light border h-100">
                  <h2 className="fw-bold text-dark fs-5 mb-3">
                    Model Support Questions
                  </h2>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    Can you inspect GCC and imported European/US Mercedes models?
                  </h3>
                  <p className="text-secondary small mb-3">
                    Yes. Using official XENTRY diagnostics, we diagnose chassis codes, configure region-specific cooling and lighting modules, and perform pre-purchase inspections across Dubai.
                  </p>
                  <h3 className="fw-bold text-dark fs-6 mb-1">
                    Do you supply OEM parts for older W204, W212, W221, and W463 chassis?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Yes. We source genuine Mercedes-Benz and German OEM parts for both classic and latest-generation chassis with itemized AED estimates before work begins.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
