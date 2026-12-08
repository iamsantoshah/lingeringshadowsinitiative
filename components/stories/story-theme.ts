import type { StoryEntry } from '@/lib/stories-data';

export interface StoryPigmentTheme {
  pill: string;
  washPrimary: string;
  washSecondary: string;
  accentText: string;
  accentLine: string;
  quoteBorder: string;
  quoteWash: string;
  panelTint: string;
  cardBorder: string;
  coverTint: string;
  ruleAccent: string;
}

export interface StoryEditorialLabels {
  bylinePrefix: string;
  contextBadge: string;
  showConsentShield: boolean;
  midVignetteCaption: string;
  closingEyebrow: string;
  closingHeading: string;
  panelOneTitle: string;
  panelTwoTitle: string;
  tagsLabel: string;
  impactTitle: string;
  correspondencePrompt: string;
  correspondenceNote: string;
  categoryKind: 'litigation' | 'reporting' | 'theatre' | 'storytelling' | 'art';
}

export const STORY_PIGMENT_THEMES: Record<
StoryEntry['accentPigment'],
StoryPigmentTheme
> = {
  terracotta: {
    pill: 'bg-lavender-wash border-lavender-periwinkle/60 text-lavender-ink',
    washPrimary: 'wash-lavender',
    washSecondary: 'wash-rose',
    accentText: 'text-lavender-ink',
    accentLine: 'from-lavender-periwinkle/80',
    quoteBorder: 'border-lavender-periwinkle',
    quoteWash: 'bg-lavender-wash/55',
    panelTint: 'bg-lavender-wash/55 border-lavender-periwinkle/45',
    cardBorder: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverTint: 'bg-lavender-wash/45',
    ruleAccent: 'via-lavender-periwinkle/60',
  },
  dusty: {
    pill: 'bg-dusty-wash border-dusty/60 text-dusty-ink',
    washPrimary: 'wash-dusty',
    washSecondary: 'wash-lavender',
    accentText: 'text-dusty-ink',
    accentLine: 'from-dusty-dark/70',
    quoteBorder: 'border-dusty-dark',
    quoteWash: 'bg-dusty-wash/60',
    panelTint: 'bg-dusty-wash/55 border-dusty/50',
    cardBorder: 'border-dusty/65 hover:border-dusty-dark',
    coverTint: 'bg-dusty-wash/45',
    ruleAccent: 'via-dusty/65',
  },
  sage: {
    pill: 'bg-sage-mint border-sage/70 text-sage-ink',
    washPrimary: 'wash-sage',
    washSecondary: 'wash-lavender',
    accentText: 'text-sage-ink',
    accentLine: 'from-sage-forest/75',
    quoteBorder: 'border-sage-forest',
    quoteWash: 'bg-sage-wash/60',
    panelTint: 'bg-dusty-wash/50 border-dusty/45',
    cardBorder: 'border-sage/75 hover:border-sage-forest',
    coverTint: 'bg-sage-wash/45',
    ruleAccent: 'via-sage-forest/55',
  },
  ochre: {
    pill: 'bg-butter-wash border-butter/90 text-butter-ink',
    washPrimary: 'wash-ochre',
    washSecondary: 'wash-peach',
    accentText: 'text-butter-ink',
    accentLine: 'from-butter-dark/75',
    quoteBorder: 'border-butter-dark',
    quoteWash: 'bg-butter-wash/65',
    panelTint: 'bg-peach-wash/65 border-peach/70',
    cardBorder: 'border-butter/95 hover:border-butter-dark',
    coverTint: 'bg-butter-wash/45',
    ruleAccent: 'via-butter-dark/55',
  },
  rose: {
    pill: 'bg-blush-wash border-blush/80 text-blush-ink',
    washPrimary: 'wash-rose',
    washSecondary: 'wash-lavender',
    accentText: 'text-blush-ink',
    accentLine: 'from-blush-rose/85',
    quoteBorder: 'border-blush-rose',
    quoteWash: 'bg-blush-wash/60',
    panelTint: 'bg-blush-wash/55 border-blush/55',
    cardBorder: 'border-blush/85 hover:border-blush-rose',
    coverTint: 'bg-blush-wash/45',
    ruleAccent: 'via-blush-rose/60',
  },
  lavender: {
    pill: 'bg-lavender-wash border-lavender-periwinkle/60 text-lavender-ink',
    washPrimary: 'wash-lavender',
    washSecondary: 'wash-rose',
    accentText: 'text-lavender-ink',
    accentLine: 'from-lavender-periwinkle/80',
    quoteBorder: 'border-lavender-periwinkle',
    quoteWash: 'bg-lavender-wash/55',
    panelTint: 'bg-lavender-wash/55 border-lavender-periwinkle/45',
    cardBorder: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverTint: 'bg-lavender-wash/45',
    ruleAccent: 'via-lavender-periwinkle/60',
  },
  teal: {
    pill: 'bg-sage-mint border-sage/70 text-sage-ink',
    washPrimary: 'wash-teal',
    washSecondary: 'wash-lavender',
    accentText: 'text-sage-ink',
    accentLine: 'from-sage-forest/75',
    quoteBorder: 'border-sage-forest',
    quoteWash: 'bg-sage-wash/60',
    panelTint: 'bg-dusty-wash/50 border-dusty/45',
    cardBorder: 'border-sage/75 hover:border-sage-forest',
    coverTint: 'bg-sage-wash/45',
    ruleAccent: 'via-sage-forest/55',
  },
};

export function getStoryPigment(
  accentPigment: StoryEntry['accentPigment'],
): StoryPigmentTheme {
  return STORY_PIGMENT_THEMES[accentPigment] || STORY_PIGMENT_THEMES.terracotta;
}

export function getStoryEditorialLabels(
  category: StoryEntry['category'],
): StoryEditorialLabels {
  switch (category) {
    case 'Theatre':
    case 'Film':
      return {
        bylinePrefix: 'Directed & presented by',
        contextBadge: 'Original stage & screen dialogue',
        showConsentShield: false,
        midVignetteCaption:
          'Stagecraft & cinema as spaces of shared listening beyond prejudice.',
        closingEyebrow: 'Production Notes & Public Dialogue',
        closingHeading: 'Stagecraft, Community Dialogue & Resonance',
        panelOneTitle: 'Dramatic & Thematic Focus',
        panelTwoTitle: 'Audience & Public Engagement',
        tagsLabel: 'Themes, traditions & creative mediums',
        impactTitle: 'Cultural Resonance & Civic Impact',
        correspondencePrompt:
          'Interested in hosting a performance, screening, or post-show dialogue?',
        correspondenceNote:
          'Connect with the LSI ensemble for community performances, campus screenings, or workshops.',
        categoryKind: 'theatre',
      };
    case 'Reporting':
      return {
        bylinePrefix: 'Documented in the field by',
        contextBadge: 'Shared with informed consent',
        showConsentShield: true,
        midVignetteCaption:
          'Field documentation preserved with informed consent and care.',
        closingEyebrow: 'Field Dossier & Empirical Record',
        closingHeading: 'Investigation Scope, Ground Reality & Impact',
        panelOneTitle: 'Field Investigation & Scope',
        panelTwoTitle: 'Lived Ground Reality',
        tagsLabel: 'Rights & civic obligations documented',
        impactTitle: 'Public & Evidentiary Impact',
        correspondencePrompt:
          'Have field documentation or testimony to share in confidence?',
        correspondenceNote:
          'Every field dispatch or inquiry is handled with strict confidentiality and care.',
        categoryKind: 'reporting',
      };
    case 'Storytelling':
      return {
        bylinePrefix: 'Written & performed by',
        contextBadge: 'Oral storytelling & civic dialogue',
        showConsentShield: false,
        midVignetteCaption:
          'Parables and folklore bridging constitutional values with everyday imagination.',
        closingEyebrow: 'Storytelling & Civic Practice',
        closingHeading: 'Narrative Craft, Public Dialogue & Reach',
        panelOneTitle: 'Folklore & Narrative Approach',
        panelTwoTitle: 'Schools, Campuses & Civic Spaces',
        tagsLabel: 'Constitutional themes & traditions',
        impactTitle: 'Civic & Educational Resonance',
        correspondencePrompt:
          'Would you like to host a storytelling session or workshop?',
        correspondenceNote:
          'Reach out to arrange interactive sessions for schools, universities, or community spaces.',
        categoryKind: 'storytelling',
      };
    case 'Art':
      return {
        bylinePrefix: 'Artwork & curation by',
        contextBadge: 'Fine art & human rights witness',
        showConsentShield: false,
        midVignetteCaption:
          'Pigment and canvas bearing witness where official archives fall silent.',
        closingEyebrow: 'Curatorial & Exhibition Notes',
        closingHeading: 'Artistic Vision, Cultural Diplomacy & Reach',
        panelOneTitle: 'Artistic & Thematic Vision',
        panelTwoTitle: 'Diplomatic & Cultural Spaces',
        tagsLabel: 'Artistic mediums & human rights focus',
        impactTitle: 'Cultural Dialogue & Lasting Impact',
        correspondencePrompt:
          'Interested in curating an exhibition or cultural dialogue?',
        correspondenceNote:
          'Write to LSI for gallery inquiries, embassy collaborations, or artist talks.',
        categoryKind: 'art',
      };
    case 'Litigation':
    default:
      return {
        bylinePrefix: 'Documented & led by',
        contextBadge: 'Shared with informed consent',
        showConsentShield: true,
        midVignetteCaption:
          'Constitutional dignity and equal protection before the courts.',
        closingEyebrow: 'Archival Dossier & Constitutional Record',
        closingHeading: 'Case Substance, Ground Reality & Precedent',
        panelOneTitle: 'Constitutional & Legal Substance',
        panelTwoTitle: 'Humanitarian & Ground Reality',
        tagsLabel: 'Invoked constitutional provisions & principles',
        impactTitle: 'Precedent & Lasting Impact',
        correspondencePrompt:
          'Have a testimony or legal inquiry related to this work?',
        correspondenceNote:
          'Every message is received in strict confidence by the LSI legal desk.',
        categoryKind: 'litigation',
      };
  }
}
