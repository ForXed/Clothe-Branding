/** Who the person says they are when they join - matches the API's enum. */
export type WaitlistRole = 'BUYER' | 'MAKER' | 'BOTH' | 'UNKNOWN';

/** Where the form was filled in; the API stores it for attribution. */
export type WaitlistSource = 'landing' | 'page' | 'makers' | 'pro' | 'footer';

export interface WaitlistSignup {
  id: string;
  email: string;
  roleInterest: WaitlistRole;
  source: string;
  note: string | null;
  whatsapp?: string | null;
  createdAt: string;
}

export interface WaitlistInput {
  email: string;
  roleInterest?: WaitlistRole;
  source?: WaitlistSource;
  note?: string;
  whatsapp?: string | null;
}

export interface WaitlistResponse {
  message: string;
  signup: WaitlistSignup;
}
