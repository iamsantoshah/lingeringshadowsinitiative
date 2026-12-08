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
      <span className="h-px flex-1 max-w-[130px] bg-gradient-to-r from-transparent via-lavender-periwinkle/55 to-blush-rose/65" />
      {variant === 'olive' && (
        <svg width="60" height="24" viewBox="0 0 60 24" fill="none" className="shrink-0">
          <path d="M5 13C15 12 29 11 55 9" stroke="#3B3448" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
          <path d="M14 12C12 6 17 3 22 6C20 10 17 12 14 12Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.7" />
          <path d="M25 11C24 17 29 20 34 17C32 13 29 11 25 11Z" fill="#648A75" fillOpacity="0.68" stroke="#3B3448" strokeWidth="0.7" />
          <path d="M35 10C34 5 39 2 44 5C42 9 39 10 35 10Z" fill="#F1E3A5" fillOpacity="0.92" stroke="#3B3448" strokeWidth="0.7" />
          <path d="M44 10C45 15 49 17 52 14C50 11 47 10 44 10Z" fill="#D8C9E8" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.65" />
          <circle cx="10" cy="12" r="2.2" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.5" />
        </svg>
      )}
      {variant === 'lotus' && (
        <svg width="54" height="26" viewBox="0 0 54 26" fill="none" aria-hidden="true">
          <path d="M27 3C23 9 23 15 27 20C31 15 31 9 27 3Z" fill="#E8B8C6" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.75" />
          <path d="M27 20C21 17 16 13 16 7C21 9 25 13 27 20Z" fill="#D8C9E8" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.7" />
          <path d="M27 20C33 17 38 13 38 7C33 9 29 13 27 20Z" fill="#F1D5CB" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.7" />
          <path d="M12 20C16 17 20 18 22 21H12Z" fill="#A9C8B2" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.65" />
          <path d="M42 20C38 17 34 18 32 21H42Z" fill="#A9C8B2" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.65" />
          <path d="M8 22H46" stroke="#8580A8" strokeWidth="0.85" strokeLinecap="round" />
        </svg>
      )}
      {variant === 'quill' && (
        <svg width="52" height="24" viewBox="0 0 52 24" fill="none" aria-hidden="true">
          <path d="M10 19C17 12 27 5 39 3C37 11 30 17 19 18L10 19Z" fill="#B3A5D2" fillOpacity="0.7" stroke="#3B3448" strokeWidth="0.8" />
          <path d="M18 16C24 11 31 7 38 4" stroke="#E8B8C6" strokeWidth="1.6" strokeOpacity="0.85" />
          <path d="M8 20L35 6" stroke="#3B3448" strokeWidth="0.85" strokeLinecap="round" />
          <circle cx="41" cy="15" r="2.2" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.5" />
          <circle cx="45" cy="10" r="1.6" fill="#E8B8C6" />
        </svg>
      )}
      <span className="h-px flex-1 max-w-[130px] bg-gradient-to-l from-transparent via-sage/55 to-lavender-periwinkle/65" />
    </div>
  );
}

/**
 * Corner botanical flourish in pastel watercolor pigments.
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
      width="104"
      height="104"
      viewBox="0 0 104 104"
      fill="none"
      className={`pointer-events-none select-none opacity-85 ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path d="M10 88C13 56 30 28 68 12" stroke="#648A75" strokeWidth="1" strokeLinecap="round" />
      <path d="M19 58C10 50 12 39 22 37C25 44 24 52 19 58Z" fill="#A9C8B2" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.65" />
      <path d="M34 39C27 29 30 17 40 18C43 26 41 34 34 39Z" fill="#DCEBE1" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.65" />
      <path d="M51 23C49 13 58 8 65 13C62 19 56 22 51 23Z" fill="#F1E3A5" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.65" />
      <circle cx="28" cy="48" r="3.4" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.55" />
      <circle cx="46" cy="29" r="2.8" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.55" />
      <circle cx="20" cy="70" r="2.5" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.5" />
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
  | 'creed'
  | 'correspondence'
  | 'spaces';

function SvgWatercolorIllustration({ theme }: { theme: ArtworkTheme }) {
  const uid = React.useId().replace(/:/g, '');

  if (theme === 'hero') {
    return (
      <svg viewBox="0 0 640 460" fill="none" className="w-full h-full">
        <defs>
          <filter id={`wc-${uid}`} x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" />
          </filter>
          <radialGradient id={`sky-${uid}`} cx="52%" cy="34%" r="58%">
            <stop offset="0%" stopColor="#F1E3A5" stopOpacity="0.82" />
            <stop offset="32%" stopColor="#E8B8C6" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#D8C9E8" stopOpacity="0.54" />
            <stop offset="88%" stopColor="#A9BDCE" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`river-${uid}`} cx="50%" cy="55%" r="58%">
            <stop offset="0%" stopColor="#A9BDCE" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#DCEBE1" stopOpacity="0.48" />
            <stop offset="84%" stopColor="#D8C9E8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Luminous Pastel Watercolor Sky & River Washes */}
        <ellipse cx="335" cy="175" rx="285" ry="160" fill={`url(#sky-${uid})`} filter={`url(#wc-${uid})`} />
        <ellipse cx="200" cy="130" rx="150" ry="95" fill="#B3A5D2" fillOpacity="0.34" filter={`url(#wc-${uid})`} />
        <ellipse cx="475" cy="155" rx="135" ry="88" fill="#F1D5CB" fillOpacity="0.48" filter={`url(#wc-${uid})`} />
        <ellipse cx="315" cy="295" rx="285" ry="95" fill={`url(#river-${uid})`} filter={`url(#wc-${uid})`} />

        {/* Radiant Butter-Yellow & Peach Morning Sun */}
        <circle cx="408" cy="138" r="66" fill="#F1E3A5" fillOpacity="0.72" filter={`url(#wc-${uid})`} />
        <circle cx="408" cy="138" r="34" fill="#FFFFFF" fillOpacity="0.85" />
        <circle cx="408" cy="138" r="20" fill="#F1E3A5" fillOpacity="0.85" />

        {/* Soft Sage & Forest Green Hills */}
        <path
          d="M65 248C138 214 215 228 302 238C392 248 486 206 582 240V256H65V248Z"
          fill="#A9C8B2"
          fillOpacity="0.56"
          filter={`url(#wc-${uid})`}
        />
        <path
          d="M65 248C138 220 215 232 302 240C392 248 486 212 582 242"
          stroke="#648A75"
          strokeWidth="1.25"
          strokeLinecap="round"
        />

        {/* Classical Sandstone & Peach-Rose Courthouse Arches */}
        <g>
          <rect x="136" y="142" width="176" height="104" fill="#F1D5CB" fillOpacity="0.48" />
          <path d="M150 245V166C150 153 166 146 178 154V245" fill="#FFFFFF" fillOpacity="0.85" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M190 245V152C190 135 218 135 218 152V245" fill="#F1E3A5" fillOpacity="0.68" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M232 245V152C232 135 260 135 260 152V245" fill="#E8B8C6" fillOpacity="0.62" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M274 245V164C274 148 298 148 298 164V245" fill="#D8C9E8" fillOpacity="0.65" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M134 140H314" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M188 140C195 104 257 104 264 140" fill="#C77F70" fillOpacity="0.48" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M226 113V97" stroke="#3B3448" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M120 246H334" stroke="#8580A8" strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* Human Figures Walking Together Along the Bank */}
        <g transform="translate(334, 222)" opacity="0.92">
          <circle cx="10" cy="8" r="3.4" fill="#3B3448" />
          <path d="M6 12C6 12 4 21 5 26H14C15 21 13 12 13 12Z" fill="#C77F70" stroke="#3B3448" strokeWidth="0.7" />
          <circle cx="23" cy="10" r="3" fill="#3B3448" />
          <path d="M19 14C19 14 18 22 19 26H27C28 22 26 14 26 14Z" fill="#648A75" stroke="#3B3448" strokeWidth="0.7" />
        </g>

        {/* River Currents & Painted Boat */}
        <path d="M108 272C210 262 340 282 518 268" stroke="#A9BDCE" strokeWidth="1.4" strokeDasharray="8 5" />
        <path d="M165 288C265 278 365 294 475 284" stroke="#8580A8" strokeWidth="0.95" opacity="0.65" />
        <g transform="translate(425, 255)">
          <path d="M0 20C20 28 50 28 68 18L54 13H14L0 20Z" fill="#C77F70" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.9" />
          <path d="M34 13V-4L48 9H34" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.8" />
        </g>

        {/* Foreground: Crisp White Open Journal with Pastel Swatches & Pen */}
        <g transform="translate(152, 290)">
          <ellipse cx="166" cy="90" rx="172" ry="28" fill="#D8C9E8" fillOpacity="0.34" filter={`url(#wc-${uid})`} />
          <path d="M22 22C75 10 130 14 164 28V106C126 94 70 90 14 100L22 22Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
          <path d="M164 28C198 14 253 10 306 22L314 100C258 90 202 94 164 106V28Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
          <ellipse cx="86" cy="58" rx="34" ry="18" fill="#A9C8B2" fillOpacity="0.52" />
          <ellipse cx="105" cy="64" rx="22" ry="12" fill="#E8B8C6" fillOpacity="0.58" />
          <path d="M164 98L155 134L164 127L173 134L164 98Z" fill="#CB9DAE" stroke="#3B3448" strokeWidth="0.85" />
          <path d="M186 42C216 36 250 35 282 40" stroke="#8580A8" strokeWidth="0.95" strokeLinecap="round" opacity="0.7" />
          <path d="M186 56C214 51 248 50 276 54" stroke="#8580A8" strokeWidth="0.95" strokeLinecap="round" opacity="0.55" />
          <path d="M186 70C210 66 240 66 265 69" stroke="#648A75" strokeWidth="0.95" strokeLinecap="round" opacity="0.55" />
          <path d="M236 72L302 18L310 26L244 80L227 84L236 72Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />
        </g>

        {/* Lush Pastel Botanical Foliage Framing Left & Right */}
        <g>
          <path d="M40 385C54 295 66 205 102 104" stroke="#648A75" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M70 232C38 218 26 190 48 175C70 186 78 212 70 232Z" fill="#A9C8B2" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.85" />
          <path d="M86 170C60 150 58 122 80 114C96 130 98 152 86 170Z" fill="#648A75" fillOpacity="0.7" stroke="#3B3448" strokeWidth="0.85" />
          <path d="M58 292C92 278 114 290 112 310C92 314 70 306 58 292Z" fill="#E8B8C6" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.85" />
          <circle cx="98" cy="142" r="5.5" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.7" />
          <circle cx="66" cy="252" r="4.8" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />
        </g>

        <g>
          <path d="M594 370C578 282 560 202 526 116" stroke="#648A75" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M562 224C592 210 602 184 582 170C562 184 554 206 562 224Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.85" />
          <path d="M542 162C568 146 570 120 550 112C534 126 532 146 542 162Z" fill="#F1E3A5" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.85" />
          <path d="M570 284C538 270 518 282 522 302C542 306 560 298 570 284Z" fill="#D8C9E8" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.85" />
          <circle cx="534" cy="188" r="5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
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
            <stop offset="0%" stopColor="#D8C9E8" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#DCEBE1" stopOpacity="0.52" />
            <stop offset="80%" stopColor="#E8B8C6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="210" cy="235" r="185" fill={`url(#halo-${uid})`} filter={`url(#wc-${uid})`} />
        <ellipse cx="242" cy="312" rx="128" ry="74" fill="#F1D5CB" fillOpacity="0.42" filter={`url(#wc-${uid})`} />
        <ellipse cx="152" cy="175" rx="95" ry="62" fill="#B3A5D2" fillOpacity="0.34" filter={`url(#wc-${uid})`} />

        {/* Butter-Yellow Scales */}
        <path d="M210 98V355" stroke="#3B3448" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M164 355H256C250 338 234 333 210 333C186 333 170 338 164 355Z" fill="#F1E3A5" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.2" />
        <path d="M112 152C155 135 265 135 308 152" stroke="#3B3448" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="210" cy="140" r="6" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1.15" />

        <path d="M120 154L92 238M120 154L148 238" stroke="#8580A8" strokeWidth="1" />
        <path d="M86 238C104 258 136 258 154 238Z" fill="#F1E3A5" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />

        <path d="M300 154L272 238M300 154L328 238" stroke="#8580A8" strokeWidth="1" />
        <path d="M266 238C284 258 316 258 334 238Z" fill="#F1E3A5" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />

        {/* Sage, Forest Green, Blush Lotus & Lavender Sprigs */}
        <path d="M144 414C154 330 185 256 212 190" stroke="#648A75" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M270 408C258 340 240 288 214 248" stroke="#648A75" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M154 314C120 298 110 270 135 258C154 270 162 294 154 314Z" fill="#A9C8B2" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.9" />
        <path d="M256 324C288 308 298 280 274 268C254 280 248 304 256 324Z" fill="#648A75" fillOpacity="0.7" stroke="#3B3448" strokeWidth="0.9" />

        {/* Blush-Pink Lotus */}
        <path d="M120 230C110 202 120 186 120 186C120 186 130 202 120 230Z" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.85" />
        <path d="M120 230C100 216 96 196 106 194C114 202 118 216 120 230Z" fill="#CB9DAE" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.8" />
        <path d="M120 230C140 216 144 196 134 194C126 202 122 216 120 230Z" fill="#CB9DAE" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.8" />

        {/* Lavender Blossom Buds */}
        <path d="M300 230C305 206 312 188 318 175" stroke="#648A75" strokeWidth="1" />
        <circle cx="312" cy="192" r="4.8" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.65" />
        <circle cx="318" cy="180" r="4.2" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.65" />
        <circle cx="306" cy="204" r="4.8" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />

        {/* White Scroll tied with Periwinkle & Terracotta Ribbons */}
        <rect x="130" y="378" width="160" height="26" rx="12" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
        <path d="M204 378V404" stroke="#B3A5D2" strokeWidth="3.5" />
        <path d="M214 378V404" stroke="#C77F70" strokeWidth="3.5" />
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

        {/* Bright Sage, Dusty Blue, Lavender & Butter-Yellow Cartographic Washes */}
        <ellipse cx="340" cy="175" rx="305" ry="135" fill="#DCEBE1" fillOpacity="0.58" filter={`url(#wc-${uid})`} />
        <ellipse cx="195" cy="205" rx="165" ry="88" fill="#F1E3A5" fillOpacity="0.46" filter={`url(#wc-${uid})`} />
        <ellipse cx="498" cy="142" rx="158" ry="96" fill="#A9BDCE" fillOpacity="0.46" filter={`url(#wc-${uid})`} />
        <ellipse cx="360" cy="222" rx="140" ry="68" fill="#D8C9E8" fillOpacity="0.42" filter={`url(#wc-${uid})`} />

        <path d="M88 92L610 215M88 92L385 310M88 92L540 50" stroke="#8580A8" strokeWidth="0.65" strokeDasharray="3 5" opacity="0.55" />

        {/* Sage & Dusty Blue Mountain Ridges */}
        <path d="M105 220L142 168L178 206L214 156L252 218" stroke="#3B3448" strokeWidth="1.1" fill="#A9C8B2" fillOpacity="0.72" strokeLinejoin="round" />
        <path d="M402 146L438 96L472 134L508 88L546 142" stroke="#3B3448" strokeWidth="1.1" fill="#A9BDCE" fillOpacity="0.68" strokeLinejoin="round" />

        {/* Landmarks */}
        <path d="M142 246L155 218L168 246Z" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.85" />
        <path d="M270 152C274 134 296 134 300 152Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.85" />
        <path d="M558 106L568 76L578 106Z" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.85" />

        {/* Dusty-Blue River & Boat */}
        <path d="M342 82C362 132 326 178 375 218C414 250 462 254 510 245" stroke="#648A75" strokeWidth="2.8" strokeLinecap="round" opacity="0.75" />
        <path d="M398 228C410 237 430 237 442 227L428 222H408L398 228Z" fill="#C77F70" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.85" />

        {/* Dotted Journey Route */}
        <path
          d="M155 245C195 215 235 160 285 152C345 142 395 190 455 168C505 150 535 112 568 106"
          stroke="#C77F70"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />

        {[
          { cx: 155, cy: 245, color: '#C77F70' },
          { cx: 285, cy: 152, color: '#8580A8' },
          { cx: 455, cy: 168, color: '#648A75' },
          { cx: 568, cy: 106, color: '#5B7890' },
        ].map((pt) => (
          <g key={`${pt.cx}-${pt.cy}`}>
            <circle cx={pt.cx} cy={pt.cy} r="8" fill="#FFFFFF" stroke={pt.color} strokeWidth="1.6" />
            <circle cx={pt.cx} cy={pt.cy} r="3.6" fill={pt.color} />
          </g>
        ))}

        {/* Butter-Yellow Compass Rose */}
        <g transform="translate(88, 92)">
          <circle cx="0" cy="0" r="30" fill="#FFFFFF" fillOpacity="0.88" stroke="#8580A8" strokeWidth="1" />
          <path d="M0 -36L7 -7L36 0L7 7L0 36L-7 7L-36 0L-7 -7Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="3.5" fill="#C77F70" />
        </g>

        {/* Botanical Fern & Wildflower */}
        <path d="M562 280C584 248 606 226 632 204" stroke="#648A75" strokeWidth="1.2" />
        <path d="M585 252C570 242 570 228 584 226C594 234 592 246 585 252Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
        <path d="M606 230C620 232 626 220 616 212C604 214 602 224 606 230Z" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.75" />
        <circle cx="632" cy="204" r="5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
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
          <radialGradient id={`lantern-${uid}`} cx="60%" cy="42%" r="54%">
            <stop offset="0%" stopColor="#F1E3A5" stopOpacity="0.82" />
            <stop offset="38%" stopColor="#E8B8C6" stopOpacity="0.52" />
            <stop offset="72%" stopColor="#D8C9E8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="285" cy="128" r="152" fill={`url(#lantern-${uid})`} filter={`url(#wc-${uid})`} />

        {/* Clean White Unwritten Journal */}
        <path d="M84 166C134 154 184 158 214 170V244C182 234 132 230 78 240L84 166Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
        <path d="M214 170C244 158 294 154 344 166L350 240C296 230 246 234 214 244V170Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
        <path d="M214 238L206 270L214 264L222 270L214 238Z" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.85" />
        <path d="M225 239L221 264L227 259L233 264L225 239Z" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.75" />

        {/* Butter-Yellow Lantern */}
        <g transform="translate(310, 72)">
          <path d="M26 8C26 0 42 0 42 8" stroke="#3B3448" strokeWidth="1.2" />
          <path d="M18 16H50L44 26H24L18 16Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />
          <rect x="21" y="26" width="26" height="42" rx="4" fill="#FFFFFF" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M34 36C29 45 29 53 34 58C39 53 39 45 34 36Z" fill="#F1E3A5" stroke="#C77F70" strokeWidth="0.6" />
          <path d="M16 68H52L56 78H12L16 68Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />
        </g>

        {/* Pressed Wildflowers */}
        <path d="M112 154C122 120 140 94 164 76" stroke="#648A75" strokeWidth="1.2" />
        <path d="M132 116C114 108 112 92 126 90C136 96 138 108 132 116Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="164" cy="76" r="8.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="144" cy="84" r="5.5" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.7" />
        <circle cx="176" cy="96" r="5.5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />
      </svg>
    );
  }

  // Thematic plates matching Phase 3 Section Color Identities
  const paletteByTheme: Record<string, { main: string; wash: string; accent: string }> = {
    courthouse: { main: '#B3A5D2', wash: '#D8C9E8', accent: '#A9BDCE' },
    citizenship: { main: '#A9BDCE', wash: '#D8C9E8', accent: '#B3A5D2' },
    parchaayi: { main: '#A9C8B2', wash: '#DCEBE1', accent: '#648A75' },
    folklore: { main: '#F1E3A5', wash: '#F1D5CB', accent: '#D8C9E8' },
    theatre: { main: '#E8B8C6', wash: '#F1D5CB', accent: '#C77F70' },
    canvas: { main: '#F1D5CB', wash: '#F1E3A5', accent: '#D8C9E8' },
    correspondence: { main: '#E8B8C6', wash: '#D8C9E8', accent: '#A9C8B2' },
    spaces: { main: '#F1E3A5', wash: '#D8C9E8', accent: '#A9C8B2' },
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

      {/* Luminous Layered Pastel Pigment Clouds */}
      <ellipse cx="185" cy="135" rx="160" ry="102" fill={colors.wash} fillOpacity="0.62" filter={`url(#wc-${uid})`} />
      <ellipse cx="242" cy="152" rx="125" ry="82" fill={colors.main} fillOpacity="0.48" filter={`url(#wc-${uid})`} />
      <ellipse cx="290" cy="112" rx="85" ry="55" fill={colors.accent} fillOpacity="0.42" filter={`url(#wc-${uid})`} />

      {(theme === 'courthouse' || theme === 'citizenship') && (
        <g>
          {/* Lavender, Periwinkle & Dusty Blue Colonnade Arches */}
          <path d="M96 188V114C96 96 128 96 128 114V188" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M140 188V106C140 86 178 86 178 106V188" fill="#EAE2F2" fillOpacity="0.85" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M190 188V114C190 96 222 96 222 114V188" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M82 95H236" stroke="#3B3448" strokeWidth="1.2" />
          <path d="M126 95C135 66 183 66 192 95" fill="#B3A5D2" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.05" />

          <circle cx="159" cy="144" r="4" fill="#3B3448" />
          <path d="M153 150L151 186H167L165 150Z" fill="#3B3448" />

          {/* White Folios with Periwinkle & Dusty-Blue Ribbons */}
          <rect x="218" y="168" width="122" height="22" rx="3" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
          <rect x="210" y="190" width="136" height="24" rx="3" fill="#F5F1FA" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M272 168V214" stroke="#8580A8" strokeWidth="3.5" />
          <path d="M284 168V214" stroke="#A9BDCE" strokeWidth="3" />

          <path d="M104 214C152 208 196 198 240 180" stroke="#648A75" strokeWidth="1.2" />
          <path d="M148 206C142 192 154 184 163 192C161 200 154 205 148 206Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.8" />
          <path d="M186 197C182 182 194 176 203 184C199 192 192 196 186 197Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.8" />
        </g>
      )}

      {theme === 'parchaayi' && (
        <g>
          <path d="M74 165L108 142L142 165V205H74V165Z" fill="#A9BDCE" fillOpacity="0.65" stroke="#3B3448" strokeWidth="0.95" />
          <rect x="98" y="172" width="14" height="14" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />

          <rect x="122" y="108" width="152" height="108" rx="6" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" transform="rotate(-4 198 162)" />
          <path d="M198 106V214" stroke="#648A75" strokeWidth="0.95" transform="rotate(-4 198 162)" />
          <path d="M142 134H180M142 149H180M142 164H174" stroke="#648A75" strokeWidth="1" opacity="0.7" />

          <circle cx="298" cy="182" r="29" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
          <path d="M298 161L304 182L298 203L292 182Z" fill="#648A75" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.8" />
          <path d="M216 146L282 94L289 101L223 153L207 156Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />

          <path d="M98 208C108 165 112 122 106 86" stroke="#648A75" strokeWidth="1.2" />
          <circle cx="106" cy="86" r="6" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="114" cy="104" r="4.8" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}

      {theme === 'folklore' && (
        <g>
          <path d="M108 156C148 144 185 148 210 160V220C184 210 148 208 103 216L108 156Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />
          <path d="M210 160C235 148 272 144 312 156L317 216C272 208 236 210 210 220V160Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" />

          <circle cx="164" cy="130" r="5" fill="#C77F70" stroke="#3B3448" strokeWidth="0.8" />
          <path d="M156 137C156 137 153 152 156 158H172C174 152 171 137 171 137Z" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.8" />

          <path d="M188 96C198 84 214 86 222 98C230 86 246 84 256 96" stroke="#3B3448" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M242 74C250 64 262 66 268 74C274 66 286 64 294 74" stroke="#8580A8" strokeWidth="1" strokeLinecap="round" />
          <circle cx="212" cy="60" r="7" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />
          <circle cx="166" cy="82" r="4" fill="#E8B8C6" />
          <circle cx="262" cy="86" r="3.5" fill="#A9C8B2" />

          <path d="M94 198C104 156 125 118 152 96" stroke="#648A75" strokeWidth="1.15" />
          <path d="M124 122C110 114 110 100 122 98C130 104 130 114 124 122Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
        </g>
      )}

      {theme === 'theatre' && (
        <g>
          <rect x="108" y="72" width="204" height="142" fill="#D8C9E8" fillOpacity="0.45" />
          <path d="M90 64C132 95 144 156 110 216H82V64H90Z" fill="#E8B8C6" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M330 64C288 95 276 156 310 216H338V64H330Z" fill="#C77F70" fillOpacity="0.75" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M82 64C145 94 275 94 338 64" stroke="#3B3448" strokeWidth="1.25" />

          <g transform="translate(174, 148)">
            <circle cx="12" cy="10" r="5" fill="#3B3448" />
            <path d="M4 17L12 58H24L20 17Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.85" />
            <path d="M6 22L-6 12" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" />

            <circle cx="54" cy="14" r="4.8" fill="#3B3448" />
            <path d="M46 21L44 58H62L60 21Z" fill="#CB9DAE" stroke="#3B3448" strokeWidth="0.85" />
          </g>

          <path d="M114 216H306M102 229H318" stroke="#8580A8" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M210 78V102" stroke="#3B3448" strokeWidth="1" />
          <circle cx="210" cy="118" r="24" fill="#F1E3A5" fillOpacity="0.72" />
          <rect x="200" y="102" width="20" height="26" rx="4" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1" />
          <circle cx="210" cy="115" r="4.5" fill="#F1E3A5" />
        </g>
      )}

      {theme === 'canvas' && (
        <g>
          <path d="M76 184C135 120 245 78 340 124" stroke="#D8C9E8" strokeWidth="20" strokeOpacity="0.65" strokeLinecap="round" />
          <path d="M98 205C165 150 265 118 338 176" stroke="#F1D5CB" strokeWidth="16" strokeOpacity="0.72" strokeLinecap="round" />

          <path
            d="M122 145C114 102 162 78 216 86C275 95 314 132 296 176C282 210 232 216 196 198C178 189 162 204 142 192C126 182 126 165 122 145Z"
            fill="#FFFFFF"
            stroke="#3B3448"
            strokeWidth="1.25"
          />
          <circle cx="156" cy="126" r="12" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="192" cy="107" r="12" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="233" cy="113" r="12" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="265" cy="142" r="12" fill="#A9BDCE" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="242" cy="175" r="11" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="204" cy="166" r="9.5" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.6" />
          <circle cx="152" cy="166" r="9" fill="#FCFBF8" stroke="#3B3448" strokeWidth="0.95" />

          <path d="M188 218L300 82" stroke="#8580A8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M300 82L312 69L306 87Z" fill="#3B3448" />
          <path d="M214 224L324 106" stroke="#C77F70" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M324 106L335 95L329 111Z" fill="#648A75" />
        </g>
      )}

      {theme === 'correspondence' && (
        <g>
          {/* Open Envelope & Crisp Cotton Letter Sheet */}
          <rect x="96" y="106" width="166" height="106" rx="6" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" transform="rotate(-3 179 159)" />
          <path d="M98 110L178 164L262 106" stroke="#8580A8" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M128 84H234V144L178 164L128 144V84Z" fill="#FCFBF8" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M144 102H214M144 116H208M144 130H194" stroke="#8580A8" strokeWidth="1" strokeLinecap="round" opacity="0.7" />

          {/* Blush Wax / Watercolor Seal */}
          <circle cx="178" cy="162" r="13" fill="#E8B8C6" stroke="#3B3448" strokeWidth="1" />
          <circle cx="178" cy="162" r="6" fill="#CB9DAE" />

          {/* Fountain Pen & Pressed Olive Sprig */}
          <path d="M238 188L318 104L326 112L246 196L228 201Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1.05" />
          <path d="M286 206C306 178 322 148 334 114" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M306 172C292 162 294 148 308 146C316 154 314 164 306 172Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="334" cy="114" r="5" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.7" />
          <circle cx="94" cy="196" r="5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}

      {theme === 'spaces' && (
        <g>
          {/* Four Sunlit Archways Representing Connected Ecosystem Rooms */}
          <path d="M74 196V122C74 96 114 96 114 122V196" fill="#FFFFFF" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M84 196V128C84 110 104 110 104 128V196" fill="#D8C9E8" fillOpacity="0.6" />

          <path d="M132 196V110C132 82 180 82 180 110V196" fill="#FFFFFF" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M144 196V118C144 98 168 98 168 118V196" fill="#A9C8B2" fillOpacity="0.58" />

          <path d="M198 196V110C198 82 246 82 246 110V196" fill="#FFFFFF" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M210 196V118C210 98 234 98 234 118V196" fill="#F1E3A5" fillOpacity="0.72" />

          <path d="M264 196V122C264 96 304 96 304 122V196" fill="#FFFFFF" fillOpacity="0.92" stroke="#3B3448" strokeWidth="1.15" />
          <path d="M274 196V128C274 110 294 110 294 128V196" fill="#E8B8C6" fillOpacity="0.65" />

          <path d="M62 196H358" stroke="#8580A8" strokeWidth="1.2" strokeLinecap="round" />

          {/* Botanical Vine Linking the Four Rooms */}
          <path d="M68 92C140 62 248 64 334 96" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="156" cy="70" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
          <circle cx="222" cy="69" r="5" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.65" />
          <circle cx="294" cy="83" r="4.5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />

          {/* Open Folio on Foreground Table */}
          <path d="M294 176C312 168 330 170 342 178V212C328 206 310 205 290 210L294 176Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
          <path d="M342 178C354 170 372 168 390 176L394 210C374 205 356 206 342 212V178Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
}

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
    <div
      className={`relative w-full h-full flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <SvgWatercolorIllustration theme={theme} />
    </div>
  );
}
