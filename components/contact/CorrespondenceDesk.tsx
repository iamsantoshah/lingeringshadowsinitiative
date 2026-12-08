'use client';

import { useState } from 'react';
import {
  Mail, MessageCircle, Copy, Check, ShieldCheck,
} from 'lucide-react';

const INQUIRY_TOPICS = [
  'Legal Consultation or Detention Inquiry',
  'Share a Story or Field Testimony',
  'Theatre, Art & Storytelling Workshop',
  'Research Collaboration or Young Lawyers Network',
  'General Correspondence',
] as const;

export default function CorrespondenceDesk() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');

  const email = 'lingeringshadowsinitiative@gmail.com';

  const buildComposedText = () => {
    const senderLine = name.trim() ? `From: ${name.trim()}\n` : '';
    const topicLine = `Subject: ${topic}\n\n`;
    const bodyText = message.trim()
      || 'Hello Lingering Shadows Initiative, I would like to connect regarding the above.';
    return `${senderLine}${topicLine}${bodyText}`;
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `[LSI Inquiry] ${topic}`,
  )}&body=${encodeURIComponent(buildComposedText())}`;

  const whatsappHref = `https://wa.me/918860799513?text=${encodeURIComponent(
    `Hello Lingering Shadows Initiative,\n\n${buildComposedText()}`,
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setNotice('Please select and copy: lingeringshadowsinitiative@gmail.com');
    }
  };

  const handleValidateBeforeLaunch = (channel: 'email' | 'whatsapp') => {
    if (!message.trim()) {
      setNotice(
        `Opening ${
          channel === 'email' ? 'your email app' : 'WhatsApp'
        } with a starter greeting — you can also type your full message above first.`,
      );
    } else {
      setNotice(
        `Prepared your message for ${
          channel === 'email' ? 'email' : 'WhatsApp'
        }. Complete sending in the opened window.`,
      );
    }
  };

  return (
    <div className="journal-sheet rounded-2xl p-7 sm:p-10 lg:p-12 space-y-7 bg-paper-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-paper-edge pb-5">
        <div className="space-y-1">
          <span className="font-hand text-sm text-lavender-ink block">
            Confidential Correspondence Helper
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
            Compose a Message in Your Own Words
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-paper-lilac hover:bg-lavender-wash border border-lavender-periwinkle/55 text-xs font-sans font-medium text-charcoal transition-colors self-start sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-sage-forest" />
              <span className="text-sage-ink">Email Address Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-lavender-ink" />
              <span>Copy Desk Email</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
        <div className="space-y-2">
          <label
            htmlFor="lsi-correspondent-name"
            className="block text-xs font-medium text-charcoal"
          >
            Your Name, Community, or Organisation
            {' '}
            <span className="text-umber font-normal">(optional if anonymised)</span>
          </label>
          <input
            id="lsi-correspondent-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="How should we address you?"
            className="w-full px-4 py-3 rounded-xl bg-paper-cool border border-paper-edge text-sm text-charcoal placeholder:text-umber/75 focus:outline-none focus:border-lavender-periwinkle transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="lsi-inquiry-topic"
            className="block text-xs font-medium text-charcoal"
          >
            Nature of Correspondence
          </label>
          <select
            id="lsi-inquiry-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-paper-cool border border-paper-edge text-sm text-charcoal focus:outline-none focus:border-lavender-periwinkle transition-colors"
          >
            {INQUIRY_TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2 font-sans">
        <label
          htmlFor="lsi-correspondent-message"
          className="block text-xs font-medium text-charcoal"
        >
          Your Message
        </label>
        <textarea
          id="lsi-correspondent-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (notice) setNotice('');
          }}
          placeholder="Tell us what you or your community are facing, or share details about a collaboration, screening, or workshop..."
          className="w-full px-4 py-3 rounded-xl bg-paper-cool border border-paper-edge text-sm text-charcoal placeholder:text-umber/75 focus:outline-none focus:border-lavender-periwinkle transition-colors leading-relaxed"
        />
      </div>

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="text-xs font-sans text-sage-ink bg-sage-mint/60 border border-sage/65 rounded-xl px-4 py-2.5"
        >
          {notice}
        </p>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-paper-edge">
        <div className="flex items-start gap-2 text-xs font-sans text-umber max-w-xl">
          <ShieldCheck className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
          <span>
            Opens directly in your email client or WhatsApp. Nothing typed here is stored on an
            external server.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            onClick={() => handleValidateBeforeLaunch('email')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-lavender-ink hover:bg-charcoal text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
          >
            <Mail className="w-4 h-4" />
            <span>Open in Email App</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleValidateBeforeLaunch('whatsapp')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-charcoal hover:bg-sage-forest text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
