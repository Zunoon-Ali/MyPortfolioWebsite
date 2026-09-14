import { create } from 'zustand';
import type { FeaturedProject } from '../types/portfolio';
import type { ProjectNature } from '../types/inquiry';

// -----------------------------------------------------------------------
// Section / Nav
// -----------------------------------------------------------------------
export type ProjectFilter =
  | 'all'
  | 'fullstack'
  | 'backend'
  | 'frontend'
  | 'mobile-ai';

// -----------------------------------------------------------------------
// Inquiry Slice
// -----------------------------------------------------------------------
export interface InquirySlice {
  selectedServices: string[];
  projectNature: ProjectNature;
  existingUrl: string;
  existingImprovement: string;
  projectDescription: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  website: string;
  additionalNotes: string;
}

const DEFAULT_INQUIRY: InquirySlice = {
  selectedServices: [],
  projectNature: 'new',
  existingUrl: '',
  existingImprovement: '',
  projectDescription: '',
  budget: '$750 – $1,500',
  timeline: '2–4 Weeks',
  name: '',
  email: '',
  company: '',
  phone: '',
  website: '',
  additionalNotes: '',
};

// -----------------------------------------------------------------------
// Full Store Type
// -----------------------------------------------------------------------
interface PortfolioStore {
  // Navigation
  activeSection: string;
  setActiveSection: (s: string) => void;
  isNavOpen: boolean;
  toggleNav: () => void;
  closeNav: () => void;

  // Projects
  activeFilter: ProjectFilter;
  setActiveFilter: (f: ProjectFilter) => void;
  selectedProject: FeaturedProject | null;
  openProject: (p: FeaturedProject) => void;
  closeProject: () => void;

  // Inquiry form state
  inquiry: InquirySlice;
  setInquiryField: <K extends keyof InquirySlice>(key: K, value: InquirySlice[K]) => void;
  addService: (service: string) => void;
  removeService: (service: string) => void;
  toggleService: (service: string) => void;
  quickInquireService: (service: string) => void; // selects + scrolls to contact
  resetInquiry: () => void;
}

// -----------------------------------------------------------------------
// Store implementation
// -----------------------------------------------------------------------
export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  // Navigation
  activeSection: 'top',
  setActiveSection: (s) => set({ activeSection: s }),
  isNavOpen: false,
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),
  closeNav: () => set({ isNavOpen: false }),

  // Projects
  activeFilter: 'all',
  setActiveFilter: (f) => set({ activeFilter: f }),
  selectedProject: null,
  openProject: (p) => {
    set({ selectedProject: p });
    document.body.style.overflow = 'hidden';
  },
  closeProject: () => {
    set({ selectedProject: null });
    document.body.style.overflow = '';
  },

  // Inquiry
  inquiry: DEFAULT_INQUIRY,
  setInquiryField: (key, value) =>
    set((state) => ({ inquiry: { ...state.inquiry, [key]: value } })),
  addService: (service) =>
    set((state) => ({
      inquiry: {
        ...state.inquiry,
        selectedServices: state.inquiry.selectedServices.includes(service)
          ? state.inquiry.selectedServices
          : [...state.inquiry.selectedServices, service],
      },
    })),
  removeService: (service) =>
    set((state) => ({
      inquiry: {
        ...state.inquiry,
        selectedServices: state.inquiry.selectedServices.filter((s) => s !== service),
      },
    })),
  toggleService: (service) => {
    const { inquiry } = get();
    if (inquiry.selectedServices.includes(service)) {
      get().removeService(service);
    } else {
      get().addService(service);
    }
  },
  quickInquireService: (service) => {
    get().addService(service);
    // Scroll to contact after tick
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  },
  resetInquiry: () => set({ inquiry: DEFAULT_INQUIRY }),
}));
