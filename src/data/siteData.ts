export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: string;
  shortDescription: string;
  description: string;
  logo?: string;
  url: string;
  urlLabel: string;
  isExternal: boolean;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  includes: string[];
  deliverables: string;
}

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  breadcrumbName: string;
  noIndex?: boolean;
}

export const SITE_URL = 'https://auracommunityact.me';

export const ORGANIZATION = {
  name: 'Aura Community ACT',
  legalName: 'Aura Community ACT',
  tagline: 'Building Technology. Creating Possibilities.',
  description:
    'Aura Community ACT is an independent technology and software development organization focused on building digital products, useful applications, and innovative technology solutions.',
  url: SITE_URL,
  logo: `${SITE_URL}/aura-logo.svg`,
  logoPath: '/aura-logo.svg',
  email: 'support@auracommunityact.me',
  phoneDisplay: '+91 7827847969',
  phoneHref: 'tel:+917827847969',
  phoneSchema: '+917827847969',
  whatsappDisplay: '+917836917412',
  whatsappHref: 'https://wa.me/917836917412',
  verifiedSocials: [
    {
      name: 'GitHub',
      url: 'https://github.com/auracommunityact/Auracommunityact',
    },
    {
      name: 'Discord',
      url: 'https://discord.gg/djMEkqa2m5',
    },
    {
      name: 'Google Play',
      url: 'https://play.google.com/store/apps/dev?id=4776186954227309556',
    },
  ],
  copyrightYear: 2026,
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about/' },
  { label: 'Projects', to: '/projects/' },
  { label: 'Services', to: '/services/' },
  { label: 'Contact', to: '/contact/' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'veyra-browser',
    name: 'VEYRA Browser',
    category: 'Android Browser',
    status: 'Closed Beta Coming Soon',
    shortDescription:
      'A privacy-focused Android web browser built by Aura Community ACT with a focus on speed, security, modern navigation, and smart download management.',
    description:
      'VEYRA Browser is an Android web browser developed by Aura Community ACT, designed around speed, user privacy, modern security standards, and a clean browsing experience. Built with Kotlin, Jetpack Compose, Material 3, and Mozilla GeckoView, it combines smooth one-handed navigation with practical download and authentication features.',
    url: 'https://veyra.auracommunityact.me/',
    urlLabel: 'Visit VEYRA Website',
    isExternal: true,
    highlights: [
      'Powered by Mozilla GeckoView with a modern Material 3 interface built in Kotlin and Jetpack Compose',
      'Website favicon support across bookmarks, shortcuts, and open tabs, plus a local Recently Visited shelf',
      'Smart Download Manager with pause/resume controls, real-time Android notification tracking, and APK installation handoff',
      'Passkey support through Android Credential Manager (WebAuthn) and user-controlled site permissions',
      'Local device storage powered by Android Room Database and DataStore',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'Responsive, fast-loading, and search-engine-ready websites built with clean architecture for organizations, initiatives, and businesses.',
    description:
      'We design and engineer modern websites that prioritize speed, readability, accessibility, and technical SEO. Every site is structured for reliable cross-device performance on mobile phones, tablets, and desktop screens.',
    includes: [
      'Custom responsive layouts tailored to your brand identity',
      'Semantic HTML5 structure and technical SEO configuration',
      'Performance optimization for fast loading on mobile networks',
      'Static hosting and custom domain deployment setup',
    ],
    deliverables: 'Production-ready website source code, SEO setup, and deployment support.',
  },
  {
    id: 'software-development',
    number: '02',
    title: 'Software Development',
    shortDescription:
      'Practical custom software built to solve concrete technical problems with maintainable, well-structured codebases.',
    description:
      'From internal utilities to full web software platforms, we build reliable software grounded in clean architecture, clear requirements, and straightforward long-term maintainability.',
    includes: [
      'Requirements analysis and technical architecture planning',
      'Frontend and backend web software engineering',
      'Database integration and structured data modeling',
      'Code quality verification, testing, and documentation',
    ],
    deliverables: 'Maintainable software architecture, tested implementation, and handoff documentation.',
  },
  {
    id: 'application-development',
    number: '03',
    title: 'Application Development',
    shortDescription:
      'User-focused web and mobile applications engineered for smooth everyday interaction and dependable performance.',
    description:
      'We develop modern web applications and Android-oriented software tools designed around real user workflows, clear interfaces, and responsive performance across everyday devices.',
    includes: [
      'Interactive single-page and multi-page web applications',
      'Android application concepts, utilities, and mobile-first interfaces',
      'Authentication, API integration, and cloud backend connectivity',
      'Usability testing across mobile and desktop environments',
    ],
    deliverables: 'Functional application builds with responsive UI and integration support.',
  },
  {
    id: 'digital-product-development',
    number: '04',
    title: 'Digital Product Development',
    shortDescription:
      'End-to-end execution that takes a product concept from early structure and interface design to a working public release.',
    description:
      'Building a digital product requires aligning product thinking, interface clarity, and dependable engineering. We work step by step to turn focused ideas into usable digital platforms.',
    includes: [
      'Product scoping, feature prioritization, and user flow design',
      'Clean interface systems with consistent branding and typography',
      'Iterative prototyping, build execution, and launch preparation',
      'Post-launch refinements based on real user feedback',
    ],
    deliverables: 'Complete digital product foundation ready for public launch and iteration.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Practical Engineering Focus',
    description:
      'We prioritize clean, readable code and dependable architecture over unnecessary complexity, ensuring projects remain fast and maintainable.',
  },
  {
    title: 'Direct & Transparent Communication',
    description:
      'Work directly with the people building the technology. We communicate clearly on scope, realistic timelines, and technical trade-offs.',
  },
  {
    title: 'Performance & SEO Built In',
    description:
      'Every website and web product is engineered with mobile responsiveness, accessibility, and clean search engine indexing from the start.',
  },
  {
    title: 'Real-World Product Experience',
    description:
      'Through our own product work on VEYRA Browser for Android, we build with firsthand understanding of mobile engineering, privacy, and real deployment needs.',
  },
] as const;

export const GOOGLE_PLAY_PROFILE = {
  developerName: 'Aura Community ACT',
  heading: 'Official Google Play Developer Profile',
  url: 'https://play.google.com/store/apps/dev?id=4776186954227309556',
  description:
    'Building innovative digital solutions through technology, creativity, privacy and a better digital experience.',
  ctaLabel: 'View Developer Profile',
  urlLabel: 'play.google.com/store/apps/dev',
} as const;

export const VEYRA_BROWSER = {
  name: 'VEYRA Browser',
  developer: 'Aura Community ACT',
  websiteUrl: 'https://veyra.auracommunityact.me/',
  heading: 'VEYRA Browser – Closed Beta Testing Coming Soon!',
  badge: 'Closed Beta Testing',
  status: 'Coming Soon',
  paragraphs: [
    'We are preparing to begin Closed Beta Testing for VEYRA Browser, an Android browser developed by Aura Community ACT.',
    'VEYRA Browser is designed with a strong focus on speed, privacy, security and a seamless browsing experience.',
    'Our upcoming Closed Beta program will allow selected users to experience VEYRA Browser, explore its features and share valuable feedback to help improve the application before its public release.',
    'Interested users can visit our official VEYRA website to learn more about the project and join the Closed Beta program.',
  ],
  pillars: [
    { label: 'Speed', detail: 'Fast page loading and responsive Android navigation' },
    { label: 'Privacy', detail: 'Thoughtful controls designed around user privacy' },
    { label: 'Security', detail: 'Focused on safer everyday mobile browsing' },
    { label: 'Seamless Experience', detail: 'Clean, distraction-free browsing interface' },
  ],
  relationshipNote:
    'VEYRA Browser is developed by Aura Community ACT. Follow our official Google Play Developer profile for our Android applications and future releases.',
  primaryCtaLabel: 'Join Closed Beta',
  secondaryCtaLabel: 'Explore VEYRA',
} as const;

export const GOVERNMENT_REGISTRATION = {
  enterpriseName: 'AURA COMMUNITY ACT',
  udyamNumber: 'UDYAM-DL-05-0127479',
  registrationType: 'Udyam Registration',
  enterpriseCategory: 'MICRO',
  majorActivity: 'SERVICES',
  registrationAuthority: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
  country: 'India',
  countryCode: 'IN',
  state: 'Delhi',
  verificationUrl:
    'https://udyamregistration.gov.in/verifyudyambarcode.aspx?verifyudrn=fttvRGTRbsG7sCuFfT7OandLZ3cjfFyyahEY1U034mU=',
  pagePath: '/government-registration/',
  shortDescription: "Government-registered Micro Enterprise under India's Ministry of MSME.",
  trustStatement:
    'AURA COMMUNITY ACT is a Udyam-registered Micro Enterprise under the Ministry of Micro, Small and Medium Enterprises, Government of India. Registration information can be independently verified through the official Udyam portal.',
  disclaimerStatement:
    'Udyam registration confirms enterprise registration and does not imply endorsement, sponsorship, or certification of products and services by the Government of India.',
} as const;

export const PAGE_SEO: Record<string, PageSeoMeta> = {
  '/': {
    path: '/',
    title: 'Aura Community ACT – Technology & Software Development',
    description:
      'Aura Community ACT is a technology and software development organization building digital products, applications, websites, and innovative technology solutions.',
    canonical: `${SITE_URL}/`,
    breadcrumbName: 'Home',
  },
  '/about/': {
    path: '/about/',
    title: 'About Us – Aura Community ACT',
    description:
      'Learn about Aura Community ACT, our mission, vision, engineering approach, and technology focus across websites, applications, and digital products.',
    canonical: `${SITE_URL}/about/`,
    breadcrumbName: 'About Us',
  },
  '/projects/': {
    path: '/projects/',
    title: 'Our Projects – Aura Community ACT',
    description:
      'Explore VEYRA Browser, the privacy-focused Android web browser developed by Aura Community ACT with modern navigation, GeckoView, and smart download tools.',
    canonical: `${SITE_URL}/projects/`,
    breadcrumbName: 'Our Projects',
  },
  '/services/': {
    path: '/services/',
    title: 'Services – Website, Software & App Development | Aura Community ACT',
    description:
      'Explore technology services offered by Aura Community ACT: Website Development, Software Development, Application Development, and Digital Product Development.',
    canonical: `${SITE_URL}/services/`,
    breadcrumbName: 'Services',
  },
  '/contact/': {
    path: '/contact/',
    title: 'Contact Us – Aura Community ACT',
    description:
      'Contact Aura Community ACT via email, phone, WhatsApp, or our inquiry form to discuss websites, software development, applications, or digital products.',
    canonical: `${SITE_URL}/contact/`,
    breadcrumbName: 'Contact Us',
  },
  '/government-registration/': {
    path: '/government-registration/',
    title: 'AURA COMMUNITY ACT – Government Registration & Udyam Verification',
    description:
      "Verify AURA COMMUNITY ACT's Udyam registration under the Ministry of Micro, Small and Medium Enterprises, Government of India.",
    canonical: `${SITE_URL}/government-registration/`,
    breadcrumbName: 'Government Registration',
  },
  '/privacy-policy/': {
    path: '/privacy-policy/',
    title: 'Privacy Policy – Aura Community ACT',
    description:
      'Read the Privacy Policy for Aura Community ACT explaining what information is collected, how contact inquiries are handled, and your privacy rights.',
    canonical: `${SITE_URL}/privacy-policy/`,
    breadcrumbName: 'Privacy Policy',
  },
  '/terms-of-use/': {
    path: '/terms-of-use/',
    title: 'Terms of Use – Aura Community ACT',
    description:
      'Review the Terms of Use governing access to the Aura Community ACT official website, intellectual property, external links, and user responsibilities.',
    canonical: `${SITE_URL}/terms-of-use/`,
    breadcrumbName: 'Terms of Use',
  },
  '/404': {
    path: '/404',
    title: 'Page Not Found (404) – Aura Community ACT',
    description:
      'The page you requested could not be found on the Aura Community ACT official website.',
    canonical: `${SITE_URL}/`,
    breadcrumbName: 'Page Not Found',
    noIndex: true,
  },
};

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  const withSlash = `${cleaned}/`;
  if (PAGE_SEO[withSlash]) return withSlash;
  return '/404';
}

export function buildStructuredData(routePath: string): Record<string, unknown>[] {
  const normalized = normalizeRoutePath(routePath);
  const meta = PAGE_SEO[normalized] || PAGE_SEO['/404'];

  const organizationSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: GOVERNMENT_REGISTRATION.enterpriseName,
    description: GOVERNMENT_REGISTRATION.shortDescription,
    url: `${SITE_URL}/`,
    logo: ORGANIZATION.logo,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.phoneSchema,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Udyam Registration Number',
      name: GOVERNMENT_REGISTRATION.registrationType,
      value: GOVERNMENT_REGISTRATION.udyamNumber,
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: GOVERNMENT_REGISTRATION.state,
      addressCountry: GOVERNMENT_REGISTRATION.countryCode,
    },
    sameAs: ORGANIZATION.verifiedSocials.map((s) => s.url),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: ORGANIZATION.email,
        telephone: ORGANIZATION.phoneSchema,
      },
    ],
  };

  const schemas: Record<string, unknown>[] = [organizationSchema];

  if (normalized === '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: ORGANIZATION.name,
      url: `${SITE_URL}/`,
      description: meta.description,
      publisher: {
        '@type': 'Organization',
        name: ORGANIZATION.name,
        url: ORGANIZATION.url,
      },
    });
  } else if (normalized !== '/404') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName,
          item: meta.canonical,
        },
      ],
    });
  }

  return schemas;
}
