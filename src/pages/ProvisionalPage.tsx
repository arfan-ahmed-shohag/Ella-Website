import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  ALL_FAQS,
  HOME_CONTENT,
  MEMBERSHIP_CONTENT,
  SEO_METADATA,
  type FaqItem,
} from '../data/content';

export const AllServicesPage: React.FC = () => {
  return (
    <>
      <PageMeta title={SEO_METADATA.services.title} description={SEO_METADATA.services.description} />

      <section className="ilc-section bg-ivory">
        <div className="ilc-container">
          <Reveal immediate yOffset={14} className="max-w-[780px] flex flex-col gap-5">
            <p className="ilc-eyebrow text-gold-ink">CARE AND SERVICES · PROVISIONAL DIRECTORY</p>
            <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px] lg:text-[64px]">
              {HOME_CONTENT.careAndServices.heading}
            </h1>
            <p className="text-[17.5px] leading-[1.72] text-ink">
              {HOME_CONTENT.careAndServices.intro}
            </p>
            <div className="flex items-start gap-3 rounded-editorial border border-hairline bg-surface p-4 text-[14px] text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
              <p>
                Full standalone service directory copy is pending client approval. The summaries
                below preserve approved descriptions from the practice documents.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {HOME_CONTENT.careAndServices.cards.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08} className="h-full">
                <article className="group h-full rounded-editorial border border-hairline bg-surface overflow-hidden">
                  <ImageWithFallback
                    src={card.image.src}
                    alt={card.image.alt}
                    aspectRatioClass="aspect-[16/10]"
                    className="rounded-none"
                    hoverZoom
                  />
                  <div className="p-7 md:p-8 flex flex-col gap-4">
                    <h2 className="font-editorial text-[30px] font-normal leading-tight text-petrol">
                      {card.title}
                    </h2>
                    <p className="text-[16px] leading-[1.7] text-muted">{card.description}</p>
                    <div className="pt-2">
                      <Link
                        to={card.to}
                        className="editorial-link text-[14.5px] font-medium text-petrol"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const WeightHormonePage: React.FC = () => {
  return (
    <>
      <PageMeta
        title={SEO_METADATA.weightHormone.title}
        description={SEO_METADATA.weightHormone.description}
      />

      <section className="ilc-section bg-ivory">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-gold-ink">
                SERVICE OVERVIEW · PENDING FULL CLIENT COPY
              </p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px] lg:text-[62px]">
                Weight &amp; Hormone Management
              </h1>
              <p className="text-[17.5px] leading-[1.72] text-ink">
                Individualized medical guidance for weight management and hormone-related concerns,
                informed by your health history and personal goals.
              </p>
              <div className="flex items-start gap-3 rounded-editorial border border-hairline bg-surface p-4 text-[14.5px] text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                <p>
                  Detailed standalone page copy for Weight &amp; Hormone Management is pending
                  client approval. To learn how this care is integrated into concierge primary care,
                  contact our office or request a complimentary 15-minute Look-See.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="primary"
                >
                  Request Your Free 15-Minute Look-See
                </EditorialButton>
                <EditorialButton
                  href={SITE_CONFIG.contact.phoneHref}
                  variant="secondary"
                  showArrow={false}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.weightHormone.src}
                alt={SITE_CONFIG.images.weightHormone.alt}
                caption={SITE_CONFIG.images.weightHormone.caption}
                aspectRatioClass="aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
                showCaption
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export const HouseCallsHospitalPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title={SEO_METADATA.houseCalls.title}
        description={SEO_METADATA.houseCalls.description}
      />

      <section className="ilc-section bg-ivory">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <Reveal immediate yOffset={14} className="lg:col-span-6 flex flex-col gap-6">
              <p className="ilc-eyebrow text-gold-ink">
                SERVICE OVERVIEW · PENDING FULL CLIENT COPY
              </p>
              <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px] lg:text-[62px]">
                House Calls &amp; Hospital Care
              </h1>
              <p className="text-[17.5px] leading-[1.72] text-ink">
                Additional support for eligible patients who need care at home, as well as physician
                coordination and continuity when a hospital stay occurs.
              </p>
              <div className="rounded-editorial border border-hairline bg-surface p-6 flex flex-col gap-3.5 text-[15.5px] leading-[1.7] text-ink">
                <p className="font-semibold text-petrol">
                  From approved membership &amp; hospital coordination guidance:
                </p>
                <p>
                  Elite Care includes additional house-call support for eligible members, subject to
                  location, medical need and the practice&apos;s arrangements.
                </p>
                <p>
                  When a member is admitted to the hospital, a hospitalist team manages day-to-day
                  inpatient care while Dr. Nussbaum stays involved through coordination with the
                  hospital team, communication with the patient and family, and follow-up after
                  discharge.
                </p>
                <p className="text-[14px] italic text-muted">
                  Full standalone page copy is pending client approval.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <EditorialButton to={SITE_CONFIG.routes.membership} variant="primary">
                  {MEMBERSHIP_CONTENT.hero.primaryCtaLabel}
                </EditorialButton>
                <EditorialButton
                  to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                  variant="secondary"
                >
                  Request Your Free 15-Minute Look-See
                </EditorialButton>
              </div>
            </Reveal>

            <Reveal immediate delay={0.12} yOffset={16} className="lg:col-span-6">
              <ImageWithFallback
                src={SITE_CONFIG.images.houseCalls.src}
                alt={SITE_CONFIG.images.houseCalls.alt}
                caption={SITE_CONFIG.images.houseCalls.caption}
                aspectRatioClass="aspect-[4/3]"
                loading="eager"
                fetchPriority="high"
                showCaption
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'General & Getting Started',
  'Concierge Primary Care & Membership',
  'Second Opinions & Complex Care',
  'Scheduling & Practice Details',
];

export const FaqsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');

  const filteredFaqs =
    selectedCategory === 'All'
      ? ALL_FAQS
      : ALL_FAQS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageMeta title={SEO_METADATA.faqs.title} description={SEO_METADATA.faqs.description} />

      <section className="ilc-section bg-ivory">
        <div className="mx-auto max-w-[1040px] px-5">
          <Reveal immediate yOffset={14} className="flex flex-col gap-5">
            <p className="ilc-eyebrow text-gold-ink">
              FREQUENTLY ASKED QUESTIONS · BRANDON, FL
            </p>
            <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px] lg:text-[64px]">
              Questions about Insight Life Care.
            </h1>
            <p className="max-w-[740px] text-[17px] leading-[1.72] text-muted">
              This provisional FAQ directory gathers all twenty-three questions and answers from
              our approved practice documents while dedicated standalone FAQ page copy awaits final
              client review.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter frequently asked questions by topic"
              className="mt-10 flex flex-wrap gap-2 border-b border-hairline pb-5"
            >
              {FAQ_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-editorial border px-4 py-2 text-[13.5px] font-medium transition-colors ${
                      active
                        ? 'border-petrol bg-petrol text-surface'
                        : 'border-hairline bg-surface text-ink hover:border-petrol'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-editorial border border-hairline bg-surface px-6 py-2 md:px-10">
              <FaqAccordion items={filteredFaqs} theme="light" defaultOpenFirst />
            </div>
          </Reveal>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-editorial border border-hairline bg-beige/65 p-8 sm:flex-row sm:items-center">
            <div className="flex flex-col gap-2">
              <h2 className="font-editorial text-[28px] leading-snug text-petrol">
                Have another question for our team?
              </h2>
              <p className="text-[15.5px] text-muted">
                Call {SITE_CONFIG.contact.phoneDisplay} or request a complimentary 15-minute
                Look-See.
              </p>
            </div>
            <EditorialButton
              to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
              variant="primary"
            >
              Request Your Free 15-Minute Look-See
            </EditorialButton>
          </Reveal>
        </div>
      </section>
    </>
  );
};

interface LegalPlaceholderProps {
  type: 'privacy' | 'terms';
}

export const LegalPlaceholderPage: React.FC<LegalPlaceholderProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  const meta = isPrivacy ? SEO_METADATA.privacyPolicy : SEO_METADATA.termsOfUse;
  const heading = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  return (
    <>
      <PageMeta title={meta.title} description={meta.description} />

      <section className="ilc-section bg-ivory">
        <Reveal immediate yOffset={14} className="mx-auto max-w-[820px] px-5 flex flex-col gap-6 items-start">
          <p className="ilc-eyebrow text-gold-ink">
            PROVISIONAL LEGAL NOTICE · PENDING CLIENT APPROVAL
          </p>
          <h1 className="font-editorial text-[40px] font-light leading-[1.12] text-petrol sm:text-[54px]">
            {heading}
          </h1>
          <div className="rounded-editorial border border-hairline bg-surface p-8 flex flex-col gap-4 text-[16.5px] leading-[1.72] text-ink">
            <p>
              Official legal language for Insight Life Care&apos;s {heading} is pending client and
              legal review prior to public launch.
            </p>
            <p>
              In this design prototype, inquiry forms demonstrate layout and validation only and do
              not transmit or store personal or medical information. Please do not submit private
              medical details or urgent health concerns through website forms. For medical
              emergencies, call 911 or go to the nearest emergency department.
            </p>
            <p className="pt-2 text-[15px] text-muted">
              Questions regarding Insight Life Care may be directed to our Brandon office at{' '}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="tabular-nums font-medium text-petrol underline underline-offset-4"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <EditorialButton to={SITE_CONFIG.routes.contact} variant="secondary">
            Return to Contact Information
          </EditorialButton>
        </Reveal>
      </section>
    </>
  );
};
