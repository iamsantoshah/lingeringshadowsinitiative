'use client';

import React from 'react';
import type { StoryEntry } from '@/lib/stories-data';
import { getStoryPigment } from './story-theme';

function VignetteSvg({
  variant,
  uid,
}: {
  variant: StoryEntry['coverVariant'];
  uid: string;
}) {
  if (variant === 'courthouse') {
    return (
      <svg
        viewBox="0 0 420 220"
        fill="none"
        className="w-full h-full relative z-10 mix-blend-multiply"
        role="img"
        aria-label="Watercolor vignette of arched window light, olive branch, and constitutional scroll"
      >
        <defs>
          <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
          <radialGradient id={`light-${uid}`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#F1E3A5" stopOpacity="0.68" />
            <stop offset="45%" stopColor="#E8B8C6" stopOpacity="0.38" />
            <stop offset="78%" stopColor="#D8C9E8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="210" cy="110" rx="165" ry="84" fill={`url(#light-${uid})`} filter={`url(#vig-${uid})`} />
        <ellipse cx="150" cy="126" rx="74" ry="44" fill="#A9C8B2" fillOpacity="0.32" filter={`url(#vig-${uid})`} />
        <ellipse cx="275" cy="102" rx="72" ry="46" fill="#B3A5D2" fillOpacity="0.28" filter={`url(#vig-${uid})`} />

        <path d="M172 158V84C172 56 248 56 248 84V158Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M210 63V158M172 108H248" stroke="#8580A8" strokeWidth="0.95" opacity="0.7" />
        <circle cx="210" cy="86" r="16" fill="#F1E3A5" fillOpacity="0.75" />

        <path
          d="M126 154C162 146 196 148 210 156C224 148 258 146 294 154L298 184C260 176 226 178 210 186C194 178 160 176 122 184L126 154Z"
          fill="#FFFFFF"
          stroke="#3B3448"
          strokeWidth="1.2"
        />
        <path d="M144 164H192M144 172H186M228 164H276M228 172H268" stroke="#8580A8" strokeWidth="0.95" strokeLinecap="round" opacity="0.75" />

        <path d="M84 170C106 144 128 122 156 106" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M112 142C102 128 112 116 125 122C123 132 118 139 112 142Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
        <path d="M134 124C128 110 138 100 149 108C145 117 140 122 134 124Z" fill="#DCEBE1" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="158" cy="105" r="4" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />

        <path d="M336 168C314 142 292 122 264 108" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M308 140C318 126 308 114 295 120C297 130 302 137 308 140Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="264" cy="108" r="4.2" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.7" />
      </svg>
    );
  }

  if (variant === 'citizenship') {
    // Constitutional equality & belonging: twin balance scales and river shoreline
    return (
      <svg
        viewBox="0 0 420 220"
        fill="none"
        className="w-full h-full relative z-10 mix-blend-multiply"
        role="img"
        aria-label="Watercolor vignette of balanced scales, river horizon, and constitutional folio"
      >
        <defs>
          <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
        </defs>

        <ellipse cx="210" cy="112" rx="164" ry="80" fill="#CBD9E4" fillOpacity="0.44" filter={`url(#vig-${uid})`} />
        <ellipse cx="245" cy="96" rx="95" ry="54" fill="#D8C9E8" fillOpacity="0.4" filter={`url(#vig-${uid})`} />
        <ellipse cx="145" cy="146" rx="88" ry="38" fill="#DCEBE1" fillOpacity="0.42" filter={`url(#vig-${uid})`} />

        {/* Balanced Constitutional Scales */}
        <path d="M210 42V156" stroke="#3B3448" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M182 156H238C234 146 224 143 210 143C196 143 186 146 182 156Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
        <path d="M148 68C174 58 246 58 272 68" stroke="#3B3448" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="210" cy="60" r="4.5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />

        <path d="M154 68L136 112M154 68L172 112" stroke="#5B7890" strokeWidth="0.95" />
        <path d="M132 112C144 125 164 125 176 112Z" fill="#A9BDCE" fillOpacity="0.82" stroke="#3B3448" strokeWidth="1" />

        <path d="M266 68L248 112M266 68L284 112" stroke="#5B7890" strokeWidth="0.95" />
        <path d="M244 112C256 125 276 125 288 112Z" fill="#B3A5D2" fillOpacity="0.78" stroke="#3B3448" strokeWidth="1" />

        {/* Flowing River Line & Botanical Leaf */}
        <path d="M90 170C152 160 264 178 334 166" stroke="#5B7890" strokeWidth="1.2" strokeDasharray="6 4" />
        <path d="M98 154C116 140 132 130 150 128" stroke="#648A75" strokeWidth="1.15" />
        <path d="M118 144C112 132 122 124 132 130C130 138 124 142 118 144Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="294" cy="144" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
      </svg>
    );
  }

  if (variant === 'parchaayi') {
    // Ground Reporting: field notebook, ink pen, and wildflower stem in sage & butter yellow
    return (
      <svg
        viewBox="0 0 420 220"
        fill="none"
        className="w-full h-full relative z-10 mix-blend-multiply"
        role="img"
        aria-label="Watercolor vignette of field journal, fountain pen, and botanical stem"
      >
        <defs>
          <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
        </defs>

        <ellipse cx="210" cy="112" rx="164" ry="80" fill="#DCEBE1" fillOpacity="0.56" filter={`url(#vig-${uid})`} />
        <ellipse cx="164" cy="128" rx="92" ry="48" fill="#F1E3A5" fillOpacity="0.38" filter={`url(#vig-${uid})`} />
        <ellipse cx="268" cy="100" rx="84" ry="48" fill="#A9BDCE" fillOpacity="0.34" filter={`url(#vig-${uid})`} />

        {/* Field Notebook Spread */}
        <rect x="132" y="64" width="142" height="102" rx="6" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" transform="rotate(-3 203 115)" />
        <path d="M203 62V166" stroke="#648A75" strokeWidth="1" transform="rotate(-3 203 115)" />
        <path d="M150 92H186M150 107H186M150 122H180M218 92H256M218 107H250" stroke="#648A75" strokeWidth="1" strokeLinecap="round" opacity="0.75" />

        {/* Pen resting beside notebook */}
        <path d="M226 150L302 82L309 89L233 157L218 161Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />

        {/* Pressed Wildflowers */}
        <path d="M98 166C106 130 112 96 108 66" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M104 128C90 120 90 106 102 104C110 110 110 120 104 128Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="108" cy="66" r="6" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="117" cy="84" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
      </svg>
    );
  }

  if (variant === 'folklore') {
    // Oral Storytelling: open storybook with soaring birds and crescent light
    return (
      <svg
        viewBox="0 0 420 220"
        fill="none"
        className="w-full h-full relative z-10 mix-blend-multiply"
        role="img"
        aria-label="Watercolor vignette of an open storybook with birds in flight and starlight"
      >
        <defs>
          <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
        </defs>

        <ellipse cx="210" cy="110" rx="164" ry="82" fill="#F1E3A5" fillOpacity="0.46" filter={`url(#vig-${uid})`} />
        <ellipse cx="258" cy="122" rx="92" ry="52" fill="#F1D5CB" fillOpacity="0.44" filter={`url(#vig-${uid})`} />
        <ellipse cx="152" cy="96" rx="80" ry="48" fill="#D8C9E8" fillOpacity="0.34" filter={`url(#vig-${uid})`} />

        {/* Open Storybook */}
        <path d="M124 134C158 122 190 126 210 138V184C188 174 156 172 118 180L124 134Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M210 138C230 126 262 122 296 134L302 180C264 172 232 174 210 184V138Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M142 148H188M142 160H182M228 148H274M228 160H268" stroke="#A58831" strokeWidth="0.95" strokeLinecap="round" opacity="0.65" />

        {/* Soaring Story Birds & Lantern Moon */}
        <path d="M174 96C184 84 198 86 206 98C214 86 228 84 238 96" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M236 70C244 60 256 62 262 72C268 62 280 60 288 70" stroke="#8580A8" strokeWidth="1.05" strokeLinecap="round" />
        <circle cx="210" cy="54" r="10" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="158" cy="76" r="4" fill="#E8B8C6" />
        <circle cx="272" cy="94" r="3.8" fill="#A9C8B2" />
      </svg>
    );
  }

  if (variant === 'theatre') {
    return (
      <svg
        viewBox="0 0 420 220"
        fill="none"
        className="w-full h-full relative z-10 mix-blend-multiply"
        role="img"
        aria-label="Watercolor vignette of stage lantern glow, parted theatre curtains, and bilingual open script"
      >
        <defs>
          <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
          <radialGradient id={`stageGlow-${uid}`} cx="50%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#F1E3A5" stopOpacity="0.78" />
            <stop offset="42%" stopColor="#E8B8C6" stopOpacity="0.46" />
            <stop offset="76%" stopColor="#D8C9E8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="210" cy="112" rx="168" ry="84" fill={`url(#stageGlow-${uid})`} filter={`url(#vig-${uid})`} />
        <ellipse cx="132" cy="108" rx="68" ry="52" fill="#E8B8C6" fillOpacity="0.34" filter={`url(#vig-${uid})`} />
        <ellipse cx="288" cy="116" rx="70" ry="50" fill="#B3A5D2" fillOpacity="0.3" filter={`url(#vig-${uid})`} />

        <path d="M210 24V46" stroke="#3B3448" strokeWidth="1.15" strokeLinecap="round" />
        <circle cx="210" cy="68" r="26" fill="#F1E3A5" fillOpacity="0.58" />
        <path
          d="M198 46H222L226 72C226 78 219 82 210 82C201 82 194 78 194 72L198 46Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
          stroke="#3B3448"
          strokeWidth="1.15"
        />
        <path d="M210 56C206 62 206 68 210 72C214 68 214 62 210 56Z" fill="#F1E3A5" stroke="#C77F70" strokeWidth="0.7" />

        <path d="M108 42C138 66 146 108 124 156H98V42H108Z" fill="#E8B8C6" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.1" />
        <path d="M312 42C282 66 274 108 296 156H322V42H312Z" fill="#D8C9E8" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.1" />
        <path d="M98 42C158 62 262 62 322 42" stroke="#3B3448" strokeWidth="1.15" strokeLinecap="round" />

        <path d="M138 134C166 124 192 126 210 136V182C190 174 164 172 134 178L138 134Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M210 136C228 126 254 124 282 134L286 178C256 172 230 174 210 182V136Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M152 146H194M152 156H188M152 165H182" stroke="#9E6175" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
        <path d="M226 146H268M226 156H262M226 165H254" stroke="#635A82" strokeWidth="1" strokeLinecap="round" opacity="0.75" />

        <path d="M112 188H308" stroke="#8580A8" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
        <path d="M312 174C328 154 342 134 352 112" stroke="#648A75" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M332 146C320 138 322 124 334 126C338 134 336 142 332 146Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="352" cy="112" r="5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />
        <circle cx="342" cy="128" r="3.8" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
      </svg>
    );
  }

  // Visual Art ('canvas') & fallback: fine-art pigment stroke, framed horizon & brushes
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      className="w-full h-full relative z-10 mix-blend-multiply"
      role="img"
      aria-label="Watercolor vignette of painter palette, brush strokes, and framed canvas"
    >
      <defs>
        <filter id={`vig-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="7" />
        </filter>
      </defs>

      <path d="M84 148C136 96 244 64 332 104" stroke="#D8C9E8" strokeWidth="18" strokeOpacity="0.55" strokeLinecap="round" />
      <path d="M104 168C164 122 258 96 326 144" stroke="#F1D5CB" strokeWidth="15" strokeOpacity="0.6" strokeLinecap="round" />
      <ellipse cx="210" cy="114" rx="145" ry="70" fill="#F1E3A5" fillOpacity="0.26" filter={`url(#vig-${uid})`} />

      {/* Palette */}
      <path
        d="M138 122C132 88 172 68 218 75C268 82 298 114 282 150C270 176 230 180 200 166C184 159 170 170 154 160C141 152 141 138 138 122Z"
        fill="#FFFFFF"
        stroke="#3B3448"
        strokeWidth="1.2"
      />
      <circle cx="168" cy="106" r="10" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="198" cy="92" r="10" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="232" cy="96" r="10" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="258" cy="120" r="10" fill="#A9BDCE" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="238" cy="148" r="9.5" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="164" cy="140" r="7.5" fill="#FCFBF8" stroke="#3B3448" strokeWidth="0.9" />

      {/* Brushes */}
      <path d="M196 184L296 72" stroke="#8580A8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M296 72L306 61L301 77Z" fill="#3B3448" />
      <path d="M220 188L318 94" stroke="#C77F70" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M318 94L328 84L322 98Z" fill="#648A75" />
    </svg>
  );
}

/**
 * Crisp, dignified mid-article watercolor vignette painted directly onto the paper.
 * Tailored per story theme so every entry in the archive carries an authentic visual pause.
 */
export function StoryInArticleVignette({
  variant,
  accentPigment = 'terracotta',
  caption,
}: {
  variant: StoryEntry['coverVariant'];
  accentPigment?: StoryEntry['accentPigment'];
  caption?: string;
}) {
  const uid = React.useId().replace(/:/g, '');
  const pigment = getStoryPigment(accentPigment);

  return (
    <figure className="my-8 sm:my-10 py-2 flex flex-col items-center">
      <div className="relative w-full max-w-[440px] aspect-[16/9] flex items-center justify-center">
        <div
          className={`absolute -inset-4 ${pigment.washPrimary} opacity-65 pointer-events-none rounded-full`}
          aria-hidden="true"
        />
        <VignetteSvg variant={variant} uid={uid} />
      </div>
      {caption && (
        <figcaption className="font-hand text-xs sm:text-sm text-umber text-center mt-2 max-w-md">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
