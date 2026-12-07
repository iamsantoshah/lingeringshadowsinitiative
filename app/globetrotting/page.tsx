import type { Metadata } from 'next';
import { MapPin, Utensils, Mountain, Music, Shield } from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

export const metadata: Metadata = {
  title: 'Globetrotting and Human Rights | The Lingering Shadows Initiative',
  description:
    'LSI travels across the world covering ground reports and telling stories through cuisines, treks, swims, art, music, and heritage walks.',
};

const DISPATCHES = [
  {
    id: 'delhi-parchaayi',
    location: 'Delhi NCR Settlements',
    badge: 'Dispatch I · Field Report',
    title: 'The Parchaayi Project',
    tagline: 'Living on the Urban Periphery',
    date: 'Delhi NCR',
    coordinates: '28°36′N 77°12′E',
    accent: 'border-terracotta/40',
    pill: 'bg-terracotta-wash text-terracotta-ink border-terracotta/35',
    description:
      'Visiting temporary settlements of migrant workers and refugees on the outskirts of Delhi NCR. Documenting oral histories, running legal clinics, and tracking the human cost of arbitrary demolitions and eviction notices.',
  },
  {
    id: 'assam-tribunals',
    location: 'Barak Valley & Guwahati, Assam',
    badge: 'Dispatch II · Statelessness Frontlines',
    title: 'The 1.9 Million Stateless Question',
    tagline: 'Before the Foreigners’ Tribunals',
    date: 'Assam',
    coordinates: '26°12′N 92°56′E',
    accent: 'border-teal/40',
    pill: 'bg-teal-wash text-teal-ink border-teal/35',
    description:
      'Traveling across the riverine plains and hill tracts of Assam. Observing proceedings before Foreigners’ Tribunals where impoverished families must produce fifty years of fragile paper trails to prove their right to exist in their own home.',
  },
  {
    id: 'geneva-csw',
    location: 'Geneva & New York · United Nations',
    badge: 'Dispatch III · Global Solidarity',
    title: 'UN Commission on the Status of Women',
    tagline: 'Multilateral Feminist Advocacy',
    date: 'Geneva · UN CSW',
    coordinates: '46°12′N 06°08′E',
    accent: 'border-ochre/45',
    pill: 'bg-ochre-wash text-ochre-ink border-ochre/40',
    description:
      'Taking grassroots testimonies from Indian detention centers directly into global multilateral chambers. Demanding that international conventions on statelessness reflect the lived realities of women displaced across South Asia.',
  },
  {
    id: 'nottingham-uk',
    location: 'University of Nottingham, England',
    badge: 'Dispatch IV · European Jurisprudence',
    title: 'Human Rights Jurisprudence Exchange',
    tagline: 'Alumni Honor & Solutions',
    date: 'Nottingham',
    coordinates: '52°56′N 01°11′W',
    accent: 'border-lavender/45',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender/40',
    description:
      'Bridging cutting-edge European and international human rights jurisprudence with trial court practice in India. Honoured with the 2026 "Your Nottingham Alumni Award" for defense of displaced and refugee communities.',
  },
  {
    id: 'coimbatore-ghats',
    location: 'Coimbatore & Western Ghats, Tamil Nadu',
    badge: 'Dispatch V · Cultural Hearth',
    title: 'Dravidian Heritage Walks & Mountain Treks',
    tagline: 'The Vagabond & Backpacker Ethos',
    date: 'Tamil Nadu',
    coordinates: '11°00′N 76°57′E',
    accent: 'border-sage/50',
    pill: 'bg-sage-wash text-sage-ink border-sage/45',
    description:
      'Exploring indigenous histories, community kitchen cuisines, mountain paths, and heritage walks as exercises to explore cultures. Recharging our legal practice with the stories shared around village fires and mountain streams.',
  },
];

const EXPERIENCES = [
  { icon: Utensils, label: 'Cuisines', desc: 'Exploring cultural identity and community resilience through food, community hearths, and shared meals.', tint: 'bg-terracotta-tint/65 border-terracotta/30', iconColor: 'text-terracotta-dark' },
  { icon: Mountain, label: 'Treks & Swims', desc: 'Walking the trails, riverways, and hills that communities have traversed for generations.', tint: 'bg-teal-tint/65 border-teal/30', iconColor: 'text-teal-dark' },
  { icon: Music, label: 'Art & Music', desc: 'Listening to unrecorded songs, oral folk traditions, and local visual art outside gallery walls.', tint: 'bg-lavender-tint/65 border-lavender/35', iconColor: 'text-lavender-dark' },
  { icon: Shield, label: 'Heritage Walks', desc: 'Walking through Dravidian history and regional archives to understand the roots of belonging and civil liberties.', tint: 'bg-ochre-tint/70 border-ochre/35', iconColor: 'text-ochre-dark' },
];

export default function GlobetrottingPage() {
  return (
    <div className="py-16 sm:py-24 surface-dusty-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-teal-wash border border-teal/35 font-hand text-base text-teal-ink">
            Travelogue · The Backpacker Ethos
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            Globetrotting and Human Rights.
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            Rights have no borders, and neither do our stories. Follow our routes and read authentic dispatches from our field expeditions.
          </p>
        </div>

        {/* Illustrated Travel Map */}
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="journal-sheet rounded-2xl p-4 sm:p-6">
            <div className="relative aspect-[16/9] w-full">
              <WatercolorArtwork
                theme="travel-map"
                alt="Hand-painted vintage travel journal map"
              />
            </div>
          </div>
          <p className="font-hand text-sm text-dusty-ink text-center">
            Field journeys across Delhi NCR, Assam, Tamil Nadu, Geneva &amp; Nottingham
          </p>
        </div>

        {/* Narrative Philosophy */}
        <div className="journal-sheet rounded-2xl p-7 sm:p-12 space-y-6 surface-ivory">
          <span className="font-hand text-base text-terracotta-ink block">
            The Philosophy of Backpackers &amp; Vagabonds
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
            Carrying stories across borders.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-charcoal-soft leading-relaxed font-sans">
            <p className="journal-drop-cap">
              LSI is the story of stories it has nurtured, the voice of the voiceless, and the face of faceless non-entities that are trapped in the binaries of statehood. Carrying forward its vision of creating a global network of passionate young lawyers, practitioners, activists, storytellers, artists, and human rights advocates, the founders of LSI live the philosophy of backpackers and vagabonds.
            </p>
            <p>
              The LSI team travels across the world where they cover ground reports and tell stories about different places, through cuisines, adventure sports, treks, swims, art, music, and heritage walks as exercises to explore cultures.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-teal-tint/70 border border-teal/30 space-y-1.5">
            <div className="font-hand text-base text-teal-ink">
              Way Ahead
            </div>
            <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
              The team LSI looks forward to organising workshops and retreats in different parts of the world to offer a select few a slice of this life—living, travelling and working in true bohemian style.
            </p>
          </div>
        </div>

        {/* 4 Cultural Exploration Methods */}
        <section className="space-y-8">
          <div className="border-b border-dusty/30 pb-4">
            <span className="font-hand text-sm text-terracotta-ink block">
              Experiential Immersion
            </span>
            <h2 className="font-serif text-3xl font-medium text-charcoal mt-1">
              Four Modes of Cultural Inquiry
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERIENCES.map((exp, idx) => {
              const Icon = exp.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-6 space-y-3 hover:-translate-y-1 shadow-paper transition-transform ${exp.tint}`}
                >
                  <div className="p-2.5 rounded-xl bg-paper-ivory w-fit border border-paper-edge">
                    <Icon className={`w-5 h-5 ${exp.iconColor}`} />
                  </div>
                  <h3 className="font-serif font-medium text-xl text-charcoal">
                    {exp.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-soft leading-relaxed font-sans">
                    {exp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <BotanicalDivider variant="quill" />

        {/* Dispatches from the Field */}
        <section className="space-y-10">
          <div className="border-b border-dusty/30 pb-4 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-hand text-sm text-teal-ink block">
                Field Route &amp; Waypoints
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal mt-1">
                Postcards from the Field
              </h2>
            </div>
            <span className="text-xs font-sans text-umber">
              5 Field Dispatch Stations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DISPATCHES.map((d) => (
              <div
                key={d.id}
                className={`bg-paper-ivory rounded-2xl border p-7 sm:p-9 space-y-5 flex flex-col justify-between hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all ${d.accent}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-paper-edge pb-3">
                    <span className="font-hand text-sm text-terracotta-ink">
                      {d.badge}
                    </span>
                    <span className={`px-3 py-0.5 rounded-full border text-xs font-sans ${d.pill}`}>
                      {d.date}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                      {d.title}
                    </h3>
                    <div className="text-xs font-sans text-umber mt-0.5">
                      {d.location} · <span>({d.coordinates})</span>
                    </div>
                  </div>

                  <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                    {d.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-paper-edge font-hand text-sm text-teal-ink flex items-center justify-between">
                  <span>{d.tagline}</span>
                  <MapPin className="w-4 h-4 text-teal-dark" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
