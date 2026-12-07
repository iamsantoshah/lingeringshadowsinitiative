'use client';

import React from 'react';
import Image from 'next/image';

/**
 * Delicate hand-drawn botanical sprig divider for literary journal sections.
 */
export function BotanicalDivider({
  className = '',
  variant = 'olive',
}: {
  className?: string;
  variant?: 'olive' | 'lotus' | 'quill';
}) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[130px] bg-gradient-to-r from-transparent via-umber/35 to-terracotta/55" />
      {variant === 'olive' && (
        <svg width="58" height="24" viewBox="0 0 58 24" fill="none" className="shrink-0">
          <path d="M5 13C15 12 28 11 53 9" stroke="#6E6559" strokeWidth="1" strokeLinecap="round" />
          <path d="M14 12C12 6 17 3 22 6C20 10 17 12 14 12Z" fill="#8FA98A" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.7" />
          <path d="M25 11C24 17 29 20 34 17C32 13 29 11 25 11Z" fill="#387577" fillOpacity="0.58" stroke="#343B39" strokeWidth="0.7" />
          <path d="M34 10C33 5 38 2 43 5C41 9 38 10 34 10Z" fill="#CCA049" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.7" />
          <path d="M43 10C44 15 48 17 51 14C49 11 46 10 43 10Z" fill="#C4847E" fillOpacity="0.68" stroke="#343B39" strokeWidth="0.65" />
          <circle cx="10" cy="12" r="2" fill="#C06E52" fillOpacity="0.85" />
        </svg>
      )}
      {variant === 'lotus' && (
        <svg width="52" height="26" viewBox="0 0 52 26" fill="none" aria-hidden="true">
          <path d="M26 3C22 9 22 15 26 20C30 15 30 9 26 3Z" fill="#C4847E" fillOpacity="0.78" stroke="#343B39" strokeWidth="0.75" />
          <path d="M26 20C20 17 15 13 15 7C20 9 24 13 26 20Z" fill="#C06E52" fillOpacity="0.58" stroke="#343B39" strokeWidth="0.7" />
          <path d="M26 20C32 17 37 13 37 7C32 9 28 13 26 20Z" fill="#C06E52" fillOpacity="0.58" stroke="#343B39" strokeWidth="0.7" />
          <path d="M12 20C16 17 20 18 22 21H12Z" fill="#8FA98A" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.65" />
          <path d="M40 20C36 17 32 18 30 21H40Z" fill="#8FA98A" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.65" />
          <path d="M8 22H44" stroke="#6E6559" strokeWidth="0.85" strokeLinecap="round" />
        </svg>
      )}
      {variant === 'quill' && (
        <svg width="50" height="24" viewBox="0 0 50 24" fill="none" aria-hidden="true">
          <path d="M10 19C17 12 27 5 38 3C36 11 29 17 19 18L10 19Z" fill="#648196" fillOpacity="0.55" stroke="#343B39" strokeWidth="0.8" />
          <path d="M18 16C24 11 31 7 37 4" stroke="#9686AC" strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M8 20L34 6" stroke="#343B39" strokeWidth="0.85" strokeLinecap="round" />
          <circle cx="40" cy="15" r="2" fill="#CCA049" fillOpacity="0.85" />
          <circle cx="44" cy="11" r="1.4" fill="#C06E52" fillOpacity="0.78" />
        </svg>
      )}
      <span className="h-px flex-1 max-w-[130px] bg-gradient-to-l from-transparent via-umber/35 to-teal/45" />
    </div>
  );
}

/**
 * Corner botanical flourish with richer watercolor blooms.
 */
export function CornerBotanical({
  position = 'top-left',
  className = '',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const rotation = {
    'top-left': 'rotate-0',
    'top-right': 'scale-x-[-1]',
    'bottom-left': 'scale-y-[-1]',
    'bottom-right': 'scale-[-1]',
  }[position];

  return (
    <svg
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      className={`pointer-events-none select-none opacity-80 ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path d="M9 82C12 52 28 26 64 12" stroke="#6E6559" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M18 54C10 46 12 36 21 34C24 41 23 48 18 54Z" fill="#8FA98A" fillOpacity="0.7" stroke="#343B39" strokeWidth="0.65" />
      <path d="M32 36C25 27 28 16 37 17C40 24 38 31 32 36Z" fill="#387577" fillOpacity="0.48" stroke="#343B39" strokeWidth="0.65" />
      <path d="M48 21C46 12 54 8 61 12C58 18 53 20 48 21Z" fill="#CCA049" fillOpacity="0.65" stroke="#343B39" strokeWidth="0.65" />
      <circle cx="26" cy="45" r="3" fill="#C4847E" fillOpacity="0.78" />
      <circle cx="43" cy="27" r="2.2" fill="#9686AC" fillOpacity="0.72" />
      <circle cx="19" cy="66" r="2" fill="#C06E52" fillOpacity="0.72" />
    </svg>
  );
}

export type ArtworkTheme =
  | 'hero'
  | 'philosophy'
  | 'courthouse'
  | 'citizenship'
  | 'parchaayi'
  | 'folklore'
  | 'theatre'
  | 'canvas'
  | 'travel-map'
  | 'creed';

export function WatercolorArtwork({
  theme,
  imageSrc,
  alt,
  className = '',
}: {
  theme: ArtworkTheme;
  imageSrc?: string;
  alt: string;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  if (imageSrc && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <Image
          src={imageSrc}
          alt={alt}
          fill
          className="object-cover watercolor-plate-soft"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`} role="img" aria-label={alt}>
      <SvgWatercolorIllustration theme={theme} />
    </div>
  );
}

function SvgWatercolorIllustration({ theme }: { theme: ArtworkTheme }) {
  const uid = React.useId().replace(/:/g, '');

  if (theme === 'hero') {
    return (
      <svg viewBox="0 0 640 460" fill="none" className="w-full h-full">
        <defs>
          <filter id={`wc-${uid}`} x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" />
          </filter>
          <radialGradient id={`sky-${uid}`} cx="54%" cy="34%" r="58%">
            <stop offset="0%" stopColor="#CCA049" stopOpacity="0.52" />
            <stop offset="35%" stopColor="#C4847E" stopOpacity="0.34" />
            <stop offset="68%" stopColor="#648196" stopOpacity="0.26" />
            <stop offset="88%" stopColor="#9686AC" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F3EBDD" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`river-${uid}`} cx="50%" cy="55%" r="58%">
            <stop offset="0%" stopColor="#387577" stopOpacity="0.34" />
            <stop offset="48%" stopColor="#648196" stopOpacity="0.28" />
            <stop offset="82%" stopColor="#8FA98A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F3EBDD" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Rich multi-pigment watercolor sky & dawn wash */}
        <ellipse cx="335" cy="175" rx="285" ry="160" fill={`url(#sky-${uid})`} filter={`url(#wc-${uid})`} />
        <ellipse cx="215" cy="135" rx="145" ry="90" fill="#9686AC" fillOpacity="0.2" filter={`url(#wc-${uid})`} />
        <ellipse cx="315" cy="295" rx="285" ry="95" fill={`url(#river-${uid})`} filter={`url(#wc-${uid})`} />

        {/* Radiant dawn sun */}
        <circle cx="408" cy="138" r="64" fill="#CCA049" fillOpacity="0.38" filter={`url(#wc-${uid})`} />
        <circle cx="408" cy="138" r="32" fill="#FAF7F0" fillOpacity="0.72" />
        <circle cx="408" cy="138" r="18" fill="#CCA049" fillOpacity="0.45" />

        {/* Distant hills & foliage washes */}
        <path
          d="M65 248C138 214 215 228 302 238C392 248 486 206 582 240V256H65V248Z"
          fill="#8FA98A"
          fillOpacity="0.36"
          filter={`url(#wc-${uid})`}
        />
        <path
          d="M65 248C138 220 215 232 302 240C392 248 486 212 582 242"
          stroke="#516B4C"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Classical sandstone High Court arches with richer terracotta & ochre pigment */}
        <g>
          <rect x="136" y="142" width="176" height="104" fill="#C06E52" fillOpacity="0.16" />
          <path d="M150 245V166C150 153 166 146 178 154V245" fill="#FAF7F0" fillOpacity="0.78" stroke="#343B39" strokeWidth="1.05" />
          <path d="M190 245V152C190 135 218 135 218 152V245" fill="#CCA049" fillOpacity="0.3" stroke="#343B39" strokeWidth="1.05" />
          <path d="M232 245V152C232 135 260 135 260 152V245" fill="#C06E52" fillOpacity="0.28" stroke="#343B39" strokeWidth="1.05" />
          <path d="M274 245V164C274 148 298 148 298 164V245" fill="#C4847E" fillOpacity="0.28" stroke="#343B39" strokeWidth="1.05" />
          <path d="M134 140H314" stroke="#343B39" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M188 140C195 104 257 104 264 140" fill="#C06E52" fillOpacity="0.35" stroke="#343B39" strokeWidth="1.05" />
          <path d="M226 113V97" stroke="#343B39" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M120 246H334" stroke="#524B41" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* Expressive human silhouettes walking together along the river bank */}
        <g transform="translate(334, 222)" opacity="0.88">
          <circle cx="10" cy="8" r="3.4" fill="#343B39" />
          <path d="M6 12C6 12 4 21 5 26H14C15 21 13 12 13 12Z" fill="#C06E52" stroke="#343B39" strokeWidth="0.7" />
          <circle cx="23" cy="10" r="3" fill="#343B39" />
          <path d="M19 14C19 14 18 22 19 26H27C28 22 26 14 26 14Z" fill="#387577" stroke="#343B39" strokeWidth="0.7" />
        </g>

        {/* River currents & wooden boat */}
        <path d="M108 272C210 262 340 282 518 268" stroke="#387577" strokeWidth="1.1" strokeDasharray="8 5" opacity="0.72" />
        <path d="M165 288C265 278 365 294 475 284" stroke="#648196" strokeWidth="0.9" opacity="0.55" />
        <g transform="translate(425, 255)">
          <path d="M0 20C20 28 50 28 68 18L54 13H14L0 20Z" fill="#C06E52" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.9" />
          <path d="M34 13V-4L48 9H34" fill="#FAF7F0" stroke="#343B39" strokeWidth="0.8" />
        </g>

        {/* Foreground: Open Painted Journal, Brass Lantern & Ink Pen */}
        <g transform="translate(152, 290)">
          <ellipse cx="166" cy="90" rx="172" ry="28" fill="#6E6559" fillOpacity="0.18" filter={`url(#wc-${uid})`} />
          <path d="M22 22C75 10 130 14 164 28V106C126 94 70 90 14 100L22 22Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.25" />
          <path d="M164 28C198 14 253 10 306 22L314 100C258 90 202 94 164 106V28Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.25" />
          {/* Tiny painted watercolor swatch inside the open journal */}
          <ellipse cx="92" cy="60" rx="34" ry="18" fill="#8FA98A" fillOpacity="0.32" />
          <ellipse cx="105" cy="64" rx="22" ry="12" fill="#C4847E" fillOpacity="0.35" />
          <path d="M164 98L155 134L164 127L173 134L164 98Z" fill="#C06E52" stroke="#343B39" strokeWidth="0.85" />
          <path d="M186 42C216 36 250 35 282 40" stroke="#6E6559" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
          <path d="M186 56C214 51 248 50 276 54" stroke="#6E6559" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
          <path d="M186 70C210 66 240 66 265 69" stroke="#387577" strokeWidth="0.9" strokeLinecap="round" opacity="0.5" />
          <path d="M236 72L302 18L310 26L244 80L227 84L236 72Z" fill="#CCA049" fillOpacity="0.85" stroke="#343B39" strokeWidth="1" />
        </g>

        {/* Lush Botanical Foliage & Flowering Stems framing Left & Right */}
        <g>
          <path d="M40 385C54 295 66 205 102 104" stroke="#516B4C" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M70 232C38 218 26 190 48 175C70 186 78 212 70 232Z" fill="#8FA98A" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.85" />
          <path d="M86 170C60 150 58 122 80 114C96 130 98 152 86 170Z" fill="#387577" fillOpacity="0.55" stroke="#343B39" strokeWidth="0.85" />
          <path d="M58 292C92 278 114 290 112 310C92 314 70 306 58 292Z" fill="#C4847E" fillOpacity="0.68" stroke="#343B39" strokeWidth="0.85" />
          <circle cx="98" cy="142" r="5.5" fill="#C06E52" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.7" />
          <circle cx="66" cy="252" r="4.5" fill="#CCA049" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.65" />
        </g>

        <g>
          <path d="M594 370C578 282 560 202 526 116" stroke="#516B4C" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M562 224C592 210 602 184 582 170C562 184 554 206 562 224Z" fill="#8FA98A" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.85" />
          <path d="M542 162C568 146 570 120 550 112C534 126 532 146 542 162Z" fill="#CCA049" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.85" />
          <path d="M570 284C538 270 518 282 522 302C542 306 560 298 570 284Z" fill="#9686AC" fillOpacity="0.62" stroke="#343B39" strokeWidth="0.85" />
          <circle cx="534" cy="188" r="4.5" fill="#C4847E" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.65" />
        </g>
      </svg>
    );
  }

  if (theme === 'philosophy') {
    return (
      <svg viewBox="0 0 420 500" fill="none" className="w-full h-full">
        <defs>
          <filter id={`wc-${uid}`} x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="9" />
          </filter>
          <radialGradient id={`halo-${uid}`} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#CCA049" stopOpacity="0.4" />
            <stop offset="46%" stopColor="#8FA98A" stopOpacity="0.28" />
            <stop offset="78%" stopColor="#387577" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EFF3EC" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="235" r="185" fill={`url(#halo-${uid})`} filter={`url(#wc-${uid})`} />
        <ellipse cx="242" cy="312" rx="128" ry="74" fill="#C4847E" fillOpacity="0.24" filter={`url(#wc-${uid})`} />
        <ellipse cx="152" cy="175" rx="95" ry="62" fill="#9686AC" fillOpacity="0.18" filter={`url(#wc-${uid})`} />

        {/* Brass Balance Scales */}
        <path d="M210 98V355" stroke="#343B39" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M164 355H256C250 338 234 333 210 333C186 333 170 338 164 355Z" fill="#CCA049" fillOpacity="0.72" stroke="#343B39" strokeWidth="1.2" />
        <path d="M112 152C155 135 265 135 308 152" stroke="#343B39" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="210" cy="140" r="6" fill="#CCA049" stroke="#343B39" strokeWidth="1.15" />

        <path d="M120 154L92 238M120 154L148 238" stroke="#6E6559" strokeWidth="1" />
        <path d="M86 238C104 258 136 258 154 238Z" fill="#CCA049" fillOpacity="0.68" stroke="#343B39" strokeWidth="1.15" />

        <path d="M300 154L272 238M300 154L328 238" stroke="#6E6559" strokeWidth="1" />
        <path d="M266 238C284 258 316 258 334 238Z" fill="#CCA049" fillOpacity="0.68" stroke="#343B39" strokeWidth="1.15" />

        {/* Lush Botanicals, Lotus & Lavender Sprigs */}
        <path d="M144 414C154 330 185 256 212 190" stroke="#516B4C" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M270 408C258 340 240 288 214 248" stroke="#516B4C" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M154 314C120 298 110 270 135 258C154 270 162 294 154 314Z" fill="#8FA98A" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.9" />
        <path d="M256 324C288 308 298 280 274 268C254 280 248 304 256 324Z" fill="#387577" fillOpacity="0.56" stroke="#343B39" strokeWidth="0.9" />

        {/* Pink Lotus Bloom */}
        <path d="M120 230C110 202 120 186 120 186C120 186 130 202 120 230Z" fill="#C4847E" fillOpacity="0.88" stroke="#343B39" strokeWidth="0.85" />
        <path d="M120 230C100 216 96 196 106 194C114 202 118 216 120 230Z" fill="#C06E52" fillOpacity="0.65" stroke="#343B39" strokeWidth="0.8" />
        <path d="M120 230C140 216 144 196 134 194C126 202 122 216 120 230Z" fill="#C06E52" fillOpacity="0.65" stroke="#343B39" strokeWidth="0.8" />

        {/* Lavender Blossom Buds on Right */}
        <path d="M300 230C305 206 312 188 318 175" stroke="#516B4C" strokeWidth="1" />
        <circle cx="312" cy="192" r="4.5" fill="#9686AC" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.65" />
        <circle cx="318" cy="180" r="4" fill="#9686AC" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.65" />
        <circle cx="306" cy="204" r="4.5" fill="#C4847E" fillOpacity="0.78" stroke="#343B39" strokeWidth="0.65" />

        {/* Rolled Scroll tied with Deep Teal & Terracotta Ribbon */}
        <rect x="130" y="378" width="160" height="26" rx="12" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.15" />
        <path d="M204 378V404" stroke="#C06E52" strokeWidth="3.5" />
        <path d="M214 378V404" stroke="#387577" strokeWidth="3.5" />
      </svg>
    );
  }

  if (theme === 'travel-map') {
    return (
      <svg viewBox="0 0 680 340" fill="none" className="w-full h-full">
        <defs>
          <filter id={`wc-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="8" />
          </filter>
        </defs>

        {/* Rich Cartographic Watercolor Land & Sea Washes */}
        <ellipse cx="340" cy="175" rx="305" ry="135" fill="#8FA98A" fillOpacity="0.24" filter={`url(#wc-${uid})`} />
        <ellipse cx="195" cy="205" rx="165" ry="88" fill="#CCA049" fillOpacity="0.24" filter={`url(#wc-${uid})`} />
        <ellipse cx="498" cy="142" rx="158" ry="96" fill="#648196" fillOpacity="0.28" filter={`url(#wc-${uid})`} />
        <ellipse cx="360" cy="222" rx="140" ry="68" fill="#387577" fillOpacity="0.2" filter={`url(#wc-${uid})`} />

        {/* Faint Cartographic Grid / Rhumb Lines */}
        <path d="M88 92L610 215M88 92L385 310M88 92L540 50" stroke="#6E6559" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.45" />

        {/* Mountain Ridges (Western Ghats & Himalayan Foothills) */}
        <path d="M105 220L142 168L178 206L214 156L252 218" stroke="#343B39" strokeWidth="1.1" fill="#8FA98A" fillOpacity="0.52" strokeLinejoin="round" />
        <path d="M402 146L438 96L472 134L508 88L546 142" stroke="#343B39" strokeWidth="1.1" fill="#648196" fillOpacity="0.42" strokeLinejoin="round" />

        {/* Architectural Vignettes: Temple Gopuram (South), Dome (Delhi), Spire (Europe) */}
        <path d="M142 246L155 218L168 246Z" fill="#C06E52" fillOpacity="0.65" stroke="#343B39" strokeWidth="0.85" />
        <path d="M270 152C274 134 296 134 300 152Z" fill="#CCA049" fillOpacity="0.7" stroke="#343B39" strokeWidth="0.85" />
        <path d="M558 106L568 76L578 106Z" fill="#9686AC" fillOpacity="0.65" stroke="#343B39" strokeWidth="0.85" />

        {/* Winding Teal River & Assam Wooden Boat */}
        <path d="M342 82C362 132 326 178 375 218C414 250 462 254 510 245" stroke="#387577" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
        <path d="M398 228C410 237 430 237 442 227L428 222H408L398 228Z" fill="#C06E52" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.85" />

        {/* Dotted Journey Route */}
        <path
          d="M155 245C195 215 235 160 285 152C345 142 395 190 455 168C505 150 535 112 568 106"
          stroke="#994E35"
          strokeWidth="2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {/* Waypoint Seals */}
        {[
          { cx: 155, cy: 245, color: '#C06E52' },
          { cx: 285, cy: 152, color: '#CCA049' },
          { cx: 455, cy: 168, color: '#387577' },
          { cx: 568, cy: 106, color: '#695980' },
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.cx} cy={pt.cy} r="8" fill="#FAF7F0" stroke={pt.color} strokeWidth="1.5" />
            <circle cx={pt.cx} cy={pt.cy} r="3.4" fill={pt.color} />
          </g>
        ))}

        {/* Golden Compass Rose */}
        <g transform="translate(88, 92)">
          <circle cx="0" cy="0" r="30" fill="#FAF7F0" fillOpacity="0.82" stroke="#6E6559" strokeWidth="1" />
          <path d="M0 -36L7 -7L36 0L7 7L0 36L-7 7L-36 0L-7 -7Z" fill="#CCA049" fillOpacity="0.72" stroke="#343B39" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="3.5" fill="#C06E52" />
        </g>

        {/* Botanical Fern & Wildflowers */}
        <path d="M562 280C584 248 606 226 632 204" stroke="#516B4C" strokeWidth="1.15" />
        <path d="M585 252C570 242 570 228 584 226C594 234 592 246 585 252Z" fill="#8FA98A" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.75" />
        <path d="M606 230C620 232 626 220 616 212C604 214 602 224 606 230Z" fill="#387577" fillOpacity="0.6" stroke="#343B39" strokeWidth="0.75" />
        <circle cx="632" cy="204" r="4.5" fill="#C4847E" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.65" />
      </svg>
    );
  }

  if (theme === 'creed') {
    return (
      <svg viewBox="0 0 460 300" fill="none" className="w-full h-full">
        <defs>
          <filter id={`wc-${uid}`} x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
            <feDisplacementMap in="SourceGraphic" scale="8" />
          </filter>
          <radialGradient id={`lantern-${uid}`} cx="62%" cy="42%" r="52%">
            <stop offset="0%" stopColor="#CCA049" stopOpacity="0.58" />
            <stop offset="44%" stopColor="#C4847E" stopOpacity="0.28" />
            <stop offset="76%" stopColor="#9686AC" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F4EAD9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="285" cy="128" r="152" fill={`url(#lantern-${uid})`} filter={`url(#wc-${uid})`} />

        {/* Open Unwritten Journal with Twin Coloured Ribbons */}
        <path d="M84 166C134 154 184 158 214 170V244C182 234 132 230 78 240L84 166Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.25" />
        <path d="M214 170C244 158 294 154 344 166L350 240C296 230 246 234 214 244V170Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.25" />
        <path d="M214 238L206 270L214 264L222 270L214 238Z" fill="#C06E52" stroke="#343B39" strokeWidth="0.85" />
        <path d="M225 239L221 264L227 259L233 264L225 239Z" fill="#387577" stroke="#343B39" strokeWidth="0.75" />

        {/* Brass Lantern */}
        <g transform="translate(310, 72)">
          <path d="M26 8C26 0 42 0 42 8" stroke="#343B39" strokeWidth="1.2" />
          <path d="M18 16H50L44 26H24L18 16Z" fill="#CCA049" fillOpacity="0.82" stroke="#343B39" strokeWidth="1" />
          <rect x="21" y="26" width="26" height="42" rx="4" fill="#FAF7F0" fillOpacity="0.88" stroke="#343B39" strokeWidth="1.15" />
          <path d="M34 36C29 45 29 53 34 58C39 53 39 45 34 36Z" fill="#CCA049" />
          <path d="M16 68H52L56 78H12L16 68Z" fill="#CCA049" fillOpacity="0.85" stroke="#343B39" strokeWidth="1" />
        </g>

        {/* Pressed Wildflowers (Rose, Lavender, Sage & Marigold) */}
        <path d="M112 154C122 120 140 94 164 76" stroke="#516B4C" strokeWidth="1.15" />
        <path d="M132 116C114 108 112 92 126 90C136 96 138 108 132 116Z" fill="#8FA98A" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.8" />
        <circle cx="164" cy="76" r="8.5" fill="#C4847E" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.8" />
        <circle cx="144" cy="84" r="5" fill="#9686AC" fillOpacity="0.78" stroke="#343B39" strokeWidth="0.7" />
        <circle cx="176" cy="96" r="5" fill="#CCA049" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.7" />
      </svg>
    );
  }

  // Thematic plates for Pillars & Story Covers
  const paletteByTheme: Record<string, { main: string; wash: string; accent: string }> = {
    courthouse: { main: '#C06E52', wash: '#648196', accent: '#387577' },
    citizenship: { main: '#648196', wash: '#9686AC', accent: '#CCA049' },
    parchaayi: { main: '#387577', wash: '#8FA98A', accent: '#CCA049' },
    folklore: { main: '#CCA049', wash: '#9686AC', accent: '#C4847E' },
    theatre: { main: '#C4847E', wash: '#9686AC', accent: '#CCA049' },
    canvas: { main: '#CCA049', wash: '#C06E52', accent: '#387577' },
  };
  const colors = paletteByTheme[theme] || paletteByTheme.courthouse;

  return (
    <svg viewBox="0 0 420 280" fill="none" className="w-full h-full">
      <defs>
        <filter id={`wc-${uid}`} x="-18%" y="-18%" width="136%" height="136%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
      </defs>

      {/* Rich Layered Watercolor Pigment Clouds */}
      <ellipse cx="185" cy="135" rx="160" ry="102" fill={colors.wash} fillOpacity="0.32" filter={`url(#wc-${uid})`} />
      <ellipse cx="242" cy="152" rx="125" ry="82" fill={colors.main} fillOpacity="0.26" filter={`url(#wc-${uid})`} />
      <ellipse cx="290" cy="112" rx="85" ry="55" fill={colors.accent} fillOpacity="0.22" filter={`url(#wc-${uid})`} />

      {(theme === 'courthouse' || theme === 'citizenship') && (
        <g>
          {/* Sandstone Colonnade Arches */}
          <path d="M96 188V114C96 96 128 96 128 114V188" fill="#FAF7F0" fillOpacity="0.72" stroke="#343B39" strokeWidth="1.15" />
          <path d="M140 188V106C140 86 178 86 178 106V188" fill={colors.accent} fillOpacity="0.24" stroke="#343B39" strokeWidth="1.15" />
          <path d="M190 188V114C190 96 222 96 222 114V188" fill="#FAF7F0" fillOpacity="0.72" stroke="#343B39" strokeWidth="1.15" />
          <path d="M82 95H236" stroke="#343B39" strokeWidth="1.2" />
          <path d="M126 95C135 66 183 66 192 95" fill={colors.main} fillOpacity="0.42" stroke="#343B39" strokeWidth="1.05" />

          {/* Advocate Silhouette beneath Arch */}
          <circle cx="159" cy="144" r="4" fill="#343B39" />
          <path d="M153 150L151 186H167L165 150Z" fill="#343B39" fillOpacity="0.82" />

          {/* Bound Legal Folios with Terracotta & Teal Ribbons */}
          <rect x="218" y="168" width="122" height="22" rx="3" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.15" />
          <rect x="210" y="190" width="136" height="24" rx="3" fill="#ECE3D2" stroke="#343B39" strokeWidth="1.15" />
          <path d="M272 168V214" stroke="#C06E52" strokeWidth="3.5" />
          <path d="M284 168V214" stroke="#387577" strokeWidth="2.5" />

          {/* Botanical Olive Sprig */}
          <path d="M104 214C152 208 196 198 240 180" stroke="#516B4C" strokeWidth="1.2" />
          <path d="M148 206C142 192 154 184 163 192C161 200 154 205 148 206Z" fill="#8FA98A" fillOpacity="0.86" stroke="#343B39" strokeWidth="0.8" />
          <path d="M186 197C182 182 194 176 203 184C199 192 192 196 186 197Z" fill="#8FA98A" fillOpacity="0.86" stroke="#343B39" strokeWidth="0.8" />
        </g>
      )}

      {theme === 'parchaayi' && (
        <g>
          {/* Evening cityscape roofs & warm glowing windows */}
          <path d="M74 165L108 142L142 165V205H74V165Z" fill="#648196" fillOpacity="0.35" stroke="#343B39" strokeWidth="0.95" />
          <rect x="98" y="172" width="14" height="14" fill="#CCA049" fillOpacity="0.75" stroke="#343B39" strokeWidth="0.7" />

          {/* Field Notebook & Brass Compass */}
          <rect x="122" y="108" width="152" height="108" rx="6" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.25" transform="rotate(-4 198 162)" />
          <path d="M198 106V214" stroke="#6E6559" strokeWidth="0.95" transform="rotate(-4 198 162)" />
          <path d="M142 134H180M142 149H180M142 164H174" stroke="#387577" strokeWidth="0.95" opacity="0.65" />

          <circle cx="298" cy="182" r="29" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.2" />
          <path d="M298 161L304 182L298 203L292 182Z" fill="#C06E52" fillOpacity="0.85" stroke="#343B39" strokeWidth="0.8" />
          <path d="M216 146L282 94L289 101L223 153L207 156Z" fill="#CCA049" fillOpacity="0.85" stroke="#343B39" strokeWidth="1" />

          {/* Botanical Lavender & Marigold Stems */}
          <path d="M98 208C108 165 112 122 106 86" stroke="#516B4C" strokeWidth="1.15" />
          <circle cx="106" cy="86" r="6" fill="#CCA049" fillOpacity="0.85" stroke="#343B39" strokeWidth="0.75" />
          <circle cx="114" cy="104" r="4.5" fill="#C4847E" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.7" />
        </g>
      )}

      {theme === 'folklore' && (
        <g>
          {/* Open Storybook & Constellation Glow */}
          <path d="M108 156C148 144 185 148 210 160V220C184 210 148 208 103 216L108 156Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.2" />
          <path d="M210 160C235 148 272 144 312 156L317 216C272 208 236 210 210 220V160Z" fill="#FAF7F0" stroke="#343B39" strokeWidth="1.2" />

          {/* Storyteller & Listener Figures */}
          <circle cx="164" cy="130" r="5" fill="#C06E52" stroke="#343B39" strokeWidth="0.8" />
          <path d="M156 137C156 137 153 152 156 158H172C174 152 171 137 171 137Z" fill="#9686AC" fillOpacity="0.75" stroke="#343B39" strokeWidth="0.8" />

          {/* Rising Birds, Crescent Moon & Stars */}
          <path d="M188 96C198 84 214 86 222 98C230 86 246 84 256 96" stroke="#343B39" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M242 74C250 64 262 66 268 74C274 66 286 64 294 74" stroke="#648196" strokeWidth="1" strokeLinecap="round" />
          <circle cx="212" cy="60" r="6" fill="#CCA049" fillOpacity="0.9" />
          <circle cx="166" cy="82" r="3.5" fill="#C4847E" />
          <circle cx="262" cy="86" r="3" fill="#387577" />

          <path d="M94 198C104 156 125 118 152 96" stroke="#516B4C" strokeWidth="1.15" />
          <path d="M124 122C110 114 110 100 122 98C130 104 130 114 124 122Z" fill="#8FA98A" fillOpacity="0.82" stroke="#343B39" strokeWidth="0.75" />
        </g>
      )}

      {theme === 'theatre' && (
        <g>
          {/* Draped Terracotta & Rose Stage Curtains + Deep Teal Night Backdrop */}
          <rect x="108" y="72" width="204" height="142" fill="#387577" fillOpacity="0.22" />
          <path d="M90 64C132 95 144 156 110 216H82V64H90Z" fill="#C06E52" fillOpacity="0.65" stroke="#343B39" strokeWidth="1.15" />
          <path d="M330 64C288 95 276 156 310 216H338V64H330Z" fill="#C4847E" fillOpacity="0.65" stroke="#343B39" strokeWidth="1.15" />
          <path d="M82 64C145 94 275 94 338 64" stroke="#343B39" strokeWidth="1.25" />

          {/* Two Expressive Performers on Courtyard Stage */}
          <g transform="translate(174, 148)">
            <circle cx="12" cy="10" r="5" fill="#343B39" />
            <path d="M4 17L12 58H24L20 17Z" fill="#CCA049" fillOpacity="0.85" stroke="#343B39" strokeWidth="0.85" />
            <path d="M6 22L-6 12" stroke="#343B39" strokeWidth="1.2" strokeLinecap="round" />

            <circle cx="54" cy="14" r="4.8" fill="#343B39" />
            <path d="M46 21L44 58H62L60 21Z" fill="#9686AC" fillOpacity="0.8" stroke="#343B39" strokeWidth="0.85" />
          </g>

          {/* Stage Steps & Hanging Golden Lantern */}
          <path d="M114 216H306M102 229H318" stroke="#6E6559" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M210 78V102" stroke="#343B39" strokeWidth="1" />
          <circle cx="210" cy="118" r="24" fill="#CCA049" fillOpacity="0.45" />
          <rect x="200" y="102" width="20" height="26" rx="4" fill="#FAF7F0" stroke="#343B39" strokeWidth="1" />
          <circle cx="210" cy="115" r="4.5" fill="#CCA049" />
        </g>
      )}

      {theme === 'canvas' && (
        <g>
          {/* Sweeping Pigmented Brushstrokes Behind Palette */}
          <path d="M76 184C135 120 245 78 340 124" stroke="#387577" strokeWidth="18" strokeOpacity="0.22" strokeLinecap="round" />
          <path d="M98 205C165 150 265 118 338 176" stroke="#C4847E" strokeWidth="14" strokeOpacity="0.25" strokeLinecap="round" />

          {/* Artist Wooden Palette with Rich Watercolor Pans */}
          <path
            d="M122 145C114 102 162 78 216 86C275 95 314 132 296 176C282 210 232 216 196 198C178 189 162 204 142 192C126 182 126 165 122 145Z"
            fill="#FAF7F0"
            stroke="#343B39"
            strokeWidth="1.25"
          />
          <circle cx="156" cy="126" r="12" fill="#C06E52" fillOpacity="0.85" />
          <circle cx="192" cy="107" r="12" fill="#CCA049" fillOpacity="0.88" />
          <circle cx="233" cy="113" r="12" fill="#8FA98A" fillOpacity="0.9" />
          <circle cx="265" cy="142" r="12" fill="#387577" fillOpacity="0.82" />
          <circle cx="242" cy="175" r="11" fill="#9686AC" fillOpacity="0.82" />
          <circle cx="204" cy="166" r="9.5" fill="#C4847E" fillOpacity="0.84" />
          <circle cx="152" cy="166" r="9" fill="#F3EBDD" stroke="#343B39" strokeWidth="0.95" />

          {/* Sable Brushes */}
          <path d="M188 218L300 82" stroke="#6E6559" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M300 82L312 69L306 87Z" fill="#343B39" />
          <path d="M214 224L324 106" stroke="#C06E52" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M324 106L335 95L329 111Z" fill="#387577" />
        </g>
      )}
    </svg>
  );
}
