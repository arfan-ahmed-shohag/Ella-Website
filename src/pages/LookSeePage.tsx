import React from 'react';
import { Phone, ShieldCheck } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LookSeeForm } from '../components/LookSeeForm';
import { Reveal } from '../components/Reveal';
import { Breadcrumbs } from '../components/PageSections';
import { SITE_CONFIG } from '../config/siteConfig';
import { CONTACT_CONTENT, SEO_METADATA } from '../data/content';

/**
 * Provisional Look-See Landing Page Prototype (/look-see)
 * Built strictly from approved copy in the five client source documents.
 */
export const LookSeePage: React.FC = () => {
  return (
    <>
      <PageMeta title={SEO_METADATA.lookSee.title} description={SEO_METADATA.lookSee.description} />

      <section className="bg-brand-light-gradient pt-6 pb-14 md:pt-8 md:pb-20 lg:pb-24">
        <div className="ilc-container">
          <Reveal immediate yOffset={8}>
            <Breadcrumbs
              items={[{ label: 'Home', to: SITE_CONFIG.routes.home }, { label: 'Request a Look-See' }]}
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-12 md:mt-10 lg:grid-cols-12 lg:items-start lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">
                Complimentary 15-minute Look-See
              </p>

              <h1 className="font-editorial text-[40px] font-normal leading-[1.06] tracking-[-0.015em] text-brand-navy sm:text-[54px] lg:text-[62px]">
                {CONTACT_CONTENT.lookSeeGuide.heading}
              </h1>

              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {CONTACT_CONTENT.lookSeeGuide.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="rounded-editorial border border-border-default bg-bg-card p-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="w-full sm:w-40 shrink-0">
                  <ImageWithFallback
                    src={SITE_CONFIG.images.physicianPortrait.src}
                    alt={SITE_CONFIG.images.physicianPortrait.alt}
                    aspectRatioClass="aspect-[4/3]"
                    imgClassName="object-cover object-top"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <p className="font-editorial text-[24px] font-medium text-brand-navy">
                    {SITE_CONFIG.physician.formalName}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-body-text">
                    Practicing internal medicine since {SITE_CONFIG.physician.practicingSince}.
                    Serving adults across {SITE_CONFIG.contact.serviceAreasText}.
                  </p>
                </div>
              </div>

              <div className="rounded-editorial border border-border-default bg-bg-card p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2.5 text-brand-navy">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                  <span className="text-[14px] font-semibold uppercase tracking-[0.12em]">
                    What to Expect
                  </span>
                </div>
                <p className="text-[15px] leading-[1.68] text-body-text">
                  After you submit your name and email address,{' '}
                  {SITE_CONFIG.contact.staffContactName} will contact you to arrange a convenient
                  time. The Look-See is an introductory conversation—not a medical appointment—and
                  there is no obligation to become a member.
                </p>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6 flex flex-col gap-6">
              <LookSeeForm buttonLabel="Request My Free 15-Minute Look-See" />

              <div className="rounded-editorial border border-border-default bg-bg-card px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1">
                  <p className="text-[14.5px] font-medium text-brand-navy">
                    Prefer to speak with our office first?
                  </p>
                  <p className="text-[13.5px] text-body-text">
                    {SITE_CONFIG.contact.address.building},{' '}
                    {SITE_CONFIG.contact.address.streetShort},{' '}
                    {SITE_CONFIG.contact.address.cityStateZip}
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="tabular-nums inline-flex items-center gap-2 rounded-editorial border border-brand-deep-blue px-4 py-2.5 text-[14.5px] font-medium text-brand-deep-blue shrink-0 transition-colors duration-300 hover:bg-bg-soft-blue"
                >
                  <Phone className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
