'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CornerBotanical } from '@/components/journal/WatercolorDecor';

const FOUNDERS_PREVIEW = [
  {
    name: 'Ujjaini Chatterji, Advocate',
    role: 'Co-Founder & Litigating Advocate',
    image: '/images/team/ujjaini-chatterji.jpg',
    note: 'Constitutional & refugee rights · Unveil Tales Untold',
    accentBg: 'bg-paper-white border-blush/80',
    washBg: 'wash-rose',
    roleColor: 'text-blush-ink',
    bio: 'New Delhi–based human rights lawyer representing Rohingya women and children before Indian courts, arguing landmark cases including Sabera Khatoon v. Union of India. Two-time UN CSW delegate and 2026 Your Nottingham Alumni Award recipient.',
  },
  {
    name: 'Mayurapriyan Thangavel, Advocate',
    role: 'Co-Founder, Artist & Litigating Advocate',
    image: '/images/team/mayurapriyan-thangavel.jpg',
    note: 'Strategic litigation · Fine art & bilingual theatre',
    accentBg: 'bg-paper-white border-butter/95',
    washBg: 'wash-peach',
    roleColor: 'text-peach-ink',
    bio: 'New Delhi–based advocate representing Dalit, Bahujan, tribal, Muslim, and Rohingya refugee communities. Led the CAA 2019/2024 Rules challenge before the Supreme Court; visual artist exhibited at embassies and bilingual stage actor.',
  },
];

const PANEL_PREVIEW = [
  {
    name: 'Mahvish Fatima, Advocate',
    role: 'Panel Lawyer · Asylum & Habeas Corpus',
    image: '/images/team/mahvish-fatima.jpg',
    tint: 'border-lavender/70 hover:border-lavender-periwinkle',
  },
  {
    name: 'Izeen Fatima, Advocate',
    role: 'Panel Lawyer · Forensic Law & Gender Justice',
    image: '/images/team/izeen-fatima.jpg',
    tint: 'border-blush/70 hover:border-blush-rose',
  },
  {
    name: 'Tanzeel Islam Khan, Advocate',
    role: 'Panel Lawyer · Constitutional & Tech Governance',
    image: '/images/team/tanzeel-islam-khan.jpg',
    tint: 'border-dusty/70 hover:border-dusty-dark',
  },
  {
    name: 'Ms. Bisman Kaur',
    role: 'Legal Intern & Researcher · Refugee & IHL',
    image: '/images/team/bisman-kaur.jpg',
    tint: 'border-sage/75 hover:border-sage-forest',
  },
];

export default function PeopleSection() {
  return (
    <section className="py-20 lg:py-28 surface-ivory border-b border-paper-edge relative overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[440px] h-[300px] wash-lavender pointer-events-none" aria-hidden="true" />
      <CornerBotanical position="top-right" className="hidden md:block absolute top-6 right-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-paper-edge">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-hand text-base text-lavender-ink block">
              Chapter V · The People Behind LSI
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal">
              Advocates, storytellers &amp; fellow travellers.
            </h2>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline self-start md:self-auto"
          >
            <span>Meet Full Team &amp; Creative Portfolios</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Founders Editorial Portraits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {FOUNDERS_PREVIEW.map((founder) => (
            <div
              key={founder.name}
              className={`relative rounded-2xl border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start shadow-paper overflow-hidden ${founder.accentBg}`}
            >
              <div className={`absolute -top-12 -left-12 w-56 h-56 ${founder.washBg} opacity-75 pointer-events-none`} aria-hidden="true" />
              <div className="shrink-0 mx-auto sm:mx-0 relative z-10">
                <div className="journal-photo-frame w-36 sm:w-40 aspect-[3/4] relative rounded-sm overflow-hidden">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div>
                  <span className={`font-hand text-sm block ${founder.roleColor}`}>
                    {founder.role}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-charcoal">
                    {founder.name}
                  </h3>
                  <p className="font-hand text-xs text-umber mt-0.5">
                    {founder.note}
                  </p>
                </div>

                <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                  {founder.bio}
                </p>

                <div className="pt-1">
                  <Link
                    href="/team#founders"
                    className={`inline-flex items-center gap-1 text-xs font-sans font-medium hover:underline ${founder.roleColor}`}
                  >
                    <span>Read full biography &amp; portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Panel Lawyers & Researchers Strip */}
        <div className="space-y-5 pt-2">
          <span className="font-hand text-sm text-sage-ink block">
            Panel Lawyers &amp; Researchers
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PANEL_PREVIEW.map((member) => (
              <Link
                key={member.name}
                href="/team"
                className={`group p-4 rounded-xl bg-paper-ivory border hover:bg-paper-white hover:shadow-paper transition-all flex items-center gap-4 ${member.tint}`}
              >
                <div className="journal-photo-frame w-14 h-16 shrink-0 relative overflow-hidden rounded-sm">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-base font-medium text-charcoal group-hover:text-lavender-ink transition-colors leading-snug">
                    {member.name}
                  </h4>
                  <p className="text-xs font-sans text-umber mt-0.5 leading-snug">
                    {member.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
