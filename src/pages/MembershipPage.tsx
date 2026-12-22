import React from 'react';
import { Check, ArrowDown } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Reveal } from '../components/Reveal';
import {
  CtaBand,
  FaqSection,
  PageHero,
  RelatedServices,
  SectionIntro,
} from '../components/PageSections';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  MEMBERSHIP_CONTENT,
  MEMBERSHIP_FAQS,
  SEO_METADATA,
} from '../data/content';

export const MembershipPage: React.FC = () => {
  const scrollToOptions = () => {
    const el = document.getElementById('membership-options');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <PageMeta
        title={SEO_METADATA.membership.title}
        description={SEO_METADATA.membership.description}
      />

      {/* 01. HERO */}
      <PageHero
        crumbs={[
          { label: 'Home', to: SITE_CONFIG.routes.home },
          { label: 'Membership' },
        ]}
        eyebrow={MEMBERSHIP_CONTENT.hero.eyebrow}
        title={MEMBERSHIP_CONTENT.hero.heading}
        lead={MEMBERSHIP_CONTENT.hero.paragraphs}
        image={SITE_CONFIG.images.conciergeCare}
        facts={[
          { value: '24/7', label: 'Member access, as outlined in your agreement' },
          { value: 'Same / next', label: 'Day appointment availability' },
          { value: '2', label: 'Membership levels: VIP Care and Elite Care' },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={scrollToOptions}
              className="ilc-btn ilc-primary-button inline-flex items-center justify-center gap-2.5 rounded-editorial px-5 py-3.5 text-[14.5px] sm:px-6"
            >
              <span>{MEMBERSHIP_CONTENT.hero.primaryCtaLabel}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <EditorialButton to={SITE_CONFIG.configurableLinks.primaryLookSeeCta} variant="secondary">
              {MEMBERSHIP_CONTENT.hero.secondaryCtaLabel}
            </EditorialButton>
          </>
        }
      />

      {/* 02. PRIMARY CARE THAT STARTS WITH LISTENING */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-5 order-2 lg:order-1">
              <ImageWithFallback
                src={SITE_CONFIG.images.primaryCare.src}
                alt={SITE_CONFIG.images.primaryCare.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{MEMBERSHIP_CONTENT.listening.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px] lg:text-[50px]">
                {MEMBERSHIP_CONTENT.listening.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {MEMBERSHIP_CONTENT.listening.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. WHAT ADULT PRIMARY CARE INCLUDES */}
      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <Reveal>
            <SectionIntro
              eyebrow={MEMBERSHIP_CONTENT.primaryCareIncludes.eyebrow}
              title={MEMBERSHIP_CONTENT.primaryCareIncludes.heading}
              intro={MEMBERSHIP_CONTENT.primaryCareIncludes.intro}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-editorial border border-border-default bg-border-default md:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {MEMBERSHIP_CONTENT.primaryCareIncludes.services.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col gap-3 bg-bg-card p-7 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span className="tabular-nums font-editorial text-[40px] font-light leading-none text-brand-blue">
                    {service.number}
                  </span>
                  <h3 className="mt-2 font-editorial text-[25px] font-medium leading-snug text-brand-navy">
                    {service.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.7] text-body-text">{service.description}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="h-full">
              <div className="ilc-band-dark flex h-full flex-col justify-between gap-6 p-7 sm:p-8">
                <p className="font-editorial text-[26px] leading-[1.3] text-white">
                  Not sure which of these you need? Start with a conversation.
                </p>
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="light"
                  className="self-start"
                >
                  Book a Free Look-See
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04. WHAT IS CONCIERGE MEDICINE */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">
                {MEMBERSHIP_CONTENT.whatIsConcierge.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {MEMBERSHIP_CONTENT.whatIsConcierge.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[16.5px] leading-[1.72] text-body-text">
                {MEMBERSHIP_CONTENT.whatIsConcierge.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <h3 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {MEMBERSHIP_CONTENT.whatIsConcierge.subheading}
              </h3>
              <div className="mt-6 divide-y divide-border-default border-y border-border-default">
                {MEMBERSHIP_CONTENT.whatIsConcierge.benefits.map((item) => (
                  <div key={item.title} className="py-5 flex flex-col gap-1.5">
                    <h4 className="font-editorial text-[22px] font-medium leading-[1.25] text-brand-navy sm:text-[24px]">
                      {item.title}
                    </h4>
                    <p className="text-[16px] leading-[1.68] text-body-text">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. MEMBERSHIP OPTIONS (VIP Care vs Elite Care) */}
      <section id="membership-options" className="ilc-section scroll-mt-24 bg-bg-blue-tint">
        <div className="ilc-container">
          <Reveal className="max-w-[760px] flex flex-col gap-4">
            <p className="ilc-eyebrow text-brand-deep-blue">{MEMBERSHIP_CONTENT.options.eyebrow}</p>
            <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-brand-navy sm:text-[46px] lg:text-[54px]">
              {MEMBERSHIP_CONTENT.options.heading}
            </h2>
            <div className="flex flex-col gap-3 text-[17px] leading-[1.72] text-body-text">
              {MEMBERSHIP_CONTENT.options.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {MEMBERSHIP_CONTENT.options.packages.map((pkg, index) => {
              const isElite = pkg.id === 'elite';
              return (
                <Reveal key={pkg.id} delay={index * 0.1} className="h-full">
                  <article
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-8 md:p-10 ${
                      isElite
                        ? 'ilc-band-dark'
                        : 'border border-border-default bg-bg-card text-body-text'
                    }`}
                  >
                    <div>
                      <div className={`border-b pb-6 ${isElite ? 'border-white/15' : 'border-border-default'}`}>
                        <div className="flex items-center justify-between gap-4">
                          <h3
                            className={`m-0 font-editorial text-[38px] font-medium leading-none ${
                              isElite ? 'text-white' : 'text-brand-navy'
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          {isElite && (
                            <span className="rounded-full border border-brand-green-light/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-green-light">
                              Includes house calls
                            </span>
                          )}
                        </div>
                        <p className="mt-4 mb-0 text-[16px] leading-[1.7]">{pkg.description}</p>
                        {'subDescription' in pkg && pkg.subDescription && (
                          <p className="mt-3 mb-0 text-[15.5px] leading-[1.7]">{pkg.subDescription}</p>
                        )}
                      </div>

                      <div className="py-6">
                        <p
                          className={`m-0 text-[12px] font-semibold uppercase tracking-[0.18em] ${
                            isElite ? 'text-brand-green-light' : 'text-brand-deep-blue'
                          }`}
                        >
                          {pkg.benefitsLead}
                        </p>
                        <ul className="mt-4 m-0 list-none space-y-3 p-0">
                          {pkg.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-3 text-[15.5px] leading-snug">
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isElite ? 'text-brand-green' : 'text-brand-green-text'
                                }`}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span className={isElite ? 'text-white' : ''}>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={`space-y-5 border-t pt-6 ${isElite ? 'border-white/15' : 'border-border-default'}`}>
                      <div>
                        <p
                          className={`m-0 text-[11.5px] font-semibold uppercase tracking-[0.18em] ${
                            isElite ? 'text-brand-green-light' : 'text-brand-deep-blue'
                          }`}
                        >
                          Fee &amp; Billing Frequency
                        </p>
                        <p className="mt-1 mb-0 text-[14.5px] italic">{pkg.priceNote}</p>
                      </div>

                      <EditorialButton
                        to={SITE_CONFIG.routes.contact}
                        variant={isElite ? 'light' : 'primary'}
                        className="w-full"
                      >
                        {pkg.ctaLabel}
                      </EditorialButton>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-8 mb-0 text-[14.5px] italic text-body-text">
            {MEMBERSHIP_CONTENT.options.disclaimer}
          </p>
        </div>
      </section>

      {/* 06. IS CONCIERGE PRIMARY CARE RIGHT FOR YOU? */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">{MEMBERSHIP_CONTENT.suitability.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px]">
                {MEMBERSHIP_CONTENT.suitability.heading}
              </h2>
              <ul className="flex flex-col gap-3.5 p-0 list-none">
                {MEMBERSHIP_CONTENT.suitability.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[16.5px] leading-[1.65] text-body-text">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-border-default pt-5 text-[16px] leading-[1.7] text-body-text">
                {MEMBERSHIP_CONTENT.suitability.closing}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.seniorCouple.src}
                alt={SITE_CONFIG.images.seniorCouple.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07. COMMON QUESTIONS ABOUT CONCIERGE PRIMARY CARE */}
      <FaqSection heading={MEMBERSHIP_CONTENT.faqHeading} items={MEMBERSHIP_FAQS} />

      {/* 08. RELATED SERVICES */}
      <RelatedServices />

      {/* 09. FINAL INVITATION */}
      <CtaBand
        className="bg-bg-main pt-0 md:pt-0 lg:pt-0"
        eyebrow={MEMBERSHIP_CONTENT.finalInvitation.eyebrow}
        heading={MEMBERSHIP_CONTENT.finalInvitation.heading}
        paragraphs={[MEMBERSHIP_CONTENT.finalInvitation.description]}
        ctaLabel={MEMBERSHIP_CONTENT.finalInvitation.ctaLabel}
      />
    </>
  );
};
