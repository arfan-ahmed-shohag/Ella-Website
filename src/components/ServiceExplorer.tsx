import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';
import { SERVICES, type Service } from '../data/services';

export const ServiceCard: React.FC<{ service: Service; showCta?: boolean }> = ({
  service,
  showCta = true,
}) => (
  <Link
    to={service.to}
    className="group flex h-full flex-col overflow-hidden rounded-editorial border border-border-default bg-bg-card transition-[border-color,box-shadow] duration-300 ease-out hover:border-brand-blue/60 hover:shadow-[0_24px_48px_-30px_rgb(11_43_61/0.4)]"
  >
    <div className="relative">
      <ImageWithFallback
        src={service.image.src}
        alt={service.image.alt}
        aspectRatioClass="aspect-[16/9]"
        className="[&>div]:rounded-none [&>div]:border-0"
        hoverZoom
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 tabular-nums text-[12px] font-semibold tracking-[0.16em] text-brand-navy shadow-sm">
        {service.number}
      </span>
    </div>
    <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
      <h3 className="font-editorial text-[26px] font-medium leading-[1.18] sm:text-[30px] text-brand-navy transition-colors duration-300 group-hover:text-brand-deep-blue">
        {service.title}
      </h3>
      <p className="max-w-[520px] text-[15.5px] leading-[1.7] text-body-text">{service.summary}</p>
      {showCta && (
        <span className="mt-auto flex items-center justify-between gap-3 border-t border-border-subtle pt-4 text-[14px] font-semibold text-brand-deep-blue">
          <span>{service.ctaLabel}</span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-default transition-colors duration-300 group-hover:border-brand-deep-blue group-hover:bg-brand-deep-blue group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </span>
      )}
    </div>
  </Link>
);

/** Card grid of every service in services.json. */
export const ServiceExplorer: React.FC<{ excludeSlug?: string; limit?: number }> = ({
  excludeSlug,
  limit,
}) => {
  // With excludeSlug, start from the service after the current one and wrap around,
  // so each detail page suggests a different pair.
  const start = excludeSlug ? SERVICES.findIndex((s) => s.slug === excludeSlug) + 1 : 0;
  const ordered = [...SERVICES.slice(start), ...SERVICES.slice(0, start)];
  const items = ordered.filter((s) => s.slug !== excludeSlug).slice(0, limit);
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      {items.map((service, index) => (
        <Reveal key={service.slug} delay={index * 0.07} className="h-full">
          <ServiceCard service={service} />
        </Reveal>
      ))}
    </div>
  );
};
