import { amalaProfile } from './amala';
import { nithyaProfile } from './nithya';
import type { BirthdayProfile } from './types';

/**
 * Registry of all birthday profiles.
 * Add new profiles here without overwriting existing ones.
 */
export const PROFILES: Record<string, BirthdayProfile> = {
  [nithyaProfile.id]: nithyaProfile,
  [amalaProfile.id]: amalaProfile,
};

export const DEFAULT_PROFILE_ID = 'nithya';

export function getActiveProfile(): BirthdayProfile {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('profile');
    if (requested && PROFILES[requested]) {
      return PROFILES[requested];
    }
  }
  return PROFILES[DEFAULT_PROFILE_ID];
}

