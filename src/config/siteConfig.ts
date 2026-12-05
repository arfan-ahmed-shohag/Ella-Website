/**
 * Centralized Site Configuration — Insight Life Care
 *
 * Replace provisional design tokens, URLs, pending client values,
 * and optimized WebP image asset paths here when official assets arrive.
 */

export interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; description?: string }[];
}

export const THEME_TOKENS = {
  colors: {
    primary: 'var(--ilc-primary)',
    primaryDark: 'var(--ilc-primary-dark)',
    primaryHover: 'var(--ilc-primary-hover)',
    ivory: 'var(--ilc-ivory)',
    surface: 'var(--ilc-white)',
    beige: 'var(--ilc-beige)',
    accent: 'var(--ilc-accent)',
    accentText: 'var(--ilc-accent-text)',
    ink: 'var(--ilc-ink)',
    muted: 'var(--ilc-muted)',
    border: 'var(--ilc-border)',
  },
  layout: {
    maxContainerWidth: '1280px',
    horizontalPaddingMin: '20px',
    sectionPaddingDesktop: '80px',
    sectionPaddingTablet: '60px',
    sectionPaddingMobile: '40px',
    editorialBorderRadius: '4px',
  },
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Insight Life Care',
    wordmarkUpper: 'INSIGHT LIFE CARE',
    monogram: 'ILC',
    descriptor: 'Concierge Internal Medicine',
    tagline: 'For the life you want to keep living.',
    locationShort: 'Brandon, Florida',
    copyright: '© 2026 Insight Life Care. All rights reserved.',
    isTemporaryBrand: true,
  },

  physician: {
    fullName: 'Dr. Chris Nussbaum',
    formalName: 'Dr. Chris Nussbaum, MD, FHM',
    credentials: 'MD, FHM',
    practicingSince: '1984',
  },

  contact: {
    phoneDisplay: '(813) 689-2961',
    phoneHref: 'tel:+18136892961',
    staffContactName: 'Victoria',
    address: {
      building: 'West Tower',
      street: '500 Vonderburg Drive, Suite 214',
      streetShort: '500 Vonderburg Dr Ste 214',
      cityStateZip: 'Brandon, FL 33511',
      singleLine: 'West Tower, 500 Vonderburg Drive, Suite 214, Brandon, FL 33511',
    },
    serviceAreas: ['Hillsborough County', 'Pasco County', 'Polk County'],
    serviceAreasText: 'Hillsborough, Pasco and Polk counties',
    region: 'Brandon & Greater Tampa Bay, Florida',
  },

  routes: {
    home: '/',
    physician: '/chris-nussbaum',
    membership: '/concierge-primary-care-membership',
    secondOpinions: '/second-opinions-complex-medical-care',
    contact: '/contact',
    lookSee: '/look-see',
    services: '/services',
    weightHormone: '/services/weight-hormone-management',
    houseCallsHospital: '/services/house-calls-hospital-care',
    faqs: '/faqs',
    privacyPolicy: '/privacy-policy',
    termsOfUse: '/terms-of-use',
  },

  // Configurable destinations pending client confirmation
  configurableLinks: {
    primaryLookSeeCta: '/look-see',
    secondOpinionConversationCta: '/look-see', // Pending confirmation: /contact or /look-see
    googleReviewsProfileUrl: null as string | null, // Set to verified Google Reviews URL once supplied
    verifiedDirectionsUrl: null as string | null, // Set to verified Google Maps directions URL once supplied
  },

  // Pending client business policies, pricing, and configuration notes
  pendingItems: {
    vipCarePriceLabel: 'Membership fee and billing frequency available upon inquiry with the practice.',
    eliteCarePriceLabel: 'Membership fee and billing frequency available upon inquiry with the practice.',
    medicarePolicy:
      'Medicare and insurance participation details are confirmed directly with the practice prior to enrollment. Contact our Brandon office at (813) 689-2961 to review how membership works alongside your existing coverage.',
    officeHours: 'Confirmed directly with the practice — call (813) 689-2961.',
    directionsAndParking:
      'Verified Google Maps directions link and building parking instructions for West Tower (500 Vonderburg Drive) are pending client confirmation.',
    secondOpinionNonMemberPolicy:
      'Second-opinion availability for non-members and any applicable consultation fee are confirmed directly when speaking with the practice.',
    lookSeeFormPlacement:
      'Pending final client confirmation on whether the embedded form appears on Homepage, Contact, dedicated /look-see page, or a combination.',
  },

  // Centralized Optimized WebP Image Assets
  images: {
    // Authentic supplied photograph of Dr. Chris Nussbaum (optimized WebP)
    drNussbaumAuthentic: {
      src: '/assets/images/dr_chris_nussbaum.webp',
      alt: 'Dr. Chris Nussbaum, MD, FHM smiling outdoors along the shoreline',
      caption: 'Dr. Chris Nussbaum, MD, FHM — Internal Medicine Physician',
      isSupplied: true,
    },
    heroLounge: {
      src: '/src/assets/images/hero_concierge_lounge_1796448533775.webp',
      alt: 'Sunlit private concierge wellness lounge with linen seating and Florida daylight',
      caption: 'Representational editorial photography — official Insight Life Care photography pending',
      isSupplied: false,
    },
    primaryCare: {
      src: '/src/assets/images/service_primary_care_1796448533785.webp',
      alt: 'Physician hands resting beside a brushed steel stethoscope and consultation notebook on a walnut desk',
      caption: 'Representational primary care consultation imagery (official portraits pending)',
      isSupplied: false,
    },
    secondOpinions: {
      src: '/src/assets/images/service_second_opinions_1796448534670.webp',
      alt: 'Hands carefully reviewing organized medical folders, diagnostic charts, and notes on a sunlit oak desk',
      caption: 'Representational medical records and diagnostic review imagery',
      isSupplied: false,
    },
    weightHormone: {
      src: '/src/assets/images/service_weight_hormone_1796448535302.webp',
      alt: 'Healthy mature couple smiling and walking together along a sunlit Florida coastal park path',
      caption: 'Representational adult wellness and healthy aging photography',
      isSupplied: false,
    },
    houseCalls: {
      src: '/src/assets/images/service_house_calls_1796448536227.webp',
      alt: 'Quiet sunlit coastal home living room with warm oak table and soft linen furnishings',
      caption: 'Representational home care lifestyle imagery',
      isSupplied: false,
    },
    consultationStudy: {
      src: '/src/assets/images/editorial_consultation_study_1796448537162.webp',
      alt: 'Calm minimalist private study interior with tailored armchair, travertine table, and soft daylight',
      caption: 'Representational consultation environment — official office photography pending',
      isSupplied: false,
    },
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: SITE_CONFIG.routes.home },
  { label: 'About Dr. Nussbaum', to: SITE_CONFIG.routes.physician },
  {
    label: 'Services',
    to: SITE_CONFIG.routes.services,
    children: [
      {
        label: 'Adult Primary Care',
        to: SITE_CONFIG.routes.membership,
        description: 'Personalized concierge internal medicine and ongoing primary care.',
      },
      {
        label: 'Second Opinions & Complex Medical Care',
        to: SITE_CONFIG.routes.secondOpinions,
        description: 'Thoughtful clinical review for complex diagnoses and treatment decisions.',
      },
      {
        label: 'Weight & Hormone Management',
        to: SITE_CONFIG.routes.weightHormone,
        description: 'Individualized medical guidance informed by your health history.',
      },
      {
        label: 'House Calls & Hospital Care',
        to: SITE_CONFIG.routes.houseCallsHospital,
        description: 'Support at home for eligible members and coordinated hospital involvement.',
      },
      {
        label: 'View All Services',
        to: SITE_CONFIG.routes.services,
        description: 'Explore our scope of adult internal medicine care.',
      },
    ],
  },
  { label: 'Membership', to: SITE_CONFIG.routes.membership },
  { label: 'Contact', to: SITE_CONFIG.routes.contact },
];
