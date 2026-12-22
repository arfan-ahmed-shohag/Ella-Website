import React from 'react';
import { Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LookSeeForm } from '../components/LookSeeForm';
import { BrandonAreaCard } from '../components/BrandonAreaCard';
import { Reveal } from '../components/Reveal';
import { CtaBand, FaqSection, PageHero } from '../components/PageSections';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  CONTACT_CONTENT,
  CONTACT_FAQS,
  SEO_METADATA,
} from '../data/content';

export const ContactPage: React.FC = () => {
  return (
    <>
      <PageMeta title={SEO_METADATA.contact.title} description={SEO_METADATA.contact.description} />

      {/* 01. HERO */}
      <PageHero
        crumbs={[{ label: 'Home', to: SITE_CONFIG.routes.home }, { label: 'Contact' }]}
        eyebrow={CONTACT_CONTENT.hero.eyebrow}
        title={CONTACT_CONTENT.hero.heading}
        lead={CONTACT_CONTENT.hero.paragraphs}
        image={SITE_CONFIG.images.contactPhone}
        actions={
          <>
            <EditorialButton to={SITE_CONFIG.configurableLinks.primaryLookSeeCta} variant="primary">
              {CONTACT_CONTENT.hero.ctaLabel}
            </EditorialButton>
            <EditorialButton href={SITE_CONFIG.contact.phoneHref} variant="secondary" showArrow={false}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
            </EditorialButton>
          </>
        }
      />

      {/* 02. YOUR FIRST STEP: THE 15-MINUTE LOOK-SEE */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.lookSeeGuide.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {CONTACT_CONTENT.lookSeeGuide.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {CONTACT_CONTENT.lookSeeGuide.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="pt-4">
                <h3 className="font-editorial text-[26px] font-normal text-brand-navy">
                  {CONTACT_CONTENT.lookSeeGuide.stepsHeading}
                </h3>
                <div className="mt-5 divide-y divide-border-default border-y border-border-default">
                  {CONTACT_CONTENT.lookSeeGuide.steps.map((step) => (
                    <div key={step.number} className="flex gap-5 py-4">
                      <span className="tabular-nums font-editorial text-[24px] text-brand-green-text shrink-0">
                        {step.number}
                      </span>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-[16.5px] font-semibold text-brand-navy">
                          {step.title}
                        </h4>
                        <p className="text-[15.5px] leading-[1.68] text-body-text">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <LookSeeForm buttonLabel={CONTACT_CONTENT.lookSeeGuide.ctaLabel} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. VISIT INSIGHT LIFE CARE */}
      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.visit.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px]">
                {CONTACT_CONTENT.visit.heading}
              </h2>
              <p className="text-[17px] leading-[1.72] text-body-text">
                {CONTACT_CONTENT.visit.description}
              </p>
              <div className="border-t border-border-default pt-5 flex flex-col gap-2 text-[15.5px] text-body-text">
                <p>
                  <strong className="font-semibold text-brand-navy">Service area:</strong>{' '}
                  {SITE_CONFIG.contact.serviceAreasText}.
                </p>
                <p>
                  <strong className="font-semibold text-brand-navy">Phone:</strong>{' '}
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="tabular-nums font-medium text-brand-deep-blue underline underline-offset-4 transition-colors hover:text-brand-blue-hover"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <BrandonAreaCard showExtendedPendingDetails />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04. NOT READY TO REQUEST A LOOK-SEE? */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 rounded-[20px] border border-border-default bg-bg-soft-blue p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14">
              <div className="flex flex-col gap-5 lg:col-span-7">
                <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.notReady.eyebrow}</p>
                <h2 className="font-editorial text-[32px] font-normal leading-[1.12] text-brand-navy sm:text-[42px]">
                  {CONTACT_CONTENT.notReady.heading}
                </h2>
                <p className="text-[17px] leading-[1.72] text-body-text">
                  {CONTACT_CONTENT.notReady.paragraph}
                </p>
                <p className="border-t border-border-default pt-5 text-[15.5px] leading-[1.7] text-body-text">
                  {CONTACT_CONTENT.notReady.familyNote}
                </p>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="group flex items-center gap-4 rounded-editorial border border-border-default bg-bg-card p-5 transition-[border-color,box-shadow] duration-300 hover:border-brand-blue hover:shadow-ilc-card sm:p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-deep-blue text-white transition-transform duration-300 group-hover:scale-105">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-body-text">
                      Call Insight Life Care
                    </span>
                    <span className="font-editorial text-[30px] leading-tight text-brand-navy tabular-nums">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05. A FEW THINGS YOU MAY WANT TO KNOW */}
      <FaqSection eyebrow="Common questions" heading={CONTACT_CONTENT.faqHeading} items={CONTACT_FAQS} className="bg-bg-blue-tint" />

      {/* 06. FINAL INVITATION */}
      <CtaBand
        eyebrow={CONTACT_CONTENT.finalInvitation.eyebrow}
        heading={CONTACT_CONTENT.finalInvitation.heading}
        paragraphs={CONTACT_CONTENT.finalInvitation.paragraphs}
        ctaLabel={CONTACT_CONTENT.finalInvitation.ctaLabel}
      />
    </>
  );
};
