export type DispatchId =
  | 'delhi-parchaayi'
  | 'assam-tribunals'
  | 'geneva-csw'
  | 'nottingham-uk'
  | 'coimbatore-ghats';

export type InquiryModeId =
  | 'cuisines'
  | 'treks'
  | 'art-music'
  | 'heritage';

export interface FieldDispatch {
  id: DispatchId;
  number: string;
  stop: string;
  waypointLabel: string;
  location: string;
  badge: string;
  title: string;
  tagline: string;
  date: string;
  coordinates: string;
  plateCaption: string;
  accent: string;
  pill: string;
  washClass: string;
  pinColor: string;
  description: string;
  relatedHref: string;
  relatedLabel: string;
  relatedContext?: string;
  /** Normalized SVG coordinates on the 720x400 illustrated route map */
  mapPoint: {
    x: number;
    y: number;
    labelAnchor: 'left' | 'right' | 'top' | 'bottom';
  };
}

export interface CulturalInquiryMode {
  id: InquiryModeId;
  modeIndex: string;
  sensoryNote: string;
  label: string;
  desc: string;
  borderClass: string;
  pillClass: string;
  washClass: string;
}

export const DISPATCHES: FieldDispatch[] = [
  {
    id: 'delhi-parchaayi',
    number: '01',
    stop: 'Stop I',
    waypointLabel: 'Delhi NCR',
    location: 'Delhi NCR Settlements',
    badge: 'Dispatch I · Field Report',
    title: 'The Parchaayi Project',
    tagline: 'Living on the Urban Periphery',
    date: 'Delhi NCR',
    coordinates: '28°36′N 77°12′E',
    plateCaption: 'Interpretive watercolor plate · Urban periphery & field clinic',
    accent: 'border-peach hover:border-terracotta',
    pill: 'bg-peach-wash text-peach-ink border-peach',
    washClass: 'wash-peach',
    pinColor: '#C77F70',
    description:
      'Visiting temporary settlements of migrant workers and refugees on the outskirts of Delhi NCR. Documenting oral histories, running legal clinics, and tracking the human cost of arbitrary demolitions and eviction notices.',
    relatedHref: '/stories/parchaayi-project',
    relatedLabel: 'Read The Parchaayi Project Report',
    mapPoint: { x: 486, y: 212, labelAnchor: 'left' },
  },
  {
    id: 'assam-tribunals',
    number: '02',
    stop: 'Stop II',
    waypointLabel: 'Barak Valley & Guwahati, Assam',
    location: 'Barak Valley & Guwahati, Assam',
    badge: 'Dispatch II · Statelessness Frontlines',
    title: 'The 1.9 Million Stateless Question',
    tagline: 'Before the Foreigners’ Tribunals',
    date: 'Assam',
    coordinates: '26°12′N 92°56′E',
    plateCaption: 'Interpretive watercolor plate · Riverine plains & paper trails',
    accent: 'border-sage/75 hover:border-sage-forest',
    pill: 'bg-sage-mint text-sage-ink border-sage/75',
    washClass: 'wash-sage',
    pinColor: '#648A75',
    description:
      'Traveling across the riverine plains and hill tracts of Assam. Observing proceedings before Foreigners’ Tribunals where impoverished families must produce fifty years of fragile paper trails to prove their right to exist in their own home.',
    relatedHref: '/stories/caa-challenge',
    relatedLabel: 'Read the Citizenship Constitutional Challenge',
    mapPoint: { x: 598, y: 218, labelAnchor: 'top' },
  },
  {
    id: 'geneva-csw',
    number: '03',
    stop: 'Stop III',
    waypointLabel: 'Geneva & New York · United Nations',
    location: 'Geneva & New York · United Nations',
    badge: 'Dispatch III · Global Solidarity',
    title: 'UN Commission on the Status of Women',
    tagline: 'Multilateral Feminist Advocacy',
    date: 'Geneva · UN CSW',
    coordinates: '46°12′N 06°08′E',
    plateCaption: 'Interpretive watercolor plate · Multilateral chambers & testimony',
    accent: 'border-butter/95 hover:border-butter-dark',
    pill: 'bg-butter-wash text-butter-ink border-butter/90',
    washClass: 'wash-rose',
    pinColor: '#8580A8',
    description:
      'Taking grassroots testimonies from Indian detention centers directly into global multilateral chambers. Demanding that international conventions on statelessness reflect the lived realities of women displaced across South Asia.',
    relatedHref: '/stories/sabera-khatoon',
    relatedLabel: 'Read Sabera Khatoon v. Union of India',
    relatedContext: 'Related Supreme Court of India docket',
    mapPoint: { x: 256, y: 158, labelAnchor: 'bottom' },
  },
  {
    id: 'nottingham-uk',
    number: '04',
    stop: 'Stop IV',
    waypointLabel: 'University of Nottingham, England',
    location: 'University of Nottingham, England',
    badge: 'Dispatch IV · European Jurisprudence',
    title: 'Human Rights Jurisprudence Exchange',
    tagline: 'Alumni Honor & Solutions',
    date: 'Nottingham',
    coordinates: '52°56′N 01°11′W',
    plateCaption: 'Interpretive watercolor plate · Campus quadrangle & legal exchange',
    accent: 'border-lavender-periwinkle/65 hover:border-lavender-violet',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/60',
    washClass: 'wash-lavender',
    pinColor: '#635A82',
    description:
      'Bridging cutting-edge European and international human rights jurisprudence with trial court practice in India. Honoured with the 2026 "Your Nottingham Alumni Award" for defense of displaced and refugee communities.',
    relatedHref: '/team#founders',
    relatedLabel: 'View Founders’ Profiles & Recognition',
    mapPoint: { x: 174, y: 102, labelAnchor: 'right' },
  },
  {
    id: 'coimbatore-ghats',
    number: '05',
    stop: 'Stop V',
    waypointLabel: 'Coimbatore & Western Ghats, Tamil Nadu',
    location: 'Coimbatore & Western Ghats, Tamil Nadu',
    badge: 'Dispatch V · Cultural Hearth',
    title: 'Dravidian Heritage Walks & Mountain Treks',
    tagline: 'The Vagabond & Backpacker Ethos',
    date: 'Tamil Nadu',
    coordinates: '11°00′N 76°57′E',
    plateCaption: 'Interpretive watercolor plate · Western Ghats ridges & mountain streams',
    accent: 'border-dusty/75 hover:border-dusty-dark',
    pill: 'bg-dusty-wash text-dusty-ink border-dusty/70',
    washClass: 'wash-teal',
    pinColor: '#5B7890',
    description:
      'Exploring indigenous histories, community kitchen cuisines, mountain paths, and heritage walks as exercises to explore cultures. Recharging our legal practice with the stories shared around village fires and mountain streams.',
    relatedHref: '/stories/bilingual-theatre',
    relatedLabel: 'Explore Tamil & English Stagecraft',
    mapPoint: { x: 504, y: 318, labelAnchor: 'left' },
  },
];

export const CULTURAL_INQUIRY_MODES: CulturalInquiryMode[] = [
  {
    id: 'cuisines',
    modeIndex: 'Mode I · Hearth & Table',
    sensoryNote: 'Shared hearths & kitchen memory',
    label: 'Cuisines',
    desc: 'Exploring cultural identity and community resilience through food, community hearths, and shared meals.',
    borderClass: 'border-peach/85 hover:border-terracotta/70',
    pillClass: 'bg-peach-wash text-peach-ink border-peach',
    washClass: 'wash-peach',
  },
  {
    id: 'treks',
    modeIndex: 'Mode II · Ridge & River',
    sensoryNote: 'Mountain trails & riverways',
    label: 'Treks & Swims',
    desc: 'Walking the trails, riverways, and hills that communities have traversed for generations.',
    borderClass: 'border-sage/75 hover:border-sage-forest',
    pillClass: 'bg-sage-mint text-sage-ink border-sage/75',
    washClass: 'wash-sage',
  },
  {
    id: 'art-music',
    modeIndex: 'Mode III · Song & Sketch',
    sensoryNote: 'Oral folk traditions & colour',
    label: 'Art & Music',
    desc: 'Listening to unrecorded songs, oral folk traditions, and local visual art outside gallery walls.',
    borderClass: 'border-lavender-periwinkle/65 hover:border-lavender-violet',
    pillClass: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/60',
    washClass: 'wash-lavender',
  },
  {
    id: 'heritage',
    modeIndex: 'Mode IV · Stone & Archive',
    sensoryNote: 'Dravidian memory & civic roots',
    label: 'Heritage Walks',
    desc: 'Walking through Dravidian history and regional archives to understand the roots of belonging and civil liberties.',
    borderClass: 'border-butter/95 hover:border-terracotta/65',
    pillClass: 'bg-butter-wash text-butter-ink border-butter/90',
    washClass: 'wash-ochre',
  },
];
