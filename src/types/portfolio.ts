// ==========================================================================
// PORTFOLIO DOMAIN TYPES
// ==========================================================================

export interface PersonalInfo {
  name: string;
  tagline: string;
  shortRole: string;
  location: string;
  email: string;
  phone?: string;
  fiverrUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  availability: string;
  statusNote?: string;
  whatsappUrl?: string;
  whatsappNumber?: string;
  statement: string;
}

export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  techStack: string[];
  clientProblem: string;
  solutionDelivered: string;
  architectureHighlight: string;
  role: string;
  keyFeatures: string[];
  liveUrl: string | null;
  githubUrl: string;
  badge: string;
  coverImage?: string | null;
  coverVideo?: string | null;
  gallery?: string[];
  featured?: boolean;
  displayOrder?: number;
  status?: 'published' | 'draft';
}

export interface WorkExperience {
  role: string;
  place: string;
  dates: string;
  summary?: string;
  technologies?: string[];
  displayOrder?: number;
  status?: 'published' | 'draft';
}

export interface EducationRecord {
  degree: string;
  institution: string;
  dates: string;
  expectedGraduation?: string;
  summary?: string;
  displayOrder?: number;
  status?: 'published' | 'draft';
}

export interface FAQRecord {
  question: string;
  answer: string;
  displayOrder?: number;
  status?: 'published' | 'draft';
}

export interface TestimonialRecord {
  name: string;
  role?: string;
  company?: string;
  quote: string;
  image?: string;
  displayOrder?: number;
  status?: 'published' | 'draft';
}

export interface OtherProject {
  title: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
  video?: string;
  githubUrl?: string;
}

export interface CredentialRecord {
  id: string;
  title: string;
  category: string;
  issuer?: string;
  date?: string;
  description?: string;
  file: string;
  backFile?: string;
  previewImage?: string;
  status?: 'published' | 'draft';
  displayOrder?: number;
}

export interface Capability {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  tech: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  level: string;
  description: string;
  badge: string;
}

export interface DevelopmentApproach {
  step: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ParallaxPillar {
  label: string;
  speed: number;
  tag: string;
}

export interface ClientSolution {
  title: string;
  detail: string;
}

// ==========================================================================
// WHAT I CAN BUILD — Service-oriented categories
// ==========================================================================

export interface ServiceItem {
  label: string;
  description: string;
}

export interface WhatICanBuildCategory {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  services: ServiceItem[];
  supportingTech: string[];
}

// ==========================================================================
// FULL PORTFOLIO DATA SHAPE
// ==========================================================================

export interface PortfolioData {
  visualSettings?: import('../data/visualSettings').VisualSettings;
  personalInfo: PersonalInfo;
  featuredProjects: FeaturedProject[];
  otherProjects: OtherProject[];
  credentials: CredentialRecord[];
  capabilities: Capability[];
  techStack: TechStackItem[];
  developmentApproach: DevelopmentApproach[];
  parallaxPillars: ParallaxPillar[];
  clientSolutions: ClientSolution[];
  whatICanBuild: WhatICanBuildCategory[];
  experience?: WorkExperience[];
  education?: EducationRecord[];
  faqs?: FAQRecord[];
  testimonials?: TestimonialRecord[];
  navigation?: { label: string; href: string; displayOrder?: number; status?: 'published' | 'draft' }[];
  sections?: import('../data/sectionRegistry').PortfolioSection[];
}
