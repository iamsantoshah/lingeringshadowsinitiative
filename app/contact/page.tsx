import type { Metadata } from 'next';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, InstagramIcon, XIcon } from '@/components/icons/SocialIcons';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

export const metadata: Metadata = {
  title: 'Contact Us | The Lingering Shadows Initiative',
  description:
    'Write to us. We will listen. Direct contact channels, registered office, and WhatsApp community for The Lingering Shadows Initiative.',
};

export default function ContactPage() {
  const whatsappUrl =
    'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20connect.';

  return (
    <div className="py-16 sm:py-24 surface-creed-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-terracotta-wash border border-terracotta/40 font-hand text-base text-terracotta-ink">
            Write to Us · We Will Listen
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            No one is without a story.{' '}
            <span className="italic font-normal text-terracotta-dark block">
              Some are only denied a listener.
            </span>
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            Tell us, in your own words, what you or your community are facing. We read every message with strict confidentiality and care. Reach out directly through any of our official channels below.
          </p>
        </div>

        {/* 3 Contact Desks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: WhatsApp Channel */}
          <div className="rounded-2xl bg-terracotta-tint/85 border border-terracotta/40 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-terracotta/25 pb-3.5">
                <span className="font-hand text-sm text-terracotta-ink">
                  Fast Response Hotline
                </span>
                <MessageCircle className="w-4 h-4 text-terracotta-dark" />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                  WhatsApp Community
                </h2>
                <p className="text-xs font-sans text-terracotta-ink font-medium mt-1">
                  Direct Advocate Messaging
                </p>
              </div>

              <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                Connect directly on WhatsApp with our litigators and paralegals for urgent consultations, bail updates, and community defense notices.
              </p>
            </div>

            <div className="pt-4 border-t border-terracotta/25">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-terracotta-dark hover:bg-terracotta-ink text-paper-ivory text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Direct Email Desk */}
          <div className="rounded-2xl bg-dusty-tint/85 border border-dusty/40 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-dusty/25 pb-3.5">
                <span className="font-hand text-sm text-dusty-ink">
                  Official Legal Desk
                </span>
                <Mail className="w-4 h-4 text-dusty-dark" />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                  Official Email Desk
                </h2>
                <p className="text-xs font-sans text-dusty-ink font-medium mt-1">
                  Case Papers &amp; Collaborations
                </p>
              </div>

              <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                For detailed representations, petition drafts, research papers, and booking storytelling or theatre workshops:
              </p>

              <div className="p-3.5 rounded-xl bg-paper-ivory border border-dusty/30 text-xs font-sans text-charcoal break-all select-all font-medium">
                lingeringshadowsinitiative@gmail.com
              </div>
            </div>

            <div className="pt-4 border-t border-dusty/25">
              <a
                href="mailto:lingeringshadowsinitiative@gmail.com?subject=Inquiry%20to%20The%20Lingering%20Shadows%20Initiative"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-teal-dark hover:bg-teal-ink text-paper-ivory text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Send Formal Email</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Direct Phone & Office */}
          <div className="rounded-2xl bg-sage-tint/85 border border-sage/45 p-7 sm:p-8 shadow-paper flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-sage/30 pb-3.5">
                <span className="font-hand text-sm text-sage-ink">
                  Registered Trust Office
                </span>
                <MapPin className="w-4 h-4 text-sage-dark" />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                  Head Office &amp; Phone
                </h2>
                <p className="text-xs font-sans text-sage-ink font-medium mt-1">
                  Tamil Nadu Register
                </p>
              </div>

              <div className="space-y-3 text-xs font-sans text-charcoal-soft">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                  <span className="font-medium text-charcoal">+91 88607 99513</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    Door No. 24, ST-6 (Chitra Nagar), Narasimhanaickenpalayam, Coimbatore, Tamil Nadu - 641017
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-sage/30">
              <a
                href="tel:+918860799513"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-paper-ivory hover:bg-sage-wash text-charcoal border border-sage/45 text-xs font-sans font-medium tracking-wide transition-colors"
              >
                <Phone className="w-4 h-4 text-sage-dark" />
                <span>Call Registry Desk</span>
              </a>
            </div>
          </div>
        </div>

        <BotanicalDivider variant="lotus" />

        {/* Social Channels Banner */}
        <div className="journal-sheet rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="font-hand text-sm text-terracotta-ink block">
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
              className="p-3 rounded-full bg-dusty-wash border border-dusty/35 hover:bg-dusty-dark hover:text-paper-ivory transition-colors text-dusty-ink"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/thelsiproject?gwpx=dDdjejY4dnEyNm04"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-rose-wash border border-rose/40 hover:bg-terracotta-dark hover:text-paper-ivory transition-colors text-rose-ink"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="https://x.com/thelsiproject?s=11"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-lavender-wash border border-lavender/40 hover:bg-lavender-dark hover:text-paper-ivory transition-colors text-lavender-ink"
              aria-label="X (Twitter)"
            >
              <XIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
