// ==========================================================================
// PROJECT INQUIRY FORM TYPES
// ==========================================================================

export interface InquiryServiceChip {
  id: string;
  label: string;
}

export interface InquiryServiceGroup {
  groupId: string;
  groupLabel: string;
  chips: InquiryServiceChip[];
}

export type ProjectNature =
  | 'new'
  | 'existing'
  | 'redesign'
  | 'maintenance';

export interface ProjectNatureOption {
  value: ProjectNature;
  label: string;
  icon: string;
}

export interface BudgetOption {
  value: string;
  label: string;
}

export interface TimelineOption {
  value: string;
  label: string;
}

// ==========================================================================
// FULL FORM STATE
// ==========================================================================

export interface ProjectInquiryFormState {
  selectedServices: string[];          // array of chip IDs
  projectNature: ProjectNature | '';
  existingUrl: string;
  existingImprovement: string;
  projectDescription: string;
  budget: string;
  timeline: string;
  // Client details
  name: string;
  email: string;
  company: string;
  phone: string;
  website: string;
  additionalNotes: string;
}

export interface InquirySubmissionPayload extends ProjectInquiryFormState {
  submittedAt: string;
}

export type InquirySubmissionStatus = 'idle' | 'loading' | 'success' | 'error';
