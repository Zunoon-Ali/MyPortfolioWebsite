import type { InquirySubmissionPayload } from '../types/inquiry';

const FORMSPREE_ID = typeof process !== 'undefined'
  ? process.env.NEXT_PUBLIC_FORMSPREE_ID ?? 'xdkzjyyq'
  : 'xdkzjyyq';
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

export interface InquiryServiceResponse {
  ok: boolean;
  message: string;
}

/**
 * Submits a project inquiry form payload to Formspree.
 * To swap to a custom Laravel API endpoint, replace the
 * fetch URL and payload format here without changing any component code.
 */
export async function submitInquiry(
  payload: InquirySubmissionPayload
): Promise<InquiryServiceResponse> {
  const body = {
    name: payload.name,
    email: payload.email,
    company: payload.company || 'N/A',
    phone: payload.phone || 'N/A',
    website: payload.website || 'N/A',
    services_requested: payload.selectedServices.join(', '),
    project_nature: payload.projectNature,
    existing_url: payload.existingUrl || 'N/A',
    existing_improvement: payload.existingImprovement || 'N/A',
    project_description: payload.projectDescription,
    budget: payload.budget,
    timeline: payload.timeline,
    additional_notes: payload.additionalNotes || 'N/A',
    _subject: `New Project Inquiry from ${payload.name} — ${payload.selectedServices.slice(0, 3).join(', ')}`,
  };

  const response = await fetch(FORMSPREE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error('Failed to submit inquiry. Please try again or email directly.');
  }

  return { ok: true, message: 'Inquiry submitted successfully.' };
}
