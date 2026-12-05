import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'About Dr. Nussbaum', to: SITE_CONFIG.routes.physician },
  { label: 'Services', to: SITE_CONFIG.routes.services },
  { label: 'Membership', to: SITE_CONFIG.routes.membership },
  { label: 'FAQs', to: SITE_CONFIG.routes.faqs },
  { label: 'Contact', to: SITE_CONFIG.routes.contact },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-petrol-dark text-ivory">
      <div className="ilc-container py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link to={SITE_CONFIG.routes.home} aria-label="Insight Life Care Home" className="self-start">
              <Logo variant="light" showDescriptor />
            </Link>
            <p className="font-editorial text-[24px] italic leading-snug text-ivory">
              {SITE_CONFIG.brand.tagline}
            </p>
            <p className="text-[13.5px] uppercase tracking-[0.18em] text-ivory/70">
              {SITE_CONFIG.brand.descriptor} · {SITE_CONFIG.brand.locationShort}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Practice
            </p>
            <ul className="list-none flex flex-col gap-2.5 p-0">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[15px] text-ivory/85 transition-colors duration-200 hover:text-surface hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              Brandon Office
            </p>
            <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-ivory/85">
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="tabular-nums font-medium text-surface transition-colors hover:text-gold"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <address className="not-italic text-ivory/80">
                {SITE_CONFIG.contact.address.building}
                <br />
                {SITE_CONFIG.contact.address.streetShort}
                <br />
                {SITE_CONFIG.contact.address.cityStateZip}
              </address>
              <p className="text-[14px] text-ivory/65">
                Serving Greater Tampa Bay: {SITE_CONFIG.contact.serviceAreasText}.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Divider */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-[13.5px] text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to={SITE_CONFIG.routes.privacyPolicy}
              className="transition-colors hover:text-ivory"
            >
              Privacy Policy
            </Link>
            <Link to={SITE_CONFIG.routes.termsOfUse} className="transition-colors hover:text-ivory">
              Terms of Use
            </Link>
          </div>
          <p className="m-0">{SITE_CONFIG.brand.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
