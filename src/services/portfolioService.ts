import type { PortfolioData, FeaturedProject } from '../types/portfolio';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { normalizeSectionSettings } from '../data/sectionRegistry';
import { normalizeVisualSettings } from '../data/visualSettings';

type Entry = Record<string, unknown>;
const isEntry = (value: unknown): value is Entry => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const asList = (value: unknown): unknown[] => Array.isArray(value) ? value : [];
const asString = (value: unknown, fallback = '') => typeof value === 'string' ? value : fallback;
const visible = (item: Entry) => item.status !== 'draft' && item.published !== false;

function normalizeProjects(value: unknown): FeaturedProject[] {
  if (!Array.isArray(value)) return PORTFOLIO_DATA.featuredProjects;
  const rawEntries = value.filter(isEntry);
  const explicitlyConfiguredIds = new Set(rawEntries.map((item) => asString(item.id)).filter(Boolean));
  const normalized = rawEntries.filter((item) => visible(item) && item.featured !== false).map((item, index) => {
    const id = asString(item.id, `project-${index + 1}`);
    const base = PORTFOLIO_DATA.featuredProjects.find((project) => project.id === id);
    const description = asString(item.description, asString(item.clientProblem, base?.clientProblem ?? ''));
    const techStack = asList(item.techStack ?? item.technologies).filter((tech): tech is string => typeof tech === 'string');
    return {
      id,
      number: asString(item.number, String(index + 1).padStart(2, '0')),
      title: asString(item.title, base?.title ?? 'Untitled project'),
      subtitle: asString(item.subtitle, asString(item.category, base?.subtitle ?? '')),
      category: asString(item.category, base?.category ?? ''),
      techStack: techStack.length ? techStack : (base?.techStack ?? []),
      clientProblem: description,
      solutionDelivered: asString(item.solutionDelivered, description),
      architectureHighlight: asString(item.architectureHighlight, description),
      role: asString(item.role, base?.role ?? ''),
      keyFeatures: asList(item.keyFeatures ?? item.features).filter((feature): feature is string => typeof feature === 'string'),
      liveUrl: typeof item.liveUrl === 'string' ? item.liveUrl : null,
      githubUrl: typeof item.githubUrl === 'string' ? item.githubUrl : '',
      badge: asString(item.badge, asString(item.category, base?.badge ?? 'Project')),
      coverImage: typeof item.coverImage === 'string' ? item.coverImage : null,
      coverVideo: typeof item.coverVideo === 'string' ? item.coverVideo : null,
      gallery: asList(item.gallery).filter((image): image is string => typeof image === 'string'),
      featured: item.featured !== false,
      displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : index,
      status: item.status === 'draft' ? ('draft' as const) : ('published' as const),
    };
  });
  // Keep the newly added Apex Tech World case studies and KPink visible on
  // sites whose CMS was seeded before these entries existed. A saved draft or
  // featured=false entry still intentionally suppresses the matching default.
  const additions = PORTFOLIO_DATA.featuredProjects.filter((project) =>
    ['vending-savvy', 'printgraphi', 'kpink-studio'].includes(project.id) && !explicitlyConfiguredIds.has(project.id),
  );
  return [...normalized, ...additions].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

function normalizeList<T>(value: unknown, fallback: T[]): T[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter(isEntry).filter(visible).sort((a, b) => Number(a.displayOrder ?? 0) - Number(b.displayOrder ?? 0)) as unknown as T[];
}

function normalizeExperiences(value: unknown) {
  if (!Array.isArray(value)) return PORTFOLIO_DATA.experience ?? [];
  return value.filter(isEntry).filter(visible).map((item, index) => ({
    role: asString(item.role, asString(item.title)),
    place: asString(item.place, asString(item.company, asString(item.location))),
    dates: asString(item.dates, asString(item.period, asString(item.duration))),
    summary: asString(item.summary, asString(item.description)),
    technologies: asList(item.technologies ?? item.techStack).filter((tech): tech is string => typeof tech === 'string'),
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : index,
  })).filter((item) => item.role && item.place).sort((a, b) => a.displayOrder - b.displayOrder);
}

function normalizeEducation(value: unknown) {
  if (!Array.isArray(value)) return PORTFOLIO_DATA.education ?? [];
  return value.filter(isEntry).filter(visible).map((item, index) => ({
    degree: asString(item.degree, asString(item.title)),
    institution: asString(item.institution, asString(item.university)),
    dates: asString(item.dates, asString(item.period)),
    expectedGraduation: asString(item.expectedGraduation),
    summary: asString(item.summary, asString(item.description)),
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : index,
  })).filter((item) => item.degree && item.institution).sort((a, b) => a.displayOrder - b.displayOrder);
}

function normalizeFaqs(value: unknown) {
  if (!Array.isArray(value)) return PORTFOLIO_DATA.faqs ?? [];
  return value.filter(isEntry).filter(visible).map((item, index) => ({
    question: asString(item.question),
    answer: asString(item.answer),
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : index,
  })).filter((item) => item.question && item.answer).sort((a, b) => a.displayOrder - b.displayOrder);
}

function normalizeTestimonials(value: unknown) {
  if (!Array.isArray(value)) return PORTFOLIO_DATA.testimonials ?? [];
  return value.filter(isEntry).filter(visible).map((item, index) => ({
    name: asString(item.name, asString(item.clientName)),
    role: asString(item.role),
    company: asString(item.company),
    quote: asString(item.quote, asString(item.testimonial)),
    image: asString(item.image),
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : index,
  })).filter((item) => item.name && item.quote).sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const response = await fetch('/api/portfolio', { headers: { Accept: 'application/json' } }).catch(() => null);
  if (!response?.ok) return PORTFOLIO_DATA;
  const payload: unknown = await response.json().catch(() => ({}));
  if (!isEntry(payload)) return PORTFOLIO_DATA;
  const content = isEntry(payload.portfolio) ? payload.portfolio : payload;
  const profile = isEntry(content.profile) ? content.profile : isEntry(content.personalInfo) ? content.personalInfo : {};
  const base = PORTFOLIO_DATA;

  return {
    ...base,
    visualSettings: normalizeVisualSettings(content.theme),
    personalInfo: {
      ...base.personalInfo,
      ...profile,
      name: asString(profile.name, base.personalInfo.name),
      tagline: asString(profile.tagline, base.personalInfo.tagline),
      shortRole: asString(profile.shortRole, asString(profile.role, base.personalInfo.shortRole)),
      location: asString(profile.location, base.personalInfo.location),
      email: asString(profile.email, base.personalInfo.email),
      githubUrl: asString(profile.githubUrl, base.personalInfo.githubUrl),
      linkedinUrl: asString(profile.linkedinUrl, base.personalInfo.linkedinUrl),
      statement: asString(profile.statement, base.personalInfo.statement),
      availability: asString(profile.availability, base.personalInfo.availability),
    },
    featuredProjects: normalizeProjects(content.projects ?? content.featuredProjects),
    otherProjects: normalizeList(content.otherProjects, base.otherProjects),
    credentials: normalizeList(content.credentials, base.credentials),
    capabilities: normalizeList(content.capabilities, base.capabilities),
    techStack: normalizeList(content.techStack, base.techStack),
    developmentApproach: normalizeList(content.developmentApproach, base.developmentApproach),
    whatICanBuild: normalizeList(content.services ?? content.whatICanBuild, base.whatICanBuild),
    experience: normalizeExperiences(content.experience),
    education: normalizeEducation(content.education),
    faqs: normalizeFaqs(content.faqs),
    testimonials: normalizeTestimonials(content.testimonials),
    navigation: normalizeList(content.navigation, base.navigation ?? []),
    sections: normalizeSectionSettings(content.sections),
  };
}
