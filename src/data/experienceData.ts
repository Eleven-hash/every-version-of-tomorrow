export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export interface TimelineItem {
  id: string;
  era: string;
  title: string;
  description: string;
  aside: string;
}

export interface RandomThoughtCard {
  id: string;
  prompt: string;
  surprise: string;
  tag: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  caption: string;
  hiddenNote: string;
  frameStyle: 'editorial' | 'polaroid' | 'float';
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

export const CHAPTERS: ChapterMeta[] = [
  { id: 'chapter-00', number: '00', title: 'Opening', subtitle: 'Prologue' },
  { id: 'chapter-01', number: '01', title: 'The Beginning', subtitle: 'Well, That Escalated' },
  { id: 'chapter-02', number: '02', title: 'The Little Things', subtitle: 'Random Conversations' },
  { id: 'chapter-03', number: '03', title: 'Her World', subtitle: 'Eleven Frames' },
  { id: 'chapter-04', number: '04', title: 'The Good Stuff', subtitle: 'Mustang · Cinema · Games' },
  { id: 'chapter-05', number: '05', title: 'Someday, Maybe', subtitle: 'Kochi & Plans' },
  { id: 'chapter-06', number: '06', title: 'A Few More Memories', subtitle: 'Notes & Surprises' },
  { id: 'chapter-07', number: '07', title: 'The Final Letter', subtitle: 'Every Version of Tomorrow' },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'tl-1',
    era: 'Before',
    title: 'Church & Quiet Familiarity',
    description: 'We knew each other from church, but we barely interacted.',
    aside: 'Honestly, I didn’t even pay much attention at first.',
  },
  {
    id: 'tl-2',
    era: 'The Shift',
    title: 'Then She Started Talking',
    description: 'One conversation turned into approximately a million.',
    aside: 'Well, that escalated quickly.',
  },
  {
    id: 'tl-3',
    era: 'November',
    title: 'Planning & Carol Rounds',
    description: 'Birthday party planning, themes, DJ ideas, activities, church Christmas programmes, and carol rounds.',
    aside: 'Somehow, this became part of the routine.',
  },
];

export const RANDOM_THOUGHTS: RandomThoughtCard[] = [
  {
    id: 'rt-1',
    tag: '01 / Random conversations 💬',
    prompt: '“Wait, we actually talked about this for hours?”',
    surprise: 'Apparently, we never run out of things to talk about. 😂',
  },
  {
    id: 'rt-2',
    tag: '02 / Movie recs 🎬🍿',
    prompt: '“Another movie recommendation. You’re welcome.”',
    surprise: 'Choosing one movie? Yeah, that’s not happening. 😭',
  },
  {
    id: 'rt-3',
    tag: '03 / Little memories 📸',
    prompt: '“We should probably make that plan happen.”',
    surprise: 'Another random plan. Obviously. ✨',
  },
  {
    id: 'rt-4',
    tag: '04 / Endless discussions 😂',
    prompt: '“I still don’t understand how we never run out of topics.”',
    surprise: 'Laughing at absolutely nothing, zero awkward silences. 🤍',
  },
];

export const OPENING_PHOTO: PhotoItem = {
  id: 'p-01',
  src: '/assets/photos/amala-01.jpg',
  caption: 'Frame 01 ✨',
  hiddenNote: 'Effortless as always. 🎀',
  frameStyle: 'editorial',
};

export const CHAPTER_01_PHOTO: PhotoItem = {
  id: 'p-02',
  src: '/assets/photos/amala-02.jpg',
  caption: 'Frame 02 📸',
  hiddenNote: 'One of the good ones. ✨',
  frameStyle: 'editorial',
};

export const CHAPTER_02_PHOTO: PhotoItem = {
  id: 'p-03',
  src: '/assets/photos/amala-03.jpg',
  caption: 'Frame 03 💬',
  hiddenNote: 'No caption needed here. 🤍',
  frameStyle: 'float',
};

export const AMALA_PHOTOS: PhotoItem[] = [
  { id: 'p-04', src: '/assets/photos/amala-04.jpg', caption: 'Frame 04 ✨', hiddenNote: 'Warm light, good mood. 🌟', frameStyle: 'editorial' },
  { id: 'p-05', src: '/assets/photos/amala-05.jpg', caption: 'Frame 05 🎂', hiddenNote: '18 looks good on you. ❤️', frameStyle: 'float' },
  { id: 'p-06', src: '/assets/photos/amala-06.jpg', caption: 'Frame 06 📸', hiddenNote: 'Candid > posed. ✨', frameStyle: 'polaroid' },
  { id: 'p-07', src: '/assets/photos/amala-07.jpg', caption: 'Frame 07 🎀', hiddenNote: 'Quietly iconic. 🤍', frameStyle: 'editorial' },
  { id: 'p-08', src: '/assets/photos/amala-08.jpg', caption: 'Frame 08 🎬', hiddenNote: 'Between scenes. ✨', frameStyle: 'float' },
  { id: 'p-09', src: '/assets/photos/amala-09.jpg', caption: 'Frame 09 🌟', hiddenNote: 'Main character energy. 😌', frameStyle: 'polaroid' },
];

export const CHAPTER_05_PHOTO: PhotoItem = {
  id: 'p-10',
  src: '/assets/photos/amala-10.jpg',
  caption: 'Frame 10 🌍',
  hiddenNote: 'Unfiltered. ✨',
  frameStyle: 'editorial',
};

export const CHAPTER_06_PHOTO: PhotoItem = {
  id: 'p-11',
  src: '/assets/photos/amala-11.jpg',
  caption: 'Frame 11 💌',
  hiddenNote: 'Just Amala. 🤍',
  frameStyle: 'polaroid',
};

export const MUSTANG_SHOWCASE: MustangShowcaseItem[] = [
  {
    id: 'mustang-red',
    mode: 'red',
    title: 'Ford Mustang — Red Spec',
    subtitle: 'Crimson & Burgundy Studio',
    imagePath: '/assets/cars/mustang-red.jpg',
    notes: 'Red and black styling—unmistakable presence.',
  },
  {
    id: 'mustang-black',
    mode: 'black',
    title: 'Ford Mustang — Black Spec',
    subtitle: 'Midnight & Obsidian',
    imagePath: '/assets/cars/mustang-black.jpg',
    notes: 'Clean silhouette, dark finish, zero subtlety.',
  },
];

export const INITIAL_MOVIES: MovieItem[] = [
  {
    id: 'mov-horror',
    title: 'Dark Cinema & Horror Pick',
    language: 'Editable',
    genre: 'Horror / Psychological',
    personalNote: 'Add a horror or psychological thriller recommendation here.',
    watchStatus: 'Watched',
  },
  {
    id: 'mov-anime',
    title: 'Anime / Web Series Pick',
    language: 'Editable',
    genre: 'Anime / Series',
    personalNote: 'Add an anime or web series recommendation here.',
    watchStatus: 'Rewatch',
  },
  {
    id: 'mov-unusual',
    title: 'Unusual Storytelling Pick',
    language: 'Editable',
    genre: 'Psychological / Mystery',
    personalNote: 'Add another title worth arguing about here.',
    watchStatus: 'On the list',
  },
];

export const GAMING_CARDS: GameItem[] = [
  {
    id: 'game-tlou',
    title: 'The Last of Us',
    category: 'Story-Driven Survival',
    atmosphere: 'Rain, overgrown streets, and storytelling that actually hits.',
    note: 'Some worlds are better explored late at night.',
  },
  {
    id: 'game-horror',
    title: 'Horror Games',
    category: 'Atmospheric Horror',
    atmosphere: 'Shadow, tension, and headphones-only energy.',
    note: 'Best played when you pretend you’re not startled.',
  },
  {
    id: 'game-story',
    title: 'Story-Driven Worlds',
    category: 'Interactive Cinema',
    atmosphere: 'Quiet chapters and unforgettable characters.',
    note: 'Stories worth getting lost in.',
  },
];

export const DRINKS_CORNER: DrinkItem[] = [
  {
    id: 'drink-jw',
    name: 'Johnnie Walker Double Black',
    edition: 'Smoky & Deep Amber',
    palette: 'Charcoal & warm amber',
    accentHex: '#C68B45',
    imagePath: '/assets/drinks/jw-double-black.jpg',
    placeholderNote: 'Authentic bottle photo',
  },
  {
    id: 'drink-peach',
    name: 'Absolut Peach',
    edition: 'Velvet Peach & Glass',
    palette: 'Soft peach & silver',
    accentHex: '#D49A7A',
    imagePath: '/assets/drinks/absolut-peach.jpg',
    placeholderNote: 'Authentic bottle photo',
  },
];

export const INITIAL_SONGS: SongItem[] = [
  {
    id: 'song-aeroplane',
    title: 'Aeroplane — Think Indie',
    artist: 'Paal Dabba',
    albumOrFilm: 'Aeroplane (From "Think Indie")',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8d/25/b0/8d25b043-c49f-d459-cda4-7d4a6bddff19/cover.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a5/75/b4/a575b413-0bbc-609a-ec4a-cfa725329eac/mzaf_11030545500268933846.plus.aac.p.m4a',
  },
  {
    id: 'song-oro-nokil',
    title: 'Oro Nokil',
    artist: 'Arun Muraleedharan & Haricharan',
    albumOrFilm: 'Happy Wedding',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/e2/7d/5be27dd2-ccd3-9c8f-7bfc-ea5bb62d3b5c/196871098892.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c0/0a/df/c00adfce-7a01-67cc-4725-e19772a36ad7/mzaf_4433115949867037878.plus.aac.p.m4a',
  },
  {
    id: 'song-mounam',
    title: 'Mounam Chorum Nerum',
    artist: 'Rinu Razak',
    albumOrFilm: 'Ohm Shanthi Oshaana',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3d/8e/b3/3d8eb325-4b50-5156-7003-076242dedc13/cover.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e1/ae/51/e1ae5100-a337-a171-7a4c-c193b754c8a8/mzaf_8687006714607339069.plus.aac.p.m4a',
  },
  {
    id: 'song-kaatu',
    title: 'Kaatu Mooliyo',
    artist: 'Vineeth Sreenivasan',
    albumOrFilm: 'Ohm Shanthi Oshaana',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3d/8e/b3/3d8eb325-4b50-5156-7003-076242dedc13/cover.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/72/e7/42/72e742e3-8cca-196a-4b2c-a5271eec2d7a/mzaf_8436376101454242558.plus.aac.p.m4a',
  },
  {
    id: 'song-rathinamo',
    title: 'Rathinamo',
    artist: 'Saurav Srisan',
    albumOrFilm: 'Rathinamo — Single',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/75/57/ae/7557ae9a-a44e-6efc-7e3c-7f280c933bff/882197580165.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/b5/97/feb59736-ec39-e822-e762-35b89915fc1a/mzaf_162560837911124197.plus.aac.p.m4a',
  },
  {
    id: 'song-young',
    title: 'Young and Beautiful',
    artist: 'Lana Del Rey',
    albumOrFilm: 'The Great Gatsby',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e3/e3/13/e3e31393-abf5-e9b1-edc4-20ede35d0c75/13UMGIM43701.rgb.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d7/0b/8a/d70b8adf-8a27-aafa-76a4-f59200be9ab0/mzaf_6008955516336655319.plus.aac.p.m4a',
  },
  {
    id: 'song-pesamale',
    title: 'Pesamale',
    artist: 'Siri Xander & Arra Aria Khayal',
    albumOrFilm: 'Pesamale — Single',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9c/9f/b9/9c9fb91e-c95e-1c36-6540-70dca74ba15b/196874634868.jpg/600x600bb.jpg',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/61/e5/73/61e57386-fcad-ea54-2e51-20d14f56880c/mzaf_4603457977202265048.plus.aac.p.m4a',
  },
];

export const INITIAL_PERSONAL_NOTES: PersonalNote[] = [
  {
    id: 'note-1',
    category: 'Little messages',
    text: 'Happy 18th, Amala. Keep being effortlessly yourself.',
  },
  {
    id: 'note-2',
    category: 'Things we still need to do',
    text: 'Movie + badminton at a turf in Kochi — no cancelling last minute.',
  },
];

export const FINAL_LETTER_PARAGRAPHS: string[] = [
  'Happy 18th Birthday, Amala! ❤️',
  "Well, you're officially eighteen now! I guess I should start treating you like an adult. Although, considering your height, I might still have to look twice to find you in a crowd. 😂 Don't worry, some things are just beyond fixing.",
  "It's funny how some people enter your life without any particular plan and somehow become such an interesting part of it. I'm pretty sure neither of us expected all these conversations, random debates, questionable opinions, and the occasional arguments over absolutely nothing.",
  "You've got your own way of making ordinary moments interesting. Your stubbornness, your endless thoughts, your unexpected reactions, and that little attitude of yours. Honestly, you're quite a package. Don't let that compliment inflate your ego, though. 😂",
  "We've talked about quite a few things, haven't we? Places to visit, movies to watch, adventures to get into, and plans that shouldn't remain just conversations forever. I hope we get around to ticking off more of those than we can currently imagine. 😉",
  "And you know what? If there's one thing I'd happily keep from all the unexpected turns life takes, it's the fact that our paths happened to cross. Funny how one little coincidence can leave you curious about all the things that haven't happened yet.",
  "I'm really glad it was you, Amala. More than I probably let on. Some people are just worth a little extra space in all the tomorrows ahead.",
  "Happy Birthday. Here's to eighteen, and to whatever tomorrow has in store. ❤️",
];
