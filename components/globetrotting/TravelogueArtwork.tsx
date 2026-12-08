'use client';

import React from 'react';
import type { DispatchId, InquiryModeId } from './globetrotting-data';

export function HeroTravelogueArtwork({
  alt = 'Watercolor travel journal illustration with winding route, mountains, river, settlements, travelling figure, and compass annotations',
}: {
  alt?: string;
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 640 460"
      fill="none"
      className="w-full h-full"
      role="img"
      aria-label={alt}
    >
      <defs>
        <filter id={`hero-wc-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
        </filter>
        <radialGradient id={`hero-sky-${uid}`} cx="54%" cy="32%" r="60%">
          <stop offset="0%" stopColor="#F1E3A5" stopOpacity="0.82" />
          <stop offset="35%" stopColor="#F1D5CB" stopOpacity="0.62" />
          <stop offset="68%" stopColor="#D8C9E8" stopOpacity="0.52" />
          <stop offset="92%" stopColor="#A9BDCE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`hero-water-${uid}`} cx="50%" cy="55%" r="58%">
          <stop offset="0%" stopColor="#A9BDCE" stopOpacity="0.62" />
          <stop offset="52%" stopColor="#DCEBE1" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Watercolor Sky & Valley Washes */}
      <ellipse cx="325" cy="165" rx="285" ry="145" fill={`url(#hero-sky-${uid})`} filter={`url(#hero-wc-${uid})`} />
      <ellipse cx="165" cy="135" rx="145" ry="88" fill="#D8C9E8" fillOpacity="0.42" filter={`url(#hero-wc-${uid})`} />
      <ellipse cx="485" cy="145" rx="135" ry="85" fill="#F1D5CB" fillOpacity="0.48" filter={`url(#hero-wc-${uid})`} />
      <ellipse cx="330" cy="310" rx="275" ry="96" fill={`url(#hero-water-${uid})`} filter={`url(#hero-wc-${uid})`} />

      {/* Subtle Cartographic Graticule Arcs */}
      <path d="M44 96C190 64 430 68 594 114" stroke="#8580A8" strokeWidth="0.65" strokeDasharray="4 6" opacity="0.5" />
      <path d="M52 186C205 156 435 162 586 198" stroke="#8580A8" strokeWidth="0.55" strokeDasharray="3 6" opacity="0.4" />
      <path d="M120 44L84 405" stroke="#8580A8" strokeWidth="0.55" strokeDasharray="3 6" opacity="0.35" />

      {/* Radiant Butter-Yellow Sun */}
      <circle cx="445" cy="112" r="58" fill="#F1E3A5" fillOpacity="0.72" filter={`url(#hero-wc-${uid})`} />
      <circle cx="445" cy="112" r="24" fill="#FFFFFF" fillOpacity="0.88" />
      <circle cx="445" cy="112" r="14" fill="#F1E3A5" fillOpacity="0.92" />

      {/* Distant Lavender & Dusty-Blue Mountain Range */}
      <path
        d="M52 222L124 148L188 194L266 124L344 186L418 134L502 188L586 154V234H52V222Z"
        fill="#D8C9E8"
        fillOpacity="0.56"
        filter={`url(#hero-wc-${uid})`}
      />
      <path
        d="M52 222L124 148L188 194L266 124L344 186L418 134L502 188L586 154"
        stroke="#3B3448"
        strokeOpacity="0.68"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />

      {/* Midground Sage & Forest Green Hills */}
      <path
        d="M46 258C136 218 228 232 318 242C414 252 504 204 596 244V276H46V258Z"
        fill="#A9C8B2"
        fillOpacity="0.62"
        filter={`url(#hero-wc-${uid})`}
      />
      <path
        d="M46 258C136 222 228 234 318 243C414 252 504 208 596 245"
        stroke="#648A75"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Small Valley Settlement (Humble Dwellings & Warm Windows) */}
      <g transform="translate(152, 204)">
        <rect x="0" y="18" width="26" height="22" rx="1" fill="#F1D5CB" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.95" />
        <path d="M-3 18L13 5L29 18Z" fill="#C77F70" fillOpacity="0.72" stroke="#3B3448" strokeWidth="0.95" strokeLinejoin="round" />
        <rect x="9" y="25" width="7" height="8" rx="1" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />

        <rect x="30" y="22" width="24" height="18" rx="1" fill="#FFFFFF" fillOpacity="0.9" stroke="#3B3448" strokeWidth="0.95" />
        <path d="M28 22L42 11L56 22Z" fill="#B3A5D2" fillOpacity="0.72" stroke="#3B3448" strokeWidth="0.95" strokeLinejoin="round" />
        <rect x="39" y="28" width="6" height="12" fill="#A9BDCE" stroke="#3B3448" strokeWidth="0.65" />

        <rect x="58" y="15" width="22" height="25" rx="1" fill="#F1E3A5" fillOpacity="0.72" stroke="#3B3448" strokeWidth="0.95" />
        <path d="M56 15L69 5L82 15Z" fill="#A9C8B2" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.95" strokeLinejoin="round" />
      </g>

      {/* Winding Dusty-Blue River & Small Wooden Boat */}
      <path
        d="M52 332C155 292 252 312 344 294C438 276 516 286 592 266"
        stroke="#A9BDCE"
        strokeWidth="18"
        strokeOpacity="0.48"
        strokeLinecap="round"
      />
      <path
        d="M58 326C158 288 254 308 346 290C438 272 514 282 588 263"
        stroke="#5B7890"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M96 340C188 308 278 324 368 308C446 294 512 300 572 285"
        stroke="#648A75"
        strokeWidth="0.9"
        strokeDasharray="6 5"
        opacity="0.65"
      />
      <g transform="translate(454, 266)">
        <path d="M0 16C16 24 44 24 58 15L46 10H12L0 16Z" fill="#C77F70" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.9" />
        <path d="M29 10V-5L42 6H29" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.8" />
      </g>

      {/* Winding Dotted Travel Trail Leading Foreground to Mountains */}
      <path
        d="M112 394C185 376 232 346 294 334C364 320 402 272 454 242C492 220 524 196 544 176"
        stroke="#C77F70"
        strokeWidth="2.1"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <circle cx="112" cy="394" r="4.5" fill="#FFFFFF" stroke="#C77F70" strokeWidth="1.5" />
      <circle cx="294" cy="334" r="5" fill="#FFFFFF" stroke="#648A75" strokeWidth="1.5" />
      <circle cx="544" cy="176" r="4.5" fill="#FFFFFF" stroke="#8580A8" strokeWidth="1.5" />

      {/* Travelling Figure with Backpack & Sketchbook Along the Trail */}
      <g transform="translate(274, 294)">
        <circle cx="14" cy="8" r="4.2" fill="#3B3448" />
        {/* Backpack */}
        <rect x="2" y="14" width="9" height="14" rx="3" fill="#C77F70" stroke="#3B3448" strokeWidth="0.85" />
        {/* Coat / Tunic */}
        <path d="M9 13C10 13 18 13 19 13L22 30H8L9 13Z" fill="#648A75" stroke="#3B3448" strokeWidth="0.85" strokeLinejoin="round" />
        {/* Walking Stride & Staff */}
        <path d="M12 30L9 40M17 30L21 39" stroke="#3B3448" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M23 15L27 40" stroke="#3B3448" strokeWidth="1" strokeLinecap="round" />
      </g>

      {/* Cartographic Compass Rose (Top Left) */}
      <g transform="translate(88, 86)">
        <circle cx="0" cy="0" r="28" fill="#FFFFFF" fillOpacity="0.88" stroke="#8580A8" strokeWidth="0.95" />
        <path d="M0 -33L6.5 -6.5L33 0L6.5 6.5L0 33L-6.5 6.5L-33 0L-6.5 -6.5Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.85" />
        <circle cx="0" cy="0" r="3" fill="#C77F70" />
      </g>

      {/* Foreground Open Field Folio Corner */}
      <g transform="translate(342, 336)">
        <path d="M16 18C52 8 92 11 116 22V82C90 72 50 70 10 78L16 18Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
        <path d="M116 22C140 11 180 8 216 18L222 78C182 70 142 72 116 82V22Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
        <ellipse cx="64" cy="46" rx="22" ry="12" fill="#A9C8B2" fillOpacity="0.52" />
        <ellipse cx="76" cy="51" rx="14" ry="8" fill="#F1D5CB" fillOpacity="0.62" />
        <path d="M134 34H194M134 46H188M134 58H176" stroke="#8580A8" strokeWidth="0.95" strokeLinecap="round" opacity="0.65" />
        <path d="M162 56L212 16L218 22L168 62L156 65Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.9" />
      </g>

      {/* Lush Pastel Botanical Sprigs Framing Margins */}
      <g>
        <path d="M40 398C52 318 66 244 94 166" stroke="#648A75" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M62 276C36 264 28 240 46 228C64 238 70 258 62 276Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
        <path d="M78 222C56 206 54 182 74 176C88 188 88 208 78 222Z" fill="#648A75" fillOpacity="0.68" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="88" cy="186" r="5" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.65" />
        <circle cx="56" cy="312" r="4.5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />
      </g>
      <g>
        <path d="M598 386C586 312 572 246 544 176" stroke="#648A75" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M572 268C598 256 606 232 588 222C570 234 564 252 572 268Z" fill="#A9C8B2" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
        <path d="M558 214C580 198 582 178 564 172C550 184 548 202 558 214Z" fill="#D8C9E8" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
        <circle cx="566" cy="238" r="4.8" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
      </g>
    </svg>
  );
}

export function BackpackerJournalArtwork({
  alt = 'Open watercolor field notebook with sketches of trails, teacup, pen, and pressed botanicals',
}: {
  alt?: string;
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      className="w-full h-full"
      role="img"
      aria-label={alt}
    >
      <defs>
        <filter id={`bp-wc-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="8" />
        </filter>
      </defs>

      {/* Soft Pastel Watercolor Halo */}
      <ellipse cx="228" cy="162" rx="188" ry="118" fill="#DCEBE1" fillOpacity="0.54" filter={`url(#bp-wc-${uid})`} />
      <ellipse cx="148" cy="144" rx="108" ry="74" fill="#D8C9E8" fillOpacity="0.44" filter={`url(#bp-wc-${uid})`} />
      <ellipse cx="318" cy="176" rx="102" ry="68" fill="#F1D5CB" fillOpacity="0.46" filter={`url(#bp-wc-${uid})`} />

      {/* Open Cloth-Bound Field Notebook */}
      <path d="M58 92C116 74 176 80 226 98V238C174 222 114 218 52 232L58 92Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
      <path d="M226 98C276 80 336 74 394 92L400 232C338 218 278 222 226 238V98Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.25" />
      <path d="M226 98V238" stroke="#8580A8" strokeWidth="1" strokeDasharray="3 3" />

      {/* Bookmark Ribbons */}
      <path d="M226 230L217 268L226 260L235 268L226 230Z" fill="#C77F70" fillOpacity="0.88" stroke="#3B3448" strokeWidth="0.8" />
      <path d="M240 232L236 260L242 254L248 260L240 232Z" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.75" />

      {/* Left Page: Hand-painted Mountain & River Sketch */}
      <rect x="82" y="108" width="120" height="68" rx="4" fill="#EEF3F7" stroke="#8580A8" strokeWidth="0.85" />
      <path d="M84 156L114 126L142 148L170 122L200 154V174H84V156Z" fill="#A9C8B2" fillOpacity="0.78" stroke="#3B3448" strokeWidth="0.85" />
      <path d="M86 168C116 158 156 170 198 162" stroke="#5B7890" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="176" cy="120" r="8" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />
      <path d="M86 192H186M86 204H166" stroke="#648A75" strokeWidth="1" strokeLinecap="round" opacity="0.75" />

      {/* Right Page: Handwritten Notes, Musical Note & Hearth Sketch */}
      <path d="M250 114H360M250 128H352M250 142H334" stroke="#8580A8" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <circle cx="268" cy="182" r="14" fill="#F1D5CB" fillOpacity="0.65" stroke="#3B3448" strokeWidth="0.8" />
      <path d="M262 184C268 176 274 188 280 180" stroke="#C77F70" strokeWidth="1.1" strokeLinecap="round" />
      {/* Small Musical Eighth Note */}
      <circle cx="314" cy="192" r="4" fill="#3B3448" />
      <path d="M318 192V168L334 164V186" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="330" cy="186" r="4" fill="#3B3448" />

      {/* Resting Brass / Butter-Yellow Fountain Pen */}
      <path d="M302 222L386 132L395 140L311 230L292 236Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="1" />
      <path d="M292 236L302 222L311 230Z" fill="#3B3448" />

      {/* Earthenware Cup of Tea (Bottom Left) */}
      <g transform="translate(46, 232)">
        <ellipse cx="26" cy="40" rx="22" ry="6" fill="#D8C9E8" fillOpacity="0.5" />
        <path d="M8 16H44L40 36C39 40 34 42 26 42C18 42 13 40 12 36L8 16Z" fill="#F1D5CB" stroke="#3B3448" strokeWidth="1" />
        <path d="M43 20C50 20 51 29 42 31" stroke="#3B3448" strokeWidth="1" fill="none" />
        <path d="M20 9C18 4 23 1 21 -4M31 10C29 5 34 2 32 -3" stroke="#8580A8" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Pressed Wildflower & Olive Sprig */}
      <path d="M388 86C402 64 414 48 426 32" stroke="#648A75" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M404 64C390 58 390 45 402 44C410 50 410 58 404 64Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
      <circle cx="426" cy="32" r="6" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.75" />
      <circle cx="412" cy="40" r="4.2" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.65" />
    </svg>
  );
}

export function CulturalInquiryArtwork({
  mode,
  alt,
}: {
  mode: InquiryModeId;
  alt: string;
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 440 270"
      fill="none"
      className="w-full h-full"
      role="img"
      aria-label={alt}
    >
      <defs>
        <filter id={`mode-wc-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="8" />
        </filter>
      </defs>

      {mode === 'cuisines' && (
        <g>
          {/* Warm Peach, Butter Yellow, Muted Rose & Sage */}
          <ellipse cx="220" cy="142" rx="172" ry="96" fill="#F1D5CB" fillOpacity="0.56" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="148" cy="126" rx="100" ry="62" fill="#F1E3A5" fillOpacity="0.54" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="294" cy="152" rx="92" ry="56" fill="#CB9DAE" fillOpacity="0.34" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="220" cy="192" rx="135" ry="44" fill="#A9C8B2" fillOpacity="0.34" filter={`url(#mode-wc-${uid})`} />

          {/* Woven Banana-Leaf / Hearth Table Mat */}
          <ellipse cx="220" cy="176" rx="138" ry="42" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.1" />
          <ellipse cx="220" cy="176" rx="122" ry="33" stroke="#A9C8B2" strokeWidth="1" strokeDasharray="5 4" />

          {/* Central Earthenware Hearth Pot */}
          <path d="M168 142C164 176 184 194 220 194C256 194 276 176 272 142Z" fill="#C77F70" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.2" />
          <ellipse cx="220" cy="142" rx="52" ry="12" fill="#F1E3A5" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.15" />
          <ellipse cx="220" cy="142" rx="38" ry="7" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.75" />
          {/* Rising Steam Wisps */}
          <path d="M202 126C196 112 208 104 202 90" stroke="#8580A8" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
          <path d="M222 122C216 106 229 98 223 82" stroke="#CB9DAE" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <path d="M242 126C236 114 247 104 242 92" stroke="#8580A8" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />

          {/* Shared Side Bowls & Wooden Utensils */}
          <path d="M104 166C104 184 120 192 138 192C154 192 164 184 164 166Z" fill="#F1E3A5" fillOpacity="0.9" stroke="#3B3448" strokeWidth="1" />
          <ellipse cx="134" cy="166" rx="30" ry="7" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.95" />

          <path d="M284 166C284 184 298 192 314 192C330 192 342 184 342 166Z" fill="#CB9DAE" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1" />
          <ellipse cx="313" cy="166" rx="29" ry="7" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.95" />

          {/* Hand-drawn Spoon & Botanical Herb Sprig */}
          <path d="M138 134L198 110" stroke="#3B3448" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="132" cy="136" rx="10" ry="6" transform="rotate(-22 132 136)" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.9" />
          <path d="M318 138C334 114 348 92 362 72" stroke="#648A75" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M336 114C322 106 322 92 335 90C343 96 342 106 336 114Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
          <path d="M348 96C362 98 368 86 358 78C347 80 344 90 348 96Z" fill="#DCEBE1" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="96" cy="132" r="5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}

      {mode === 'treks' && (
        <g>
          {/* Dusty Blue, Sage, Forest Green & Lavender */}
          <ellipse cx="220" cy="138" rx="174" ry="96" fill="#DCEBE1" fillOpacity="0.56" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="145" cy="108" rx="102" ry="60" fill="#D8C9E8" fillOpacity="0.46" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="295" cy="158" rx="108" ry="64" fill="#A9BDCE" fillOpacity="0.48" filter={`url(#mode-wc-${uid})`} />

          {/* Layered Mountain Peaks */}
          <path
            d="M58 172L118 96L172 146L232 74L296 144L348 102L388 168V182H58V172Z"
            fill="#A9C8B2"
            fillOpacity="0.68"
            filter={`url(#mode-wc-${uid})`}
          />
          <path
            d="M58 172L118 96L172 146L232 74L296 144L348 102L388 168"
            stroke="#3B3448"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M214 96L232 74L250 98L236 93L226 100Z" fill="#FFFFFF" fillOpacity="0.88" />

          {/* Winding Riverway & Foothill Path */}
          <path
            d="M84 218C148 196 196 206 254 188C312 170 344 184 388 168"
            stroke="#A9BDCE"
            strokeWidth="16"
            strokeOpacity="0.62"
            strokeLinecap="round"
          />
          <path
            d="M84 218C148 196 196 206 254 188C312 170 344 184 388 168"
            stroke="#5B7890"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Dotted Mountain Trail */}
          <path
            d="M116 172C152 152 192 156 228 134C262 114 294 120 326 98"
            stroke="#648A75"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* Two Small Figures Walking the Ridge Trail */}
          <g transform="translate(174, 134)">
            <circle cx="8" cy="6" r="3.2" fill="#3B3448" />
            <path d="M4 10H12L14 23H3L4 10Z" fill="#648A75" stroke="#3B3448" strokeWidth="0.7" />
            <circle cx="21" cy="8" r="3" fill="#3B3448" />
            <path d="M17 12H25L26 23H16L17 12Z" fill="#8580A8" stroke="#3B3448" strokeWidth="0.7" />
          </g>

          {/* Pine / Hill Foliage */}
          <path d="M88 178L96 154L104 178Z" fill="#648A75" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.75" />
          <path d="M332 158L340 136L348 158Z" fill="#648A75" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="312" cy="70" r="14" fill="#F1E3A5" fillOpacity="0.72" />
        </g>
      )}

      {mode === 'art-music' && (
        <g>
          {/* Lavender, Blush Pink, Terracotta & Butter Yellow */}
          <ellipse cx="220" cy="138" rx="172" ry="96" fill="#D8C9E8" fillOpacity="0.52" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="148" cy="154" rx="98" ry="62" fill="#E8B8C6" fillOpacity="0.48" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="294" cy="116" rx="94" ry="58" fill="#F1E3A5" fillOpacity="0.48" filter={`url(#mode-wc-${uid})`} />

          {/* Sweeping Folk Ribbon / Musical Staff */}
          <path d="M62 128C136 86 276 74 378 118" stroke="#8580A8" strokeWidth="1.05" opacity="0.65" />
          <path d="M66 138C140 96 280 84 382 128" stroke="#C77F70" strokeWidth="0.95" opacity="0.55" />

          {/* Illustrated Folk String Instrument (Tuned Gourd & Fretboard) */}
          <g transform="translate(106, 98) rotate(-18 80 70)">
            <ellipse cx="52" cy="84" rx="34" ry="28" fill="#F1E3A5" fillOpacity="0.9" stroke="#3B3448" strokeWidth="1.2" />
            <circle cx="52" cy="84" r="10" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.85" />
            <rect x="82" y="77" width="84" height="14" rx="4" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M52 79H162M52 84H162M52 89H162" stroke="#8580A8" strokeWidth="0.85" />
            <circle cx="168" cy="84" r="6" fill="#C77F70" stroke="#3B3448" strokeWidth="0.9" />
          </g>

          {/* Small Folk Hand-Drum (Dholak / Parai Motif) */}
          <g transform="translate(268, 152)">
            <ellipse cx="34" cy="24" rx="30" ry="18" fill="#C77F70" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.15" />
            <ellipse cx="10" cy="24" rx="8" ry="16" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.05" />
            <ellipse cx="58" cy="24" rx="8" ry="16" fill="#F1D5CB" stroke="#3B3448" strokeWidth="1.05" />
            <path d="M16 11L34 38L52 11" stroke="#3B3448" strokeWidth="0.85" opacity="0.65" />
          </g>

          {/* Artist Sketchbook & Paintbrush */}
          <rect x="260" y="74" width="86" height="58" rx="4" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" transform="rotate(6 303 103)" />
          <ellipse cx="294" cy="100" rx="18" ry="10" fill="#E8B8C6" fillOpacity="0.75" />
          <ellipse cx="314" cy="106" rx="14" ry="8" fill="#D8C9E8" fillOpacity="0.75" />
          <path d="M238 148L318 68" stroke="#8580A8" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M318 68L326 60L322 72Z" fill="#3B3448" />

          {/* Floating Musical Notes */}
          <circle cx="164" cy="76" r="4" fill="#3B3448" />
          <path d="M168 76V54L180 50" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="222" cy="70" r="3.8" fill="#C77F70" />
          <path d="M226 70V50" stroke="#C77F70" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      )}

      {mode === 'heritage' && (
        <g>
          {/* Peach, Muted Terracotta, Sage & Dusty Blue */}
          <ellipse cx="220" cy="138" rx="172" ry="96" fill="#F1D5CB" fillOpacity="0.52" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="144" cy="132" rx="92" ry="60" fill="#A9BDCE" fillOpacity="0.44" filter={`url(#mode-wc-${uid})`} />
          <ellipse cx="300" cy="150" rx="98" ry="62" fill="#A9C8B2" fillOpacity="0.46" filter={`url(#mode-wc-${uid})`} />

          {/* Stepped Dravidian Heritage Gopuram Silhouette & Stone Mandapam */}
          <g transform="translate(106, 54)">
            <path
              d="M36 124V86H46V70H54V54H62V38H86V54H94V70H102V86H112V124Z"
              fill="#F1D5CB"
              fillOpacity="0.82"
              stroke="#3B3448"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path d="M62 38L74 22L86 38Z" fill="#C77F70" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1" />
            <path d="M64 124V96C64 86 84 86 84 96V124Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1" />
            {/* Carved Tier Lines */}
            <path d="M46 86H102M54 70H94M62 54H86" stroke="#C77F70" strokeWidth="0.95" />
          </g>

          {/* Stone Colonnade & Archway */}
          <g transform="translate(226, 98)">
            <path d="M0 80V26C0 12 28 12 28 26V80" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.05" />
            <path d="M36 80V26C36 12 64 12 64 26V80" fill="#A9BDCE" fillOpacity="0.42" stroke="#3B3448" strokeWidth="1.05" />
            <path d="M72 80V26C72 12 100 12 100 26V80" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.05" />
            <path d="M-8 14H108" stroke="#3B3448" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Regional Archive Scroll & Illustrated Walking Route */}
          <rect x="240" y="188" width="118" height="22" rx="10" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
          <path d="M256 196H342M256 202H324" stroke="#648A75" strokeWidth="0.9" strokeLinecap="round" opacity="0.75" />

          <path d="M76 204C138 192 178 214 234 202" stroke="#C77F70" strokeWidth="1.9" strokeDasharray="5 4" strokeLinecap="round" />
          <circle cx="96" cy="200" r="4" fill="#FFFFFF" stroke="#C77F70" strokeWidth="1.4" />
          <circle cx="176" cy="205" r="4" fill="#FFFFFF" stroke="#648A75" strokeWidth="1.4" />
        </g>
      )}
    </svg>
  );
}

export function DispatchArtwork({
  dispatchId,
  alt,
}: {
  dispatchId: DispatchId;
  alt: string;
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 460 300"
      fill="none"
      className="w-full h-full"
      role="img"
      aria-label={alt}
    >
      <defs>
        <filter id={`dsp-wc-${uid}`} x="-16%" y="-16%" width="132%" height="132%">
          <feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="8" />
        </filter>
      </defs>

      {dispatchId === 'delhi-parchaayi' && (
        <g>
          {/* Dusty Blue, Muted Rose & Warm Peach */}
          <ellipse cx="230" cy="148" rx="185" ry="108" fill="#F1D5CB" fillOpacity="0.52" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="152" cy="122" rx="112" ry="70" fill="#A9BDCE" fillOpacity="0.48" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="316" cy="166" rx="108" ry="66" fill="#CB9DAE" fillOpacity="0.36" filter={`url(#dsp-wc-${uid})`} />

          {/* Dusk Horizon & Warm Sun Glow */}
          <circle cx="328" cy="96" r="28" fill="#F1E3A5" fillOpacity="0.82" filter={`url(#dsp-wc-${uid})`} />
          <circle cx="328" cy="96" r="14" fill="#FFFFFF" fillOpacity="0.85" />
          <path d="M56 188H404" stroke="#8580A8" strokeWidth="1" opacity="0.55" />

          {/* Dignified Periphery Rooftops & Courtyard Doorways */}
          <g transform="translate(86, 114)">
            <rect x="0" y="34" width="52" height="40" fill="#FFFFFF" fillOpacity="0.9" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M-4 34L26 16L56 34Z" fill="#A9BDCE" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.05" strokeLinejoin="round" />
            <rect x="19" y="48" width="14" height="26" rx="1" fill="#F1E3A5" fillOpacity="0.85" stroke="#3B3448" strokeWidth="0.8" />

            <rect x="62" y="24" width="60" height="50" fill="#F1D5CB" fillOpacity="0.82" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M62 24H122" stroke="#3B3448" strokeWidth="1.3" />
            <path d="M84 74V46C84 38 100 38 100 46V74Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.95" />
            <rect x="69" y="36" width="10" height="10" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />

            <rect x="132" y="38" width="48" height="36" fill="#FFFFFF" fillOpacity="0.88" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M128 38L156 22L184 38Z" fill="#CB9DAE" fillOpacity="0.65" stroke="#3B3448" strokeWidth="1.05" strokeLinejoin="round" />
          </g>

          {/* Foreground Legal Clinic Field Ledger & Pen */}
          <g transform="translate(216, 178)">
            <rect x="0" y="10" width="136" height="68" rx="5" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.2" transform="rotate(-3 68 44)" />
            <path d="M68 10V78" stroke="#8580A8" strokeWidth="0.9" transform="rotate(-3 68 44)" />
            <path d="M18 28H56M18 40H56M18 52H48M82 28H118M82 40H112" stroke="#C77F70" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
            <path d="M108 58L158 14L164 20L114 64L102 67Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.95" />
          </g>

          {/* Courtyard Tree / Neem & Marigold Sprig */}
          <path d="M72 222C78 176 82 134 76 92" stroke="#648A75" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M78 146C60 136 58 118 72 114C82 122 84 136 78 146Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.8" />
          <circle cx="76" cy="92" r="5.5" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.7" />
          <circle cx="88" cy="108" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
        </g>
      )}

      {dispatchId === 'assam-tribunals' && (
        <g>
          {/* Sage, Dusty Blue, Pale Mint & Lavender */}
          <ellipse cx="230" cy="148" rx="186" ry="106" fill="#DCEBE1" fillOpacity="0.62" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="144" cy="120" rx="108" ry="64" fill="#D8C9E8" fillOpacity="0.46" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="308" cy="164" rx="112" ry="68" fill="#A9BDCE" fillOpacity="0.5" filter={`url(#dsp-wc-${uid})`} />

          {/* Barak Valley Distant Hills */}
          <path
            d="M54 148C118 110 184 122 246 132C312 142 364 102 412 138V158H54V148Z"
            fill="#A9C8B2"
            fillOpacity="0.7"
            filter={`url(#dsp-wc-${uid})`}
          />
          <path d="M54 148C118 112 184 124 246 134C312 144 364 106 412 140" stroke="#648A75" strokeWidth="1.2" />

          {/* Braided Riverine Plains & Wooden Boat */}
          <path d="M48 186C136 164 232 198 324 176C366 166 394 172 416 166" stroke="#A9BDCE" strokeWidth="22" strokeOpacity="0.58" strokeLinecap="round" />
          <path d="M54 182C138 160 234 192 326 172C366 162 394 168 414 163" stroke="#5B7890" strokeWidth="1.25" />
          <path d="M76 202C162 182 248 210 342 190" stroke="#648A75" strokeWidth="1" strokeDasharray="6 4" opacity="0.7" />
          <g transform="translate(152, 166)">
            <path d="M0 16C18 24 48 24 66 14L52 9H14L0 16Z" fill="#C77F70" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.95" />
            <path d="M32 9V-6L46 6H32" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.8" />
          </g>

          {/* Fragile 50-Year Paper Trail Folio Tied with Cotton Ribbon */}
          <g transform="translate(244, 184)">
            <rect x="8" y="8" width="128" height="24" rx="3" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
            <rect x="0" y="32" width="142" height="26" rx="3" fill="#F5F1FA" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M68 8V58" stroke="#8580A8" strokeWidth="3.5" />
            <path d="M78 8V58" stroke="#648A75" strokeWidth="2.5" />
          </g>

          {/* River Reed & Tea-Hill Botanicals */}
          <path d="M74 236C82 194 92 152 104 114" stroke="#648A75" strokeWidth="1.2" />
          <path d="M88 178C72 168 72 154 86 152C94 160 94 170 88 178Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="104" cy="114" r="5" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}

      {dispatchId === 'geneva-csw' && (
        <g>
          {/* Lavender, Dusty Blue, Muted Rose & Soft Peach */}
          <ellipse cx="230" cy="148" rx="184" ry="106" fill="#D8C9E8" fillOpacity="0.52" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="144" cy="124" rx="108" ry="66" fill="#A9BDCE" fillOpacity="0.46" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="312" cy="160" rx="106" ry="64" fill="#F1D5CB" fillOpacity="0.48" filter={`url(#dsp-wc-${uid})`} />

          {/* Subtle Global Cartographic Meridian Arcs */}
          <circle cx="230" cy="142" r="98" stroke="#8580A8" strokeWidth="0.8" strokeDasharray="4 5" opacity="0.55" />
          <ellipse cx="230" cy="142" rx="50" ry="98" stroke="#8580A8" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.45" />
          <path d="M132 142H328" stroke="#8580A8" strokeWidth="0.7" strokeDasharray="3 5" opacity="0.45" />

          {/* Classical Multilateral Assembly Colonnade */}
          <g transform="translate(128, 76)">
            <rect x="8" y="28" width="188" height="92" fill="#FFFFFF" fillOpacity="0.78" />
            <path d="M22 120V46C22 30 50 30 50 46V120" fill="#F5F1FA" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M62 120V40C62 22 96 22 96 40V120" fill="#E8B8C6" fillOpacity="0.45" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M108 120V40C108 22 142 22 142 40V120" fill="#A9BDCE" fillOpacity="0.45" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M154 120V46C154 30 182 30 182 46V120" fill="#F5F1FA" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M4 28H200" stroke="#3B3448" strokeWidth="1.25" />
            <path d="M58 28L102 6L146 28Z" fill="#D8C9E8" fillOpacity="0.72" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M0 120H204" stroke="#8580A8" strokeWidth="1.2" />
          </g>

          {/* Open Testimony Folio & Olive Branch */}
          <g transform="translate(152, 186)">
            <path d="M16 14C46 6 74 8 92 18V66C72 58 44 56 12 62L16 14Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M92 18C110 8 138 6 168 14L172 62C140 56 112 58 92 66V18Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M30 28H76M30 40H70M108 28H154M108 40H148" stroke="#9E6175" strokeWidth="0.95" strokeLinecap="round" opacity="0.7" />
          </g>
          <path d="M84 226C106 206 126 190 152 178" stroke="#648A75" strokeWidth="1.2" />
          <path d="M112 204C102 192 110 180 122 186C122 194 118 200 112 204Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="152" cy="178" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}

      {dispatchId === 'nottingham-uk' && (
        <g>
          {/* Lavender, Dusty Blue, Sage & Butter Yellow */}
          <ellipse cx="230" cy="148" rx="184" ry="106" fill="#D8C9E8" fillOpacity="0.48" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="152" cy="118" rx="108" ry="64" fill="#A9BDCE" fillOpacity="0.48" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="308" cy="144" rx="104" ry="62" fill="#DCEBE1" fillOpacity="0.54" filter={`url(#dsp-wc-${uid})`} />
          <circle cx="338" cy="92" r="46" fill="#F1E3A5" fillOpacity="0.65" filter={`url(#dsp-wc-${uid})`} />

          {/* Historic University Tower & Arched Quadrangle */}
          <g transform="translate(114, 62)">
            {/* Main Wing */}
            <rect x="20" y="68" width="186" height="68" fill="#FFFFFF" fillOpacity="0.9" stroke="#3B3448" strokeWidth="1.15" />
            {/* Central Tower */}
            <rect x="92" y="24" width="42" height="112" fill="#F5F1FA" stroke="#3B3448" strokeWidth="1.15" />
            <path d="M90 24L113 4L136 24Z" fill="#B3A5D2" fillOpacity="0.78" stroke="#3B3448" strokeWidth="1.1" strokeLinejoin="round" />
            <circle cx="113" cy="48" r="9" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.9" />
            <path d="M113 43V48L117 50" stroke="#3B3448" strokeWidth="0.85" strokeLinecap="round" />

            {/* Portico & Arched Windows */}
            <path d="M40 136V96C40 86 58 86 58 96V136" fill="#A9BDCE" fillOpacity="0.45" stroke="#3B3448" strokeWidth="1" />
            <path d="M102 136V96C102 84 124 84 124 96V136" fill="#F1E3A5" fillOpacity="0.65" stroke="#3B3448" strokeWidth="1" />
            <path d="M168 136V96C168 86 186 86 186 96V136" fill="#A9BDCE" fillOpacity="0.45" stroke="#3B3448" strokeWidth="1" />
            <path d="M8 136H218" stroke="#648A75" strokeWidth="1.3" />
          </g>

          {/* Campus Parkland Trees */}
          <ellipse cx="96" cy="176" rx="28" ry="34" fill="#A9C8B2" fillOpacity="0.84" stroke="#3B3448" strokeWidth="0.9" />
          <path d="M96 178V208" stroke="#3B3448" strokeWidth="1.2" />
          <ellipse cx="358" cy="178" rx="24" ry="30" fill="#648A75" fillOpacity="0.58" stroke="#3B3448" strokeWidth="0.9" />
          <path d="M358 180V208" stroke="#3B3448" strokeWidth="1.2" />

          {/* Bound Jurisprudence Volumes & Laurel Sprig */}
          <g transform="translate(154, 198)">
            <rect x="0" y="6" width="136" height="18" rx="3" fill="#FFFFFF" stroke="#3B3448" strokeWidth="1.1" />
            <rect x="10" y="24" width="128" height="18" rx="3" fill="#F1E3A5" fillOpacity="0.82" stroke="#3B3448" strokeWidth="1.1" />
            <path d="M108 6V42" stroke="#635A82" strokeWidth="3.5" />
          </g>
        </g>
      )}

      {dispatchId === 'coimbatore-ghats' && (
        <g>
          {/* Western Ghats Landscape: Sage, Forest Green, Lavender, Peach & Dusty Blue */}
          <ellipse cx="230" cy="144" rx="192" ry="112" fill="#DCEBE1" fillOpacity="0.64" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="148" cy="112" rx="116" ry="68" fill="#D8C9E8" fillOpacity="0.5" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="320" cy="118" rx="112" ry="66" fill="#F1D5CB" fillOpacity="0.52" filter={`url(#dsp-wc-${uid})`} />
          <ellipse cx="236" cy="212" rx="156" ry="54" fill="#A9BDCE" fillOpacity="0.48" filter={`url(#dsp-wc-${uid})`} />

          {/* Warm Peach-Butter Sunrise Behind Misty Ghats */}
          <circle cx="332" cy="90" r="40" fill="#F1E3A5" fillOpacity="0.78" filter={`url(#dsp-wc-${uid})`} />
          <circle cx="332" cy="90" r="18" fill="#FFFFFF" fillOpacity="0.88" />

          {/* Far Lavender Western Ghats Ridge */}
          <path
            d="M42 156L108 86L172 132L236 66L306 126L364 82L418 148V168H42V156Z"
            fill="#B3A5D2"
            fillOpacity="0.54"
            filter={`url(#dsp-wc-${uid})`}
          />
          <path d="M42 156L108 86L172 132L236 66L306 126L364 82L418 148" stroke="#3B3448" strokeOpacity="0.7" strokeWidth="1.15" strokeLinejoin="round" />

          {/* Midground Forest-Green & Sage Foothills */}
          <path
            d="M42 188C118 146 202 162 274 170C342 178 384 142 420 170V206H42V188Z"
            fill="#A9C8B2"
            fillOpacity="0.72"
            filter={`url(#dsp-wc-${uid})`}
          />
          <path d="M42 188C118 148 202 164 274 172C342 180 384 145 420 172" stroke="#648A75" strokeWidth="1.25" />

          {/* Small Dravidian Stone Mandapam / Heritage Archway Nestled in Hills */}
          <g transform="translate(106, 134)">
            <rect x="6" y="16" width="52" height="32" fill="#F1D5CB" fillOpacity="0.85" stroke="#3B3448" strokeWidth="1" />
            <path d="M2 16H62M8 10H56M16 4H48" stroke="#3B3448" strokeWidth="1.05" strokeLinecap="round" />
            <path d="M24 48V28C24 22 40 22 40 28V48Z" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.9" />
          </g>

          {/* Cascading Mountain Stream & Winding Hill Trail */}
          <path d="M246 140C258 176 226 198 264 232C282 248 318 250 356 242" stroke="#A9BDCE" strokeWidth="16" strokeOpacity="0.68" strokeLinecap="round" />
          <path d="M246 140C258 176 226 198 264 232C282 248 318 250 356 242" stroke="#5B7890" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M124 238C164 218 192 196 224 184C268 168 314 176 356 154" stroke="#C77F70" strokeWidth="1.9" strokeDasharray="5 4" strokeLinecap="round" />

          {/* Warm Village Hearth Glow Beside Stream */}
          <circle cx="192" cy="210" r="14" fill="#F1E3A5" fillOpacity="0.72" />
          <path d="M192 200C187 207 187 214 192 218C197 214 197 207 192 200Z" fill="#C77F70" stroke="#3B3448" strokeWidth="0.75" />

          {/* Lush Western Ghats Botanical Ferns & Wildflowers */}
          <path d="M58 250C72 214 88 184 106 158" stroke="#648A75" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M74 216C58 206 58 192 72 190C80 198 80 208 74 216Z" fill="#648A75" fillOpacity="0.82" stroke="#3B3448" strokeWidth="0.8" />
          <path d="M366 244C380 212 394 186 406 164" stroke="#648A75" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M384 206C398 206 404 194 394 186C382 188 380 198 384 206Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.75" />
          <circle cx="406" cy="164" r="5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.7" />
        </g>
      )}
    </svg>
  );
}
