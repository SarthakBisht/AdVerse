import { FaithId } from '@/theme';

export interface Organization {
  id: string;
  name: string;
  cause: string;
  description: string;
  donationUrl: string;
  logoEmoji: string;
}

export const ORGANIZATIONS: Record<FaithId, Organization[]> = {
  hindu: [
    {
      id: 'iskcon',
      name: 'ISKCON Food for Life',
      cause: 'Food relief & Vaishnava education',
      description: 'Distributes free vegetarian meals to those in need worldwide.',
      donationUrl: 'https://ffl.org/donate',
      logoEmoji: '🍛',
    },
    {
      id: 'chinmaya',
      name: 'Chinmaya Mission',
      cause: 'Vedanta study & spiritual education',
      description: 'Teaching Vedanta & Hindu values across 300+ centres globally.',
      donationUrl: 'https://www.chinmayamission.com/donate',
      logoEmoji: '📚',
    },
    {
      id: 'ramakrishna',
      name: 'Ramakrishna Mission',
      cause: 'Education, healthcare & disaster relief',
      description: 'Selfless service (seva) inspired by Sri Ramakrishna & Vivekananda.',
      donationUrl: 'https://belurmath.org/donate',
      logoEmoji: '🏥',
    },
    {
      id: 'goonj',
      name: 'Goonj',
      cause: 'Disaster relief & rural development',
      description: 'Urban-to-rural material transfer & community dignity projects.',
      donationUrl: 'https://goonj.org/donate',
      logoEmoji: '🤝',
    },
  ],
  islam: [
    {
      id: 'islamic_relief',
      name: 'Islamic Relief Worldwide',
      cause: 'Humanitarian aid & disaster response',
      description: 'Emergency relief and development in over 40 countries.',
      donationUrl: 'https://www.islamic-relief.org/donate',
      logoEmoji: '🌍',
    },
    {
      id: 'zakat_foundation',
      name: 'Zakat Foundation of America',
      cause: 'Zakat distribution & poverty relief',
      description: 'Proper Zakat collection and distribution to the rightful recipients.',
      donationUrl: 'https://www.zakat.org/donate',
      logoEmoji: '🕌',
    },
    {
      id: 'penny_appeal',
      name: 'Penny Appeal',
      cause: 'Water, food & orphan care',
      description: 'Sadaqah Jariyah projects — clean water, food banks, orphan sponsorship.',
      donationUrl: 'https://pennyappeal.org/donate',
      logoEmoji: '💧',
    },
  ],
  christian: [
    {
      id: 'world_vision',
      name: 'World Vision',
      cause: 'Child welfare & community development',
      description: 'Supporting children, families, and communities to overcome poverty.',
      donationUrl: 'https://www.worldvision.org/donate',
      logoEmoji: '👶',
    },
    {
      id: 'salvation_army',
      name: 'The Salvation Army',
      cause: 'Emergency relief & social services',
      description: 'Feeding, sheltering, and rehabilitating people in need.',
      donationUrl: 'https://www.salvationarmyusa.org/usn/donate',
      logoEmoji: '🎺',
    },
    {
      id: 'caritas',
      name: 'Caritas Internationalis',
      cause: 'Catholic relief & development',
      description: 'A confederation of 162 Catholic relief, development and social service organisations.',
      donationUrl: 'https://www.caritas.org/donate',
      logoEmoji: '❤️',
    },
  ],
  sikh: [
    {
      id: 'khalsa_aid',
      name: 'Khalsa Aid International',
      cause: 'Humanitarian aid & disaster relief',
      description: 'Inspired by Sikh values — providing humanitarian aid in disaster zones worldwide.',
      donationUrl: 'https://www.khalsaaid.org/donate',
      logoEmoji: '🌐',
    },
    {
      id: 'united_sikhs',
      name: 'United Sikhs',
      cause: 'Langar, legal aid & empowerment',
      description: 'Running mobile Langars and providing legal & social empowerment worldwide.',
      donationUrl: 'https://unitedsikhs.org/donate',
      logoEmoji: '🤲',
    },
    {
      id: 'sikh_relief',
      name: 'Sikh Relief',
      cause: 'Food, water & education for those in need',
      description: 'Providing food, clean water and education globally — pure Seva.',
      donationUrl: 'https://sikhrelief.org/donate',
      logoEmoji: '🍞',
    },
  ],
  buddhist: [
    {
      id: 'fpmt',
      name: 'FPMT (Tse Chen Ling)',
      cause: 'Buddhist education & social services',
      description: 'Education in Tibetan Buddhist philosophy and meditation worldwide.',
      donationUrl: 'https://fpmt.org/donate',
      logoEmoji: '🧘',
    },
    {
      id: 'zen_peacekeepers',
      name: 'Zen Peacemakers',
      cause: 'Social action & bearing witness',
      description: 'Socially engaged Buddhism — street retreats, prison work, community healing.',
      donationUrl: 'https://zenpeacemakers.org/donate',
      logoEmoji: '☮️',
    },
    {
      id: 'dharma_seeds',
      name: 'Dharma Seed',
      cause: 'Free Buddhist teachings worldwide',
      description: 'Free audio teachings from 200+ Vipassana, Zen, and Tibetan teachers.',
      donationUrl: 'https://dharmaseed.org/donate',
      logoEmoji: '🌱',
    },
  ],
};
