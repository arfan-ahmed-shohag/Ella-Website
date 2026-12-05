import { SITE_CONFIG } from '../config/siteConfig';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPendingPolicy?: boolean;
  category: 'General & Getting Started' | 'Concierge Primary Care & Membership' | 'Second Opinions & Complex Care' | 'Scheduling & Practice Details';
}

export interface PatientReview {
  id: string;
  author: string;
  stars: number;
  text: string;
}

export const SEO_METADATA = {
  home: {
    title: 'Concierge Internal Medicine in Brandon, FL | Insight Life Care',
    description:
      'Looking for a concierge doctor in Brandon, FL? Insight Life Care offers personalized internal medicine, primary care and direct physician access across Greater Tampa Bay.',
  },
  membership: {
    title: 'Concierge Primary Care in Brandon, FL | Insight Life Care',
    description:
      'Looking for a concierge doctor in Brandon, FL? Explore personalized adult primary care, direct physician access and membership options with Dr. Chris Nussbaum.',
  },
  physician: {
    title: 'Dr. Chris Nussbaum, MD, FHM | Internist in Brandon, FL',
    description:
      'Meet Dr. Chris Nussbaum, an experienced internist in Brandon, FL. Learn about his approach to internal medicine, complex diagnoses and connected patient care.',
  },
  secondOpinions: {
    title: 'Second Opinions & Complex Medical Care in Brandon, FL | Insight Life Care',
    description:
      'Need a second medical opinion in Brandon, FL? Dr. Chris Nussbaum offers thoughtful internal medicine review for complex diagnoses, multiple conditions and difficult medical decisions.',
  },
  contact: {
    title: 'Contact Insight Life Care | Concierge Doctor in Brandon, FL',
    description:
      'Contact Insight Life Care in Brandon, FL. Request a complimentary 15-minute Look-See with Dr. Chris Nussbaum and learn about concierge internal medicine.',
  },
  lookSee: {
    title: 'Request Your Free 15-Minute Look-See | Insight Life Care',
    description:
      'Request a complimentary 15-minute Look-See introductory conversation with Dr. Chris Nussbaum at Insight Life Care in Brandon, FL.',
  },
  faqs: {
    title: 'Frequently Asked Questions | Insight Life Care',
    description:
      'Find answers to common questions about concierge primary care, membership options, second opinions, and scheduling at Insight Life Care in Brandon, FL.',
  },
  services: {
    title: 'Care and Services | Insight Life Care in Brandon, FL',
    description:
      'Explore personalized adult primary care, second opinions, weight and hormone guidance, and coordinated care at Insight Life Care.',
  },
  weightHormone: {
    title: 'Weight & Hormone Management | Insight Life Care',
    description:
      'Individualized medical guidance for weight management and hormone-related concerns at Insight Life Care in Brandon, FL.',
  },
  houseCalls: {
    title: 'House Calls & Hospital Care | Insight Life Care',
    description:
      'Learn about house-call support for eligible Elite Care members and physician coordination during hospital stays at Insight Life Care.',
  },
  privacyPolicy: {
    title: 'Privacy Policy | Insight Life Care',
    description: 'Privacy Policy notice for Insight Life Care in Brandon, FL.',
  },
  termsOfUse: {
    title: 'Terms of Use | Insight Life Care',
    description: 'Terms of Use notice for Insight Life Care in Brandon, FL.',
  },
};

export const HOME_CONTENT = {
  hero: {
    eyebrow: 'CONCIERGE INTERNAL MEDICINE · BRANDON, FL',
    headingPrefix: 'Your health should help you ',
    headingItalic: 'live your life,',
    headingSuffix: ' not become your life.',
    paragraphs: [
      'Personalized concierge internal medicine and primary care for adults in Brandon and the Greater Tampa Bay area.',
      'Get the time, attention and continuity of care to understand your health, make informed decisions and feel supported along the way.',
    ],
    ctaLabel: 'Request Your Free 15-Minute Look-See',
    ctaTo: SITE_CONFIG.configurableLinks.primaryLookSeeCta,
    statusText: 'Now welcoming new patients.',
  },
  whoWeHelp: {
    eyebrow: 'WHO WE HELP',
    heading: 'Care that takes the whole picture into account.',
    intro:
      'Sometimes, getting the care you need means having a physician who has the time to understand more than the immediate problem.',
    cards: [
      {
        number: '01',
        title: 'You want more time with your doctor',
        description:
          'You have questions, concerns and decisions to make. You want a physician who listens and gives your health the attention it deserves.',
      },
      {
        number: '02',
        title: "You're managing more than one health concern",
        description:
          'You may be seeing several specialists, managing medications or trying to connect the dots between different diagnoses.',
      },
      {
        number: '03',
        title: 'You want to be proactive about your health',
        description:
          'You want to understand your risks, make thoughtful choices and take steps that support your health for the years ahead.',
      },
      {
        number: '04',
        title: 'You want a physician who knows your story',
        description:
          'You value a consistent relationship with a doctor who understands your history and can help guide your care as your needs change.',
      },
    ],
  },
  meetPhysician: {
    eyebrow: 'MEET THE PHYSICIAN',
    heading: 'A physician who looks beyond the obvious.',
    physicianName: 'Dr. Chris Nussbaum, MD, FHM',
    paragraphs: [
      'Dr. Nussbaum has practiced internal medicine since 1984. His experience spans adult primary care, hospital medicine and the complex decisions that come with managing health over time.',
      'He believes good medicine starts with listening, asking the right questions and understanding the person behind the symptoms.',
      'For patients with complicated medical histories or concerns that have not been fully resolved, that perspective can make an important difference.',
    ],
    ctaLabel: 'Get to Know Dr. Nussbaum',
    ctaTo: SITE_CONFIG.routes.physician,
  },
  careAndServices: {
    eyebrow: 'CARE AND SERVICES',
    heading: 'Thoughtful care for the health questions that matter.',
    intro:
      'From everyday primary care to more complex medical concerns, Insight Life Care brings a connected approach to your health.',
    cards: [
      {
        title: 'Adult Primary Care',
        description:
          'Personalized care, preventive screenings and ongoing guidance for the health concerns and decisions that arise throughout adulthood.',
        ctaLabel: 'Explore Primary Care',
        to: SITE_CONFIG.routes.membership,
        image: SITE_CONFIG.images.primaryCare,
      },
      {
        title: 'Second Opinions & Complex Diagnosis',
        description:
          "When a diagnosis is unclear or the pieces of your medical history don't seem to fit together, a fresh, thoughtful review can help you understand your options.",
        ctaLabel: 'Explore Second Opinions',
        to: SITE_CONFIG.routes.secondOpinions,
        image: SITE_CONFIG.images.secondOpinions,
      },
      {
        title: 'Weight & Hormone Management',
        description:
          'Individualized medical guidance for weight management and hormone-related concerns, informed by your health history and personal goals.',
        ctaLabel: 'Explore Weight & Hormone Care',
        to: SITE_CONFIG.routes.weightHormone,
        image: SITE_CONFIG.images.weightHormone,
      },
      {
        title: 'House Calls & Hospital Care',
        description:
          'Additional support for eligible patients who need care at home, as well as physician coordination and continuity when a hospital stay occurs.',
        ctaLabel: 'Explore House Calls & Hospital Care',
        to: SITE_CONFIG.routes.houseCallsHospital,
        image: SITE_CONFIG.images.houseCalls,
      },
    ],
    moreButtonLabel: 'View More Services',
    moreButtonTo: SITE_CONFIG.routes.services,
  },
  membership: {
    eyebrow: 'THE MEMBERSHIP',
    heading: 'A more connected relationship with your physician.',
    intro:
      "Concierge medicine is about more than having a doctor's number. It's about having a physician who knows your health history, has time to understand your concerns and can help you navigate your care.",
    themes: [
      {
        number: '01',
        title: 'Direct physician access',
        description:
          'Direct communication with your physician—including 24/7 access as outlined in your membership agreement—alongside same-day or next-day appointment availability.',
      },
      {
        number: '02',
        title: 'More time and personalized attention',
        description:
          'Unhurried appointments built around personalized preventive and primary care, supported by telemedicine and remote monitoring when appropriate.',
      },
      {
        number: '03',
        title: 'Continuity and coordinated care',
        description:
          'Coordination with specialists and other healthcare providers, continued physician involvement during hospital stays, and house calls with eligible Elite Care membership.',
      },
    ],
    closingLine: 'The right membership depends on the level of access and services that best fit your needs.',
    ctaLabel: 'Explore Membership Options',
    ctaTo: SITE_CONFIG.routes.membership,
  },
  patientExperiences: {
    eyebrow: 'PATIENT EXPERIENCES',
    heading: 'What patients value about their care.',
    intro:
      'A good physician relationship is built over time. Here are a few words patients have shared about their experiences with Insight Life Care.',
    ctaLabel: 'Read More Patient Reviews',
  },
  practicalDetails: {
    eyebrow: 'PRACTICAL DETAILS',
    heading: 'Care in Brandon, serving Greater Tampa Bay.',
    intro:
      'Insight Life Care is based in Brandon, Florida, and serves patients across Hillsborough, Pasco and Polk counties.',
    ctaLabel: 'Contact Insight Life Care',
    ctaTo: SITE_CONFIG.routes.contact,
    faqHeading: 'A few questions you may have',
    faqLinkLabel: 'Visit Our Frequently Asked Questions',
    faqLinkTo: SITE_CONFIG.routes.faqs,
  },
  finalInvitation: {
    eyebrow: 'FINAL INVITATION',
    heading: "Let's start with a conversation.",
    paragraphs: [
      'Choosing a physician is personal. You should have the opportunity to ask questions, learn how the practice works and decide whether the relationship feels right.',
      "Schedule a complimentary 15-minute Look-See with Dr. Nussbaum. There's no pressure to join.",
    ],
    followUpNote: 'Once you submit your details, we will contact you to arrange a convenient time.',
  },
};

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'kristan-long',
    author: 'Kristan Long',
    stars: 5,
    text: 'Dr. Nussbaum & Victoria are ROCKSTARS!!!! i have been a patient since January 2026. I feel blessed to have found this practice. After a very a time of serious health issues and seeing many doctors and getting no answers, I feel seen, I feel heard and I feel cared for. I get answers. I get appropriate treatment. I get responses, not in weeks, in hours. I have a medical team who cares about me',
  },
  {
    id: 'shiv-kunapuli',
    author: 'Shiv Kunapuli',
    stars: 5,
    text: 'I can’t recommend Dr. Chris Nussbaum highly enough. At my first appointment, he spent an hour and a half going through my entire medical history in detail — something I’ve rarely experienced with any physician. I have a complicated, chronic case involving multiple specialists over many years, and he was the first doctor in a long time to actually sit with the whole picture instead of just the piece in front of him',
  },
  {
    id: 'debbie-hock',
    author: 'Debbie Hock',
    stars: 5,
    text: 'It’s so comforting to know that you have a doctor that you can call 24 seven and he’s always there for you. He’s a great physician and he spends time with you. We have been a patient of Dr. Nussbaum for eight years now and he’s always been there for us',
  },
];

export const MEMBERSHIP_CONTENT = {
  hero: {
    eyebrow: 'CONCIERGE PRIMARY CARE · BRANDON, FL',
    heading: 'A more personal approach to primary care.',
    paragraphs: [
      'Good primary care takes more than a few minutes and a quick look at your chart. It takes time to understand your health, listen to your concerns and make decisions with the full picture in mind.',
      'At Insight Life Care, Dr. Chris Nussbaum provides membership-based concierge internal medicine for adults in Brandon and the Greater Tampa Bay area. You have a physician who knows your history, makes time for your questions and remains involved as your health needs change.',
    ],
    primaryCtaLabel: 'Explore Membership Options',
    secondaryCtaLabel: 'Request Your Free 15-Minute Look-See',
  },
  listening: {
    eyebrow: 'PRIMARY CARE THAT STARTS WITH LISTENING',
    heading: 'Your health deserves more than a rushed appointment.',
    paragraphs: [
      "Most people don't have just one health question. There may be a new symptom, a medication that isn't working as expected, a family history worth discussing or several specialists looking at different parts of the same problem.",
      'When appointments are brief and care is fragmented, it can be difficult to step back and understand how everything fits together.',
      'Dr. Nussbaum approaches internal medicine by looking at the whole picture. He takes the time to understand your medical history, ask the questions that matter and help you make informed decisions about your care.',
      "Whether you're managing an ongoing condition, staying ahead of potential health concerns or simply looking for a physician who knows you, the relationship is built around continuity.",
    ],
  },
  primaryCareIncludes: {
    eyebrow: 'WHAT ADULT PRIMARY CARE INCLUDES',
    heading: 'Care for the everyday questions—and the ones that take more thought.',
    intro:
      "Your primary care needs will change over time. The aim is to have a physician who understands where you've been and can help you decide what comes next.",
    services: [
      {
        number: '01',
        title: 'Preventive care and health screenings',
        description:
          'Preventive care is about understanding your risks and making thoughtful decisions before a concern becomes a bigger problem. Dr. Nussbaum helps you consider appropriate screenings, review relevant health history and understand which steps make sense for your age, health and circumstances.',
      },
      {
        number: '02',
        title: 'Chronic condition management',
        description:
          'Living with diabetes, high blood pressure, elevated cholesterol or other ongoing conditions often means balancing medications, appointments and advice from different sources. Your internist can help keep those pieces connected and review how your treatment is working over time.',
      },
      {
        number: '03',
        title: 'Medication review',
        description:
          'Medications can interact, overlap or become less appropriate as your health changes. A careful review helps make sure your treatment plan is understood and that questions about side effects, dosage or alternatives are addressed.',
      },
      {
        number: '04',
        title: 'Personalized health guidance',
        description:
          "Not every health decision has a straightforward answer. Whether you're considering a test, weighing a treatment option or trying to understand a change in how you feel, you have time to talk it through with your physician.",
      },
      {
        number: '05',
        title: 'Coordination with specialists',
        description:
          'When several clinicians are involved in your care, it helps to have someone looking at the broader picture. Dr. Nussbaum can help you understand recommendations and keep your primary care connected with the rest of your medical team.',
      },
    ],
  },
  whatIsConcierge: {
    eyebrow: 'WHAT IS CONCIERGE MEDICINE?',
    heading: 'A physician who has the time to know you.',
    paragraphs: [
      'Concierge medicine is a membership-based approach to primary care. Rather than relying on a traditional high-volume appointment model, patients pay a membership fee for a more direct and personal relationship with their physician.',
      'At Insight Life Care, the model is built around access, time and continuity.',
      'That means you have a direct line of communication with Dr. Nussbaum, more time for conversations about your health and a physician who remains familiar with your medical history.',
      'It is not about making healthcare complicated or adding unnecessary services. It is about making it easier to reach your doctor and get the attention your health deserves.',
    ],
    subheading: 'What makes the Insight Life Care model different?',
    benefits: [
      {
        title: 'Direct physician access',
        description: 'Communicate directly with Dr. Nussbaum, including 24/7 access for members as outlined in the membership agreement.',
      },
      {
        title: 'More time with your doctor',
        description: 'Appointments are not built around rushing through a list of concerns.',
      },
      {
        title: 'Same- or next-day appointment availability',
        description: 'When you need to be seen, the practice aims to make access easier.',
      },
      {
        title: 'Continuity of care',
        description: 'Your physician knows your history and remains involved as your needs change.',
      },
      {
        title: 'Connected medical guidance',
        description: 'Help making sense of recommendations, medications and care involving other clinicians.',
      },
      {
        title: 'Hospital coordination',
        description: 'Dr. Nussbaum remains involved in the care of members who are hospitalized.',
      },
      {
        title: 'Telemedicine',
        description: 'Virtual access when appropriate, so every conversation does not require a trip to the office.',
      },
    ],
  },
  options: {
    eyebrow: 'MEMBERSHIP OPTIONS',
    heading: 'Choose the level of care that fits your needs.',
    paragraphs: [
      'Insight Life Care offers membership options designed around different levels of access and support.',
      "The two individual membership levels are VIP Care and Elite Care. Both are designed to provide a closer relationship with your physician. Elite Care includes additional support such as house calls, subject to the practice's eligibility and service arrangements.",
    ],
    packages: [
      {
        id: 'vip',
        name: 'VIP Care',
        description:
          'For adults who want a more direct relationship with their internist, easier access and continuity in their primary care.',
        benefitsLead: 'Membership benefits include:',
        benefits: [
          'Direct access to Dr. Nussbaum.',
          '24/7 communication access, as defined by the membership agreement.',
          'Same- or next-day appointment availability.',
          'Unhurried office visits.',
          'Ongoing primary and preventive care.',
          'Telemedicine when appropriate.',
          'Coordination with specialists.',
          'Continued physician involvement during a hospital stay.',
        ],
        ctaLabel: 'Ask About VIP Care',
        priceNote: SITE_CONFIG.pendingItems.vipCarePriceLabel,
      },
      {
        id: 'elite',
        name: 'Elite Care',
        description:
          'For individuals who need the additional convenience and support of care that can extend beyond the office.',
        subDescription:
          'Elite Care includes the applicable VIP Care benefits, with additional house-call services for eligible members.',
        benefitsLead: 'Additional benefit:',
        benefits: [
          'All applicable VIP Care membership benefits.',
          "House calls, subject to location, medical need and the practice's arrangements.",
        ],
        ctaLabel: 'Ask About Elite Care',
        priceNote: SITE_CONFIG.pendingItems.eliteCarePriceLabel,
      },
    ],
    disclaimer:
      'Membership benefits, eligibility, fees and any services billed separately should be reviewed with the practice before enrollment.',
  },
  suitability: {
    eyebrow: 'IS CONCIERGE PRIMARY CARE RIGHT FOR YOU?',
    heading: 'A membership practice may be a good fit if you:',
    points: [
      'Want more time to talk through your health concerns.',
      'Prefer to reach your physician directly rather than navigate several layers of communication.',
      'Are managing multiple conditions, medications or specialist relationships.',
      'Value continuity and want a physician who knows your medical history.',
      'Want a more proactive approach to preventive care.',
      'Have an aging parent or family member who may benefit from closer physician involvement.',
    ],
    closing:
      'It may not be the right fit for everyone. The best way to find out is to have a conversation about what you need and how the practice works.',
  },
  faqHeading: 'Common Questions About Concierge Primary Care',
  finalInvitation: {
    eyebrow: 'A BETTER PLACE TO START',
    heading: "Let's talk about the kind of care you're looking for.",
    description:
      'Choosing a primary care physician is a personal decision. A short conversation can help you understand how concierge medicine works, what membership includes and whether Insight Life Care is right for you.',
    ctaLabel: 'Request Your Free 15-Minute Look-See',
  },
};

export const PHYSICIAN_CONTENT = {
  hero: {
    eyebrow: 'YOUR PHYSICIAN · INSIGHT LIFE CARE',
    heading: 'A physician who looks beyond the obvious.',
    physicianName: 'Dr. Chris Nussbaum, MD, FHM',
    paragraphs: [
      'Dr. Chris Nussbaum has spent his career helping adults understand their health, work through difficult medical questions and make informed decisions about their care.',
      "As an internist in Brandon, Florida, he brings decades of experience in adult medicine and hospital care to a practice built around time, continuity and a closer physician relationship.",
    ],
    ctaLabel: 'Request Your Free 15-Minute Look-See',
  },
  philosophy: {
    eyebrow: 'MEDICAL PHILOSOPHY',
    heading: 'Good medicine starts with understanding the whole picture.',
    paragraphs: [
      'A symptom rarely tells the entire story.',
      "Sometimes the answer requires looking at a patient's medical history, medications, previous test results and the different conditions that may be affecting one another.",
      'Dr. Nussbaum believes in taking the time to ask questions, listen carefully and understand the person behind the symptoms.',
      'That perspective is especially important when someone has seen several specialists, received conflicting advice or still has questions that have not been fully answered.',
      'His goal is to help patients understand what is happening, what their options are and what steps make sense next.',
    ],
  },
  experience: {
    eyebrow: 'PROFESSIONAL EXPERIENCE',
    heading: 'Decades of experience in internal medicine and hospital care.',
    paragraphs: [
      'Dr. Nussbaum has practiced internal medicine since 1984. His experience includes adult primary care, hospital medicine and the management of complex medical conditions.',
      'He is a Fellow of Hospital Medicine (FHM), a designation reflecting his experience and involvement in hospital-based medicine.',
      'His background in hospital care gives him a practical understanding of how medical decisions are made across different specialties and care settings.',
      'For patients, that experience can be valuable when navigating a complicated diagnosis, coordinating multiple providers or understanding what happens during and after a hospital stay.',
    ],
  },
  relationship: {
    eyebrow: 'PHYSICIAN RELATIONSHIP',
    heading: 'A relationship built around attention and continuity.',
    intro: [
      'At Insight Life Care, the relationship does not begin and end with a single appointment.',
      'Patients have the opportunity to build an ongoing relationship with a physician who understands their history and can help guide their care as their needs change.',
    ],
    listLead: 'Depending on the membership and services involved, this may include:',
    benefits: [
      'More time for appointments and questions.',
      'Direct communication with Dr. Nussbaum.',
      'Personalized preventive and primary care.',
      'Coordination with specialists and other healthcare providers.',
      'Continued involvement when a hospital stay occurs.',
    ],
  },
  finalInvitation: {
    eyebrow: 'NEXT STEP',
    heading: 'Get to know the physician behind your care.',
    paragraphs: [
      'Choosing a physician is a personal decision. You should have the opportunity to ask questions, understand how the practice works and decide whether the relationship feels right.',
      'Start with a complimentary 15-minute Look-See with Dr. Nussbaum.',
    ],
    ctaLabel: 'Request Your Free 15-Minute Look-See',
  },
};

export const SECOND_OPINIONS_CONTENT = {
  hero: {
    eyebrow: 'COMPLEX MEDICAL CARE · BRANDON, FL',
    heading: "When the medical picture isn't adding up, take another look.",
    paragraphs: [
      'Sometimes the hardest part of a health problem is not finding a doctor. It is getting someone to step back, look at all the information and understand how the pieces fit together.',
      'You may have seen several specialists, received different explanations or been left with questions about a diagnosis or treatment plan.',
      'Dr. Chris Nussbaum brings decades of internal medicine and hospital medicine experience to complex medical concerns. He takes the time to review the history, consider the available information and help you understand the questions and decisions in front of you.',
    ],
    primaryCtaLabel: 'Request a Conversation',
    secondaryCtaLabel: `Call ${SITE_CONFIG.contact.phoneDisplay}`,
  },
  closerLook: {
    eyebrow: 'WHEN YOU NEED A CLOSER LOOK',
    heading: 'Sometimes a fresh review can make the picture clearer.',
    intro:
      'A second opinion is not about proving another physician wrong. It is an opportunity to look carefully at the information, understand the reasoning behind a diagnosis and consider whether there are questions or options that deserve further attention.',
    listLead: 'You may be looking for another perspective because:',
    reasons: [
      "Your symptoms have continued, but you still don't have a clear explanation.",
      'You have received different opinions from different specialists.',
      'You are managing several medical conditions at once.',
      'Your treatment plan has become complicated.',
      'You are taking multiple medications and want someone to review how they fit together.',
      'You have been given a diagnosis or treatment recommendation and want to understand it more fully.',
      'You are preparing for an important medical decision and want to ask better-informed questions.',
    ],
    closing: 'These situations deserve time and careful thought.',
  },
  approach: {
    eyebrow: 'A DIFFERENT WAY TO APPROACH A COMPLEX MEDICAL CONCERN',
    heading: 'Start with the history, not just the latest symptom.',
    paragraphs: [
      'A medical problem can look very different when someone has the opportunity to review the full history.',
      "Dr. Nussbaum's approach begins with understanding what has happened so far: your symptoms, previous diagnoses, test results, medications, specialist recommendations and the concerns that remain unresolved.",
      'From there, he can help you make sense of the information, identify questions that may need further investigation and understand the options available to you.',
      'The aim is not to promise an immediate answer. It is to give the problem the attention and clinical reasoning it deserves.',
    ],
    processHeading: 'What a second-opinion review may involve',
    steps: [
      {
        number: '01',
        title: 'Understanding your medical history',
        description:
          'A careful conversation about your symptoms, diagnoses, previous treatment and what has brought you to seek another opinion.',
      },
      {
        number: '02',
        title: 'Reviewing available records',
        description:
          'Relevant medical records, test results, imaging reports, medication lists and specialist notes can help provide a fuller picture.',
      },
      {
        number: '03',
        title: 'Looking at how the pieces fit together',
        description:
          'When several conditions or specialists are involved, it is important to consider how one part of your health may affect another.',
      },
      {
        number: '04',
        title: 'Discussing your questions and options',
        description:
          'Dr. Nussbaum can explain his assessment, discuss areas that may need further attention and help you understand possible next steps.',
      },
      {
        number: '05',
        title: 'Connecting the next steps',
        description:
          'Where appropriate, this may include recommendations for further evaluation, specialist input or follow-up with your existing medical team.',
      },
    ],
  },
  hospitalExperience: {
    eyebrow: 'EXPERIENCE THAT INCLUDES THE HOSPITAL SIDE OF MEDICINE',
    heading: 'Understanding complex care from the inside.',
    paragraphs: [
      "Dr. Nussbaum's experience spans adult primary care and hospital medicine, including years spent building and leading Hillsborough County's first hospitalist group.",
      'That experience gives him a broader perspective on how medical conditions, treatments and decisions intersect and how important it is for patients to have someone consider the whole picture.',
    ],
  },
  hospitalStay: {
    eyebrow: 'WHEN A HOSPITAL STAY IS PART OF THE STORY',
    heading: 'Your care should not become disconnected when you are admitted.',
    paragraphs: [
      'If an Insight Life Care member is hospitalized, Dr. Nussbaum stays involved while the hospitalist team manages day-to-day inpatient care.',
      'He helps coordinate with the hospital team, shares important medical history, supports patients and families through care decisions, and reviews medication changes and follow-up needs after discharge.',
    ],
    boldLine: 'The goal is to keep your care connected, from hospital admission through the transition home.',
    ctaLabel: 'Learn About Hospital Care',
    ctaTo: SITE_CONFIG.routes.membership,
  },
  faqHeading: 'Questions About Second Opinions and Complex Care',
  finalInvitation: {
    eyebrow: 'START WITH A CONVERSATION',
    heading: "You don't have to figure out every question on your own.",
    paragraphs: [
      "If a diagnosis remains unclear, several medical opinions have left you uncertain or a treatment decision deserves another look, start by telling us what's going on.",
      'The practice can explain whether a second-opinion consultation is appropriate and what information would be needed.',
    ],
    primaryCtaLabel: 'Request a Conversation',
  },
};

export const CONTACT_CONTENT = {
  hero: {
    eyebrow: 'CONTACT INSIGHT LIFE CARE · BRANDON, FL',
    heading: "Let's start with a conversation.",
    paragraphs: [
      'Choosing a physician is a personal decision. You should have the opportunity to ask questions, understand how the practice works and decide whether the relationship feels right.',
      "If you're considering concierge primary care, looking for a second opinion or simply want to learn more about Dr. Nussbaum's approach, we're happy to talk.",
      'You can begin with a complimentary 15-minute Look-See. There is no pressure to join.',
    ],
    ctaLabel: 'Request Your Free 15-Minute Look-See',
  },
  lookSeeGuide: {
    eyebrow: 'YOUR FIRST STEP: THE 15-MINUTE LOOK-SEE',
    heading: 'Meet Dr. Nussbaum before making a decision.',
    paragraphs: [
      'The Look-See is a short introductory conversation with Dr. Chris Nussbaum. It gives you a chance to meet him, share what you are looking for in a physician and ask questions about Insight Life Care.',
      "It is also an opportunity to understand whether the practice's approach and membership model are a good fit for your needs.",
      'There is no obligation to become a member.',
    ],
    stepsHeading: 'What happens next?',
    steps: [
      {
        number: '01',
        title: 'Send your request',
        description: 'Complete the short form below with your name and email address.',
      },
      {
        number: '02',
        title: 'We will contact you',
        description: 'A member of the practice team will follow up to arrange a convenient time for your Look-See.',
      },
      {
        number: '03',
        title: 'Have a conversation with Dr. Nussbaum',
        description: 'Ask your questions, learn how the practice works and decide whether you would like to take the next step.',
      },
    ],
    ctaLabel: 'Request My Free 15-Minute Look-See',
    privacyNote:
      'Please do not include private medical details or urgent health concerns in this form. This form is for appointment requests, not medical advice or emergency care.',
  },
  visit: {
    eyebrow: 'VISIT INSIGHT LIFE CARE',
    heading: 'Concierge internal medicine in Brandon, Florida.',
    description:
      'Insight Life Care is located in Brandon and serves patients across the Greater Tampa Bay area, including Hillsborough, Pasco and Polk counties.',
  },
  notReady: {
    eyebrow: 'NOT READY TO REQUEST A LOOK-SEE?',
    heading: 'Speak directly with our team.',
    paragraph:
      'You are welcome to call the office with questions about the practice, membership options or the services offered.',
    familyNote:
      'If you are contacting the practice on behalf of a parent or family member, the team can explain how to discuss their needs and what information may be required.',
  },
  faqHeading: 'A Few Things You May Want to Know',
  finalInvitation: {
    eyebrow: 'WE LOOK FORWARD TO MEETING YOU',
    heading: 'Good care starts with a conversation.',
    paragraphs: [
      'You may be looking for a new primary care physician, a more connected approach to managing your health or another perspective on a complicated medical concern.',
      'Whatever brings you here, the first step can be a simple conversation.',
    ],
    ctaLabel: 'Request Your Free 15-Minute Look-See',
  },
};

// All 23 supplied FAQs across the four approved source documents
export const ALL_FAQS: FaqItem[] = [
  // Homepage (4)
  {
    id: 'home-get-started',
    category: 'General & Getting Started',
    question: 'How do I get started?',
    answer:
      'Start with a free 15-minute Look-See with Dr. Nussbaum. Share your contact details and Victoria will reach out to arrange a time.',
  },
  {
    id: 'home-right-for-me',
    category: 'General & Getting Started',
    question: 'Is concierge medicine right for me?',
    answer:
      'It may be a good fit if you value more time with your physician, a consistent relationship and a more connected approach to your care.',
  },
  {
    id: 'home-hospitalized',
    category: 'General & Getting Started',
    question: "Can Dr. Nussbaum help if I'm hospitalized?",
    answer:
      "Hospital care is managed by the hospital's medical team. Dr. Nussbaum can remain involved in your care through coordination, communication and follow-up, as appropriate.",
  },
  {
    id: 'home-medicare',
    category: 'General & Getting Started',
    question: 'Do you accept Medicare?',
    answer: SITE_CONFIG.pendingItems.medicarePolicy,
    isPendingPolicy: true,
  },

  // Concierge Primary Care & Membership (7)
  {
    id: 'mem-dpc',
    category: 'Concierge Primary Care & Membership',
    question: 'Is concierge medicine the same as direct primary care?',
    answer:
      'Both models involve a direct relationship between a patient and a primary care practice, often supported by a membership fee. The exact services, payment arrangements and insurance practices can differ. Insight Life Care is a concierge internal medicine practice. The practice can explain how its membership works and how it relates to your existing coverage.',
  },
  {
    id: 'mem-insurance',
    category: 'Concierge Primary Care & Membership',
    question: 'Does the membership fee replace health insurance?',
    answer:
      'No. A concierge membership is not health insurance. It does not replace coverage for hospital stays, specialist care, emergency services or other medical expenses outside the membership. Ask the practice how membership fees and services are handled alongside your insurance.',
  },
  {
    id: 'mem-cost',
    category: 'Concierge Primary Care & Membership',
    question: 'How much does concierge medicine cost?',
    answer:
      'Membership fees depend on the plan and the services included. Insight Life Care offers VIP Care and Elite Care. Contact the practice for current pricing and a clear explanation of what is included and what may be billed separately.',
    isPendingPolicy: true,
  },
  {
    id: 'mem-access',
    category: 'Concierge Primary Care & Membership',
    question: 'Will I be able to see Dr. Nussbaum when I need an appointment?',
    answer:
      'The practice offers same- or next-day appointment availability for members. Availability depends on the circumstances and the schedule. Members also have direct communication access as outlined in their membership agreement.',
  },
  {
    id: 'mem-specialists',
    category: 'Concierge Primary Care & Membership',
    question: 'Do I still see specialists?',
    answer:
      'Yes. Concierge primary care does not replace specialist care when it is needed. Dr. Nussbaum can help you understand specialist recommendations and coordinate your primary care around the broader treatment plan.',
  },
  {
    id: 'mem-hospital',
    category: 'Concierge Primary Care & Membership',
    question: 'What happens if I am admitted to the hospital?',
    answer:
      'A hospitalist team manages your day-to-day inpatient care. Dr. Nussbaum remains involved in the care of Insight Life Care members by coordinating with the hospital team, communicating with the patient and family, and helping with the transition home. The exact scope of involvement is explained during membership discussions.',
  },
  {
    id: 'mem-meet-before',
    category: 'Concierge Primary Care & Membership',
    question: 'Can I meet Dr. Nussbaum before joining?',
    answer:
      'Yes. You can request a complimentary 15-minute Look-See to meet Dr. Nussbaum, ask questions and learn whether the practice is a good fit. There is no pressure to join.',
  },

  // Second Opinions & Complex Care (6)
  {
    id: 'sec-bring',
    category: 'Second Opinions & Complex Care',
    question: 'What should I bring to a second-opinion appointment?',
    answer:
      'Bring relevant medical records, test results, imaging reports, a current medication list and any specialist notes or treatment recommendations. The practice can explain which records are needed before your appointment.',
  },
  {
    id: 'sec-diagnosis',
    category: 'Second Opinions & Complex Care',
    question: 'Can Dr. Nussbaum review a diagnosis made by another specialist?',
    answer:
      'You can request a review of an existing diagnosis and the information supporting it. Dr. Nussbaum will need to understand your medical history and review relevant records before discussing his assessment.',
  },
  {
    id: 'sec-specialists',
    category: 'Second Opinions & Complex Care',
    question: 'Can I get a second opinion if I already have several specialists?',
    answer:
      'Yes. A second-opinion discussion can be useful when several specialists are involved and you want help understanding how their recommendations fit together. It does not replace the care of those specialists.',
  },
  {
    id: 'sec-hospital',
    category: 'Second Opinions & Complex Care',
    question: 'Does Dr. Nussbaum treat patients in the hospital?',
    answer:
      'For Insight Life Care members who are admitted, a hospitalist team manages day-to-day inpatient care. Dr. Nussbaum stays involved through communication, coordination, advocacy and follow-up, including visits when appropriate.',
  },
  {
    id: 'sec-member-required',
    category: 'Second Opinions & Complex Care',
    question: 'Do I need to be a member to request a second opinion?',
    answer: SITE_CONFIG.pendingItems.secondOpinionNonMemberPolicy,
    isPendingPolicy: true,
  },
  {
    id: 'sec-parent',
    category: 'Second Opinions & Complex Care',
    question: "Can you review my parent's medical situation?",
    answer:
      "You can contact the practice to discuss the circumstances and find out whether Dr. Nussbaum may be able to help. The practice will need to consider the patient's needs, available records and appropriate consent before discussing private medical information.",
  },

  // Contact / Look-See (6)
  {
    id: 'con-obligation',
    category: 'Scheduling & Practice Details',
    question: 'Do I have to join after the Look-See?',
    answer:
      'No. The Look-See is an introductory conversation. It gives you the opportunity to meet Dr. Nussbaum and decide whether Insight Life Care is the right fit. There is no pressure to join.',
  },
  {
    id: 'con-medical-appt',
    category: 'Scheduling & Practice Details',
    question: 'Is the Look-See a medical appointment?',
    answer:
      'No. It is an introductory conversation about the practice and your interest in care. It is not a medical consultation, examination or substitute for an appointment.',
  },
  {
    id: 'con-scheduling',
    category: 'Scheduling & Practice Details',
    question: 'How will my Look-See be scheduled?',
    answer:
      'After you submit the form, Victoria will contact you to arrange a convenient time. The form does not book an appointment automatically.',
  },
  {
    id: 'con-accepting',
    category: 'Scheduling & Practice Details',
    question: 'Are you accepting new patients?',
    answer:
      'Insight Life Care is welcoming new patients. Contact the practice to learn about current membership availability and the next steps.',
  },
  {
    id: 'con-areas',
    category: 'Scheduling & Practice Details',
    question: 'What areas do you serve?',
    answer:
      'The practice is based in Brandon, Florida, and serves patients across Hillsborough, Pasco and Polk counties. Contact the office if you are unsure whether your location is within the service area.',
  },
  {
    id: 'con-emergency',
    category: 'Scheduling & Practice Details',
    question: 'What if I have an urgent medical concern?',
    answer:
      'The Look-See form and office contact details are not intended for emergencies. If you are experiencing a medical emergency, call 911 or go to the nearest emergency department.',
  },
];

export const HOMEPAGE_FAQS = ALL_FAQS.filter((f) => f.id.startsWith('home-'));
export const MEMBERSHIP_FAQS = ALL_FAQS.filter((f) => f.id.startsWith('mem-'));
export const SECOND_OPINION_FAQS = ALL_FAQS.filter((f) => f.id.startsWith('sec-'));
export const CONTACT_FAQS = ALL_FAQS.filter((f) => f.id.startsWith('con-'));
