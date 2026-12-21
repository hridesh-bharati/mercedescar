// src/app/html-sitemap/page.jsx
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata = {
  title: { absolute: 'HTML Sitemap | Mercedes Garage Dubai' },
  description: 'Browse all pages on Mercedes Garage Dubai. Find Mercedes repair, maintenance, body kits, and car classes in Al Quoz, Dubai.',
  alternates: {
    canonical: 'https://www.mercedesgaragedubai.com/html-sitemap',
  },
  robots: { index: true, follow: true },
};

const sitemapLinks = [
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
  { name: 'About Us', url: '/about-us' },
  { name: 'Models', url: '/models' },
  { name: 'Case Studies', url: '/case' },
  { name: 'Work Process', url: '/work-process' },
  { name: 'Gallery', url: '/gallery' },
  { name: 'Blogs', url: '/blogs' },
  { name: 'Contact Us', url: '/contact-us' },
  { name: 'FAQs', url: '/faqs' },
  { name: 'Testimonials', url: '/testimonials' },
  { name: 'Car Classes Directory', url: '/car-class/all' },
  { name: 'AMG Body Kits', url: '/body-kits/amg-body-kits' },
  { name: 'Mercedes Facelift', url: '/body-kits/mercedes-facelift' },
  { name: 'Custom Upgrades', url: '/body-kits/custom-upgrades' },
  { name: 'Privacy Policy', url: '/privacy-policy' },
  { name: 'Terms of Service', url: '/terms-of-service' },
  { name: 'Cookie Policy', url: '/cookie-policy' },
  { name: 'LLMs.txt (AI Guide)', url: '/llms.txt' },
];

export default function HtmlSitemap() {
  return (
    <>
      <Header />
      <main className="container py-5 min-vh-100">
        <h1 className="mb-3 fw-bold text-dark">Mercedes Garage Dubai Website Sitemap</h1>
        <p className="text-secondary mb-4" style={{ maxWidth: '820px', lineHeight: '1.7' }}>
          Browse every service, car class directory, body kit upgrade, technical blog, and support resource available at Mercedes Garage Dubai (German Auto Expert) in Al Quoz Industrial Area 2, Dubai, UAE. Use this directory to quickly navigate routine Service A and Service B maintenance, factory XENTRY DAS diagnostics with online SCN coding, AIRMATIC suspension repair, 7G-Tronic and 9G-Tronic gearbox servicing, generational facelift conversions, and direct booking across Dubai, Sharjah, and Abu Dhabi.
        </p>

        <div className="row g-4 mb-5">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <h2 className="h5 card-title fw-bold mb-3">Main Workshop Pages</h2>
                <ul className="list-unstyled mb-0">
                  {sitemapLinks.slice(0, 8).map((link) => (
                    <li key={link.name} className="mb-2">
                      <Link href={link.url} className="text-decoration-none text-dark hover-primary">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <h2 className="h5 card-title fw-bold mb-3">Services &amp; Car Classes</h2>
                <ul className="list-unstyled mb-0">
                  {sitemapLinks.slice(8, 15).map((link) => (
                    <li key={link.name} className="mb-2">
                      <Link href={link.url} className="text-decoration-none text-dark hover-primary">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm border-0 rounded-4">
              <div className="card-body p-4">
                <h2 className="h5 card-title fw-bold mb-3">Policies &amp; AI Guide</h2>
                <ul className="list-unstyled mb-0">
                  {sitemapLinks.slice(15).map((link) => (
                    <li key={link.name} className="mb-2">
                      {link.url.endsWith('.txt') ? (
                        <a href={link.url} className="text-decoration-none text-dark hover-primary">
                          {link.name}
                        </a>
                      ) : (
                        <Link href={link.url} className="text-decoration-none text-dark hover-primary">
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section className="p-4 rounded-4 bg-light border">
          <h2 className="h5 fw-bold text-dark mb-2">
            Verified Dubai Workshop Location &amp; Contact Information
          </h2>
          <p className="text-secondary small mb-2" style={{ lineHeight: '1.7' }}>
            Located at Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai, United Arab Emirates, our facility serves owners from Downtown Dubai, Business Bay, DIFC, Dubai Marina, Palm Jumeirah, Jumeirah, Dubai Hills Estate, and Arabian Ranches Monday through Saturday from 9:00 AM to 8:00 PM. Easily reachable via Sheikh Zayed Road (E11) and Al Khail Road (E44), our single-brand workshop focuses exclusively on Mercedes-Benz, Mercedes-AMG, Maybach, and Mercedes-EQ passenger vehicles, backed by certified German car master technicians, factory diagnostic computers, an oven-baked paint booth, and genuine OEM parts.
          </p>
          <p className="text-secondary small mb-2" style={{ lineHeight: '1.7' }}>
            Owners can compare routine maintenance scopes, review individual sedan and SUV class support pages, explore exterior body kit and facelift retrofit guides, read technical articles, or verify workshop processes and frequently asked questions before visiting. Itemized AED estimates ranging typically between AED 500 and AED 15,000 are provided prior to every mechanical, electrical, cooling, or suspension repair, with Visa, MasterCard, Amex, Apple Pay, cash, and bank transfer accepted upon vehicle collection in Dubai.
          </p>
          <p className="text-secondary small mb-0">
            For immediate assistance or flatbed recovery booking, call{' '}
            <a href="tel:+971567888808" className="text-danger fw-bold text-decoration-none">
              +971 56 788 8808
            </a>{' '}
            or email info@mercedesgaragedubai.com. All mechanical and electrical repairs carry a 12-month parts and labor warranty.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}