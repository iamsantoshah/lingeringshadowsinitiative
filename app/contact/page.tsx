import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Mail, Phone, MapPin, MessageCircle, ArrowUpRight, Shield,
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, XIcon } from '@/components/icons/SocialIcons';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';
import CorrespondenceDesk from '@/components/contact/CorrespondenceDesk';

export const metadata: Metadata = {
  title: 'Contact Us | The Lingering Shadows Initiative',
  description:
    'Write to us. We will listen. Direct contact channels, registered office, and WhatsApp community for The Lingering Shadows Initiative.',
};

export default function ContactPage() {
  const whatsappUrl = 'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20connect.';

  return (
    <div className="bg-paper-ivory">
      {/* 1. Welcoming Editorial Hero with Correspondence Watercolor */}
      <InnerPageHero
        breadcrumbs={[{ label: 'Write to Us' }]}
        chapterLabel="Chapter VI · Direct Correspondence"
        chapterColorClass="text-blush-ink"
        pillText="Write to Us · We Will Listen"
        pillClassName="bg-blush-wash border-blush/80 text-blush-ink"
        surfaceClass="surface-creed-tint"
        washPrimaryClass="wash-rose"
        washSecondaryClass="wash-lavender"
        title={(
          <>
            <span className="font-semibold text-charcoal-deep">
              No one is without a story.
            </span>
            <span className="italic font-normal text-xl sm:text-2xl text-umber tracking-normal leading-snug block mt-2.5">
              Some are only denied a listener.
            </span>
          </>
        )}
        description="Tell us, in your own words, what you or your community are facing. We read every message with strict confidentiality, dignity, and care. Reach out directly through any of our official channels below."
        actions={(
          <>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:lingeringshadowsinitiative@gmail.com?subject=Inquiry%20to%20The%20Lingering%20Shadows%20Initiative"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-paper-white hover:bg-lavender-wash border border-lavender-periwinkle/60 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <Mail className="w-4 h-4 text-lavender-ink" />
              <span>Email Official Desk</span>
            </a>
          </>
        )}
        aside={(
          <div className="relative max-w-md mx-auto">
            <div className="rounded-2xl bg-paper-white/85 border border-paper-edge p-3 sm:p-4 shadow-paper">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-paper-ivory">
                <WatercolorArtwork
                  theme="correspondence"
                  alt="Watercolor illustration of an open cotton-paper letter, wax seal, fountain pen, and olive sprig"
                />
              </div>
            </div>
            <p className="font-hand text-xs sm:text-sm text-umber text-center mt-2.5">
              Strict confidentiality · Direct access to advocates &amp; coordinators
            </p>
          </div>
        )}
        footnote={(
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>lingeringshadowsinitiative@gmail.com</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>+91 88607 99513</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>Coimbatore, Tamil Nadu</span>
          </div>
        )}
      />

      {/* 2. Three Direct Contact Desks + Correspondence Composer */}
      <section className="py-16 sm:py-24 surface-creed-tint border-b border-paper-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <EditorialSectionHeader
            eyebrow="Official Channels & Registry"
            title="Direct Desks for Legal Aid, Stories & Collaborations"
            description="Choose the channel best suited to your urgency—whether a detention emergency, petition draft, or campus storytelling invitation."
            eyebrowColor="text-blush-ink"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: WhatsApp Channel */}
            <div className="rounded-2xl bg-paper-white border border-blush/80 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-blush/40 pb-3.5">
                  <span className="font-hand text-sm text-blush-ink">
                    Fast Response Hotline
                  </span>
                  <MessageCircle className="w-4 h-4 text-blush-ink" />
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                    WhatsApp Community
                  </h3>
                  <p className="text-xs font-sans text-blush-ink font-medium mt-1">
                    Direct Advocate Messaging
                  </p>
                </div>

                <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                  Connect directly on WhatsApp with our litigators and paralegals for urgent
                  consultations, bail updates, and community defense notices.
                </p>
              </div>

              <div className="pt-4 border-t border-paper-edge">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Card 2: Direct Email Desk */}
            <div className="rounded-2xl bg-paper-white border border-lavender-periwinkle/65 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-lavender/50 pb-3.5">
                  <span className="font-hand text-sm text-lavender-ink">
                    Official Legal Desk
                  </span>
                  <Mail className="w-4 h-4 text-lavender-ink" />
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                    Official Email Desk
                  </h3>
                  <p className="text-xs font-sans text-lavender-ink font-medium mt-1">
                    Case Papers &amp; Collaborations
                  </p>
                </div>

                <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                  For detailed representations, petition drafts, research papers, and booking
                  storytelling or theatre workshops:
                </p>

                <div className="p-3.5 rounded-xl bg-paper-lilac border border-lavender-periwinkle/40 text-xs font-sans text-charcoal break-all select-all font-medium">
                  lingeringshadowsinitiative@gmail.com
                </div>
              </div>

              <div className="pt-4 border-t border-paper-edge">
                <a
                  href="mailto:lingeringshadowsinitiative@gmail.com?subject=Inquiry%20to%20The%20Lingering%20Shadows%20Initiative"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-lavender-ink hover:bg-charcoal text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Formal Email</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Card 3: Direct Phone & Office */}
            <div className="rounded-2xl bg-paper-white border border-sage/75 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-sage-mint pb-3.5">
                  <span className="font-hand text-sm text-sage-ink">
                    Registered Trust Office
                  </span>
                  <MapPin className="w-4 h-4 text-sage-forest" />
                </div>

                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                    Head Office &amp; Phone
                  </h3>
                  <p className="text-xs font-sans text-sage-ink font-medium mt-1">
                    Tamil Nadu Register
                  </p>
                </div>

                <div className="space-y-3 text-xs font-sans text-charcoal-soft">
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
                    <span className="font-medium text-charcoal">+91 88607 99513</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      Door No. 24, ST-6 (Chitra Nagar), Narasimhanaickenpalayam, Coimbatore,
                      Tamil Nadu - 641017
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-paper-edge">
                <a
                  href="tel:+918860799513"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sage-mint hover:bg-sage-forest hover:text-paper-white text-sage-ink border border-sage/70 text-xs font-sans font-medium tracking-wide transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Registry Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message Composer (uses existing mailto & WhatsApp integrations) */}
          <CorrespondenceDesk />

          {/* Consent & Storytelling Workshop Cross-links */}
          <div className="rounded-2xl bg-paper-white border border-sage/60 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-paper">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="p-3.5 rounded-xl bg-sage-mint border border-sage/65 shrink-0">
                <Shield className="w-6 h-6 text-sage-ink" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                  Storytelling, Stagecraft &amp; Young Lawyers Inquiries
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                  For
                  {' '}
                  <em>Unveil Tales Untold</em>
                  {' '}
                  school or campus sessions, you may also write directly to
                  {' '}
                  <a
                    href="mailto:storiesandujjaini@gmail.com"
                    className="text-lavender-ink underline font-medium hover:text-charcoal"
                  >
                    storiesandujjaini@gmail.com
                  </a>
                  . To explore the Young Lawyers Network proposal, visit
                  {' '}
                  <Link href="/spaces" className="text-sage-ink underline font-medium hover:text-charcoal">
                    Our Other Spaces
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <BotanicalDivider variant="lotus" />

          {/* Social Channels Banner */}
          <div className="journal-sheet rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="font-hand text-sm text-lavender-ink block">
                Follow Our Work &amp; Advocacy
              </span>
              <h3 className="font-serif text-2xl font-medium text-charcoal">
                Connect on Social Media Channels
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/the-lingering-shadows-initiative/"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] p-3 rounded-full bg-dusty-wash border border-dusty/50 hover:bg-dusty-dark hover:text-paper-white transition-colors text-dusty-ink flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/thelsiproject?gwpx=dDdjejY4dnEyNm04"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] p-3 rounded-full bg-blush-wash border border-blush/65 hover:bg-blush-dark hover:text-paper-white transition-colors text-blush-ink flex items-center justify-center"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/thelsiproject?s=11"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] p-3 rounded-full bg-lavender-wash border border-lavender-periwinkle/55 hover:bg-lavender-ink hover:text-paper-white transition-colors text-lavender-ink flex items-center justify-center"
                aria-label="X (Twitter)"
              >
                <XIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter I · Identity',
            title: 'About LSI & The Creed',
            description: 'Learn about LSI’s origins, four channels of resistance, and strategic mandate.',
            href: '/about',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
          {
            chapter: 'Chapter II · Archive',
            title: 'Stories & Case Dockets',
            description: 'Browse constitutional cases, ground reports, theatre, and visual art.',
            href: '/stories',
            pillClass: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
            borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
          },
          {
            chapter: 'Chapter III · People',
            title: 'Team & Founders',
            description: 'Meet the advocates, panel lawyers, and researchers behind LSI.',
            href: '/team',
            pillClass: 'bg-blush-wash border-blush/80 text-blush-ink',
            borderClass: 'border-blush/80 hover:border-blush-rose',
          },
        ]}
      />
    </div>
  );
}
