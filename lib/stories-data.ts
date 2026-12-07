export interface StoryEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Litigation' | 'Reporting' | 'Theatre' | 'Film' | 'Art' | 'Storytelling';
  chapterLabel: string;
  forum: string;
  year: string;
  author: string;
  advocates: string;
  readTime: string;
  coverVariant: 'courthouse' | 'citizenship' | 'parchaayi' | 'folklore' | 'theatre' | 'canvas';
  accentPigment: 'terracotta' | 'sage' | 'dusty' | 'ochre' | 'rose' | 'lavender' | 'teal';
  provisions: string[];
  quote: string;
  marginNote: string;
  openingPassage: string;
  legalSummary: string;
  fieldReality: string;
  impactVerdict: string;
  narrativeSections: {
    heading: string;
    body: string[];
    pullQuote?: string;
    annotation?: string;
  }[];
}

export const STORY_CATEGORIES = [
  'All',
  'Litigation',
  'Reporting',
  'Theatre',
  'Film',
  'Art',
  'Storytelling',
] as const;

export const ALL_STORIES: StoryEntry[] = [
  {
    id: 'sabera-khatoon',
    title: 'Sabera Khatoon v. Union of India',
    subtitle: 'Affirming the non-derogable right to life, dignity, and healthcare inside detention',
    category: 'Litigation',
    chapterLabel: 'Entry I · Constitutional Litigation',
    forum: 'Supreme Court of India',
    year: '2023 – Present',
    author: 'Adv. Ujjaini Chatterji',
    advocates: 'Adv. Ujjaini Chatterji',
    readTime: '5 min read',
    coverVariant: 'courthouse',
    accentPigment: 'terracotta',
    provisions: [
      'Article 21 (Right to Life & Health)',
      'Protection from Indefinite Detention',
      'Universal Human Rights Standards',
    ],
    quote: 'The law cannot remain deaf when human dignity and medical survival are at stake.',
    marginNote: 'Supreme Court of India · Habeas & Article 21 medical protection',
    openingPassage:
      'For more than a year, Sabera Khatoon remained behind holding-centre walls in Delhi—separated from her young children, her health steadily failing without specialist hospital care or a clear judicial horizon.',
    legalSummary:
      'Challenging the prolonged, indefinite detention of a critically ill refugee woman held without essential hospital access in Delhi. The petition asserted that Article 21 is non-derogable and guarantees life, bodily integrity, and healthcare to every human being inside Indian territory, regardless of nationality or documentation.',
    fieldReality:
      'Sabera had spent over a year separated from her young children, deteriorating in holding confinement without medical diagnosis. LSI mobilized emergency legal defense to secure hospital transfer and stay of summary deportation.',
    impactVerdict:
      'Established a vital constitutional precedent that foreign nationals and asylum seekers in holding facilities cannot be subjected to neglect or indefinite incarceration without judicial review.',
    narrativeSections: [
      {
        heading: 'Inside the Shadow of Indefinite Holding',
        body: [
          'In the administrative margins of the capital, holding facilities operate far from public view. For asylum seekers and stateless persons without consular protection, a temporary administrative order can quietly stretch into years of confinement without trial, medical continuity, or family contact.',
          'When LSI first encountered Sabera Khatoon’s case, she had spent over a year separated from her young children while her physical condition deteriorated without specialist diagnosis. Her detention rested not on a criminal sentence, but on the precariousness of being undocumented.',
        ],
        annotation: 'Field clinic observation, Delhi NCR',
      },
      {
        heading: 'The Constitutional Argument: Every Person Means Every Person',
        body: [
          'Argued by Advocate Ujjaini Chatterji before the Supreme Court of India, the petition returned to the plainest, most uncompromising promise of the Indian Constitution: Article 21 speaks not of citizens alone, but of "no person."',
          'Challenging the prolonged, indefinite detention of a critically ill refugee woman held without essential hospital access in Delhi, LSI submitted that the right to life, bodily integrity, and timely medical care cannot be suspended at the gate of a detention centre—nor extinguished by nationality or paperwork.',
        ],
        pullQuote: 'The law cannot remain deaf when human dignity and medical survival are at stake.',
      },
      {
        heading: 'Emergency Relief & Precedent',
        body: [
          'Through urgent filings and sustained courtroom advocacy, LSI mobilized emergency legal defence to secure Sabera’s hospital transfer and a stay against summary deportation.',
          'The proceedings established a vital constitutional precedent: foreign nationals and asylum seekers held in detention facilities cannot be subjected to medical neglect or open-ended incarceration stripped of judicial oversight.',
        ],
        annotation: 'Continuing advocacy against custodial deaths & indefinite detention',
      },
    ],
  },
  {
    id: 'caa-challenge',
    title: 'The Citizenship Amendment Act Constitutional Challenge',
    subtitle: 'Defending equality before the law and pluralist belonging before the Constitution Bench',
    category: 'Litigation',
    chapterLabel: 'Entry II · Constitutional Bench',
    forum: 'Supreme Court Constitutional Bench',
    year: '2019 / 2024 – Present',
    author: 'Adv. Mayurapriyan Thangavel',
    advocates: 'Adv. Mayurapriyan Thangavel (on behalf of MP P. Sandosh Kumar)',
    readTime: '6 min read',
    coverVariant: 'citizenship',
    accentPigment: 'dusty',
    provisions: [
      'Article 14 (Equality Before Law)',
      'Article 21 (Liberty)',
      'Basic Structure (Secularism)',
    ],
    quote: 'Equality before the law is the bedrock of democratic citizenship; religion cannot be made a filter for belonging.',
    marginNote: 'Supreme Court Bench · Challenging the 2019 Act & 2024 Rules',
    openingPassage:
      'Across riverine border districts and working-class urban settlements alike, a quiet anxiety lingers over fragile paper trails—where a single statute can redraw the boundary between neighbour and stranger.',
    legalSummary:
      'Challenging the Citizenship Amendment Act, 2019, and its 2024 Rules before the Constitution Bench of the Supreme Court of India. The petition argues the law’s fundamental incompatibility with India’s constitutional guarantees of equality, secularism, and non-discrimination.',
    fieldReality:
      'Marginalized and disenfranchised communities across border districts and urban centers live in perpetual fear of statelessness and loss of civil rights.',
    impactVerdict:
      'Forms part of the principal challenge preserving India’s pluralist constitutional jurisprudence on nationality.',
    narrativeSections: [
      {
        heading: 'When Belonging Becomes Conditional',
        body: [
          'Citizenship is the right to have rights. When the state introduces religious classification into the architecture of naturalisation, the consequences ripple far beyond statutory text—casting doubt over Dalit, Bahujan, tribal, Muslim, and refugee households already navigating precarious documentation.',
          'Across border districts in Assam and migrant settlements in metropolitan India, communities live under the constant shadow of exclusion, detention notices, and the erasure of civil standing.',
        ],
        annotation: 'Constitutional challenge filed on behalf of MP P. Sandosh Kumar',
      },
      {
        heading: 'Equality, Secularism, and the Basic Structure',
        body: [
          'Advocate Mayurapriyan Thangavel led the constitutional challenge to the Citizenship Amendment Act, 2019, and its 2024 Rules before the Supreme Court of India.',
          'Grounded in Article 14’s guarantee of equality before the law, Article 21’s protection of personal liberty, and secularism as an unamendable feature of the Basic Structure, the challenge demonstrates that religion cannot serve as a legitimate legislative filter for refuge or belonging.',
        ],
        pullQuote: 'Equality before the law is the bedrock of democratic citizenship; religion cannot be made a filter for belonging.',
      },
      {
        heading: 'Preserving a Pluralist Republic',
        body: [
          'Paired with LSI’s on-ground legal clinics in Assam and Delhi NCR, this courtroom challenge forms part of the principal constitutional effort to safeguard India’s pluralist jurisprudence on nationality.',
        ],
      },
    ],
  },
  {
    id: 'parchaayi-project',
    title: 'The Parchaayi Project: Ground Report',
    subtitle: 'Empirical field notebooks from informal settlements on the fringes of Delhi NCR',
    category: 'Reporting',
    chapterLabel: 'Entry III · Field Dossier',
    forum: 'Delhi NCR Informal Settlements',
    year: '2022 – Present',
    author: 'LSI Team of Advocates & Paralegals',
    advocates: 'LSI Team of Advocates & Paralegals',
    readTime: '5 min read',
    coverVariant: 'parchaayi',
    accentPigment: 'sage',
    provisions: [
      'Right to Shelter',
      'Access to Clean Water',
      'Municipal Obligations',
    ],
    quote: 'Capturing truths that official statistics routinely erase from public memory.',
    marginNote: 'Parchaayi — "Shadow" · Empirical documentation in Delhi NCR',
    openingPassage:
      'Just beyond the glass towers and elevated highways of Delhi NCR lie temporary settlements of tin, tarpaulin, and resilience—communities sustaining the city while remaining invisible on its municipal maps.',
    legalSummary:
      'An exhaustive empirical investigation into the lived conditions, access to water, municipal service denials, and arbitrary detentions of migrant workers and Rohingya refugees in Delhi NCR.',
    fieldReality:
      'Documented hundreds of informal households living without basic amenities, facing eviction threats and school admission barriers.',
    impactVerdict:
      'The factual foundation for legal representations submitted to judicial authorities and international human rights bodies.',
    narrativeSections: [
      {
        heading: 'Listening Where Maps Go Blank',
        body: [
          'The Parchaayi Project began with regular visits by LSI’s advocates and paralegals to migrant worker bastis and refugee settlements across Delhi NCR. Rather than parachuting in during crises alone, the team sat beside families over weeks and months—listening, recording testimonies with informed consent, and verifying municipal denials.',
          'Hundreds of informal households were documented living without reliable clean drinking water, sanitation, or protection from sudden demolition notices and school admission barriers.',
        ],
        annotation: 'Hundreds of households documented with informed consent',
      },
      {
        heading: 'From Field Notebooks to Judicial Submissions',
        body: [
          'Every observation in the Parchaayi notebooks serves a double purpose: preserving human memory against official erasure, and constructing the verified evidentiary record required for courtroom petitions and multilateral submissions.',
          'Where identity protection is vital against retaliation or deportation, testimonies are carefully anonymised and illustrated rather than photographed.',
        ],
        pullQuote: 'Capturing truths that official statistics routinely erase from public memory.',
      },
      {
        heading: 'A Living Archive of Urban Margins',
        body: [
          'The empirical dossiers compiled through The Parchaayi Project continue to anchor LSI’s legal representations before judicial authorities as well as international human rights forums including the UN Commission on the Status of Women.',
        ],
      },
    ],
  },
  {
    id: 'unveil-tales-untold',
    title: 'Unveil Tales Untold: Constitutional Parables',
    subtitle: 'Weaving world folklore, fairy tales, and science fiction into living constitutional conscience',
    category: 'Storytelling',
    chapterLabel: 'Entry IV · Oral Storytelling',
    forum: 'Schools, Universities & Civic Auditoriums',
    year: 'Continuous Touring',
    author: 'Adv. Ujjaini Chatterji',
    advocates: 'Ujjaini Chatterji (Advocate & Storyteller)',
    readTime: '4 min read',
    coverVariant: 'folklore',
    accentPigment: 'ochre',
    provisions: [
      'Article 51A(h) (Scientific Temper)',
      'Free Speech',
      'Fraternity & Equality',
    ],
    quote: 'Every person is a best-seller with an unwritten story waiting to be honoured & defended.',
    marginNote: 'Inquiries: storiesandujjaini@gmail.com · Touring schools & colleges',
    openingPassage:
      'Long before a statute is cited in a courtroom, society decides whose pain counts as real. Storytelling returns the law to its oldest human pulse: the courage to imagine another life from within.',
    legalSummary:
      'Adapting fairy tales, myths, and science fiction from world cultures, weaving constitutional morality into spellbinding performances followed by interactive debates.',
    fieldReality:
      'Brings the spirit of the Constitution alive for children, students, and citizens who find traditional legal discourse distant and intimidating.',
    impactVerdict:
      'Reached thousands of students nationwide, infusing moral clarity, empathy, and critical thinking.',
    narrativeSections: [
      {
        heading: 'Why a Litigating Lawyer Tells Fairy Tales',
        body: [
          'Traditional legal language often arrives dressed in intimidation—Latin maxims, dense sections, and closed courtrooms. Through "Unveil Tales Untold", Advocate Ujjaini Chatterji collects, writes, and performs fairy tales, world folklore, thrillers, romance, adventure, and science fiction braided with constitutional values.',
          'Equality, fraternity, free speech, scientific temper under Article 51A(h), and justice cease to be dry exam lines; they become living dilemmas inside unforgettable stories.',
        ],
        annotation: 'Performed across schools, universities & civic spaces',
      },
      {
        heading: 'After the Curtain of Words: Debate & Argument',
        body: [
          'Each session moves effortlessly from narration into lively, affectionate debate—inviting young students and citizens to question authority, defend dissent, and imagine kinder worlds.',
        ],
        pullQuote: 'Every person is a best-seller with an unwritten story waiting to be honoured & defended.',
      },
      {
        heading: 'Igniting Civic Joy',
        body: [
          'Having reached thousands of students across institutions nationwide, Unveil Tales Untold embodies LSI’s conviction that constitutional literacy should spark curiosity, moral clarity, and joy.',
        ],
      },
    ],
  },
  {
    id: 'bilingual-theatre',
    title: 'Bilingual Stagecraft: English & Tamil Theatre',
    subtitle: 'Original stage productions and documentary screenings piercing societal apathy',
    category: 'Theatre',
    chapterLabel: 'Entry V · Stage & Screen',
    forum: 'Public Theatres & Auditoriums',
    year: '2023 – Present',
    author: 'Adv. Mayurapriyan Thangavel',
    advocates: 'Mayurapriyan Thangavel & Ensemble',
    readTime: '4 min read',
    coverVariant: 'theatre',
    accentPigment: 'rose',
    provisions: [
      'Freedom of Expression',
      'Cultural Pluralism',
      'Dravidian Philosophy',
    ],
    quote: 'Theatre makes people feel another human being’s heartbeat before prejudice can intercede.',
    marginNote: 'Bilingual performances in English & Tamil · Screenings & dialogues',
    openingPassage:
      'When the house lights dim in an auditorium, strangers sit shoulder to shoulder in the dark—sharing breath, silence, and the sudden recognition that someone else’s exile could have been their own.',
    legalSummary:
      'Original dramatic productions in English and Tamil spotlighting systemic injustice, forced migration, and equality.',
    fieldReality:
      'Engages public audiences in live dialogues that break down prejudice through dramatic vulnerability.',
    impactVerdict:
      'Fosters empathy and critical awareness on civil rights across diverse audiences.',
    narrativeSections: [
      {
        heading: 'Performing Across Languages & Borders',
        body: [
          'Directed and performed by Advocate, actor, and artist Mayurapriyan Thangavel alongside collaborating ensembles, LSI’s theatrical works move fluidly between English and Tamil.',
          'Drawing upon Dravidian egalitarian philosophy, cultural memory, and real-world testimonies of forced migration, each production refuses easy comfort—asking audiences to confront systemic apathy directly.',
        ],
        annotation: 'Accompanied by post-show public dialogues & workshops',
      },
      {
        heading: 'Independent Cinema & Community Screenings',
        body: [
          'Alongside live stagecraft, LSI curates community screenings of independent documentary films centred on marginalised lives, opening floors for unscripted conversation between filmmakers, lawyers, students, and local residents.',
        ],
        pullQuote: 'Theatre makes people feel another human being’s heartbeat before prejudice can intercede.',
      },
    ],
  },
  {
    id: 'visual-art-exhibitions',
    title: 'Paintings & Visual Art Exhibitions',
    subtitle: 'Fine art exhibitions carrying human rights struggles onto canvas across embassies and galleries',
    category: 'Art',
    chapterLabel: 'Entry VI · Visual Arts',
    forum: 'Embassies & Cultural Galleries',
    year: 'Exhibition Archive',
    author: 'Adv. Mayurapriyan Thangavel',
    advocates: 'Mayurapriyan Thangavel (Artist & Advocate)',
    readTime: '4 min read',
    coverVariant: 'canvas',
    accentPigment: 'terracotta',
    provisions: [
      'Artistic Expression',
      'Human Rights on Canvas',
      'Cultural Diplomacy',
    ],
    quote: 'Color is the conscience of form; paint documents what statute fails to record.',
    marginNote: 'Exhibited at international embassies & cultural galleries',
    openingPassage:
      'Where words falter beneath bureaucratic weight, brushwork holds the silence, sorrow, and fierce resilience of those living in the margins of statehood.',
    legalSummary:
      'Visual art exhibitions exploring displacement, statehood binaries, and human resilience across international embassies and galleries.',
    fieldReality:
      'Brings the human face of constitutional struggles into diplomatic and cultural spaces.',
    impactVerdict:
      'Broadens the public dialogue on refugee rights through fine art and cultural representation.',
    narrativeSections: [
      {
        heading: 'Pigment as Witness',
        body: [
          'Across international embassies and cultural galleries, Advocate Mayurapriyan Thangavel’s paintings translate courtroom encounters and borderland journeys into colour, texture, and form.',
          'Rather than reducing displaced people to statistics or victims, the canvases honour complexity—memory, grief, dignity, and quiet endurance.',
        ],
        annotation: 'Full artist portfolio available on the Team & Founders page',
      },
      {
        heading: 'Cultural Diplomacy Beyond the Courtroom',
        body: [
          'By bringing stories of statelessness and constitutional hope into diplomatic and artistic rooms, these exhibitions invite new allies into conversations too often confined to legal journals.',
        ],
        pullQuote: 'Color is the conscience of form; paint documents what statute fails to record.',
      },
    ],
  },
];

export function getStoryById(id: string): StoryEntry | undefined {
  return ALL_STORIES.find((s) => s.id === id);
}

export function getRelatedStories(currentId: string, count = 3): StoryEntry[] {
  const current = getStoryById(currentId);
  const others = ALL_STORIES.filter((s) => s.id !== currentId);
  if (!current) return others.slice(0, count);
  const sameCategory = others.filter((s) => s.category === current.category);
  const rest = others.filter((s) => s.category !== current.category);
  return [...sameCategory, ...rest].slice(0, count);
}
