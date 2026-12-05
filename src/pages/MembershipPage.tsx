import React from 'react';
import { Check, ArrowDown, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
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
      <section className="ilc-section bg-ivory">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-gold-ink">{MEMBERSHIP_CONTENT.hero.eyebrow}</p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px] lg:text-[68px]">
                {MEMBERSHIP_CONTENT.hero.heading}
              </h1>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-ink">
                {MEMBERSHIP_CONTENT.hero.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToOptions}
                  className="inline-flex items-center justify-center gap-2.5 rounded-editorial bg-petrol px-6 py-3.5 text-[14.5px] font-medium text-surface transition-colors hover:bg-petrol-hover"
                >
                  <span>{MEMBERSHIP_CONTENT.hero.primaryCtaLabel}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="secondary"
                >
                  {MEMBERSHIP_CONTENT.hero.secondaryCtaLabel}
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.consultationStudy.src}
                alt={SITE_CONFIG.images.consultationStudy.alt}
                caption={SITE_CONFIG.images.consultationStudy.caption}
                aspectRatioClass="aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
                showCaption
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02. PRIMARY CARE THAT STARTS WITH LISTENING */}
      <section className="ilc-section bg-surface">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-5 order-2 lg:order-1">
              <ImageWithFallback
                src={SITE_CONFIG.images.primaryCare.src}
                alt={SITE_CONFIG.images.primaryCare.alt}
                caption={SITE_CONFIG.images.primaryCare.caption}
                aspectRatioClass="aspect-[4/3]"
                showCaption
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5">
              <p className="ilc-eyebrow text-gold-ink">{MEMBERSHIP_CONTENT.listening.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-petrol sm:text-[44px] lg:text-[50px]">
                {MEMBERSHIP_CONTENT.listening.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-ink">
                {MEMBERSHIP_CONTENT.listening.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. WHAT ADULT PRIMARY CARE INCLUDES */}
      <section className="ilc-section bg-beige/55">
        <div className="ilc-container">
          <Reveal className="max-w-[740px] flex flex-col gap-4">
            <p className="ilc-eyebrow text-gold-ink">
              {MEMBERSHIP_CONTENT.primaryCareIncludes.eyebrow}
            </p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-petrol sm:text-[44px] lg:text-[52px]">
              {MEMBERSHIP_CONTENT.primaryCareIncludes.heading}
            </h2>
            <p className="text-[16.5px] leading-[1.72] text-muted md:text-[18px]">
              {MEMBERSHIP_CONTENT.primaryCareIncludes.intro}
            </p>
          </Reveal>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MEMBERSHIP_CONTENT.primaryCareIncludes.services.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.06} className="h-full">
                <article className="h-full rounded-editorial border border-hairline bg-surface p-7 transition-colors duration-300 hover:border-gold/70">
                  <span className="tabular-nums font-editorial text-[24px] text-gold-ink">
                    {service.number}
                  </span>
                  <h3 className="mt-3 mb-0 font-editorial text-[26px] font-medium leading-snug text-petrol">
                    {service.title}
                  </h3>
                  <p className="mt-3 mb-0 text-[15.5px] leading-[1.7] text-muted">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04. WHAT IS CONCIERGE MEDICINE */}
      <section className="ilc-section bg-surface">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-gold-ink">
                {MEMBERSHIP_CONTENT.whatIsConcierge.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-petrol sm:text-[44px]">
                {MEMBERSHIP_CONTENT.whatIsConcierge.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[16.5px] leading-[1.72] text-ink">
                {MEMBERSHIP_CONTENT.whatIsConcierge.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <h3 className="font-editorial text-[34px] font-normal leading-[1.15] text-petrol sm:text-[44px]">
                {MEMBERSHIP_CONTENT.whatIsConcierge.subheading}
              </h3>
              <div className="mt-6 divide-y divide-hairline border-y border-hairline">
                {MEMBERSHIP_CONTENT.whatIsConcierge.benefits.map((item) => (
                  <div key={item.title} className="py-5 flex flex-col gap-1.5">
                    <h4 className="font-editorial text-[22px] font-medium leading-[1.25] text-petrol sm:text-[24px]">
                      {item.title}
                    </h4>
                    <p className="text-[16px] leading-[1.68] text-muted">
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
      <section id="membership-options" className="ilc-section scroll-mt-24 bg-ivory">
        <div className="ilc-container">
          <Reveal className="max-w-[760px] flex flex-col gap-4">
            <p className="ilc-eyebrow text-gold-ink">{MEMBERSHIP_CONTENT.options.eyebrow}</p>
            <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-petrol sm:text-[46px] lg:text-[54px]">
              {MEMBERSHIP_CONTENT.options.heading}
            </h2>
            <div className="flex flex-col gap-3 text-[17px] leading-[1.72] text-muted">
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
                    className={`flex h-full flex-col justify-between rounded-editorial border p-8 md:p-10 ${
                      isElite
                        ? 'border-petrol bg-petrol text-ivory'
                        : 'border-hairline bg-surface text-ink'
                    }`}
                  >
                    <div>
                      <div
                        className={`border-b pb-6 ${
                          isElite ? 'border-ivory/18' : 'border-hairline'
                        }`}
                      >
                        <h3
                          className={`m-0 font-editorial text-[36px] font-normal ${
                            isElite ? 'text-ivory' : 'text-petrol'
                          }`}
                        >
                          {pkg.name}
                        </h3>
                        <p
                          className={`mt-3 mb-0 text-[16px] leading-[1.7] ${
                            isElite ? 'text-ivory/82' : 'text-muted'
                          }`}
                        >
                          {pkg.description}
                        </p>
                        {'subDescription' in pkg && pkg.subDescription && (
                          <p className="mt-3 mb-0 text-[15.5px] leading-[1.7] text-ivory/80">
                            {pkg.subDescription}
                          </p>
                        )}
                      </div>

                      <div className="py-6">
                        <p
                          className={`m-0 text-[12px] font-semibold uppercase tracking-[0.18em] ${
                            isElite ? 'text-gold' : 'text-gold-ink'
                          }`}
                        >
                          {pkg.benefitsLead}
                        </p>
                        <ul className="mt-4 space-y-3 p-0 list-none">
                          {pkg.benefits.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-3 text-[15.5px] leading-snug"
                            >
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isElite ? 'text-gold' : 'text-petrol'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div
                      className={`border-t pt-6 space-y-5 ${
                        isElite ? 'border-ivory/18' : 'border-hairline'
                      }`}
                    >
                      <div>
                        <p
                          className={`m-0 text-[11.5px] font-semibold uppercase tracking-[0.18em] ${
                            isElite ? 'text-ivory/60' : 'text-muted'
                          }`}
                        >
                          Fee &amp; Billing Frequency
                        </p>
                        <p
                          className={`mt-1 mb-0 text-[14.5px] italic ${
                            isElite ? 'text-ivory/80' : 'text-muted'
                          }`}
                        >
                          {pkg.priceNote}
                        </p>
                      </div>

                      <EditorialButton
                        to={SITE_CONFIG.routes.contact}
                        variant={isElite ? 'darkSurface' : 'primary'}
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

          <p className="mt-8 mb-0 text-[14.5px] italic text-muted">
            {MEMBERSHIP_CONTENT.options.disclaimer}
          </p>
        </div>
      </section>

      {/* 06. IS CONCIERGE PRIMARY CARE RIGHT FOR YOU? */}
      <section className="ilc-section bg-surface">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-gold-ink">{MEMBERSHIP_CONTENT.suitability.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-petrol sm:text-[42px]">
                {MEMBERSHIP_CONTENT.suitability.heading}
              </h2>
              <ul className="flex flex-col gap-3.5 p-0 list-none">
                {MEMBERSHIP_CONTENT.suitability.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[16.5px] leading-[1.65] text-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="border-t border-hairline pt-5 text-[16px] leading-[1.7] text-muted">
                {MEMBERSHIP_CONTENT.suitability.closing}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.weightHormone.src}
                alt={SITE_CONFIG.images.weightHormone.alt}
                caption={SITE_CONFIG.images.weightHormone.caption}
                aspectRatioClass="aspect-[4/3]"
                showCaption
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07. COMMON QUESTIONS ABOUT CONCIERGE PRIMARY CARE */}
      <section className="ilc-section bg-petrol text-ivory">
        <Reveal className="mx-auto max-w-[1000px] px-5">
          <div className="mb-10 flex flex-col gap-3">
            <p className="ilc-eyebrow text-gold">Frequently Asked Questions</p>
            <h2 className="font-editorial text-[34px] font-light leading-[1.15] text-ivory sm:text-[44px]">
              {MEMBERSHIP_CONTENT.faqHeading}
            </h2>
          </div>

          <FaqAccordion items={MEMBERSHIP_FAQS} theme="dark" defaultOpenFirst />
        </Reveal>
      </section>

      {/* 08. FINAL INVITATION */}
      <section className="ilc-section bg-beige/70">
        <Reveal className="mx-auto max-w-[820px] px-5 text-center flex flex-col items-center gap-6">
          <p className="ilc-eyebrow text-gold-ink">{MEMBERSHIP_CONTENT.finalInvitation.eyebrow}</p>
          <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-petrol sm:text-[48px]">
            {MEMBERSHIP_CONTENT.finalInvitation.heading}
          </h2>
          <p className="text-[17px] leading-[1.72] text-ink">
            {MEMBERSHIP_CONTENT.finalInvitation.description}
          </p>
          <div className="pt-2">
            <EditorialButton to={SITE_CONFIG.configurableLinks.primaryLookSeeCta} variant="primary">
              {MEMBERSHIP_CONTENT.finalInvitation.ctaLabel}
            </EditorialButton>
          </div>
          <p className="text-[15.5px] text-muted">
            Or call{' '}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="tabular-nums inline-flex items-center gap-1.5 font-medium text-petrol underline underline-offset-4"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONFIG.contact.phoneDisplay}
            </a>{' '}
            to speak with the practice.
          </p>
        </Reveal>
      </section>
    </>
  );
};
