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
    <footer className="bg-bg-soft-blue text-body-text">
      <div aria-hidden="true" className="h-[3px] w-full bg-linear-to-r from-brand-blue to-brand-green" />

      <div className="ilc-container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link to={SITE_CONFIG.routes.home} aria-label="Insight Life Care Home" className="self-start">
              <Logo size="footer" />
            </Link>
            <p className="font-editorial text-[25px] font-medium italic leading-snug text-brand-green-text">
              {SITE_CONFIG.brand.tagline}
            </p>
            <p className="text-[12px] uppercase tracking-[0.16em] text-body-text">
              {SITE_CONFIG.brand.descriptor} · {SITE_CONFIG.brand.locationShort}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-brand-deep-blue">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand-blue" />
              <span>Practice</span>
            </p>
            <ul className="list-none flex flex-col gap-2.5 p-0">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[15px] underline-offset-4 transition-colors duration-200 hover:text-brand-blue-hover hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Contact Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-brand-deep-blue">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand-green" />
              <span>Brandon Office</span>
            </p>
            <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="tabular-nums font-semibold text-brand-deep-blue underline-offset-4 transition-colors hover:text-brand-blue-hover hover:underline"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <address className="not-italic">
                {SITE_CONFIG.contact.address.building}
                <br />
                {SITE_CONFIG.contact.address.streetShort}
                <br />
                {SITE_CONFIG.contact.address.cityStateZip}
              </address>
              <p className="text-[14px]">
                Serving Greater Tampa Bay: {SITE_CONFIG.contact.serviceAreasText}.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Divider */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border-default pt-6 text-[13.5px] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to={SITE_CONFIG.routes.privacyPolicy}
              className="underline-offset-4 transition-colors hover:text-brand-blue-hover hover:underline"
            >
              Privacy Policy
            </Link>
            <Link to={SITE_CONFIG.routes.termsOfUse} className="underline-offset-4 transition-colors hover:text-brand-blue-hover hover:underline">
              Terms of Use
            </Link>
          </div>
          <p className="m-0">{SITE_CONFIG.brand.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
