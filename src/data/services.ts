/**
 * Service data loader.
 *
 * All service content lives in `services.json`. To add a service, add an
 * entry there: it gets a detail page at `/services/<slug>` (or at `path`,
 * if given) and appears in the menu, the services page, the homepage and
 * the "other services" rows automatically.
 *
 * Set `detail` to null for a service whose page is built by hand
 * (Adult Primary Care uses the membership page); give it a `path`.
 *
 * FAQ items can be written out in full or point at a shared FAQ with
 * { "ref": "<faq id>" } from ALL_FAQS in content.ts.
 */
import raw from './services.json';
import { ALL_FAQS } from './content';
import type { FaqEntry } from '../components/FaqAccordion';

export interface ImageRef {
  src: string;
  alt: string;
}

export interface LinkRef {
  label: string;
  to: string;
}

export type ServiceSectionKey = 'overview' | 'focus' | 'process' | 'fit' | 'highlights' | 'faq';

export interface ServiceDetail {
  meta: { title: string; description: string };
  /** Order of the body sections. Sections left out of the list are not shown. */
  sections?: ServiceSectionKey[];
  hero: {
    eyebrow: string;
    heading: string;
    lead: string[];
    image: ImageRef;
    primaryCta?: LinkRef;
  };
  facts?: { value: string; label: string }[];
  overview?: { eyebrow: string; heading: string; paragraphs: string[] };
  atAGlance?: { label: string; value: string }[];
  focus?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    items: { title: string; description: string }[];
  };
  process?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    steps: { title: string; description: string }[];
  };
  fit?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    listLead?: string;
    points: string[];
    closing?: string;
    image?: ImageRef;
  };
  highlights?: {
    tone: 'dark' | 'light';
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    emphasis?: string;
    cta?: LinkRef;
  }[];
  faq?: { heading: string; items: FaqEntry[] };
  cta: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    label?: string;
    to?: string;
  };
}

export interface Service {
  slug: string;
  number: string;
  title: string;
  summary: string;
  menuDescription: string;
  ctaLabel: string;
  /** Where the service lives: `path` from the JSON, or /services/<slug>. */
  to: string;
  image: ImageRef;
  detail: ServiceDetail | null;
}

type RawFaq = FaqEntry | { ref: string };
type RawService = Omit<Service, 'to' | 'detail'> & {
  path?: string;
  detail: (Omit<ServiceDetail, 'faq'> & { faq?: { heading: string; items: RawFaq[] } }) | null;
};

export const DEFAULT_SECTION_ORDER: ServiceSectionKey[] = [
  'overview',
  'focus',
  'process',
  'fit',
  'highlights',
  'faq',
];

const resolveFaq = (item: RawFaq, slug: string): FaqEntry | null => {
  if ('ref' in item) {
    const found = ALL_FAQS.find((f) => f.id === item.ref);
    if (!found && import.meta.env.DEV) {
      console.warn(`[services.json] "${slug}": unknown FAQ ref "${item.ref}"`);
    }
    return found ?? null;
  }
  return item;
};

const toService = (s: RawService): Service => {
  const { path, detail, ...rest } = s;
  return {
    ...rest,
    to: path ?? `/services/${s.slug}`,
    detail: detail
      ? {
          ...detail,
          faq: detail.faq && {
            heading: detail.faq.heading,
            items: detail.faq.items
              .map((item) => resolveFaq(item, s.slug))
              .filter((f): f is FaqEntry => f !== null),
          },
        }
      : null,
  };
};

export const SERVICES: Service[] = (raw.services as RawService[]).map(toService);

if (import.meta.env.DEV) {
  const slugs = new Set<string>();
  for (const s of SERVICES) {
    if (slugs.has(s.slug)) console.warn(`[services.json] duplicate slug "${s.slug}"`);
    slugs.add(s.slug);
    if (!s.detail && !(raw.services as RawService[]).find((r) => r.slug === s.slug)?.path) {
      console.warn(`[services.json] "${s.slug}" has no detail and no path; its link will 404`);
    }
  }
}

/** Services that are rendered by the shared detail template. */
export const DETAIL_SERVICES = SERVICES.filter(
  (s): s is Service & { detail: ServiceDetail } => s.detail !== null
);

export const getServiceBySlug = (slug: string | undefined) =>
  SERVICES.find((s) => s.slug === slug);

export const isServicePath = (pathname: string) =>
  pathname === '/services' ||
  pathname.startsWith('/services/') ||
  SERVICES.some((s) => s.to === pathname && s.detail !== null);
