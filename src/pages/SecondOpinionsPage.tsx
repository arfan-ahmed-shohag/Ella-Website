import React from 'react';
import { Check, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  SECOND_OPINIONS_CONTENT,
  SECOND_OPINION_FAQS,
  SEO_METADATA,
} from '../data/content';

export const SecondOpinionsPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title={SEO_METADATA.secondOpinions.title}
        description={SEO_METADATA.secondOpinions.description}
      />

      {/* 01. HERO */}
      <section className="ilc-section bg-brand-light-gradient">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-brand-deep-blue">{SECOND_OPINIONS_CONTENT.hero.eyebrow}</p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-brand-navy sm:text-[54px] lg:text-[68px]">
                {SECOND_OPINIONS_CONTENT.hero.heading}
              </h1>
              <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
                {SECOND_OPINIONS_CONTENT.hero.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.secondOpinionConversationCta}
                  variant="primary"
                >
                  {SECOND_OPINIONS_CONTENT.hero.primaryCtaLabel}
                </EditorialButton>
                <EditorialButton
                  href={SITE_CONFIG.contact.phoneHref}
                  variant="secondary"
                  showArrow={false}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    {SECOND_OPINIONS_CONTENT.hero.secondaryCtaLabel}
                  </span>
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.secondOpinions.src}
                alt={SITE_CONFIG.images.secondOpinions.alt}
                aspectRatioClass="aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02. WHEN YOU NEED A CLOSER LOOK */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <p className="ilc-eyebrow text-brand-deep-blue">
                {SECOND_OPINIONS_CONTENT.closerLook.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
                {SECOND_OPINIONS_CONTENT.closerLook.heading}
              </h2>
              <p className="text-[17px] leading-[1.72] text-body-text">
                {SECOND_OPINIONS_CONTENT.closerLook.intro}
              </p>
              <p className="pt-2 text-[16px] font-medium text-brand-navy">
                {SECOND_OPINIONS_CONTENT.closerLook.closing}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 rounded-editorial border border-border-default bg-bg-soft-blue p-7 md:p-9">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-brand-deep-blue">
                {SECOND_OPINIONS_CONTENT.closerLook.listLead}
              </p>
              <ul className="mt-5 flex flex-col gap-3.5 p-0 list-none">
                {SECOND_OPINIONS_CONTENT.closerLook.reasons.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-3 border-b border-border-default pb-3.5 last:border-b-0 last:pb-0 text-[16px] leading-[1.65] text-body-text"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. A DIFFERENT WAY TO APPROACH A COMPLEX MEDICAL CONCERN */}
      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <Reveal className="max-w-[780px] flex flex-col gap-5">
            <p className="ilc-eyebrow text-brand-deep-blue">{SECOND_OPINIONS_CONTENT.approach.eyebrow}</p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px] lg:text-[52px]">
              {SECOND_OPINIONS_CONTENT.approach.heading}
            </h2>
            <div className="flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
              {SECOND_OPINIONS_CONTENT.approach.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div className="mt-12">
            <Reveal>
              <h3 className="font-editorial text-[28px] font-normal text-brand-navy">
                {SECOND_OPINIONS_CONTENT.approach.processHeading}
              </h3>
            </Reveal>

            <div className="mt-6 divide-y divide-border-default border-y border-border-default bg-bg-card px-6 md:px-10">
              {SECOND_OPINIONS_CONTENT.approach.steps.map((step, index) => (
                <Reveal
                  key={step.number}
                  delay={index * 0.06}
                  className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="md:col-span-2">
                    <span className="tabular-nums font-editorial text-[36px] font-light text-brand-green-text">
                      {step.number}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h4 className="font-editorial text-[25px] font-medium text-brand-navy">
                      {step.title}
                    </h4>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-[16px] leading-[1.7] text-body-text">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04. EXPERIENCE THAT INCLUDES THE HOSPITAL SIDE OF MEDICINE (Independent Section) */}
      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <p className="ilc-eyebrow text-brand-deep-blue">
                {SECOND_OPINIONS_CONTENT.hospitalExperience.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px]">
                {SECOND_OPINIONS_CONTENT.hospitalExperience.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
              {SECOND_OPINIONS_CONTENT.hospitalExperience.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05. WHEN A HOSPITAL STAY IS PART OF THE STORY (Independent Section) */}
      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <p className="ilc-eyebrow text-brand-deep-blue">
                {SECOND_OPINIONS_CONTENT.hospitalStay.eyebrow}
              </p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[42px]">
                {SECOND_OPINIONS_CONTENT.hospitalStay.heading}
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-4 text-[17px] leading-[1.72] text-body-text">
              {SECOND_OPINIONS_CONTENT.hospitalStay.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="font-semibold text-brand-navy">
                {SECOND_OPINIONS_CONTENT.hospitalStay.boldLine}
              </p>
              <div className="pt-2">
                <EditorialButton
                  to={SECOND_OPINIONS_CONTENT.hospitalStay.ctaTo}
                  variant="secondary"
                >
                  {SECOND_OPINIONS_CONTENT.hospitalStay.ctaLabel}
                </EditorialButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06. QUESTIONS ABOUT SECOND OPINIONS AND COMPLEX CARE */}
      <section className="ilc-section bg-bg-blue-tint">
        <Reveal className="mx-auto max-w-[1000px] px-5">
          <div className="mb-10 flex flex-col gap-3">
            <p className="ilc-eyebrow text-brand-deep-blue">Frequently Asked Questions</p>
            <h2 className="font-editorial text-[34px] font-normal leading-[1.15] text-brand-navy sm:text-[44px]">
              {SECOND_OPINIONS_CONTENT.faqHeading}
            </h2>
          </div>

          <FaqAccordion items={SECOND_OPINION_FAQS} defaultOpenFirst />
        </Reveal>
      </section>

      {/* 07. START WITH A CONVERSATION */}
      <section className="ilc-section bg-bg-main">
        <Reveal className="mx-auto max-w-[820px] px-5 text-center flex flex-col items-center gap-6">
          <p className="ilc-eyebrow text-brand-deep-blue">
            {SECOND_OPINIONS_CONTENT.finalInvitation.eyebrow}
          </p>
          <h2 className="font-editorial text-[36px] font-normal leading-[1.14] text-brand-navy sm:text-[48px]">
            {SECOND_OPINIONS_CONTENT.finalInvitation.heading}
          </h2>
          <div className="flex flex-col gap-3 text-[17px] leading-[1.72] text-body-text">
            {SECOND_OPINIONS_CONTENT.finalInvitation.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <EditorialButton
              to={SITE_CONFIG.configurableLinks.secondOpinionConversationCta}
              variant="primary"
            >
              {SECOND_OPINIONS_CONTENT.finalInvitation.primaryCtaLabel}
            </EditorialButton>
            <EditorialButton
              href={SITE_CONFIG.contact.phoneHref}
              variant="secondary"
              showArrow={false}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Call {SITE_CONFIG.contact.phoneDisplay}</span>
            </EditorialButton>
          </div>
        </Reveal>
      </section>
    </>
  );
};
