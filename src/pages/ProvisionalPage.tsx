import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { FaqAccordion } from '../components/FaqAccordion';
import { Reveal } from '../components/Reveal';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { Breadcrumbs, CtaBand, SectionIntro } from '../components/PageSections';
import { SITE_CONFIG } from '../config/siteConfig';
import { ALL_FAQS, HOME_CONTENT, SEO_METADATA, type FaqItem } from '../data/content';

const PILLARS = [
  {
    value: 'Access',
    text: 'Direct communication with Dr. Nussbaum and same- or next-day appointment availability for members.',
  },
  {
    value: 'Time',
    text: 'Unhurried appointments, so there is room to talk through every question.',
  },
  {
    value: 'Continuity',
    text: 'One physician who knows your history, from routine care to a hospital stay.',
  },
];

export const AllServicesPage: React.FC = () => {
  return (
    <>
      <PageMeta title={SEO_METADATA.services.title} description={SEO_METADATA.services.description} />

      <section className="bg-brand-light-gradient pt-6 pb-14 md:pt-8 md:pb-20">
        <div className="ilc-container">
          <Reveal immediate yOffset={8}>
            <Breadcrumbs items={[{ label: 'Home', to: SITE_CONFIG.routes.home }, { label: 'Services' }]} />
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <Reveal immediate yOffset={14} className="flex flex-col gap-6 lg:col-span-8">
              <p className="ilc-eyebrow text-brand-deep-blue">Care and services · Brandon, FL</p>
              <h1 className="font-editorial text-[40px] font-normal leading-[1.06] tracking-[-0.015em] text-brand-navy sm:text-[54px] lg:text-[68px]">
                {HOME_CONTENT.careAndServices.heading}
              </h1>
            </Reveal>
            <Reveal immediate delay={0.08} yOffset={14} className="lg:col-span-4">
              <p className="text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
                {HOME_CONTENT.careAndServices.intro}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <ServiceExplorer />
        </div>
      </section>

      <section className="ilc-section bg-bg-soft-blue">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="flex flex-col gap-6 lg:col-span-5">
              <SectionIntro
                eyebrow="How it fits together"
                title="Every service sits inside one physician relationship."
                intro="Whether you come for primary care, a second opinion or support during a hospital stay, your care is guided by the same internist who knows your history."
              />
              <div className="pt-1">
                <EditorialButton to={SITE_CONFIG.routes.membership} variant="secondary">
                  Explore Membership Options
                </EditorialButton>
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <dl className="m-0 border-t border-border-default">
                {PILLARS.map((pillar, i) => (
                  <Reveal key={pillar.value} delay={i * 0.07}>
                    <div className="group grid grid-cols-1 gap-2 border-b border-border-default py-7 sm:grid-cols-[200px_1fr] sm:gap-8">
                      <dt className="font-editorial text-[34px] font-normal leading-none text-brand-navy transition-colors duration-300 group-hover:text-brand-deep-blue">
                        {pillar.value}
                      </dt>
                      <dd className="m-0 text-[16.5px] leading-[1.7] text-body-text">{pillar.text}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure where to start?"
        heading="Tell us what is going on, and we will point you in the right direction."
        paragraphs={[
          "Schedule a complimentary 15-minute Look-See with Dr. Nussbaum. There's no pressure to join.",
        ]}
      />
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

  const countFor = (category: 'All' | FaqItem['category']) =>
    category === 'All' ? ALL_FAQS.length : ALL_FAQS.filter((f) => f.category === category).length;

  return (
    <>
      <PageMeta title={SEO_METADATA.faqs.title} description={SEO_METADATA.faqs.description} />

      <section className="bg-brand-light-gradient pt-6 pb-14 md:pt-8 md:pb-16">
        <div className="ilc-container">
          <Reveal immediate yOffset={8}>
            <Breadcrumbs items={[{ label: 'Home', to: SITE_CONFIG.routes.home }, { label: 'FAQs' }]} />
          </Reveal>
          <Reveal immediate yOffset={14} className="mt-8 md:mt-10">
            <SectionIntro
              as="h1"
              eyebrow="Frequently asked questions · Brandon, FL"
              title="Questions about Insight Life Care."
              intro="Answers to common questions about concierge primary care, membership, second opinions and getting started with the practice."
            />
          </Reveal>
        </div>
      </section>

      <section className="ilc-section bg-bg-main">
        <div className="ilc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="ilc-eyebrow ilc-eyebrow-plain mb-4 text-brand-deep-blue">Browse by topic</p>
                <div
                  role="tablist"
                  aria-label="Filter frequently asked questions by topic"
                  className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-border-default lg:px-0"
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
                        className={`group flex shrink-0 items-center justify-between gap-4 whitespace-nowrap rounded-full border px-4 py-2 text-left text-[13.5px] font-medium transition-colors duration-300 lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-b lg:border-border-default lg:px-0 lg:py-4 lg:text-[15px] ${
                          active
                            ? 'border-brand-deep-blue bg-brand-deep-blue text-white lg:bg-transparent lg:text-brand-deep-blue'
                            : 'border-border-default bg-bg-card text-brand-navy hover:border-brand-blue lg:bg-transparent lg:hover:text-brand-deep-blue'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`hidden h-[2px] transition-[width] duration-300 lg:block ${
                              active ? 'w-5 bg-brand-blue' : 'w-0 bg-brand-blue group-hover:w-3'
                            }`}
                          />
                          {category === 'All' ? 'All questions' : category}
                        </span>
                        <span
                          className={`tabular-nums text-[12px] ${
                            active ? 'text-white/80 lg:text-brand-deep-blue' : 'text-placeholder-text'
                          }`}
                        >
                          {countFor(category)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion key={selectedCategory} items={filteredFaqs} defaultOpenFirst />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Still have questions?"
        heading="Have another question for our team?"
        paragraphs={[
          `Call ${SITE_CONFIG.contact.phoneDisplay} or request a complimentary 15-minute Look-See with Dr. Nussbaum.`,
        ]}
      />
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

      <section className="bg-brand-light-gradient pt-6 pb-14 md:pt-8 md:pb-20">
        <div className="ilc-container">
          <Reveal immediate yOffset={8}>
            <Breadcrumbs items={[{ label: 'Home', to: SITE_CONFIG.routes.home }, { label: heading }]} />
          </Reveal>
          <Reveal immediate yOffset={14} className="mt-8 flex max-w-[820px] flex-col items-start gap-6 md:mt-10">
            <SectionIntro as="h1" eyebrow="Legal" title={heading} />
            <div className="flex flex-col gap-4 rounded-editorial border border-border-default bg-bg-card p-6 text-[16.5px] leading-[1.72] text-body-text sm:p-8">
              <p>
                The full {heading} for Insight Life Care is being finalized and will be published
                here.
              </p>
              <p>
                Website inquiry forms currently do not transmit or store personal or medical
                information. Please do not submit private medical details or urgent health concerns through
                website forms. For medical emergencies, call 911 or go to the nearest emergency
                department.
              </p>
              <p className="pt-2 text-[15px]">
                Questions regarding Insight Life Care may be directed to our Brandon office at{' '}
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-brand-deep-blue underline underline-offset-4 transition-colors hover:text-brand-blue-hover tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <EditorialButton to={SITE_CONFIG.routes.contact} variant="secondary">
              Return to Contact Information
            </EditorialButton>
          </Reveal>
        </div>
      </section>
    </>
  );
};
