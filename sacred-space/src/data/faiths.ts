import { FaithId } from '@/theme';

export type ShrineKind = 'deity' | 'prayer' | 'meditation';

export type InteractionId =
  | 'bell'
  | 'diya'
  | 'flower'
  | 'incense'
  | 'aarti'
  | 'candle'
  | 'tasbih'
  | 'qibla'
  | 'meditation';

export interface ShrineElement {
  id: string;
  name: string;
  blurb: string;
  emoji: string;
}

export interface Faith {
  id: FaithId;
  name: string;
  emoji: string;
  kind: ShrineKind;
  tagline: string;
  defaultElementIds: string[];
  catalog: ShrineElement[];
  interactions: InteractionId[];
  ambientLabel?: string;
}

const HINDU_CATALOG: ShrineElement[] = [
  { id: 'ganesha', name: 'Ganesha', blurb: 'Remover of obstacles', emoji: '🐘' },
  { id: 'lakshmi', name: 'Lakshmi', blurb: 'Goddess of wealth & prosperity', emoji: '🌸' },
  { id: 'krishna', name: 'Krishna', blurb: 'Lord of love & devotion', emoji: '🦚' },
  { id: 'shiva', name: 'Shiva', blurb: 'The transformer & destroyer of evil', emoji: '🔱' },
  { id: 'durga', name: 'Durga', blurb: 'Goddess of power & protection', emoji: '⚔️' },
  { id: 'ram', name: 'Ram', blurb: 'The ideal man & avatar of Vishnu', emoji: '🏹' },
  { id: 'saraswati', name: 'Saraswati', blurb: 'Goddess of wisdom & arts', emoji: '🪷' },
  { id: 'hanuman', name: 'Hanuman', blurb: 'Symbol of devotion & strength', emoji: '🌟' },
  { id: 'vishnu', name: 'Vishnu', blurb: 'The preserver of the universe', emoji: '🌀' },
  { id: 'kali', name: 'Kali', blurb: 'Goddess of time & liberation', emoji: '⚡' },
  { id: 'radha', name: 'Radha', blurb: 'Embodiment of divine love', emoji: '💛' },
  { id: 'parvati', name: 'Parvati', blurb: 'Goddess of love & fertility', emoji: '🌺' },
];

const CHRISTIAN_CATALOG: ShrineElement[] = [
  { id: 'cross', name: 'Holy Cross', blurb: 'Symbol of sacrifice & redemption', emoji: '✝️' },
  { id: 'mary', name: 'Virgin Mary', blurb: 'Our Lady, Mother of Jesus', emoji: '💙' },
  { id: 'jesus', name: 'Jesus Christ', blurb: 'The Son of God & saviour', emoji: '☀️' },
  { id: 'candle1', name: 'Altar Candle', blurb: 'Light of faith', emoji: '🕯️' },
  { id: 'rosary', name: 'Rosary', blurb: 'Beads of Marian prayer', emoji: '📿' },
  { id: 'bible', name: 'Holy Bible', blurb: 'The word of God', emoji: '📖' },
  { id: 'angel', name: 'Guardian Angel', blurb: 'Heavenly protector', emoji: '👼' },
  { id: 'dove', name: 'Holy Spirit', blurb: 'The spirit of God as a dove', emoji: '🕊️' },
];

const ISLAM_CATALOG: ShrineElement[] = [
  { id: 'mihrab', name: 'Mihrab', blurb: 'Prayer niche pointing towards Mecca', emoji: '🕌' },
  { id: 'quran', name: 'Al-Quran', blurb: 'The holy book of Islam', emoji: '📖' },
  { id: 'crescent', name: 'Crescent & Star', blurb: 'Symbol of the Islamic faith', emoji: '☪️' },
  { id: 'lantern', name: 'Ramadan Lantern', blurb: 'Fanous — light of guidance', emoji: '🪔' },
  { id: 'prayer_beads', name: 'Misbaha (Tasbih)', blurb: '99-bead prayer rosary', emoji: '📿' },
  { id: 'calligraphy', name: 'Bismillah', blurb: 'In the name of God', emoji: '🌙' },
];

const SIKH_CATALOG: ShrineElement[] = [
  { id: 'granth', name: 'Guru Granth Sahib', blurb: 'The eternal living Guru', emoji: '📜' },
  { id: 'khanda', name: 'Khanda', blurb: 'Symbol of the Sikh faith', emoji: '⚔️' },
  { id: 'jyot', name: 'Jyot (Candle)', blurb: 'The divine light of truth', emoji: '🕯️' },
  { id: 'chaur', name: 'Chaur Sahib', blurb: 'Fan of reverence for the Guru', emoji: '🌾' },
  { id: 'karah_prashad', name: 'Karah Prashad', blurb: 'Sacred blessed food', emoji: '🍮' },
  { id: 'ik_onkar', name: 'Ik Onkar', blurb: 'There is one God', emoji: '🌟' },
];

const BUDDHIST_CATALOG: ShrineElement[] = [
  { id: 'buddha', name: 'Buddha', blurb: 'The awakened one', emoji: '🧘' },
  { id: 'lotus', name: 'Lotus Flower', blurb: 'Symbol of enlightenment', emoji: '🪷' },
  { id: 'incense', name: 'Incense', blurb: 'Purifies the mind & space', emoji: '🌿' },
  { id: 'dharma_wheel', name: 'Dharma Wheel', blurb: 'The path to enlightenment', emoji: '☸️' },
  { id: 'singing_bowl', name: 'Singing Bowl', blurb: 'Used for meditation & healing', emoji: '🪘' },
  { id: 'prayer_flags', name: 'Prayer Flags', blurb: 'Carry mantras on the wind', emoji: '🏳️' },
  { id: 'bodhi', name: 'Bodhi Tree', blurb: 'Tree of awakening', emoji: '🌳' },
  { id: 'kuan_yin', name: 'Kuan Yin', blurb: 'Bodhisattva of compassion', emoji: '💚' },
];

export const FAITHS: Faith[] = [
  {
    id: 'hindu',
    name: 'Hinduism',
    emoji: '🪔',
    kind: 'deity',
    tagline: 'Sanatana Dharma — the eternal way',
    defaultElementIds: ['ganesha', 'lakshmi', 'krishna', 'shiva', 'durga'],
    catalog: HINDU_CATALOG,
    interactions: ['bell', 'diya', 'flower', 'incense', 'aarti'],
    ambientLabel: 'Aarti',
  },
  {
    id: 'islam',
    name: 'Islam',
    emoji: '☪️',
    kind: 'prayer',
    tagline: 'In the name of Allah, the most gracious, the most merciful',
    defaultElementIds: ['mihrab', 'quran', 'crescent', 'prayer_beads'],
    catalog: ISLAM_CATALOG,
    interactions: ['tasbih', 'qibla', 'candle'],
    ambientLabel: 'Adhan',
  },
  {
    id: 'christian',
    name: 'Christianity',
    emoji: '✝️',
    kind: 'prayer',
    tagline: 'Love one another as I have loved you',
    defaultElementIds: ['cross', 'mary', 'candle1', 'bible'],
    catalog: CHRISTIAN_CATALOG,
    interactions: ['candle', 'bell', 'flower'],
    ambientLabel: 'Hymns',
  },
  {
    id: 'sikh',
    name: 'Sikhism',
    emoji: '🪯',
    kind: 'prayer',
    tagline: 'Ik Onkar — there is only one God',
    defaultElementIds: ['granth', 'khanda', 'jyot', 'ik_onkar'],
    catalog: SIKH_CATALOG,
    interactions: ['candle', 'flower', 'bell'],
    ambientLabel: 'Kirtan',
  },
  {
    id: 'buddhist',
    name: 'Buddhism',
    emoji: '☸️',
    kind: 'meditation',
    tagline: 'Peace comes from within — do not seek it without',
    defaultElementIds: ['buddha', 'lotus', 'dharma_wheel', 'singing_bowl'],
    catalog: BUDDHIST_CATALOG,
    interactions: ['meditation', 'incense', 'flower'],
    ambientLabel: 'Chanting',
  },
];

export function getFaithById(id: FaithId): Faith {
  return FAITHS.find((f) => f.id === id)!;
}

export function getCatalogElement(faith: Faith, id: string): ShrineElement | undefined {
  return faith.catalog.find((e) => e.id === id);
}
