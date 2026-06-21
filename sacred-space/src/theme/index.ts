export type FaithId = 'hindu' | 'islam' | 'christian' | 'sikh' | 'buddhist';

export interface FaithTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  card: string;
  text: string;
  subtext: string;
  backdropGradient: string[];
  tabActive: string;
  tabInactive: string;
}

export const faithThemes: Record<FaithId, FaithTheme> = {
  hindu: {
    primary: '#E8710A',
    secondary: '#C41E3A',
    accent: '#FFD700',
    background: '#1a0a00',
    card: '#2d1500',
    text: '#FFF8E7',
    subtext: '#D4A96A',
    backdropGradient: ['#4a1e00', '#1a0a00'],
    tabActive: '#E8710A',
    tabInactive: '#7a4020',
  },
  islam: {
    primary: '#1B7A4A',
    secondary: '#0D5C38',
    accent: '#C5A028',
    background: '#051a0d',
    card: '#0a2d1a',
    text: '#E8F5EE',
    subtext: '#7EC8A0',
    backdropGradient: ['#0a2d1a', '#051a0d'],
    tabActive: '#1B7A4A',
    tabInactive: '#0d3d22',
  },
  christian: {
    primary: '#7B3FA0',
    secondary: '#5B2D80',
    accent: '#F0C040',
    background: '#12001a',
    card: '#200030',
    text: '#F5EFF8',
    subtext: '#C4A0D8',
    backdropGradient: ['#200030', '#12001a'],
    tabActive: '#7B3FA0',
    tabInactive: '#3d1a50',
  },
  sikh: {
    primary: '#C08000',
    secondary: '#8A5A00',
    accent: '#4B8B3B',
    background: '#1a1000',
    card: '#2d1e00',
    text: '#FFF9E0',
    subtext: '#D4B860',
    backdropGradient: ['#2d1e00', '#1a1000'],
    tabActive: '#C08000',
    tabInactive: '#6a4400',
  },
  buddhist: {
    primary: '#CC5500',
    secondary: '#8B3A00',
    accent: '#FFB300',
    background: '#120800',
    card: '#1f1000',
    text: '#FFF4E0',
    subtext: '#D4A060',
    backdropGradient: ['#1f1000', '#120800'],
    tabActive: '#CC5500',
    tabInactive: '#5c2a00',
  },
};

export const defaultTheme: FaithTheme = faithThemes.hindu;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  full: 9999,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 36,
};
