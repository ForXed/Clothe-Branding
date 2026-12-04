import apiClient, { toApiError } from './apiClient';
import type { WaitlistInput, WaitlistResponse } from '../types/waitlist';

/**
 * Joins the waitlist. 201 means "you are on it", 200 means "you were already on it" -
 * both are success and both come back with the same signup, so callers do not care.
 */
export async function joinWaitlist(input: WaitlistInput): Promise<WaitlistResponse> {
  try {
    const response = await apiClient.post<WaitlistResponse>('/waitlist', input);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}
