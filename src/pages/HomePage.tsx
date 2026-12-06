import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Layers,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Star,
  ExternalLink,
  MapPin,
  Phone,
  Navigation,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { LookSeeForm } from '../components/LookSeeForm';
import { GoogleMark, VerifiedBadgeIcon } from '../components/GoogleReviewBadge';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  HOME_CONTENT,
  HOMEPAGE_FAQS,
  PATIENT_REVIEWS,
  SEO_METADATA,
} from '../data/content';

const WHO_WE_HELP_ICONS = [Clock, Layers, ShieldCheck, HeartHandshake];
const MEMBERSHIP_ICONS = [Phone, Clock, HeartHandshake];

export const HomePage: React.FC = () => {
  const [expandedReviews, setExpandedReviews] = useState<Record<string, boolean>>({});
  const [reviewsNoticeVisible, setReviewsNoticeVisible] = useState(false);

  const toggleReview = (id: string) => {
    setExpandedReviews((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <PageMeta title={SEO_METADATA.home.title} description={SEO_METADATA.home.description} />

      {/* 01. HERO SECTION — Fixed header overlays seamlessly; generous top padding clears header */}
      <section className="border-b border-border-subtle bg-brand-light-gradient pt-[112px] pb-12 md:pt-[128px] md:pb-[64px] lg:pt-[152px] lg:pb-[80px]">
        <div className="ilc-container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <Reveal immediate yOffset={14} className="flex min-w-0 flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue tracking-[0.14em] sm:tracking-[0.2em]">
                {HOME_CONTENT.hero.eyebrow}
              </p>

              <h1 className="font-editorial text-[40px] font-normal leading-[1.03] tracking-[-0.015em] text-brand-navy sm:text-[54px] lg:text-[64px] xl:text-[72px]">
                {HOME_CONTENT.hero.headingPrefix}
                <em className="ilc-hero-emphasis italic">{HOME_CONTENT.hero.headingItalic}</em>
                {HOME_CONTENT.hero.headingSuffix}
              </h1>

              <div className="max-w-[540px] flex flex-col gap-4 text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
                {HOME_CONTENT.hero.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-col items-start gap-3">
                <EditorialButton to={HOME_CONTENT.hero.ctaTo}>
                  {HOME_CONTENT.hero.ctaLabel}
                </EditorialButton>
                <p className="inline-flex items-center gap-2 rounded-full bg-bg-soft-green px-3 py-1 text-[13px] font-semibold text-brand-green-text">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
                  <span>{HOME_CONTENT.hero.statusText}</span>
                </p>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="ilc-hero-portrait min-w-0">
              <ImageWithFallback
                src={SITE_CONFIG.images.drNussbaumAuthentic.src}
                alt={SITE_CONFIG.images.drNussbaumAuthentic.alt}
                caption={SITE_CONFIG.images.drNussbaumAuthentic.caption}
                className="rounded-editorial bg-bg-card p-2.5 shadow-ilc-showcase sm:p-3"
                aspectRatioClass="aspect-[4/3]"
                imgClassName="object-cover object-top"
                loading="eager"
                fetchPriority="high"
                showCaption
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02. WHO WE HELP — 2 cards per row on tablet & desktop (2x2 editorial grid) */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <Reveal className="max-w-[740px] flex flex-col gap-4">
            <p className="ilc-eyebrow text-brand-deep-blue">{HOME_CONTENT.whoWeHelp.eyebrow}</p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px] lg:text-[52px]">
              {HOME_CONTENT.whoWeHelp.heading}
            </h2>
            <p className="text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
              {HOME_CONTENT.whoWeHelp.intro}
            </p>
          </Reveal>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">
            {HOME_CONTENT.whoWeHelp.cards.map((card, index) => {
              const IconComponent = WHO_WE_HELP_ICONS[index];
              const isGreenAccent = index % 2 === 1;
              return (
                <Reveal
                  key={card.title}
                  delay={index * 0.08}
                  className="h-full"
                >
                  <article className="h-full rounded-editorial border border-border-default bg-bg-card p-7 md:p-9 transition-all duration-300 hover:border-brand-blue/65 shadow-ilc-card-hover">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${
                        isGreenAccent ? 'bg-bg-soft-green text-brand-green-text' : 'bg-bg-blue-tint text-brand-deep-blue'
                      }`}
                      aria-hidden="true"
                    >
                      <IconComponent className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 font-editorial text-[26px] font-medium leading-[1.22] text-brand-navy sm:text-[28px]">
                      {card.title}
                    </h3>
                    <p className="mt-3 mb-0 text-[16px] leading-[1.72] text-body-text">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. MEET THE PHYSICIAN */}
      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            <Reveal className="w-full lg:w-[46%]">
              <ImageWithFallback
                src={SITE_CONFIG.images.doctorExam.src}
                alt={SITE_CONFIG.images.doctorExam.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </Reveal>

            <Reveal delay={0.1} className="w-full lg:w-[54%] flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{HOME_CONTENT.meetPhysician.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px] lg:text-[52px]">
                {HOME_CONTENT.meetPhysician.heading}
              </h2>
              <p className="border-l-2 border-brand-green pl-4 text-[17px] font-semibold tracking-[0.02em] text-brand-navy">
                {HOME_CONTENT.meetPhysician.physicianName}
              </p>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {HOME_CONTENT.meetPhysician.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <EditorialButton to={HOME_CONTENT.meetPhysician.ctaTo} variant="secondary">
                  {HOME_CONTENT.meetPhysician.ctaLabel}
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04. CARE AND SERVICES */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <Reveal className="max-w-[700px] flex flex-col gap-4">
            <p className="ilc-eyebrow text-brand-deep-blue">{HOME_CONTENT.careAndServices.eyebrow}</p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px] lg:text-[52px]">
              {HOME_CONTENT.careAndServices.heading}
            </h2>
            <p className="text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
              {HOME_CONTENT.careAndServices.intro}
            </p>
          </Reveal>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {HOME_CONTENT.careAndServices.cards.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-editorial border border-border-default bg-bg-card overflow-hidden transition-all duration-300 hover:border-brand-blue/65 hover:bg-bg-soft-blue shadow-ilc-card-hover">
                  <div>
                    <Link to={service.to} className="block overflow-hidden">
                      <ImageWithFallback
                        src={service.image.src}
                        alt={service.image.alt}
                        aspectRatioClass="aspect-[16/10]"
                        className="rounded-none"
                        hoverZoom
                      />
                    </Link>
                    <div className="p-6 md:p-8 flex flex-col gap-3">
                      <h3 className="font-editorial text-[28px] font-normal leading-tight text-brand-navy md:text-[32px]">
                        {service.title}
                      </h3>
                      <p className="text-[16px] leading-[1.7] text-body-text">
                        {service.description}
                      </p>
                      <div className="pt-3">
                        <Link
                          to={service.to}
                          className="editorial-link text-[14.5px] font-medium text-brand-deep-blue transition-colors hover:text-brand-blue-hover"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex justify-center">
            <EditorialButton to={HOME_CONTENT.careAndServices.moreButtonTo} variant="secondary">
              {HOME_CONTENT.careAndServices.moreButtonLabel}
            </EditorialButton>
          </Reveal>
        </div>
      </section>

      {/* 05. THE MEMBERSHIP — 3 Consolidated Themes Only, Zero Duplicate List, No Pricing */}
      <section className="ilc-section border-y border-border-default bg-bg-blue-tint">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 lg:items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{HOME_CONTENT.membership.eyebrow}</p>
              <h2 className="font-editorial text-[36px] font-normal leading-[1.16] text-brand-navy sm:text-[46px] lg:text-[54px]">
                {HOME_CONTENT.membership.heading}
              </h2>
              <p className="text-[17px] leading-[1.75] text-body-text">
                {HOME_CONTENT.membership.intro}
              </p>
              <p className="text-[15.5px] italic leading-[1.65] text-body-text">
                {HOME_CONTENT.membership.closingLine}
              </p>
              <div className="pt-3">
                <EditorialButton to={HOME_CONTENT.membership.ctaTo}>
                  {HOME_CONTENT.membership.ctaLabel}
                </EditorialButton>
              </div>
            </Reveal>

            <ul className="divide-y divide-border-default rounded-editorial border border-border-default bg-bg-card px-5 shadow-ilc-card sm:px-7 lg:col-span-7">
              {HOME_CONTENT.membership.themes.map((theme, index) => {
                const Icon = MEMBERSHIP_ICONS[index];
                return (
                  <li key={theme.number}>
                    <Reveal
                      delay={index * 0.08}
                      className="flex items-start gap-4 py-5 sm:gap-5 sm:py-6"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-soft-green text-brand-green-text">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-2">
                        <h3 className="font-editorial text-[26px] font-medium leading-[1.25] text-brand-navy sm:text-[28px]">
                          {theme.title}
                        </h3>
                        <p className="text-[16px] leading-[1.72] text-body-text">
                          {theme.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 06. PATIENT EXPERIENCES */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-[660px] flex flex-col gap-4">
              <p className="ilc-eyebrow text-brand-deep-blue">
                {HOME_CONTENT.patientExperiences.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px] lg:text-[52px]">
                {HOME_CONTENT.patientExperiences.heading}
              </h2>
              <p className="text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
                {HOME_CONTENT.patientExperiences.intro}
              </p>
            </Reveal>

            {/* Google Reviews Verification Header Summary */}
            <Reveal delay={0.08} className="shrink-0">
              <div className="inline-flex items-center gap-4 rounded-editorial border border-border-default bg-bg-card px-5 py-3.5 shadow-ilc-card">
                <GoogleMark className="h-7 w-7 shrink-0" />
                <div className="h-8 w-px bg-border-default" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums font-editorial text-[20px] font-semibold leading-none text-brand-navy">
                      5.0
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="5.0 out of 5 stars on Google"
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-brand-green text-brand-green-text"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-body-text">
                    <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Google Reviews · Verified Patients</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {PATIENT_REVIEWS.map((review, index) => {
              const isLong = review.text.length > 260;
              const isExpanded = Boolean(expandedReviews[review.id]);
              const displayedText =
                isLong && !isExpanded ? `${review.text.slice(0, 255).trimEnd()}...` : review.text;
              const initials = review.author
                .split(/\s+/)
                .map((part) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();

              return (
                <Reveal key={review.id} delay={index * 0.08} className="h-full">
                  <article className="flex h-full flex-col justify-between rounded-editorial border border-border-default bg-bg-soft-blue p-7 transition-all duration-300 hover:border-brand-blue/70 shadow-ilc-card-hover">
                    <div>
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.stars} out of 5 stars`}
                      >
                        {Array.from({ length: review.stars }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-brand-green text-brand-green-text"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <blockquote className="mt-5 m-0 text-[16px] leading-[1.72] text-body-text">
                        <span className="font-editorial text-[26px] leading-none text-brand-deep-blue mr-1">
                          &ldquo;
                        </span>
                        {displayedText}
                        <span className="font-editorial text-[22px] leading-none text-brand-deep-blue ml-0.5">
                          &rdquo;
                        </span>
                      </blockquote>

                      {isLong && (
                        <button
                          type="button"
                          onClick={() => toggleReview(review.id)}
                          className="mt-3 text-[13.5px] font-medium text-brand-deep-blue underline underline-offset-4 transition-colors hover:text-brand-blue-hover"
                        >
                          {isExpanded ? 'Show less' : 'Read full review'}
                        </button>
                      )}
                    </div>

                    <div className="mt-6 border-t border-border-subtle pt-4 flex items-center gap-3.5">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-blue-tint font-editorial text-[16px] font-medium text-brand-navy"
                        aria-hidden="true"
                      >
                        {initials}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <p className="m-0 font-editorial text-[21px] font-medium leading-tight text-brand-navy">
                          {review.author}
                        </p>
                        <p className="m-0 text-[12px] uppercase tracking-[0.16em] text-body-text">
                          Verified Google Review
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
            {SITE_CONFIG.configurableLinks.googleReviewsProfileUrl ? (
              <EditorialButton
                href={SITE_CONFIG.configurableLinks.googleReviewsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                showArrow={false}
              >
                <span>{HOME_CONTENT.patientExperiences.ctaLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </EditorialButton>
            ) : (
              <>
                <EditorialButton
                  type="button"
                  variant="secondary"
                  onClick={() => setReviewsNoticeVisible((prev) => !prev)}
                >
                  {HOME_CONTENT.patientExperiences.ctaLabel}
                </EditorialButton>
                {reviewsNoticeVisible && (
                  <p className="max-w-[640px] rounded-editorial border border-border-default bg-bg-card px-4 py-3 text-left text-[14px] leading-relaxed text-body-text">
                    <strong className="font-medium text-brand-navy">Temporary Pending Link:</strong>{' '}
                    The official Google Reviews profile URL has not been supplied yet. Once verified,
                    this button will open the Insight Life Care Google Reviews profile directly.
                  </p>
                )}
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* 07. PRACTICAL DETAILS & FAQ PREVIEW */}
      <section className="ilc-section border-y border-border-subtle bg-bg-soft-blue">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
            {/* Left Column: Open Editorial Practical Details (No Outer Box) */}
            <Reveal className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <p className="ilc-eyebrow text-brand-deep-blue">
                  {HOME_CONTENT.practicalDetails.eyebrow}
                </p>

                <h2 className="font-editorial text-[34px] font-normal leading-[1.13] text-brand-navy sm:text-[42px] lg:text-[46px]">
                  {HOME_CONTENT.practicalDetails.heading}
                </h2>

                <p className="text-[16px] leading-[1.72] text-body-text">
                  {HOME_CONTENT.practicalDetails.intro}
                </p>
              </div>

              {/* Open 2-Column Location & Service Details with Vertical Hairline */}
              <div className="grid grid-cols-1 gap-6 border-t border-border-default pt-6 sm:grid-cols-12 sm:gap-0">
                <div className="sm:col-span-7 flex flex-col gap-3 border-b border-border-default pb-5 sm:border-b-0 sm:border-r sm:border-border-default sm:pb-0 sm:pr-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep-blue">
                      Practice Location
                    </span>
                    <p className="font-editorial text-[21px] font-medium leading-snug text-brand-navy">
                      {SITE_CONFIG.contact.address.building} · Brandon, Florida
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5 text-[15px] leading-relaxed text-body-text">
                      <p className="font-semibold text-brand-navy">{SITE_CONFIG.brand.name}</p>
                      <p>{SITE_CONFIG.contact.address.building}</p>
                      <p>{SITE_CONFIG.contact.address.street}</p>
                      <p>{SITE_CONFIG.contact.address.cityStateZip}</p>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-5 flex flex-col justify-between gap-5 sm:pl-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep-blue">
                      Office Telephone
                    </span>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex items-center gap-2.5 tabular-nums text-[15.5px] font-medium text-brand-deep-blue underline-offset-4 transition-colors hover:text-brand-blue-hover hover:underline"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="flex flex-col gap-1.5 border-t border-border-default pt-4 sm:border-t-0 sm:pt-0">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep-blue">
                      Serving Adults Across
                    </span>
                    <p className="text-[15px] leading-relaxed text-body-text">
                      {SITE_CONFIG.contact.serviceAreas.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Borderless Brandon Area Google Map */}
              <div className="overflow-hidden rounded-editorial border border-border-subtle bg-bg-soft-blue">
                <iframe
                  title="Insight Life Care — West Tower, 500 Vonderburg Drive, Suite 214, Brandon, FL 33511"
                  src="https://maps.google.com/maps?q=500+Vonderburg+Drive,+Suite+214,+Brandon,+FL+33511&t=m&z=12&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[160px] w-full border-0 saturate-[0.9] contrast-[0.98]"
                />
              </div>

              {/* Box-Free Pending Directions Notice + Contact CTA */}
              {SITE_CONFIG.configurableLinks.verifiedDirectionsUrl ? (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <EditorialButton to={HOME_CONTENT.practicalDetails.ctaTo} variant="primary">
                    {HOME_CONTENT.practicalDetails.ctaLabel}
                  </EditorialButton>
                  <EditorialButton
                    href={SITE_CONFIG.configurableLinks.verifiedDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    showArrow={false}
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </EditorialButton>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-3 border-l-2 border-brand-green py-0.5 pl-4 text-[13.5px] leading-relaxed text-body-text">
                    <Navigation
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <p className="font-medium text-brand-navy">
                        Google Maps Directions Link Pending Verification
                      </p>
                      <p>
                        The verified Google Maps location link for{' '}
                        {SITE_CONFIG.contact.address.singleLine} will open here once confirmed by
                        the practice.
                      </p>
                    </div>
                  </div>

                  <div>
                    <EditorialButton
                      to={HOME_CONTENT.practicalDetails.ctaTo}
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      {HOME_CONTENT.practicalDetails.ctaLabel}
                    </EditorialButton>
                  </div>
                </div>
              )}
            </Reveal>

            {/* Right Column: Open Editorial FAQ Preview (No Outer Box) */}
            <Reveal delay={0.1} className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <p className="ilc-eyebrow text-brand-deep-blue">FREQUENTLY ASKED</p>

                <h2 className="font-editorial text-[34px] font-normal leading-[1.13] text-brand-navy sm:text-[42px] lg:text-[46px]">
                  {HOME_CONTENT.practicalDetails.faqHeading}
                </h2>
              </div>

              <FaqAccordion items={HOMEPAGE_FAQS} defaultOpenFirst />

              <div className="pt-2">
                <Link
                  to={HOME_CONTENT.practicalDetails.faqLinkTo}
                  className="editorial-link editorial-link-blue text-[15px] font-medium text-brand-deep-blue transition-colors hover:text-brand-blue-hover"
                >
                  <span>{HOME_CONTENT.practicalDetails.faqLinkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08. FINAL INVITATION */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <Reveal>
            <div className="grid overflow-hidden rounded-[24px] border border-border-default bg-bg-card shadow-ilc-showcase lg:grid-cols-2">
              <div className="flex flex-col gap-5 bg-bg-blue-tint p-6 sm:p-9 lg:p-10">
                <p className="ilc-eyebrow text-brand-deep-blue">
                  {HOME_CONTENT.finalInvitation.eyebrow}
                </p>
                <h2 className="font-editorial text-[36px] font-normal leading-[1.12] text-brand-navy sm:text-[46px] lg:text-[50px]">
                  {HOME_CONTENT.finalInvitation.heading}
                </h2>
                <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                  {HOME_CONTENT.finalInvitation.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <ImageWithFallback
                  src={SITE_CONFIG.images.conciergeCare.src}
                  alt={SITE_CONFIG.images.conciergeCare.alt}
                  aspectRatioClass="aspect-[2/1]"
                />
              </div>

              <div className="flex flex-col justify-center border-t border-border-default p-6 sm:p-10 lg:border-t-0 lg:border-l lg:p-12">
                <LookSeeForm variant="embedded" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
