import { useMutation } from '@tanstack/react-query';
import { submitInquiry, type InquiryServiceResponse } from '../services/inquiryService';
import type { InquirySubmissionPayload } from '../types/inquiry';

/**
 * Custom TanStack Query mutation hook for submitting project inquiries.
 * Provides `isPending`, `isSuccess`, `isError`, `error`, and `reset` states.
 */
export function useInquiryMutation() {
  return useMutation<InquiryServiceResponse, Error, InquirySubmissionPayload>({
    mutationFn: submitInquiry,
  });
}
