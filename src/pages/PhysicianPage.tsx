import React from 'react';
import { Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import { PHYSICIAN_CONTENT, SEO_METADATA } from '../data/content';

export const PhysicianPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title={SEO_METADATA.physician.title}
        description={SEO_METADATA.physician.description}
      />

      {/* 01. HERO */}
      <section className="ilc-section bg-brand-light-gradient">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">{PHYSICIAN_CONTENT.hero.eyebrow}</p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-brand-navy sm:text-[54px] lg:text-[68px]">
                {PHYSICIAN_CONTENT.hero.heading}
              </h1>
              <p className="border-l-2 border-brand-green pl-4 text-[17.5px] font-semibold text-brand-navy">
                {PHYSICIAN_CONTENT.hero.physicianName}
              </p>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {PHYSICIAN_CONTENT.hero.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="primary"
                >
                  {PHYSICIAN_CONTENT.hero.ctaLabel}
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.physicianPortrait.src}
                alt={SITE_CONFIG.images.physicianPortrait.alt}
                caption={SITE_CONFIG.images.physicianPortrait.caption}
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

      {/* 02. MEDICAL PHILOSOPHY */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal className="lg:col-span-5 order-2 lg:order-1">
              <ImageWithFallback
                src={SITE_CONFIG.images.doctorExam.src}
                alt={SITE_CONFIG.images.doctorExam.alt}
                aspectRatioClass="aspect-[4/3]"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{PHYSICIAN_CONTENT.philosophy.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {PHYSICIAN_CONTENT.philosophy.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {PHYSICIAN_CONTENT.philosophy.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. PROFESSIONAL EXPERIENCE */}
      <section className="ilc-section bg-bg-blue-tint">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{PHYSICIAN_CONTENT.experience.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {PHYSICIAN_CONTENT.experience.heading}
              </h2>
              <div className="grid grid-cols-1 gap-6 border-t border-border-default pt-5 sm:grid-cols-2 sm:gap-8">
                <div>
                  <span className="block tabular-nums font-editorial text-[40px] leading-none text-brand-green-text">
                    {SITE_CONFIG.physician.practicingSince}
                  </span>
                  <span className="mt-2 block text-[12px] leading-relaxed uppercase tracking-[0.15em] text-body-text">
                    Practicing Internal Medicine Since
                  </span>
                </div>
                <div>
                  <span className="block font-editorial text-[40px] leading-none text-brand-green-text">
                    {SITE_CONFIG.physician.credentials}
                  </span>
                  <span className="mt-2 block text-[12px] leading-relaxed uppercase tracking-[0.15em] text-body-text">
                    Fellow of Hospital Medicine
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-5 text-[17px] leading-[1.75] text-body-text">
              {PHYSICIAN_CONTENT.experience.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04. PHYSICIAN RELATIONSHIP */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-5">
              <p className="ilc-eyebrow text-brand-deep-blue">{PHYSICIAN_CONTENT.relationship.eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px]">
                {PHYSICIAN_CONTENT.relationship.heading}
              </h2>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {PHYSICIAN_CONTENT.relationship.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 rounded-editorial border border-border-default bg-bg-soft-blue p-8 md:p-10">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-deep-blue">
                {PHYSICIAN_CONTENT.relationship.listLead}
              </p>
              <ul className="mt-5 flex flex-col gap-4 p-0 list-none">
                {PHYSICIAN_CONTENT.relationship.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 border-b border-border-default pb-4 last:border-b-0 last:pb-0 text-[16.5px] text-body-text"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. FINAL INVITATION */}
      <section className="ilc-section bg-bg-soft-blue">
        <Reveal className="mx-auto max-w-[820px] px-5 text-center flex flex-col items-center gap-5">
          <p className="ilc-eyebrow text-brand-deep-blue">
            {PHYSICIAN_CONTENT.finalInvitation.eyebrow}
          </p>
          <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-brand-navy sm:text-[48px]">
            {PHYSICIAN_CONTENT.finalInvitation.heading}
          </h2>
          <div className="flex flex-col gap-3 text-[17px] leading-[1.72] text-body-text">
            {PHYSICIAN_CONTENT.finalInvitation.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="pt-3">
            <EditorialButton
              to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
              variant="primary"
            >
              {PHYSICIAN_CONTENT.finalInvitation.ctaLabel}
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </>
  );
};
