import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Phone } from 'lucide-react';
import { EditorialButton } from './EditorialButton';
import { FaqAccordion, type FaqEntry } from './FaqAccordion';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import { ServiceExplorer } from './ServiceExplorer';

/* ------------------------------------------------------------------ */
/* Section intro: eyebrow, heading and optional lead paragraph         */
/* ------------------------------------------------------------------ */

interface SectionIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2';
  className?: string;
}

export const SectionIntro: React.FC<SectionIntroProps> = ({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  as: Heading = 'h2',
  className = '',
}) => {
  const centered = align === 'center';
  const dark = tone === 'dark';
  return (
    <div
      className={`flex flex-col gap-4 ${centered ? 'items-center text-center' : ''} ${className}`}
    >
      <p
        className={`ilc-eyebrow ${centered ? 'justify-center' : ''} ${
          dark ? 'text-brand-green-light' : 'text-brand-deep-blue'
        }`}
      >
        {eyebrow}
      </p>
      <Heading
        className={`font-editorial text-[34px] font-normal leading-[1.12] tracking-[-0.01em] sm:text-[44px] lg:text-[52px] ${
          dark ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <div
          className={`text-[16.5px] leading-[1.72] md:text-[18px] ${
            dark ? 'text-white/88' : 'text-body-text'
          } ${centered ? 'max-w-[640px]' : 'max-w-[680px]'}`}
        >
          {intro}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Breadcrumbs                                                          */
/* ------------------------------------------------------------------ */

export interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb">
    <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[13px] text-body-text">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            {item.to && !last ? (
              <Link
                to={item.to}
                className="transition-colors hover:text-brand-deep-blue hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current={last ? 'page' : undefined} className="font-medium text-brand-navy">
                {item.label}
              </span>
            )}
            {!last && <ChevronRight className="h-3.5 w-3.5 text-border-control" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  </nav>
);

/* ------------------------------------------------------------------ */
/* Inner-page hero                                                      */
/* ------------------------------------------------------------------ */

const FACT_COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

interface PageHeroProps {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  lead?: string[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  image?: { src: string; alt: string; caption?: string };
  imgClassName?: string;
  facts?: { value: string; label: string }[];
}

export const PageHero: React.FC<PageHeroProps> = ({
  crumbs,
  eyebrow,
  title,
  lead = [],
  actions,
  aside,
  image,
  imgClassName = 'object-cover',
  facts,
}) => (
  <section className="bg-brand-light-gradient pt-6 pb-14 md:pt-8 md:pb-20 lg:pb-24">
    <div className="ilc-container">
      <Reveal immediate yOffset={8}>
        <Breadcrumbs items={crumbs} />
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-12 md:mt-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal immediate yOffset={14} className="flex min-w-0 flex-col gap-6 lg:col-span-6">
          <p className="ilc-eyebrow text-brand-deep-blue">{eyebrow}</p>
          <h1 className="font-editorial text-[40px] font-normal leading-[1.06] tracking-[-0.015em] text-brand-navy sm:text-[54px] lg:text-[62px] xl:text-[68px]">
            {title}
          </h1>
          {lead.length > 0 && (
            <div className="flex max-w-[580px] flex-col gap-4 text-[16.5px] leading-[1.72] text-body-text md:text-[18px]">
              {lead.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {actions && <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">{actions}</div>}
        </Reveal>

        <Reveal immediate delay={0.12} yOffset={18} className="min-w-0 lg:col-span-6">
          {aside ??
            (image && (
              <div>
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  caption={image.caption}
                  showCaption={Boolean(image.caption)}
                  aspectRatioClass="aspect-[4/3] lg:aspect-[5/4]"
                  imgClassName={imgClassName}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            ))}
        </Reveal>
      </div>

      {facts && facts.length > 0 && (
        <Reveal delay={0.1}>
          <dl
            className={`mt-12 grid grid-cols-1 border-t border-border-default md:mt-16 ${
              FACT_COLS[facts.length] ?? 'sm:grid-cols-3'
            }`}
          >
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`flex flex-col gap-1.5 py-5 sm:py-6 ${
                  i > 0 ? 'border-t border-border-default sm:border-t-0 sm:border-l sm:pl-6 lg:pl-8' : ''
                }`}
              >
                <dt className="order-2 text-[12px] font-medium uppercase leading-snug tracking-[0.14em] text-body-text">
                  {fact.label}
                </dt>
                <dd className="order-1 m-0 font-editorial text-[38px] font-normal leading-none text-brand-navy tabular-nums lg:text-[44px]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Numbered process steps (horizontal on desktop, vertical on mobile)  */
/* ------------------------------------------------------------------ */

export const ProcessSteps: React.FC<{ steps: { title: string; description: string }[] }> = ({
  steps,
}) => (
  <ol
    className={`m-0 grid list-none grid-cols-1 gap-0 p-0 md:grid-cols-2 ${
      steps.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
    }`}
  >
    {steps.map((step, index) => (
      <li key={step.title} className="group relative">
        <Reveal delay={index * 0.07} className="h-full">
          <div className="relative flex h-full flex-col gap-3 border-l border-border-default py-6 pl-6 pr-2 transition-colors duration-300 md:pr-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-7 h-[9px] w-[9px] rounded-full border border-brand-blue bg-bg-main transition-colors duration-300 group-hover:bg-brand-blue lg:-top-[5px] lg:left-0"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 hidden h-[2px] w-0 bg-brand-blue transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full lg:block"
            />
            <span className="tabular-nums font-editorial text-[15px] font-semibold tracking-[0.08em] text-brand-green-text">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-editorial text-[24px] font-medium leading-[1.2] text-brand-navy">
              {step.title}
            </h3>
            <p className="text-[15.5px] leading-[1.68] text-body-text">{step.description}</p>
          </div>
        </Reveal>
      </li>
    ))}
  </ol>
);

/* ------------------------------------------------------------------ */
/* Two-column FAQ section                                               */
/* ------------------------------------------------------------------ */

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  items: FaqEntry[];
  className?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  eyebrow = 'Frequently asked questions',
  heading,
  items,
  className = 'bg-bg-soft-blue',
}) => (
  <section className={`ilc-section ${className}`}>
    <div className="ilc-container">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <SectionIntro eyebrow={eyebrow} title={heading} />
            <div className="flex flex-col gap-4 border-t border-border-default pt-6 text-[15.5px] text-body-text">
              <p>
                Still have a question? Our team is happy to help by phone.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-brand-deep-blue transition-colors hover:text-brand-blue-hover"
                >
                  <Phone className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <Link
                  to={SITE_CONFIG.routes.faqs}
                  className="editorial-link editorial-link-blue font-medium text-brand-deep-blue hover:text-brand-blue-hover"
                >
                  <span>All FAQs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <FaqAccordion items={items} defaultOpenFirst />
        </Reveal>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Related services row                                                 */
/* ------------------------------------------------------------------ */

export const RelatedServices: React.FC<{ currentSlug?: string; className?: string }> = ({
  currentSlug,
  className = 'bg-bg-main',
}) => (
  <section className={`ilc-section ${className}`}>
    <div className="ilc-container">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionIntro eyebrow="More care at Insight Life Care" title="Explore other services." />
        </Reveal>
        <Reveal delay={0.05}>
          <Link
            to={SITE_CONFIG.routes.services}
            className="editorial-link editorial-link-blue text-[15px] font-medium text-brand-deep-blue hover:text-brand-blue-hover"
          >
            <span>View all services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-10 md:mt-12">
        <ServiceExplorer excludeSlug={currentSlug} limit={2} />
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* Dark call-to-action band                                             */
/* ------------------------------------------------------------------ */

interface CtaBandProps {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaTo?: string;
  className?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  eyebrow,
  heading,
  paragraphs,
  ctaLabel = 'Request Your Free 15-Minute Look-See',
  ctaTo = SITE_CONFIG.configurableLinks.primaryLookSeeCta,
  className = 'bg-bg-main',
}) => (
  <section className={`ilc-section ${className}`}>
    <div className="ilc-container">
      <Reveal>
        <div className="ilc-band-dark overflow-hidden rounded-[20px] px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <p className="ilc-eyebrow text-brand-green-light">{eyebrow}</p>
              <h2 className="font-editorial text-[34px] font-normal leading-[1.1] tracking-[-0.01em] text-white sm:text-[44px] lg:text-[52px]">
                {heading}
              </h2>
              <div className="flex max-w-[560px] flex-col gap-3 text-[16.5px] leading-[1.72]">
                {paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
              <EditorialButton to={ctaTo} variant="light" className="w-full sm:w-auto">
                {ctaLabel}
              </EditorialButton>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="group inline-flex items-center gap-3 text-white lg:flex-row-reverse"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green/15">
                  <Phone className="h-4 w-4 text-brand-green" aria-hidden="true" />
                </span>
                <span className="flex flex-col lg:items-end">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    Or call the practice
                  </span>
                  <span className="font-editorial text-[26px] leading-tight tabular-nums">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
