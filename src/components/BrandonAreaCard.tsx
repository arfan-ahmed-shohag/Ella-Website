import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { EditorialButton } from './EditorialButton';

interface BrandonAreaCardProps {
  showExtendedPendingDetails?: boolean;
}

/**
 * Location & Directions card connected to SITE_CONFIG.configurableLinks.verifiedDirectionsUrl.
 * Avoids displaying illustrative SVG navigation maps or inventing hours/parking details.
 */
export const BrandonAreaCard: React.FC<BrandonAreaCardProps> = ({
  showExtendedPendingDetails = false,
}) => {
  const directionsUrl = SITE_CONFIG.configurableLinks.verifiedDirectionsUrl;

  return (
    <div className="rounded-editorial border border-hairline bg-surface overflow-hidden">
      {/* Header Band */}
      <div className="bg-beige/55 px-6 py-5 border-b border-hairline flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            Practice Location
          </span>
          <p className="m-0 mt-1 font-editorial text-[24px] font-medium text-petrol">
            {SITE_CONFIG.contact.address.building} · Brandon, Florida
          </p>
        </div>
        <span className="text-[12.5px] font-medium text-muted">Greater Tampa Bay</span>
      </div>

      {/* Verified Location & Phone Details */}
      <div className="p-6 sm:p-7 flex flex-col gap-5">
        <div className="flex items-start gap-3.5">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
          <div className="flex flex-col gap-0.5 text-[15.5px] leading-relaxed text-ink">
            <p className="font-semibold text-petrol">{SITE_CONFIG.brand.name}</p>
            <p>{SITE_CONFIG.contact.address.building}</p>
            <p>{SITE_CONFIG.contact.address.street}</p>
            <p>{SITE_CONFIG.contact.address.cityStateZip}</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5">
          <Phone className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="tabular-nums text-[15.5px] font-medium text-petrol underline-offset-4 hover:underline"
          >
            {SITE_CONFIG.contact.phoneDisplay}
          </a>
        </div>

        {/* Service Counties Summary */}
        <div className="border-t border-hairline pt-4 flex flex-col gap-1.5">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
            Serving Adults Across
          </p>
          <p className="text-[15px] text-ink">
            {SITE_CONFIG.contact.serviceAreas.join(' · ')}
          </p>
        </div>

        {/* Configurable Google Maps Directions Slot */}
        <div className="border-t border-hairline pt-5 flex flex-col gap-3">
          {directionsUrl ? (
            <EditorialButton
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              showArrow={false}
              className="w-full sm:w-auto"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </EditorialButton>
          ) : (
            <div className="rounded-editorial border border-hairline bg-ivory/75 p-4 flex items-start gap-3 text-[13.5px] leading-relaxed text-muted">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-medium text-petrol">
                  Google Maps Directions Link Pending Verification
                </p>
                <p>
                  The verified Google Maps location link for{' '}
                  {SITE_CONFIG.contact.address.singleLine} will open here once confirmed by the
                  practice.
                </p>
              </div>
            </div>
          )}

          {showExtendedPendingDetails && (
            <div className="pt-1 flex flex-col gap-2.5 text-[14px] leading-relaxed text-muted">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                <div>
                  <span className="font-medium text-ink">Office hours: </span>
                  <span>{SITE_CONFIG.pendingItems.officeHours}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                <div>
                  <span className="font-medium text-ink">Directions &amp; parking: </span>
                  <span>{SITE_CONFIG.pendingItems.directionsAndParking}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
