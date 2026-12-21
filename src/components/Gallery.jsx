// src/components/Gallery.jsx
import Link from 'next/link';
import { dbService } from '@/services/dbService';
import GalleryClient from './GalleryClient';

async function getGalleryAlbums() {
  try {
    const res = await dbService.getAll('gallery');
    return res.success && res.data ? res.data : [];
  } catch (err) {
    console.error('Error fetching gallery:', err);
    return [];
  }
}

export default async function Gallery({ albums: propAlbums = null }) {
  const isEmbedded = Array.isArray(propAlbums);
  const albums = isEmbedded ? propAlbums : await getGalleryAlbums();

  if (isEmbedded) {
    return (
      <section className="py-4">
        <div className="mb-4 text-start">
          <span className="text-danger fw-bold small text-uppercase tracking-wider">
            PROJECT PHOTOS
          </span>
          <h2 className="fw-bold fs-4 text-dark mt-1 mb-1">
            Workshop Project Gallery
          </h2>
        </div>
        <GalleryClient albums={albums} />
      </section>
    );
  }

  return (
    <main className="bg-light py-5">
      <div className="container py-4">
        <div className="text-center mb-5" data-anim="down">
          <span className="text-danger fw-bold small text-uppercase tracking-wider">
            MERCEDES WORKSHOP SHOWCASE
          </span>

          <h1 id="gallery-heading" className="fw-bold display-5 text-dark mt-1">
            Mercedes-Benz Workshop Gallery
          </h1>
          <p className="text-danger fs-4 mt-2 fw-normal mb-0">
            in Al Quoz, Dubai
          </p>

          <p className="text-secondary small mt-3 mx-auto" style={{ maxWidth: '680px' }}>
            Explore our Mercedes-Benz workshop, AMG projects, engine repairs,
            body kits and facelift conversions in Dubai.
          </p>
        </div>

        {albums.length === 0 ? (
          <div className="text-center py-5 text-muted card border-0 shadow-sm rounded-4 p-5 bg-white mb-5">
            <h2 className="fs-5 fw-bold text-dark mb-2">
              Workshop Bays, Diagnostic Lifts &amp; Paint Booth Showcase
            </h2>
            <p className="small mb-3 mx-auto" style={{ maxWidth: '640px' }}>
              Photos from our Al Quoz Industrial Area 2 bays highlight routine A/B servicing, XENTRY SCN coding sessions, V8 Biturbo cooling overhauls, G63 AMG widebody fitments, and oven-baked paint finishing.
            </p>
            <div className="d-flex justify-content-center gap-2 flex-wrap">
              <Link href="/case" className="btn btn-danger btn-sm rounded-pill px-4 fw-bold">
                View Case Studies
              </Link>
              <Link href="/contact-us" className="btn btn-outline-dark btn-sm rounded-pill px-4 fw-bold">
                Visit Al Quoz Workshop
              </Link>
            </div>
          </div>
        ) : (
          <GalleryClient albums={albums} />
        )}

        {/* Al Quoz Facility Overview & Internal Links */}
        <section className="mt-5 p-4 p-md-5 rounded-4 bg-white shadow-sm border text-start">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <h2 className="fw-bold text-dark fs-4 mb-3">
                Inside Our Al Quoz Mercedes-Benz Workshop &amp; In-House Paint Booth
              </h2>
              <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                Located at Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai, UAE, Mercedes Garage Dubai (German Auto Expert) operates dedicated mechanical lifts, official XENTRY DAS diagnostic stations with online SCN coding, an in-house climate-controlled spray booth, and factory alignment bays built exclusively for Mercedes-Benz, AMG, Maybach, and EQ models.
              </p>
              <p className="text-secondary small mb-3" style={{ lineHeight: '1.75' }}>
                From C-Class, E-Class, and S-Class sedans to G63 AMG SUVs and V12 Maybach vehicles across Downtown Dubai, Dubai Marina, Palm Jumeirah, DIFC, and Dubai Hills Estate, every project uses genuine OEM parts backed by a 12-month warranty. Our inspection workflow includes full pre-repair photography, paint-thickness measurement, and multi-stage road verification across Al Quoz, Sheikh Zayed Road, and Al Khail Road so you can inspect every mechanical and bodywork detail with complete confidence before delivery. Whether restoring flood-affected electronics, upgrading multibeam LED headlamps, or refreshing worn air suspension compressors and engine cooling lines for 50°C UAE summers, our certified team delivers clean dealership-grade standards.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link href="/services" className="btn btn-danger btn-sm rounded-pill px-3 fw-bold">
                  All Repair Services
                </Link>
                <Link href="/body-kits/amg-body-kits" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                  AMG Body Kits
                </Link>
                <Link href="/body-kits/mercedes-facelift" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                  Facelift Conversions
                </Link>
                <Link href="/case" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">
                  Repair Case Studies
                </Link>
                <Link href="/contact-us" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-bold">
                  Book Workshop Tour
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="p-4 rounded-4 bg-light border h-100">
                <h2 className="fw-bold text-dark fs-5 mb-3">
                  Facility &amp; Paint Booth FAQ
                </h2>
                <h3 className="fw-bold text-dark fs-6 mb-1">
                  Do you color-match facelift bumpers and body kits in-house?
                </h3>
                <p className="text-secondary small mb-3">
                  Yes. Our Al Quoz paint booth uses spectrophotometer paint matching and OEM clear coats for factory finish durability under UAE sun.
                </p>
                <h3 className="fw-bold text-dark fs-6 mb-1">
                  Can owners visit during repair or diagnostic inspections?
                </h3>
                <p className="text-secondary small mb-0">
                  Yes. Clients are welcome Monday to Saturday (9:00 AM – 8:00 PM) at Warehouse #S2 or receive photo and video updates on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}