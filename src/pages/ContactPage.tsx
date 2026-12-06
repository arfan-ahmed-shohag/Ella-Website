import React from 'react';
import { Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { LookSeeForm } from '../components/LookSeeForm';
import { BrandonAreaCard } from '../components/BrandonAreaCard';
import { Reveal } from '../components/Reveal';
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
      <section className="ilc-section bg-brand-light-gradient">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.hero.eyebrow}</p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-brand-navy sm:text-[54px] lg:text-[68px]">
                {CONTACT_CONTENT.hero.heading}
              </h1>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {CONTACT_CONTENT.hero.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="primary"
                >
                  {CONTACT_CONTENT.hero.ctaLabel}
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.contactPhone.src}
                alt={SITE_CONFIG.images.contactPhone.alt}
                aspectRatioClass="aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
              />
            </Reveal>
          </div>
        </div>
      </section>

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
        <Reveal className="mx-auto max-w-[960px] px-5">
          <div className="rounded-editorial border border-border-default bg-bg-soft-blue p-8 md:p-12 flex flex-col gap-5">
            <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.notReady.eyebrow}</p>
            <h2 className="font-editorial text-[32px] font-normal leading-[1.15] text-brand-navy sm:text-[40px]">
              {CONTACT_CONTENT.notReady.heading}
            </h2>
            <p className="text-[17px] leading-[1.72] text-body-text">
              {CONTACT_CONTENT.notReady.paragraph}
            </p>
            <div className="pt-1">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="ilc-primary-button inline-flex items-center gap-3 rounded-editorial px-6 py-3.5 text-[15px] transition-colors duration-300"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Call Insight Life Care: {SITE_CONFIG.contact.phoneDisplay}
                </span>
              </a>
            </div>
            <p className="border-t border-border-default pt-5 text-[15.5px] leading-[1.7] text-body-text">
              {CONTACT_CONTENT.notReady.familyNote}
            </p>
          </div>
        </Reveal>
      </section>

      {/* 05. A FEW THINGS YOU MAY WANT TO KNOW */}
      <section className="ilc-section bg-bg-blue-tint">
        <Reveal className="mx-auto max-w-[1000px] px-5">
          <div className="mb-10 flex flex-col gap-3">
            <p className="ilc-eyebrow text-brand-deep-blue">Common Questions</p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
              {CONTACT_CONTENT.faqHeading}
            </h2>
          </div>

          <FaqAccordion items={CONTACT_FAQS} defaultOpenFirst />
        </Reveal>
      </section>

      {/* 06. FINAL INVITATION */}
      <section className="ilc-section bg-bg-main">
        <Reveal className="mx-auto max-w-[820px] px-5 text-center flex flex-col items-center gap-5">
          <p className="ilc-eyebrow text-brand-deep-blue">{CONTACT_CONTENT.finalInvitation.eyebrow}</p>
          <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-brand-navy sm:text-[48px]">
            {CONTACT_CONTENT.finalInvitation.heading}
          </h2>
          <div className="flex flex-col gap-3 text-[17px] leading-[1.72] text-body-text">
            {CONTACT_CONTENT.finalInvitation.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="pt-3">
            <EditorialButton
              to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
              variant="primary"
            >
              {CONTACT_CONTENT.finalInvitation.ctaLabel}
            </EditorialButton>
          </div>
          <div className="pt-4 text-[14.5px] text-body-text flex flex-col gap-1">
            <p className="font-semibold text-brand-navy">{SITE_CONFIG.brand.name}</p>
            <p>
              {SITE_CONFIG.brand.descriptor} · {SITE_CONFIG.brand.locationShort}
            </p>
            <p>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="tabular-nums font-medium text-brand-deep-blue underline underline-offset-4 transition-colors hover:text-brand-blue-hover"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
};
