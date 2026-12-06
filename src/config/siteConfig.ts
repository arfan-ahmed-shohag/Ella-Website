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
    brandBlue: 'var(--ilc-blue)',
    brandBlueHover: 'var(--ilc-blue-hover)',
    brandGreen: 'var(--ilc-green)',
    brandNavy: 'var(--ilc-navy)',
    deepBlue: 'var(--ilc-deep-blue)',
    bodyText: 'var(--ilc-body)',
    placeholderText: 'var(--ilc-placeholder)',
    mainBg: 'var(--ilc-bg-main)',
    softBlueBg: 'var(--ilc-bg-soft-blue)',
    softGreenBg: 'var(--ilc-bg-soft-green)',
    cardBg: 'var(--ilc-bg-card)',
    border: 'var(--ilc-border)',
    subtleBorder: 'var(--ilc-border-subtle)',
  },
  layout: {
    maxContainerWidth: '1280px',
    horizontalPaddingMin: '20px',
    sectionPaddingDesktop: '80px',
    sectionPaddingTablet: '60px',
    sectionPaddingMobile: '40px',
    editorialBorderRadius: 'var(--ilc-radius)',
  },
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Insight Life Care',
    wordmarkUpper: 'INSIGHT LIFE CARE',
    monogram: 'ILC',
    descriptor: 'Concierge Medical Centers',
    tagline: 'For the life you want to keep living.',
    locationShort: 'Brandon, Florida',
    copyright: '© 2026 Insight Life Care. All rights reserved.',
    logoSrc: '/assets/aistudio/image_f6b1d92c.png',
    isTemporaryBrand: false,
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

  // Locally served WebP photos. Each sourced photo notes its original page.
  images: {
    drNussbaumAuthentic: {
      src: '/assets/images/dr_chris_nussbaum.webp',
      alt: 'Dr. Chris Nussbaum, MD, FHM smiling outdoors along the shoreline',
      caption: 'Dr. Chris Nussbaum, MD, FHM — Internal Medicine Physician',
    },
    // https://www.insightlifecare.com/chris-nussbaum
    physicianPortrait: {
      src: '/assets/images/physician-portrait.webp',
      alt: 'Dr. Chris Nussbaum smiling in black Insight Life Care scrubs',
      caption: 'Dr. Chris Nussbaum, MD, FHM — Internal Medicine Physician',
    },
    // https://www.insightlifecare.com/
    doctorExam: {
      src: '/assets/images/doctor-exam.webp',
      alt: 'Dr. Chris Nussbaum examining a patient with a stethoscope',
    },
    // https://www.insightlifecare.com/contact
    contactPhone: {
      src: '/assets/images/contact-phone.webp',
      alt: 'A woman smiling as she talks on the phone and holds a mug',
    },
    // https://www.insightlifecare.com/services
    primaryCare: {
      src: '/assets/images/primary-care.webp',
      alt: 'A clinician examining a woman’s neck in an exam room',
    },
    secondOpinions: {
      src: '/assets/images/specialist-consultation.webp',
      alt: 'A clinician discussing paperwork on a clipboard during a consultation',
    },
    nutritionPlanning: {
      src: '/assets/images/nutrition-planning.webp',
      alt: 'A nutrition planner surrounded by prepared meals and fruit',
    },
    hormoneConsultation: {
      src: '/assets/images/hormone-consultation.webp',
      alt: 'A clinician in a white coat meeting with an older man across a desk',
    },
    seniorCouple: {
      src: '/assets/images/senior-couple.webp',
      alt: 'An older couple smiling together',
    },
    // https://www.insightlifecare.com/concierge-medicine/house-calls
    houseCalls: {
      src: '/assets/images/house-calls.webp',
      alt: 'A clinician in blue scrubs talking with an older man on a sofa',
    },
    // https://www.insightlifecare.com/about
    conciergeCare: {
      src: '/assets/images/concierge-care.webp',
      alt: 'A clinician in a white coat holding another person’s hands',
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
