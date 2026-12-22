import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { EditorialButton } from '../components/EditorialButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Reveal } from '../components/Reveal';
import {
  CtaBand,
  FaqSection,
  PageHero,
  ProcessSteps,
  RelatedServices,
  SectionIntro,
} from '../components/PageSections';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  DEFAULT_SECTION_ORDER,
  getServiceBySlug,
  type Service,
  type ServiceDetail,
  type ServiceSectionKey,
} from '../data/services';

type SectionProps = { detail: ServiceDetail; bg: string };

/* ---------------- Section renderers (each returns null when its data is missing) ---------------- */

const OverviewSection: React.FC<SectionProps> = ({ detail, bg }) => {
  const { overview, atAGlance } = detail;
  if (!overview) return null;
  const hasAside = Boolean(atAGlance?.length);
  return (
    <section className={`ilc-section ${bg}`}>
      <div className="ilc-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className={`flex flex-col gap-6 ${hasAside ? 'lg:col-span-7' : 'lg:col-span-9'}`}>
            <SectionIntro eyebrow={overview.eyebrow} title={overview.heading} />
            <div className="flex flex-col gap-5 text-[17px] leading-[1.75] text-body-text">
              {overview.paragraphs.map((p, i) => (
                <p
                  key={p}
                  className={
                    i === 0
                      ? 'font-editorial text-[23px] leading-[1.45] text-brand-navy sm:text-[25px]'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          {hasAside && (
            <Reveal delay={0.1} className="lg:col-span-5">
              <aside className="rounded-editorial border border-border-default bg-bg-card p-6 shadow-ilc-card sm:p-8 lg:sticky lg:top-28">
                <p className="ilc-eyebrow ilc-eyebrow-plain text-brand-deep-blue">At a glance</p>
                <dl className="mt-5 divide-y divide-border-default border-y border-border-default">
                  {atAGlance!.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-4"
                    >
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-body-text sm:pt-0.5">
                        {row.label}
                      </dt>
                      <dd className="m-0 text-[15.5px] font-medium leading-snug text-brand-navy">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <EditorialButton
                  to={SITE_CONFIG.routes.membership}
                  variant="secondary"
                  className="mt-6 w-full"
                >
                  Compare Membership Options
                </EditorialButton>
              </aside>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};

const FocusSection: React.FC<SectionProps> = ({ detail, bg }) => {
  const { focus } = detail;
  if (!focus?.items.length) return null;
  return (
    <section className={`ilc-section ${bg}`}>
      <div className="ilc-container">
        <Reveal>
          <SectionIntro eyebrow={focus.eyebrow} title={focus.heading} intro={focus.intro} />
        </Reveal>
        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-2 lg:gap-7 ${
            focus.items.length % 3 === 0 || focus.items.length === 5 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {focus.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className="h-full">
              <article className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-editorial border border-border-default bg-bg-card p-7 transition-[border-color,box-shadow] duration-300 ease-out hover:border-brand-blue/60 hover:shadow-[0_24px_48px_-30px_rgb(11_43_61/0.4)] sm:p-9">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
                <span className="tabular-nums font-editorial text-[40px] font-light leading-none text-brand-blue">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-editorial text-[26px] font-medium leading-[1.2] text-brand-navy sm:text-[28px]">
                  {item.title}
                </h3>
                <p className="text-[16px] leading-[1.7] text-body-text">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection: React.FC<SectionProps> = ({ detail, bg }) => {
  const { process } = detail;
  if (!process?.steps.length) return null;
  return (
    <section className={`ilc-section ${bg}`}>
      <div className="ilc-container">
        <Reveal>
          <SectionIntro eyebrow={process.eyebrow} title={process.heading} intro={process.intro} />
        </Reveal>
        <div className="mt-10 md:mt-14">
          <ProcessSteps steps={process.steps} />
        </div>
      </div>
    </section>
  );
};

const FitSection: React.FC<SectionProps> = ({ detail, bg }) => {
  const { fit } = detail;
  if (!fit?.points.length) return null;

  const list = (
    <>
      {fit.listLead && (
        <p className="ilc-eyebrow ilc-eyebrow-plain mb-5 text-brand-deep-blue">{fit.listLead}</p>
      )}
      <ul className="m-0 flex list-none flex-col border-t border-border-default p-0">
        {fit.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-4 border-b border-border-default py-4 text-[16.5px] leading-[1.6] text-brand-navy"
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bg-soft-green text-brand-green-text">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      {fit.closing && (
        <p className="mt-6 text-[15.5px] italic leading-[1.7] text-body-text">{fit.closing}</p>
      )}
    </>
  );

  return (
    <section className={`ilc-section ${bg}`}>
      <div className="ilc-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <SectionIntro eyebrow={fit.eyebrow} title={fit.heading} intro={fit.intro} />
            {fit.image && (
              <div className="mt-2">
                <ImageWithFallback
                  src={fit.image.src}
                  alt={fit.image.alt}
                  aspectRatioClass="aspect-[4/3]"
                />
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:pt-2">
            {list}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const HighlightsSection: React.FC<SectionProps> = ({ detail, bg }) => {
  const { highlights } = detail;
  if (!highlights?.length) return null;
  return (
    <section className={`ilc-section ${bg}`}>
      <div className="ilc-container">
        <div className={`grid grid-cols-1 gap-6 lg:gap-8 ${highlights.length > 1 ? 'lg:grid-cols-2' : ''}`}>
          {highlights.map((h, i) => {
            const dark = h.tone === 'dark';
            return (
              <Reveal key={h.heading} delay={i * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col gap-5 overflow-hidden rounded-[20px] p-8 sm:p-10 lg:p-12 ${
                    dark ? 'ilc-band-dark' : 'border border-border-default bg-bg-card'
                  }`}
                >
                  <p className={`ilc-eyebrow ${dark ? 'text-brand-green-light' : 'text-brand-deep-blue'}`}>
                    {h.eyebrow}
                  </p>
                  <h2
                    className={`font-editorial text-[32px] font-normal leading-[1.12] sm:text-[40px] ${
                      dark ? 'text-white' : 'text-brand-navy'
                    }`}
                  >
                    {h.heading}
                  </h2>
                  <div className={`flex flex-col gap-4 text-[16.5px] leading-[1.72] ${dark ? '' : 'text-body-text'}`}>
                    {h.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {h.emphasis && (
                      <p className={`font-semibold ${dark ? 'text-white' : 'text-brand-navy'}`}>
                        {h.emphasis}
                      </p>
                    )}
                  </div>
                  {h.cta && (
                    <div className="mt-auto pt-2">
                      <EditorialButton to={h.cta.to} variant={dark ? 'light' : 'secondary'}>
                        {h.cta.label}
                      </EditorialButton>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FaqBlock: React.FC<SectionProps> = ({ detail, bg }) =>
  detail.faq?.items.length ? (
    <FaqSection heading={detail.faq.heading} items={detail.faq.items} className={bg} />
  ) : null;

const SECTION_RENDERERS: Record<ServiceSectionKey, React.FC<SectionProps>> = {
  overview: OverviewSection,
  focus: FocusSection,
  process: ProcessSection,
  fit: FitSection,
  highlights: HighlightsSection,
  faq: FaqBlock,
};

const BACKGROUNDS = ['bg-bg-main', 'bg-bg-soft-blue'];

/* ---------------- Template ---------------- */

export const ServiceDetailTemplate: React.FC<{ service: Service & { detail: ServiceDetail } }> = ({
  service,
}) => {
  const { detail } = service;
  const order = (detail.sections ?? DEFAULT_SECTION_ORDER).filter((key) => {
    // Keep only sections that have content, so backgrounds alternate correctly.
    switch (key) {
      case 'overview':
        return Boolean(detail.overview);
      case 'focus':
        return Boolean(detail.focus?.items.length);
      case 'process':
        return Boolean(detail.process?.steps.length);
      case 'fit':
        return Boolean(detail.fit?.points.length);
      case 'highlights':
        return Boolean(detail.highlights?.length);
      case 'faq':
        return Boolean(detail.faq?.items.length);
      default:
        return false;
    }
  });
  const primaryCta = detail.hero.primaryCta ?? {
    label: 'Request Your Free 15-Minute Look-See',
    to: SITE_CONFIG.configurableLinks.primaryLookSeeCta,
  };
  const relatedBg = BACKGROUNDS[order.length % 2];

  return (
    <>
      <PageMeta title={detail.meta.title} description={detail.meta.description} />

      <PageHero
        crumbs={[
          { label: 'Home', to: SITE_CONFIG.routes.home },
          { label: 'Services', to: SITE_CONFIG.routes.services },
          { label: service.title },
        ]}
        eyebrow={detail.hero.eyebrow}
        title={detail.hero.heading}
        lead={detail.hero.lead}
        image={detail.hero.image}
        facts={detail.facts}
        actions={
          <>
            <EditorialButton to={primaryCta.to}>{primaryCta.label}</EditorialButton>
            <EditorialButton href={SITE_CONFIG.contact.phoneHref} variant="secondary" showArrow={false}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
            </EditorialButton>
          </>
        }
      />

      {order.map((key, i) => {
        const Section = SECTION_RENDERERS[key];
        return <Section key={key} detail={detail} bg={BACKGROUNDS[i % 2]} />;
      })}

      <RelatedServices currentSlug={service.slug} className={relatedBg} />

      <CtaBand
        className={`${relatedBg} pt-0 md:pt-0 lg:pt-0`}
        eyebrow={detail.cta.eyebrow}
        heading={detail.cta.heading}
        paragraphs={detail.cta.paragraphs}
        ctaLabel={detail.cta.label}
        ctaTo={detail.cta.to}
      />
    </>
  );
};

/** Renders the service for a fixed slug (used for services with a custom `path`). */
export const ServiceDetailBySlug: React.FC<{ slug: string }> = ({ slug }) => {
  const service = getServiceBySlug(slug);
  if (!service?.detail) return <Navigate to={SITE_CONFIG.routes.services} replace />;
  return <ServiceDetailTemplate service={service as Service & { detail: ServiceDetail }} />;
};

/** Route element for /services/:slug. */
export const ServiceDetailRoute: React.FC = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  if (!service) return <Navigate to={SITE_CONFIG.routes.services} replace />;
  // A service with its own path (or its own hand-built page) is served there.
  if (service.to !== `/services/${service.slug}` || !service.detail) {
    return <Navigate to={service.to} replace />;
  }
  return <ServiceDetailTemplate service={service as Service & { detail: ServiceDetail }} />;
};
