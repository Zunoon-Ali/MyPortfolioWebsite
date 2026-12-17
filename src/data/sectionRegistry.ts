export type SectionTemplate = { id: string; label: string; note: string };
export type PortfolioSection = {
  id: string;
  label: string;
  template: string;
  background: 'navy' | 'ivory' | 'brown' | 'blue' | 'maroon';
  accent: string;
  visible: boolean;
  displayOrder: number;
  animationPreset: 'reveal' | 'parallax' | 'subtle' | 'none';
};

export const SECTION_REGISTRY: Array<{
  id: string;
  label: string;
  description: string;
  templates: SectionTemplate[];
  background: PortfolioSection['background'];
}> = [
  { id: 'hero', label: 'Hero', description: 'Intro and portrait composition', background: 'navy', templates: [{ id: 'hero-editorial', label: 'Editorial Split', note: 'Type-led layout with portrait' }] },
  { id: 'marquee', label: 'Marquee', description: 'Moving studio identity strip', background: 'blue', templates: [{ id: 'diagonal-cross', label: 'Diagonal Cross', note: 'Two crossing animated tracks' }, { id: 'straight-ribbon', label: 'Straight Ribbon', note: 'Single horizontal ticker' }] },
  { id: 'philosophy', label: 'Philosophy', description: 'Point of view and working principles', background: 'ivory', templates: [{ id: 'statement-pillars', label: 'Statement + Pillars', note: 'Editorial statement with three points' }, { id: 'editorial-statement', label: 'Editorial Statement', note: 'Wide statement with open space' }] },
  { id: 'featuredProjects', label: 'Featured projects', description: 'Selected systems and product case studies', background: 'navy', templates: [{ id: 'horizontal-showcase', label: 'Horizontal Showcase', note: 'Pinned desktop rail, touch scroll on mobile' }, { id: 'editorial-cards', label: 'Large Editorial Cards', note: 'Large image and story panels' }, { id: 'asymmetric-grid', label: 'Asymmetrical Grid', note: 'Offset, varied project panels' }, { id: 'featured-side', label: 'Featured + Side Projects', note: 'Lead case study beside smaller work' }, { id: 'minimal-grid', label: 'Minimal Grid', note: 'Quiet two-column project list' }] },
  { id: 'otherProjects', label: 'Other projects', description: 'Small builds and experiments', background: 'ivory', templates: [{ id: 'workshop-list', label: 'Workshop List', note: 'Compact editorial rows' }, { id: 'compact-grid', label: 'Compact Grid', note: 'Short project cards' }] },
  { id: 'journal', label: 'Journal', description: 'Writing and published articles', background: 'ivory', templates: [{ id: 'blog-grid', label: 'Three-column grid', note: 'Magazine-style article grid' }, { id: 'blog-editorial', label: 'Editorial list', note: 'Long-form reading list' }, { id: 'blog-featured', label: 'Featured article', note: 'Lead story with supporting posts' }] },
  { id: 'services', label: 'Services', description: 'What I can build for clients', background: 'brown', templates: [{ id: 'service-grid', label: 'Service Grid', note: 'Interactive service cards' }, { id: 'service-list', label: 'Editorial List', note: 'Numbered service rows' }, { id: 'service-split', label: 'Alternating Split', note: 'Wide alternating service panels' }] },
  { id: 'expertise', label: 'Expertise', description: 'Engineering capabilities', background: 'navy', templates: [{ id: 'active-stack', label: 'Active Stack', note: 'Scroll-tracked capability panels' }, { id: 'expertise-grid', label: 'Category Cards', note: 'Responsive capability grid' }, { id: 'expertise-editorial', label: 'Editorial Layout', note: 'Open, text-led expertise list' }] },
  { id: 'technology', label: 'Technology', description: 'Tools and technical stack', background: 'ivory', templates: [{ id: 'technology-cards', label: 'Technology Cards', note: 'Layered tool cards with motion' }] },
  { id: 'about', label: 'Experience & Education', description: 'Professional timeline and academic profile', background: 'ivory', templates: [{ id: 'profile-split', label: 'Image Left / Content Right', note: 'Portrait with profile content' }, { id: 'profile-reverse', label: 'Image Right / Content Left', note: 'Mirrored portrait layout' }, { id: 'profile-wide', label: 'Full-width Editorial', note: 'Wide timeline and education story' }, { id: 'profile-colorblock', label: 'Split Background', note: 'Contrasting profile panel' }] },
  { id: 'development', label: 'Development approach', description: 'Delivery lifecycle', background: 'maroon', templates: [{ id: 'approach-timeline', label: 'Vertical Timeline', note: 'Progressive six-step sequence' }, { id: 'approach-horizontal', label: 'Horizontal Steps', note: 'Expandable horizontal process' }] },
  { id: 'testimonials', label: 'Testimonials', description: 'Client feedback', background: 'ivory', templates: [{ id: 'testimonial-quotes', label: 'Editorial Quotes', note: 'Quote-led testimonial panels' }] },
  { id: 'faq', label: 'FAQ', description: 'Common questions', background: 'navy', templates: [{ id: 'faq-accordion', label: 'Accordion', note: 'Accessible expanding answers' }] },
  { id: 'contact', label: 'Contact', description: 'Project inquiry and contact links', background: 'brown', templates: [{ id: 'contact-editorial', label: 'Editorial Contact', note: 'Direct, focused project inquiry' }] },
  { id: 'footer', label: 'Footer', description: 'Closing brand and navigation', background: 'navy', templates: [{ id: 'footer-studio', label: 'Studio Footer', note: 'Brand, links and contact' }] },
];

export const DEFAULT_SECTION_SETTINGS: PortfolioSection[] = SECTION_REGISTRY.map((section, displayOrder) => ({
  id: section.id,
  label: section.label,
  template: section.templates[0].id,
  background: section.background,
  accent: '#D88948',
  visible: true,
  displayOrder,
  animationPreset: 'reveal',
}));

export function normalizeSectionSettings(value: unknown): PortfolioSection[] {
  if (!Array.isArray(value)) return DEFAULT_SECTION_SETTINGS;
  const submitted = new Map(value.filter((item): item is Partial<PortfolioSection> & { id: string } => Boolean(item && typeof item === 'object' && 'id' in item && typeof item.id === 'string')).map((item) => [item.id, item]));
  return DEFAULT_SECTION_SETTINGS.map((base) => {
    const item = submitted.get(base.id);
    if (!item) return base;
    const definition = SECTION_REGISTRY.find((entry) => entry.id === base.id)!;
    const template = definition.templates.some((option) => option.id === item.template) ? item.template! : base.template;
    const background = ['navy', 'ivory', 'brown', 'blue', 'maroon'].includes(String(item.background)) ? item.background! : base.background;
    const accent = typeof item.accent === 'string' && /^#[\da-f]{6}$/i.test(item.accent) ? item.accent : base.accent;
    const animationPreset = ['reveal', 'parallax', 'subtle', 'none'].includes(String(item.animationPreset)) ? item.animationPreset! : base.animationPreset;
    return { ...base, ...item, template, background, accent, animationPreset, visible: item.visible !== false, displayOrder: Number.isFinite(item.displayOrder) ? Number(item.displayOrder) : base.displayOrder };
  }).sort((a, b) => a.displayOrder - b.displayOrder).map((section, displayOrder) => ({ ...section, displayOrder }));
}
