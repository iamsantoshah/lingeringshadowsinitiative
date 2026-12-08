'use client';

import React, { useId, useState } from 'react';
import { ArrowDownRight, Compass, MapPin } from 'lucide-react';
import { DISPATCHES, type DispatchId } from './globetrotting-data';

const ROUTE_SEGMENTS: { from: DispatchId; to: DispatchId; d: string }[] = [
  {
    from: 'delhi-parchaayi',
    to: 'assam-tribunals',
    d: 'M486 212C528 202 562 206 598 218',
  },
  {
    from: 'assam-tribunals',
    to: 'geneva-csw',
    d: 'M598 218C496 154 368 142 256 158',
  },
  {
    from: 'geneva-csw',
    to: 'nottingham-uk',
    d: 'M256 158C226 138 198 122 174 102',
  },
  {
    from: 'delhi-parchaayi',
    to: 'coimbatore-ghats',
    d: 'M486 212C472 250 482 284 504 318',
  },
  {
    from: 'delhi-parchaayi',
    to: 'geneva-csw',
    d: 'M486 212C404 182 326 170 256 158',
  },
];

export default function FieldRouteLedger() {
  const uid = useId().replace(/:/g, '');
  const [activeId, setActiveId] = useState<DispatchId>('delhi-parchaayi');
  const activeDispatch = DISPATCHES.find((d) => d.id === activeId) || DISPATCHES[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left 7 Cols: Illustrated Cartographic Watercolor Map */}
        <div className="lg:col-span-7 flex flex-col justify-between journal-sheet rounded-2xl p-4 sm:p-6 border-dusty/55 bg-paper-white">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-paper-edge">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-sage-forest" />
              <span className="font-hand text-sm sm:text-base text-sage-ink">
                Cartographic Route Folio · Five Field Stations
              </span>
            </div>
            <span className="font-hand text-xs text-umber">
              Select a numbered waypoint to inspect coordinates
            </span>
          </div>

          {/* Interactive Map Canvas */}
          <div className="relative w-full aspect-[9/5] rounded-xl overflow-hidden border border-paper-edge/90 bg-paper-ivory">
            <svg
              viewBox="0 0 720 400"
              fill="none"
              className="w-full h-full block"
              aria-hidden="true"
            >
              <defs>
                <filter id={`map-wc-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" />
                  <feDisplacementMap in="SourceGraphic" scale="8" />
                </filter>
              </defs>

              {/* Soft Ocean & Sky Wash */}
              <rect width="720" height="400" fill="#FCFBF8" />
              <ellipse cx="360" cy="200" rx="340" ry="175" fill="#EEF3F7" fillOpacity="0.68" />
              <ellipse cx="145" cy="265" rx="140" ry="92" fill="#A9BDCE" fillOpacity="0.24" filter={`url(#map-wc-${uid})`} />
              <ellipse cx="355" cy="285" rx="145" ry="74" fill="#A9BDCE" fillOpacity="0.22" filter={`url(#map-wc-${uid})`} />

              {/* Cartographic Latitude / Longitude Graticule */}
              <g stroke="#8580A8" strokeWidth="0.55" strokeDasharray="3 6" opacity="0.42">
                <path d="M24 88C240 72 480 72 696 88" />
                <path d="M24 172C240 158 480 158 696 172" />
                <path d="M24 256C240 246 480 246 696 256" />
                <path d="M24 338C240 330 480 330 696 338" />
                <path d="M140 20L124 380" />
                <path d="M285 20L278 380" />
                <path d="M438 20L442 380" />
                <path d="M585 20L598 380" />
              </g>

              {/* Europe / UK Watercolor Landmass Wash (Not to scale — editorial atlas) */}
              <path
                d="M128 66C152 52 192 56 208 82C222 104 202 128 172 132C146 136 122 112 128 66Z"
                fill="#D8C9E8"
                fillOpacity="0.48"
                filter={`url(#map-wc-${uid})`}
              />
              <path
                d="M196 136C240 120 302 126 338 154C364 174 334 204 282 204C236 204 184 176 196 136Z"
                fill="#F1D5CB"
                fillOpacity="0.48"
                filter={`url(#map-wc-${uid})`}
              />

              {/* South Asia / India Watercolor Landmass Wash */}
              <path
                d="M428 164C474 146 544 152 608 178C648 194 646 238 604 252C566 264 552 292 532 332C516 364 488 358 474 322C456 274 424 236 416 202C412 184 416 170 428 164Z"
                fill="#DCEBE1"
                fillOpacity="0.72"
                filter={`url(#map-wc-${uid})`}
              />
              <path
                d="M454 188C494 176 544 182 578 208C596 222 574 268 534 304C504 330 478 292 464 254C452 222 440 198 454 188Z"
                fill="#F1E3A5"
                fillOpacity="0.36"
                filter={`url(#map-wc-${uid})`}
              />

              {/* Subtle Ink Shoreline & Ridge Contours */}
              <path
                d="M148 76C168 68 188 76 192 94C194 108 178 122 162 118"
                stroke="#8580A8"
                strokeWidth="0.9"
                opacity="0.65"
              />
              <path
                d="M214 146C248 136 292 142 318 164"
                stroke="#8580A8"
                strokeWidth="0.9"
                opacity="0.6"
              />
              <path
                d="M446 174C490 162 544 168 604 196C626 206 626 228 602 238C568 252 544 282 520 330C508 350 494 342 484 316C468 272 446 242 436 204"
                stroke="#648A75"
                strokeWidth="1.05"
                opacity="0.7"
              />

              {/* Small Illustrated Map Vignettes Near Stations */}
              {/* Nottingham Tower */}
              <g transform="translate(136, 78)" opacity="0.82">
                <rect x="4" y="8" width="12" height="14" fill="#FFFFFF" stroke="#3B3448" strokeWidth="0.8" />
                <path d="M2 8L10 1L18 8Z" fill="#B3A5D2" stroke="#3B3448" strokeWidth="0.8" />
              </g>
              {/* Geneva / Alps Peak & Arch */}
              <g transform="translate(274, 146)" opacity="0.82">
                <path d="M0 16L10 4L18 14L26 6L34 16Z" fill="#D8C9E8" stroke="#3B3448" strokeWidth="0.8" />
              </g>
              {/* Delhi Arch Silhouette */}
              <g transform="translate(450, 192)" opacity="0.82">
                <path d="M2 18V7C2 2 14 2 14 7V18Z" fill="#F1D5CB" stroke="#3B3448" strokeWidth="0.8" />
              </g>
              {/* Assam River Hills */}
              <g transform="translate(612, 198)" opacity="0.82">
                <path d="M0 12C8 6 18 16 28 10" stroke="#5B7890" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M2 8L10 2L18 8" stroke="#648A75" strokeWidth="0.9" fill="none" />
              </g>
              {/* Western Ghats Peaks */}
              <g transform="translate(524, 306)" opacity="0.85">
                <path d="M0 16L8 4L16 14L24 6L32 16Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.8" />
              </g>

              {/* Dashed Connecting Route Lines */}
              {ROUTE_SEGMENTS.map((seg) => {
                const isConnected = seg.from === activeId || seg.to === activeId;
                return (
                  <path
                    key={`${seg.from}-${seg.to}`}
                    d={seg.d}
                    stroke={isConnected ? '#C77F70' : '#8580A8'}
                    strokeWidth={isConnected ? '2.2' : '1.4'}
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                    opacity={isConnected ? 0.95 : 0.52}
                  />
                );
              })}

              {/* Compass Rose (Bottom Left) */}
              <g transform="translate(76, 326)">
                <circle cx="0" cy="0" r="24" fill="#FFFFFF" fillOpacity="0.88" stroke="#8580A8" strokeWidth="0.9" />
                <path d="M0 -28L5.5 -5.5L28 0L5.5 5.5L0 28L-5.5 5.5L-28 0L-5.5 -5.5Z" fill="#F1E3A5" stroke="#3B3448" strokeWidth="0.85" />
                <circle cx="0" cy="0" r="2.8" fill="#C77F70" />
              </g>

              {/* Subtle Botanical Sprig (Bottom Right) */}
              <g transform="translate(620, 314)">
                <path d="M12 52C26 32 42 18 58 6" stroke="#648A75" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M30 34C18 28 18 16 29 14C36 20 36 28 30 34Z" fill="#A9C8B2" stroke="#3B3448" strokeWidth="0.7" />
                <circle cx="58" cy="6" r="4.5" fill="#E8B8C6" stroke="#3B3448" strokeWidth="0.65" />
              </g>
            </svg>

            {/* Interactive Accessible Station Markers */}
            {DISPATCHES.map((d) => {
              const isSelected = d.id === activeId;
              const leftPct = (d.mapPoint.x / 720) * 100;
              const topPct = (d.mapPoint.y / 400) * 100;
              const labelPosClass = {
                left: 'right-full mr-2 top-1/2 -translate-y-1/2 text-right',
                right: 'left-full ml-2 top-1/2 -translate-y-1/2 text-left',
                top: 'bottom-full mb-1.5 left-1/2 -translate-x-1/2 text-center',
                bottom: 'top-full mt-1.5 left-1/2 -translate-x-1/2 text-center',
              }[d.mapPoint.labelAnchor];

              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveId(d.id)}
                  onMouseEnter={() => setActiveId(d.id)}
                  onFocus={() => setActiveId(d.id)}
                  aria-pressed={isSelected}
                  aria-label={`Waypoint ${d.number}: ${d.waypointLabel} (${d.coordinates})`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none z-10"
                >
                  <span
                    className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 text-[11px] sm:text-xs font-sans font-semibold transition-all shadow-sm ${
                      isSelected
                        ? 'bg-charcoal text-paper-white border-paper-white scale-110 ring-4 ring-lavender/70'
                        : 'bg-paper-white text-charcoal border-sage-forest hover:scale-105'
                    }`}
                  >
                    {d.number}
                  </span>

                  <span
                    className={`hidden sm:block absolute whitespace-nowrap px-2 py-0.5 rounded-md border text-[11px] font-hand transition-all pointer-events-none ${labelPosClass} ${
                      isSelected
                        ? 'bg-paper-white/95 border-lavender-periwinkle text-charcoal shadow-sm font-medium'
                        : 'bg-paper-white/80 border-paper-edge/80 text-charcoal-soft'
                    }`}
                  >
                    {d.date}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Waypoint Cartographic Preview Strip */}
          <div className="mt-4 pt-3.5 border-t border-paper-edge flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-hand text-umber">
                <span className="text-lavender-ink font-medium">
                  Waypoint
                  {' '}
                  {activeDispatch.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeDispatch.coordinates}</span>
              </div>
              <p className="font-serif text-lg font-medium text-charcoal leading-snug">
                {activeDispatch.waypointLabel}
                {' — '}
                <span className="italic font-normal text-charcoal-soft">
                  {activeDispatch.tagline}
                </span>
              </p>
            </div>

            <a
              href={`#${activeDispatch.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage-mint/70 hover:bg-sage-forest hover:text-paper-white border border-sage/75 text-sage-ink text-xs font-sans font-medium transition-colors shrink-0 w-fit"
            >
              <span>Read Dispatch</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right 5 Cols: Hand-Ruled Five Waypoints Ledger */}
        <aside className="lg:col-span-5 rounded-2xl bg-paper-white border border-dusty/55 p-6 sm:p-8 shadow-paper flex flex-col justify-between space-y-6">
          <div className="border-b border-paper-edge pb-4 space-y-1">
            <span className="font-hand text-sm sm:text-base text-dusty-ink block">
              Field Route Ledger
            </span>
            <h2 className="font-serif text-3xl font-medium text-charcoal">
              Five Waypoints
            </h2>
            <p className="text-xs font-sans text-umber">
              Follow the numbered stations below to inspect coordinates or jump straight to each
              {' '}
              field dispatch.
            </p>
          </div>

          <ol className="space-y-3 relative before:content-[''] before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-px before:border-l before:border-dashed before:border-dusty/70">
            {DISPATCHES.map((d) => {
              const isSelected = d.id === activeId;
              return (
                <li key={d.id} className="relative pl-10">
                  <button
                    type="button"
                    onClick={() => setActiveId(d.id)}
                    aria-pressed={isSelected}
                    aria-label={`Highlight ${d.waypointLabel} on route map`}
                    className={`absolute left-0 top-2.5 w-8 h-8 rounded-full border-2 text-xs font-sans font-semibold flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-violet ${
                      isSelected
                        ? 'bg-charcoal text-paper-white border-lavender-periwinkle'
                        : 'bg-paper-white text-charcoal border-sage-forest hover:bg-sage-mint/45'
                    }`}
                  >
                    {d.number}
                  </button>

                  <div
                    className={`rounded-xl border p-3.5 transition-all ${
                      isSelected
                        ? 'bg-paper-ivory border-lavender-periwinkle/80 shadow-sm'
                        : 'bg-paper-white border-paper-edge hover:border-dusty/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-hand text-xs sm:text-sm text-umber">
                        {d.stop}
                        {' · '}
                        {d.coordinates}
                      </span>
                      <a
                        href={`#${d.id}`}
                        className="group inline-flex items-center gap-1 text-[11px] font-sans font-medium text-lavender-ink hover:text-charcoal shrink-0"
                      >
                        <span className="ink-underline">Dispatch</span>
                        <ArrowDownRight className="w-3 h-3 shrink-0" />
                      </a>
                    </div>

                    <a
                      href={`#${d.id}`}
                      onMouseEnter={() => setActiveId(d.id)}
                      onFocus={() => setActiveId(d.id)}
                      className="block mt-0.5 font-serif text-lg font-medium text-charcoal hover:text-lavender-ink transition-colors"
                    >
                      {d.waypointLabel}
                    </a>

                    <p className="text-xs font-sans text-charcoal-soft flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3 h-3 text-sage-forest shrink-0" />
                      <span>{d.title}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="font-hand text-xs text-umber pt-2 border-t border-paper-edge">
            Cartographic coordinates preserved from LSI’s published field ledger.
          </p>
        </aside>
      </div>
    </div>
  );
}
