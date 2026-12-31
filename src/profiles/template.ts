import type { BirthdayProfile } from './types';

/**
 * Starter template for creating a new birthday profile.
 * Copy this file to `src/profiles/<slug>.ts`, place media in `public/birthdays/<slug>/`,
 * fill only the sections you have material for (omit any unused optional sections),
 * and register it in `src/profiles/index.ts`.
 */
export const templateProfile: BirthdayProfile = {
  id: 'sample-friend',
  siteTitle: 'Every Version of Tomorrow',
  recipient: {
    name: 'Friend',
    pronouns: 'they/them',
    relationship: 'Close friend',
    // age and birthdayDate are optional — omit them if you don't want them shown
  },
  theme: {
    // Example Midnight Emerald / Gold palette (customize per person)
    nearBlack: '#060A09',
    blackCherry: '#0B1614',
    darkWine: '#102420',
    deepBurgundy: '#173730',
    wineBurgundy: '#224F45',
    mutedRose: '#6C948A',
    champagne: '#D6B98C',
    ivory: '#ECE7DF',
  },
  // Omit `audio` completely if no background track is supplied
  opening: {
    headline: 'HAPPY BIRTHDAY,',
    highlightedName: 'FRIEND!',
    subheadline: 'A small corner of the internet made just for you.',
    enterLabel: 'Open Your Gift',
  },
  finalLetter: {
    chapterTitle: 'The Birthday Note',
    chapterSubtitle: 'For You',
    envelopePrompt: 'Before you go...',
    envelopeSubprompt: 'Tap to open your birthday note.',
    envelopeBadge: 'For You',
    heading: 'Happy Birthday',
    paragraphs: [
      'Wishing you a year filled with good days, easy laughs, and moments worth remembering.',
      'Glad to have you in my life—happy birthday.',
    ],
    replayLabel: 'Replay Experience',
  },
};

