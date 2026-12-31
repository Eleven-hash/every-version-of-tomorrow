export type ChapterKey =
  | 'opening'
  | 'story'
  | 'littleThings'
  | 'filmsAndSeries'
  | 'bleach'
  | 'goaMemory'
  | 'gallery'
  | 'interests'
  | 'futurePlans'
  | 'memoriesBoard'
  | 'finalLetter'
  | 'futureHopes'
  | 'closingWish';

export interface ChapterMeta {
  id: string;
  key: ChapterKey;
  number: string;
  title: string;
  subtitle: string;
}

export interface ThemePalette {
  nearBlack: string;
  blackCherry: string;
  darkWine: string;
  deepBurgundy: string;
  wineBurgundy: string;
  mutedRose: string;
  champagne: string;
  ivory: string;
}

export interface MediaItem {
  id: string;
  src: string;
  alt: string;
  mediaType?: 'image' | 'video';
  caption?: string;
  hiddenNote?: string;
  credit?: string;
  frameStyle?: 'editorial' | 'polaroid' | 'float';
  badge?: string;
  objectFit?: 'cover' | 'contain';
}

export interface RandomThoughtCard {
  id: string;
  tag: string;
  prompt: string;
  surprise: string;
}

export interface MustangShowcaseItem {
  id: string;
  mode: 'red' | 'black';
  title: string;
  subtitle: string;
  imagePath: string;
  notes: string;
}

export interface MovieItem {
  id: string;
  title: string;
  language: string;
  genre: string;
  personalNote: string;
  watchStatus: 'Watched' | 'On the list' | 'Rewatch';
}

export interface GameItem {
  id: string;
  title: string;
  category: string;
  atmosphere: string;
  note: string;
}

export interface DrinkItem {
  id: string;
  name: string;
  edition: string;
  palette: string;
  accentHex: string;
  imagePath?: string;
  placeholderNote: string;
}

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  albumOrFilm: string;
  artworkUrl?: string;
  previewUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
}

export type NoteCategory =
  | 'Inside jokes'
  | 'Random memories'
  | 'Movie recommendations'
  | 'Things we still need to do'
  | 'Little messages';

export interface PersonalNote {
  id: string;
  category: NoteCategory;
  text: string;
}

export interface BirthdayProfile {
  id: string;
  siteTitle: string;
  recipient: {
    name: string;
    pronouns?: string;
    relationship?: string;
    age?: number;
    birthdayDate?: string;
  };
  theme: ThemePalette;
  monochromePhotos?: boolean;
  audio?: {
    backgroundTrackUrl?: string;
    autoplayOnEnter?: boolean;
  };
  opening: {
    eyebrow?: string;
    headline: string;
    highlightedName: string;
    headlineSuffix?: string;
    subheadline: string;
    enterLabel?: string;
    photo?: MediaItem;
  };
  story?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    lines: string[];
    tags?: string[];
    photo?: MediaItem;
  };
  littleThings?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    movieQuestion?: {
      eyebrow: string;
      question: string;
      answer: string;
      explanation: string;
      closingCaption: string;
    };
    thoughtCards?: RandomThoughtCard[];
    photo?: MediaItem;
  };
  gallery?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    intro?: string;
    helperText?: string;
    items: MediaItem[];
    spotlight?: {
      eyebrow: string;
      title: string;
      highlightedTitle: string;
      traits: string[];
      captions: string[];
      item: MediaItem;
    };
  };
  interests?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    summary: string;
    songs?: SongItem[];
    drinks?: DrinkItem[];
    cars?: MustangShowcaseItem[];
    movies?: MovieItem[];
    cinemaDescription?: string;
    games?: GameItem[];
  };
  futurePlans?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    intro: string;
    plans: string[];
    photo?: MediaItem;
    moviePlan?: {
      eyebrow: string;
      headline: string;
      caption: string;
    };
    roadTrip?: {
      eyebrow: string;
      title: string;
      highlightedYear: string;
      paragraphs: string[];
      closingCaption: string;
      showWorldCupMap?: boolean;
      destinations: {
        country: string;
        city: string;
        image: string;
        caption: string;
      }[];
    };
  };
  memoriesBoard?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    description: string;
    photo?: MediaItem;
    easterEggFacts?: string[];
    featuredJoke?: {
      label: string;
      prompt: string;
      reveal: string;
    };
    initialNotes: PersonalNote[];
  };
  finalLetter?: {
    chapterTitle: string;
    chapterSubtitle: string;
    envelopePrompt: string;
    envelopeSubprompt: string;
    envelopeBadge: string;
    heading: string;
    paragraphs: string[];
    photo?: MediaItem;
    highlightPrefix?: string;
    replayLabel?: string;
    hideReplay?: boolean;
  };
  filmsAndSeries?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    paragraphs: string[];
    threads?: string[];
    photo?: MediaItem;
  };
  bleach?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    paragraphs: string[];
    photos?: MediaItem[];
  };
  goaMemory?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    paragraphs: string[];
    highlights?: string[];
    locationNote?: string;
    photos?: MediaItem[];
  };
  futureHopes?: {
    chapterTitle: string;
    chapterSubtitle: string;
    heading: string;
    highlightedHeading: string;
    intro: string;
    paragraphs?: string[];
    ideas: string[];
    closing: string;
    photos?: MediaItem[];
  };
  closingWish?: {
    chapterTitle: string;
    chapterSubtitle: string;
    eyebrow: string;
    headline: string;
    finalLine: string;
    photo?: MediaItem;
    credits?: string[];
    replayLabel?: string;
  };
}

