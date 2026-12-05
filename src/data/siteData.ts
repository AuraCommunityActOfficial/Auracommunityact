export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: string;
  shortDescription: string;
  description: string;
  logo: string;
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
    id: 'aura-learning',
    name: 'Aura Learning',
    category: 'Education Platform',
    status: 'Active',
    shortDescription:
      'A technology-supported educational web platform built to make structured learning resources and study tools easy to access.',
    description:
      'Aura Learning is an active educational platform under Aura Community ACT designed to organize structured learning materials, practical guides, and digital study resources in a clean, accessible web experience.',
    logo: '/images/aura-learning-logo.jpg',
    url: 'https://aura.auralearning.workers.dev',
    urlLabel: 'View Project',
    isExternal: true,
    highlights: [
      'Accessible web-based educational interface',
      'Organized learning modules and digital study resources',
      'Built for fast loading across mobile and desktop browsers',
    ],
  },
  {
    id: 'aura-studio',
    name: 'Aura Studio',
    category: 'Digital Media & Community Studio',
    status: 'Active',
    shortDescription:
      'The creative production and community collaboration arm of Aura Community ACT for digital media, audio, and creative tech initiatives.',
    description:
      'Aura Studio brings together original digital media production, audio releases, and collaborative community initiatives under the Aura Community ACT umbrella.',
    logo: '/aura-logo.svg',
    url: 'https://discord.gg/djMEkqa2m5',
    urlLabel: 'View Project',
    isExternal: true,
    highlights: [
      'Original digital media and audio production initiatives',
      'Active Discord workspace for creators and collaborators',
      'Community-driven creative technology workflows',
    ],
  },
  {
    id: 'acode',
    name: 'ACode',
    category: 'Developer Tools · Android',
    status: 'Available',
    shortDescription:
      'A fast, lightweight Android code editor project bringing a clean, modern coding environment directly to mobile devices.',
    description:
      'ACode focuses on providing developers and learners with a responsive mobile code editing experience on Android, enabling practical editing and experimentation on the go.',
    logo: '/acode-logo.svg',
    url: 'https://gofile.io/d/v1xDGISx',
    urlLabel: 'View Project',
    isExternal: true,
    highlights: [
      'Lightweight mobile code editing workflow for Android',
      'Designed for speed and everyday developer usability',
      'Direct Android package distribution for supported devices',
    ],
  },
  {
    id: 'mission-gta-mobile',
    name: 'Mission GTA Mobile',
    category: 'Mobile Engineering & Optimization',
    status: 'In Development',
    shortDescription:
      'An experimental Android porting and performance optimization research project targeting high-performance Snapdragon devices.',
    description:
      'Mission GTA Mobile is an experimental engineering initiative exploring mobile graphics optimization, memory management, and large-scale game architecture adaptation on capable Android hardware.',
    logo: '/mission-gta-logo.svg',
    url: 'https://github.com/auracommunityact/Auracommunityact',
    urlLabel: 'View Project',
    isExternal: true,
    highlights: [
      'Experimental Android performance and stability research',
      'Hardware-aware optimization testing on Snapdragon devices',
      'Documented technical development under Aura Community ACT',
    ],
  },
  {
    id: 'aura-play',
    name: 'Aura Play',
    category: 'Gaming Platform',
    status: 'In Development',
    shortDescription:
      'A planned gaming-focused platform under Aura Community ACT designed to organize gaming resources and interactive community experiences.',
    description:
      'Aura Play is currently in development as a dedicated hub for gaming content, curated game information, and community experiences built on the Aura ecosystem.',
    logo: '/images/aura-play-logo.png',
    url: '/contact/',
    urlLabel: 'Inquire About Project',
    isExternal: false,
    highlights: [
      'Unified gaming directory and community concept',
      'Clean web architecture designed for mobile and desktop',
      'Currently in active planning and development',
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
      'Through our own active platforms like Aura Learning and Aura Studio, we build with firsthand understanding of real deployment and user needs.',
  },
] as const;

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
      'Explore verified digital products and technology initiatives by Aura Community ACT, including Aura Learning, Aura Studio, ACode, and mobile engineering projects.',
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
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    logo: ORGANIZATION.logo,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.phoneSchema,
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
