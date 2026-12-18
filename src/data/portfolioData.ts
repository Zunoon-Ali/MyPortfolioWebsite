import type {
  PortfolioData,
  PersonalInfo,
  FeaturedProject,
  OtherProject,
  Capability,
  TechStackItem,
  DevelopmentApproach,
  ParallaxPillar,
  ClientSolution,
  WhatICanBuildCategory,
  WorkExperience,
  EducationRecord,
  FAQRecord,
  CredentialRecord,
} from '../types/portfolio';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Zunoon Ali',
  tagline: 'Software Developer for Real Business Problems',
  shortRole: 'Software Developer',
  location: 'Karachi, Pakistan',
  email: 'zunnoon2006@gmail.com',
  fiverrUrl: 'https://www.fiverr.com/zunoonali2006?public_mode=true',
  githubUrl: 'https://github.com/Zunoon-Ali',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-zunoon-ali',
  availability: 'Available for Projects & Engineering Roles',
  statusNote: 'Responding within 24 hours',
  whatsappNumber: '+92 318 1295499',
  whatsappUrl: 'https://wa.me/923181295499?text=Hi%20Zunoon%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  statement:
    'I build software that connects technology with business. From internal business systems to customer-facing web applications, I focus on building products that are reliable, maintainable, and designed to grow.',
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'wellwest-erp',
    number: '01',
    title: 'WellWest ERP & POS',
    subtitle: 'Business operations, brought into one place',
    category: 'Business System / ERP',
    techStack: ['Laravel 12', 'PHP', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Shopify API', 'TanStack Query', 'Nginx', 'Linux'],
    clientProblem:
      'A growing business needed one place for inventory, point of sale, orders, shipments, reporting, and day-to-day operations.',
    solutionDelivered:
      'Built a full-stack business management platform connecting inventory, point of sale, orders, shipments, reporting, and business operations.',
    architectureHighlight:
      'Laravel and Next.js app with a React and TypeScript interface, PostgreSQL data layer, Shopify API integration, and Linux/Nginx deployment.',
    role: 'Full-Stack Developer',
    keyFeatures: [
      'Inventory and point-of-sale workflows',
      'Order and shipment management',
      'Business reporting and operational tools',
      'Shopify API integration',
    ],
    liveUrl: null,
    githubUrl: '',
    badge: 'Enterprise System',
  },
  {
    id: 'mimaar-blueprint-to-3d',
    number: '02',
    title: 'Mimaar — Blueprint to 3D',
    subtitle: 'Architectural drawings, understood in a new dimension',
    category: 'Architecture / 3D Visualization',
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy', 'OpenCV', 'Tesseract OCR', 'Three.js'],
    clientProblem:
      'Architectural teams need to turn blueprint plans into structured information and navigable 3D visualizations.',
    solutionDelivered:
      'A platform for processing architectural blueprints, extracting information, and presenting it through 3D visualization.',
    architectureHighlight:
      'FastAPI and Python services work with computer-vision and OCR tooling, with a React and Three.js visualization layer.',
    role: 'Full-Stack Developer',
    keyFeatures: [
      'Blueprint processing',
      'Information extraction with OpenCV and Tesseract OCR',
      '3D visualization with Three.js',
      'FastAPI services and PostgreSQL data storage',
    ],
    liveUrl: null,
    githubUrl: '',
    badge: '3D Platform',
  },
  {
    id: 'openinghearts',
    number: '03',
    title: 'OpeningHearts',
    subtitle: 'Multi-tenant commerce and order management',
    category: 'E-commerce Platform',
    techStack: ['Laravel', 'PHP', 'React.js', 'REST APIs'],
    clientProblem:
      'A multi-tenant commerce platform needs clear product management, order processing, and administration.',
    solutionDelivered:
      'Built an e-commerce platform with product management, order processing, and administrative features.',
    architectureHighlight:
      'Contributed to API implementation, system and database design, frontend work, and production deployment as part of Apex Tech World.',
    role: 'Software Developer · Apex Tech World',
    keyFeatures: [
      'Multi-tenant store structure',
      'Product management',
      'Order processing',
      'Administrative features',
    ],
    liveUrl: null,
    githubUrl: '',
    badge: 'Web Platform',
  },
  {
    id: 'vending-savvy',
    number: '04',
    title: 'Vending Savvy',
    subtitle: 'Product engineering across the full stack',
    category: 'Business Platform',
    techStack: ['API Development', 'System Design', 'Database Design', 'Frontend', 'Deployment'],
    clientProblem: 'A product platform requiring coordinated backend services, data design, and a dependable user interface.',
    solutionDelivered: 'Contributed to the platform across API development, system and database design, frontend implementation, and deployment.',
    architectureHighlight: 'Cross-functional full-stack contribution delivered with Apex Tech World, from API and data architecture through production deployment.',
    role: 'Software Developer · Apex Tech World',
    keyFeatures: ['API implementation', 'System design', 'Database design', 'Frontend development', 'Production deployment'],
    liveUrl: null,
    githubUrl: '',
    badge: 'Business Platform',
  },
  {
    id: 'printgraphi',
    number: '05',
    title: 'PrintGraphi',
    subtitle: 'A product platform built across the stack',
    category: 'Web Platform',
    techStack: ['API Development', 'System Design', 'Database Design', 'Frontend', 'Deployment'],
    clientProblem: 'A product platform requiring aligned application architecture, backend services, and frontend delivery.',
    solutionDelivered: 'Contributed to API development, system and database design, frontend implementation, and deployment.',
    architectureHighlight: 'Full-stack project contribution at Apex Tech World, spanning system design, data structure, APIs, interface work, and production release.',
    role: 'Software Developer · Apex Tech World',
    keyFeatures: ['API implementation', 'System design', 'Database design', 'Frontend development', 'Production deployment'],
    liveUrl: null,
    githubUrl: '',
    badge: 'Web Platform',
  },
  {
    id: 'inventory-management-system',
    number: '06',
    title: 'Inventory Management System',
    subtitle: 'A client-focused stock management solution',
    category: 'Business System / Inventory',
    techStack: ['Laravel', 'PHP', 'React.js', 'REST APIs', 'Database Design'],
    clientProblem:
      'A client needed inventory workflows supported by a structured database, backend APIs, and a practical frontend.',
    solutionDelivered:
      'Created a client-focused inventory management solution spanning database structure, backend APIs, and frontend interfaces.',
    architectureHighlight:
      'Laravel APIs and a React interface connect inventory workflows to a purpose-built relational data model.',
    role: 'Full-Stack Developer',
    keyFeatures: [
      'Inventory-focused data structures',
      'Laravel and PHP backend APIs',
      'React.js frontend interfaces',
      'Database design',
    ],
    liveUrl: null,
    githubUrl: '',
    badge: 'Management System',
  },
  {
    id: 'kpink-studio',
    number: '07',
    title: 'KPink Studio',
    subtitle: 'A complete storefront for a growing beauty brand',
    category: 'E-commerce / Brand Platform',
    techStack: ['React', 'Commerce APIs', 'Product Catalog', 'Responsive UI'],
    clientProblem: 'The brand needed a polished online storefront for a growing range of beauty products and customer content.',
    solutionDelivered: 'A full-stack e-commerce experience with product discovery and brand content managed in one place.',
    architectureHighlight: 'Composable storefront with dynamic product collections, product galleries, FAQ, testimonial, journal, and content management features.',
    role: 'Full-Stack Developer',
    keyFeatures: ['Dynamic product catalog and collections', 'Product galleries', 'FAQ and testimonial sections', 'Journal and content management'],
    liveUrl: null,
    githubUrl: '',
    badge: 'E-commerce Platform',
  },
];

export const CREDENTIALS: CredentialRecord[] = [
  { id: 'cv', title: 'Curriculum Vitae', category: 'Professional Documents', description: 'Current developer profile and experience.', file: '/documents/credentials/muhammad-zunoon-ali-cv.pdf', previewImage: '/documents/credentials/previews/muhammad-zunoon-ali-cv.jpg', status: 'draft', displayOrder: 1 },
  { id: 'cover-letter', title: 'General Cover Letter', category: 'Professional Documents', description: 'General application cover letter.', file: '/documents/credentials/general-cover-letter.pdf', previewImage: '/documents/credentials/previews/general-cover-letter.jpg', status: 'draft', displayOrder: 2 },
  { id: 'experience-certificate', title: 'Experience Certificate', category: 'Experience', issuer: 'Apex Tech World', description: 'Employment experience documentation.', file: '/documents/credentials/experience-certificate.pdf', previewImage: '/documents/credentials/previews/experience-certificate.jpg', status: 'draft', displayOrder: 3 },
  { id: 'hp-ai-certificate', title: 'AI Fundamentals Certificate', category: 'Certificates', issuer: 'HP', file: '/documents/credentials/hp-ai-basic-certificate.pdf', previewImage: '/documents/credentials/previews/hp-ai-basic-certificate.jpg', status: 'published', displayOrder: 4 },
  { id: 'software-certificate', title: 'Certificate of Completion', category: 'Certificates', description: 'Professional learning certificate.', file: '/documents/credentials/software-certificate.pdf', previewImage: '/documents/credentials/previews/software-certificate.jpg', status: 'published', displayOrder: 5 },
  { id: 'git-and-grasp', title: 'Git and Grasp', category: 'Certificates', description: 'Certificate in Git and version control.', file: '/documents/credentials/git-and-grasp-certificate.pdf', previewImage: '/documents/credentials/previews/git-and-grasp-certificate.jpg', status: 'published', displayOrder: 6 },
  { id: 'database-design', title: 'Database Design Competition', category: 'Certificates', issuer: 'SZABIST · ZAB E-Fest 2025', date: 'May 2025', file: '/documents/credentials/database-design-competition.jpeg', status: 'published', displayOrder: 7 },
  { id: 'debugging-competition', title: 'Debugging Competition', category: 'Certificates', issuer: 'SZABIST · ZAB E-Fest 2024', date: 'May 2024', file: '/documents/credentials/debugging-competition.jpeg', status: 'published', displayOrder: 8 },
  { id: 'logic-design', title: 'Logic Design Competition', category: 'Certificates', issuer: 'SZABIST · ZAB E-Fest 2024', date: 'May 2024', file: '/documents/credentials/logic-design-competition.jpeg', status: 'published', displayOrder: 9 },
  { id: 'speed-coding', title: 'Speed Coding Competition', category: 'Certificates', issuer: 'SZABIST · ZAB E-Fest 2024', date: 'May 2024', file: '/documents/credentials/speed-coding-competition.jpeg', status: 'published', displayOrder: 10 },
  { id: 'matric-certificate', title: 'Secondary School Certificate', category: 'Academic Records', issuer: 'Board of Secondary Education, Karachi', date: '2021', file: '/documents/credentials/matric-certificate.jpeg', backFile: '/documents/credentials/matric-certificate-back.jpeg', status: 'draft', displayOrder: 11 },
  { id: 'matric-marksheet', title: 'Secondary School Marks Statement', category: 'Academic Records', issuer: 'Board of Secondary Education, Karachi', date: '2021', file: '/documents/credentials/matric-marksheet.jpeg', status: 'draft', displayOrder: 12 },
  { id: 'provisional-matric', title: 'Provisional Secondary School Certificate', category: 'Academic Records', issuer: 'The Citizens Foundation', date: '2021', file: '/documents/credentials/provisional-matric-certificate.jpeg', status: 'draft', displayOrder: 13 },
  { id: 'intermediate-marksheet', title: 'Intermediate Marks Statement', category: 'Academic Records', issuer: 'Board of Intermediate Education, Karachi', date: '2023', file: '/documents/credentials/intermediate-marksheet.pdf', previewImage: '/documents/credentials/intermediate-marksheet-front.jpeg', backFile: '/documents/credentials/intermediate-marksheet-back.jpeg', status: 'draft', displayOrder: 14 },
];

export const OTHER_PROJECTS: OtherProject[] = [
  {
    title: 'Nova Gaming Hub',
    description:
      'Interactive gaming discovery platform with high-performance responsive UI, dynamic search filtering, and fluid GSAP micro-animations.',
    tech: ['React', 'Tailwind CSS', 'GSAP'],
    link: 'https://nova-gamiing-hub.netlify.app/',
    image: '/assets/nova-hub.webp',
  },
  {
    title: 'TaskFlow Productivity UI',
    description:
      'Responsive productivity management dashboard featuring drag-friendly task states, sticky navigation, and optimized device layouts.',
    tech: ['React', 'Tailwind CSS', 'State Management'],
    link: 'https://taskflow-clone.netlify.app/',
    image: '/assets/taskflow.jpg',
  },
  {
    title: 'Kovee GSAP Interactive Experience',
    description:
      'Visually arresting desktop landing experience engineered with GSAP timeline sequencing, scroll triggers, and typography choreography.',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger'],
    link: 'https://kove-gsap-desktop-prev.netlify.app/',
    image: '/assets/kovee.png',
  },
  {
    title: 'FocusList Tracker',
    description:
      'Minimalist task tracking utility designed with state-based filtering, local persistence, and distraction-free typography.',
    tech: ['React', 'CSS Modules'],
    link: 'https://focuslist-track.netlify.app/',
    image: '/assets/focusList.png',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'business-apps',
    number: '01',
    title: 'Business Applications & ERPs',
    tagline: 'Operations without bottlenecks',
    description:
      'I replace fragmented spreadsheets and manual workflows with unified operational systems, admin portals, and data dashboards tailored specifically to your company\'s processes.',
    points: [
      'Multi-tenant ERP and inventory control',
      'Role-based permission matrices (RBAC)',
      'Automated invoice and PDF generation',
      'Executive reporting and operational metrics',
    ],
    tech: 'Laravel • PostgreSQL • React • Next.js',
  },
  {
    id: 'backend-apis',
    number: '02',
    title: 'API & Backend Architecture',
    tagline: 'Rock-solid, secure data engines',
    description:
      'I build clean, documented RESTful APIs designed for resilience, strict data validation, relational integrity, and high-performance throughput under scale.',
    points: [
      'RESTful API design with OpenAPI/Swagger standards',
      'Token & session authentication (Sanctum, JWT)',
      'Database schema normalization and indexing',
      'Background worker queues (Redis, Laravel Queues)',
    ],
    tech: 'Laravel • PHP • MySQL • Redis • Docker',
  },
  {
    id: 'modern-web',
    number: '03',
    title: 'Modern Web Interfaces',
    tagline: 'Fast, accessible, client-focused frontends',
    description:
      'I craft frontend interfaces that load quickly, look state-of-the-art, and convert visitors into clients through fluid micro-interactions and rigorous responsiveness.',
    points: [
      'Component-driven React and Next.js applications',
      'Performance optimization (Core Web Vitals)',
      'Pixel-perfect translation from Figma/design systems',
      'Accessible, keyboard-friendly semantic markup',
    ],
    tech: 'React • Next.js • TypeScript • CSS Architecture',
  },
  {
    id: 'saas-products',
    number: '04',
    title: 'SaaS Product Development',
    tagline: 'From concept to scalable subscription software',
    description:
      'I help founders and businesses turn MVP ideas into production-ready software with subscription billing, tenant isolation, and client onboarding flows.',
    points: [
      'Multi-tenant data partitioning and security',
      'Stripe and payment gateway integration',
      'Webhook event handlers and billing cycles',
      'User onboarding, invitations, and team workspaces',
    ],
    tech: 'Laravel • Next.js • Stripe • Redis',
  },
  {
    id: 'app-modernization',
    number: '05',
    title: 'Application Modernization & Debugging',
    tagline: 'Revitalize and stabilize existing codebases',
    description:
      'Inherited messy legacy code or sluggish database queries? I audit, refactor, and stabilize production applications without causing costly downtime.',
    points: [
      'Slow database query diagnosis and indexing',
      'Legacy PHP/Laravel refactoring to modern versions',
      'Security patch remediation and vulnerability fixes',
      'Modular decoupling for easier team maintenance',
    ],
    tech: 'PHP 8.x • MySQL Optimization • Git • CI/CD',
  },
  {
    id: 'automation-python',
    number: '06',
    title: 'Automation & Python Utilities',
    tagline: 'Automate repetitive data and operational tasks',
    description:
      'I build automated Python scripts and background pipelines to scrape data, process bulk files, sync disparate tools, and integrate modern AI workflows.',
    points: [
      'Automated web scraping and structured extraction',
      'Data ingestion, cleaning, and ETL pipelines',
      'Scheduled cron background workers',
      'Third-party API synchronization and webhooks',
    ],
    tech: 'Python • Pandas • Requests / BeautifulSoup • Cron',
  },
];

export const TECH_STACK: TechStackItem[] = [
  {
    name: 'Laravel',
    category: 'Backend & Architecture',
    level: 'Primary Specialization',
    description:
      'My primary choice for reliable backend engineering: Eloquent ORM, robust routing, background jobs, database migrations, Sanctum auth, and clean service layers.',
    badge: 'Core Stack',
  },
  {
    name: 'React',
    category: 'Frontend Engineering',
    level: 'Primary Specialization',
    description:
      'Building modular, reactive user interfaces with clean state management, reusable component libraries, custom hooks, and smooth animation hooks.',
    badge: 'Core Stack',
  },
  {
    name: 'Next.js',
    category: 'Full-Stack Web',
    level: 'Primary Specialization',
    description:
      'Server-side rendering, static generation, API routes, fast routing, and SEO optimization for consumer portals and client-facing platforms.',
    badge: 'Core Stack',
  },
  {
    name: 'PHP',
    category: 'Server Programming',
    level: 'Core Language',
    description:
      'Modern PHP 8.x with strict typing, OOP design patterns, dependency injection, and performant server-side execution.',
    badge: 'Core Stack',
  },
  {
    name: 'Python',
    category: 'Data & Automation',
    level: 'Expanding Focus',
    description:
      'Building automated scrapers, backend data processing pipelines, operational utilities, and emerging AI/API automation workflows.',
    badge: 'Growing Focus',
  },
  {
    name: 'TypeScript / JS',
    category: 'Language',
    level: 'Daily Driver',
    description:
      'Modern ESNext and TypeScript for robust type safety, cleaner team collaboration, and eliminating runtime bugs in complex web applications.',
    badge: 'Core Stack',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    level: 'Relational Storage',
    description:
      'Advanced relational database design, JSONB fields, transactional integrity, optimized indexing, and robust constraint guarantees.',
    badge: 'Database',
  },
  {
    name: 'MySQL',
    category: 'Database',
    level: 'Relational Storage',
    description:
      'Schema normalization, query tuning, EXPLAIN optimization, and high-concurrency relational data management for enterprise applications.',
    badge: 'Database',
  },
  {
    name: 'REST APIs',
    category: 'Integration',
    level: 'Core Competency',
    description:
      'Designing standardized, versioned, predictable endpoints with consistent JSON envelopes, HTTP status codes, and rate limiting.',
    badge: 'Architecture',
  },
  {
    name: 'Redis',
    category: 'Performance',
    level: 'Caching & Queues',
    description:
      'In-memory caching of high-frequency queries, session storage, rate limiting, and reliable asynchronous job queues.',
    badge: 'Infrastructure',
  },
  {
    name: 'Docker',
    category: 'DevOps',
    level: 'Containers',
    description:
      'Containerizing applications for consistent local development and predictable production deployment across environments.',
    badge: 'DevOps',
  },
  {
    name: 'Git & GitHub',
    category: 'Version Control',
    level: 'Standard Practice',
    description:
      'Clean commit hygiene, feature branching, pull request workflows, and collaborative codebase maintenance.',
    badge: 'Tooling',
  },
];

export const DEVELOPMENT_APPROACH: DevelopmentApproach[] = [
  {
    step: '01',
    phase: 'Understand',
    title: 'Discovery & Business Goals',
    description:
      'Before writing a line of code, I analyze your actual operational bottleneck, user personas, business metrics, and workflow requirements.',
    deliverable: 'Clear functional spec & scope outline',
  },
  {
    step: '02',
    phase: 'Plan',
    title: 'Architecture & Data Schema',
    description:
      'I map out database entities, relational models, API contracts, security permissions, and interface wireframes to prevent costly rewrites.',
    deliverable: 'Entity relationship diagram (ERD) & API specs',
  },
  {
    step: '03',
    phase: 'Build',
    title: 'Full-Stack Development',
    description:
      'I develop the backend API endpoints, database migrations, and responsive frontend components in iterative milestones with clean, readable code.',
    deliverable: 'Functional staged builds & regular updates',
  },
  {
    step: '04',
    phase: 'Test',
    title: 'Validation & Edge Cases',
    description:
      'Rigorous testing of auth flows, form edge cases, mobile responsiveness, query performance, and error handling across multiple viewports.',
    deliverable: 'Tested application with zero critical flaws',
  },
  {
    step: '05',
    phase: 'Deploy',
    title: 'Production Launch & Hardening',
    description:
      'Configuring production environments, SSL, environment secrets, database backup routines, and automated deployment pipelines.',
    deliverable: 'Live, hardened production release',
  },
  {
    step: '06',
    phase: 'Improve',
    title: 'Monitoring & Evolution',
    description:
      'Post-launch monitoring, performance checks, user feedback adjustments, and ongoing feature enhancements as your business scales.',
    deliverable: 'Continuous reliability & peace of mind',
  },
];

export const PARALLAX_PILLARS: ParallaxPillar[] = [
  { label: 'Backend Architecture', speed: -0.3, tag: 'Reliability' },
  { label: 'RESTful APIs', speed: 0.4, tag: 'Connectivity' },
  { label: 'Frontend Systems', speed: -0.2, tag: 'User Experience' },
  { label: 'Business Logic', speed: 0.35, tag: 'Process Automation' },
  { label: 'Database Design', speed: -0.45, tag: 'Data Integrity' },
  { label: 'SaaS Multi-Tenancy', speed: 0.25, tag: 'Scalability' },
  { label: 'Authentication & RBAC', speed: -0.35, tag: 'Security' },
  { label: 'Performance & Caching', speed: 0.4, tag: 'Speed' },
];

export const CLIENT_SOLUTIONS: ClientSolution[] = [
  {
    title: 'Custom Business Systems & ERPs',
    detail:
      'Ditch fragmented tools for a unified portal that tracks orders, inventory, and staff operations in real time.',
  },
  {
    title: 'SaaS MVP Development',
    detail:
      'Turn your software idea into a functional, validated product ready to onboard paying customers.',
  },
  {
    title: 'API Development & Third-Party Integration',
    detail:
      'Connect payment gateways, CRMs, logistics APIs, and internal services into seamless data flows.',
  },
  {
    title: 'Codebase Modernization & Fixes',
    detail:
      'Upgrade legacy PHP/Laravel versions, accelerate slow database queries, and fix persistent bugs.',
  },
];

export const WHAT_I_CAN_BUILD: WhatICanBuildCategory[] = [
  {
    id: 'websites-ecommerce',
    icon: '🛒',
    title: 'Websites & E-commerce',
    tagline: 'Digital presence that sells',
    services: [
      { label: 'WordPress Website', description: 'Professional CMS-powered websites with custom themes, plugins, and SEO optimization.' },
      { label: 'Custom WordPress Development', description: 'Bespoke WordPress themes, custom post types, and plugin development from scratch.' },
      { label: 'WooCommerce Store', description: 'Full-featured product catalogs, cart flows, order management, and payment gateways.' },
      { label: 'Shopify Store Setup', description: 'Launch-ready Shopify stores with products, collections, shipping, and payment configuration.' },
      { label: 'Custom Shopify Theme', description: 'Handcrafted Shopify themes built in Liquid for unique brand experiences.' },
      { label: 'Shopify Customization', description: 'Custom sections, apps, and theme modifications for existing Shopify storefronts.' },
      { label: 'HTML / CSS Website', description: 'Fast, lightweight static websites with clean markup, animations, and pixel-perfect design.' },
    ],
    supportingTech: ['WordPress', 'WooCommerce', 'Shopify', 'Liquid', 'PHP', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'web-applications',
    icon: '⚡',
    title: 'Web Applications',
    tagline: 'Powerful, scalable app architectures',
    services: [
      { label: 'React.js Application', description: 'Component-driven SPAs with reusable UI systems, state management, and API integration.' },
      { label: 'Next.js Application', description: 'SEO-optimized, SSR and SSG Next.js apps with API routes and high performance.' },
      { label: 'Laravel Application', description: 'Full MVC Laravel applications with clean routing, Eloquent ORM, and authentication.' },
      { label: 'PHP Development', description: 'Custom PHP backend development with modern OOP practices and database integration.' },
      { label: 'REST API Development', description: 'Versioned, documented RESTful APIs with authentication, rate limiting, and error handling.' },
      { label: 'Admin Panel / Dashboard', description: 'Data-rich admin panels with charts, tables, filters, and role-based access.' },
      { label: 'Authentication Systems', description: 'Secure login, registration, 2FA, OAuth, and session management implementations.' },
    ],
    supportingTech: ['React', 'Next.js', 'Laravel', 'PHP', 'TypeScript', 'REST APIs', 'JWT', 'Sanctum'],
  },
  {
    id: 'business-systems',
    icon: '🏢',
    title: 'Business Systems',
    tagline: 'Software that runs your operations',
    services: [
      { label: 'ERP System', description: 'Integrated enterprise resource planning covering inventory, sales, purchasing, and HR workflows.' },
      { label: 'POS System', description: 'Point-of-sale systems with real-time stock deduction, receipt printing, and daily reconciliation.' },
      { label: 'Inventory Management', description: 'Track stock levels, reorder triggers, multi-warehouse transfers, and goods receipts.' },
      { label: 'Order Management System', description: 'End-to-end order lifecycle from creation to fulfillment, tracking, and invoicing.' },
      { label: 'SaaS Application', description: 'Subscription-based multi-tenant platforms with billing, onboarding, and role management.' },
      { label: 'CRM-style Application', description: 'Client relationship management with deal pipelines, contact tracking, and follow-up workflows.' },
      { label: 'Role-Based Systems', description: 'Complex permission matrices with granular access control across multiple user roles.' },
    ],
    supportingTech: ['Laravel', 'PostgreSQL', 'MySQL', 'React', 'Next.js', 'Redis', 'Stripe'],
  },
  {
    id: 'automation',
    icon: '🤖',
    title: 'Automation & Integrations',
    tagline: 'Eliminate manual, repetitive work',
    services: [
      { label: 'n8n Automation', description: 'Visual workflow automation connecting apps, APIs, and databases without repetitive manual steps.' },
      { label: 'API Integration', description: 'Connect third-party services (payment gateways, CRMs, ERPs, logistics) into unified pipelines.' },
      { label: 'Business Workflow Automation', description: 'Automate approval chains, notifications, data syncing, and scheduled reports.' },
      { label: 'Python Automation', description: 'Custom Python scripts for file processing, scheduled tasks, and data transformation.' },
      { label: 'Web Scraping / Data Processing', description: 'Structured data extraction from websites with cleaning, deduplication, and export.' },
      { label: 'AI-Assisted Workflows', description: 'Integrate OpenAI, LangChain, or other AI services into existing business workflows.' },
      { label: 'Third-Party Integrations', description: 'Stripe, Twilio, SendGrid, Slack, HubSpot, and hundreds of other service connections.' },
    ],
    supportingTech: ['Python', 'n8n', 'REST APIs', 'Webhooks', 'Laravel Queues', 'Redis', 'OpenAI'],
  },
  {
    id: 'existing-projects',
    icon: '🔧',
    title: 'Existing Projects',
    tagline: 'Fix, improve, and modernize',
    services: [
      { label: 'Bug Fixing & Debugging', description: 'Methodical root-cause investigation and permanent resolution of production bugs.' },
      { label: 'Performance Optimization', description: 'Database query tuning, caching strategies, and frontend bundle optimization.' },
      { label: 'Website Redesign', description: 'Visual and structural refresh of existing websites for modern UX and brand alignment.' },
      { label: 'Feature Development', description: 'Add new capabilities to an existing codebase cleanly without breaking existing flows.' },
      { label: 'Code Refactoring', description: 'Modular restructuring of messy legacy code without functional regressions.' },
      { label: 'Website Maintenance', description: 'Ongoing updates, security patches, dependency upgrades, and monitoring.' },
      { label: 'WordPress / Shopify Fixes', description: 'Plugin conflicts, broken layouts, slow load times, and checkout issues resolved.' },
    ],
    supportingTech: ['PHP', 'Laravel', 'MySQL', 'WordPress', 'Shopify', 'React', 'Performance Profiling'],
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  { role: 'Freelance Full Stack Developer', place: 'Confidential clients', dates: '2026 — Present' },
  { role: 'Software Developer', place: 'Apex Tech World · Karachi', dates: 'Dec 2025 — Jul 2026' },
  { role: 'Freelance Frontend Developer', place: 'Remote', dates: 'Jul 2025 — Dec 2025' },
  { role: 'Laravel Intern', place: 'Fossphorus · Karachi', dates: 'Jun 2023 — Sep 2023' },
];

export const EDUCATION: EducationRecord[] = [
  { degree: 'BS Computer Science (BSCS)', institution: 'SZABIST University · Karachi', dates: 'Sep 2023 — Spring 2027', expectedGraduation: 'Spring 2027' },
];

export const FAQS: FAQRecord[] = [
  { question: 'What technologies do you specialize in?', answer: 'Laravel, React, Next.js, TypeScript, PostgreSQL, and MySQL are central to my work.' },
  { question: 'Do you work on freelance projects?', answer: 'Yes. I take on scoped freelance work and remote engineering opportunities.' },
  { question: 'Can you build full-stack applications?', answer: 'Yes. I work across backend APIs, data models, and the web interfaces that use them.' },
  { question: 'Do you develop e-commerce websites?', answer: 'Yes. I work with Laravel, Shopify, and WooCommerce for commerce experiences.' },
  { question: 'Can you integrate third-party APIs?', answer: 'Yes. I build integrations around documented APIs, webhooks, and existing business workflows.' },
  { question: 'Are you available for remote opportunities?', answer: 'Yes. I am based in Karachi and open to remote work.' },
];

// Assembled full portfolio data object
export const PORTFOLIO_DATA: PortfolioData = {
  personalInfo: PERSONAL_INFO,
  featuredProjects: FEATURED_PROJECTS,
  otherProjects: OTHER_PROJECTS,
  credentials: CREDENTIALS,
  capabilities: CAPABILITIES,
  techStack: TECH_STACK,
  developmentApproach: DEVELOPMENT_APPROACH,
  parallaxPillars: PARALLAX_PILLARS,
  clientSolutions: CLIENT_SOLUTIONS,
  whatICanBuild: WHAT_I_CAN_BUILD,
  experience: WORK_EXPERIENCE,
  education: EDUCATION,
  faqs: FAQS,
  testimonials: [],
};
