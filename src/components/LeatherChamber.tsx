import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES, LEATHER_CHAMBER_HOTSPOTS } from '../data/catalogueData';

export const LeatherChamber: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(LEATHER_CHAMBER_HOTSPOTS[0].id);
  const activeHotspot =
    LEATHER_CHAMBER_HOTSPOTS.find((h) => h.id === activeId) ?? LEATHER_CHAMBER_HOTSPOTS[0];

  return (
    <section
      id="leather-chamber"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(180deg, #F6F1E7 0%, #EDE3D3 52%, #F4EDE1 100%)',
      }}
    >
      {/* Atmospheric Leather Atelier Texture Layer */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMAGES.chamber}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-12 mix-blend-multiply"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 25% 35%, rgba(200, 162, 107, 0.24) 0%, rgba(244, 237, 225, 0.88) 72%)',
          }}
        />
      </div>

      {/* Room Header */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A110B]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 01 · The Leather Chamber
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-[#1A110B] [text-wrap:balance] sm:text-5xl">
              Tactile architecture built from the seam outward.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A3528]">
            Inspect the anatomy of an EXL construction. Select any brass marker across the leather
            slab to examine stitch tension, edge burnishing, and cast hardware.
          </p>
        </div>
      </div>

      {/* Edge-to-Edge Asymmetric Split-Room Installation (Unboxed) */}
      <div className="relative z-10 mt-12 grid items-stretch lg:grid-cols-12">
        {/* Left: Edge-bleed full-height macro leather wall */}
        <div className="relative min-h-[380px] overflow-hidden bg-[#1A110B] shadow-[0_28px_60px_-15px_rgba(26,17,11,0.3)] lg:col-span-7 lg:min-h-[540px]">
          <img
            src={IMAGES.stitchMacro}
            alt="EXL Macro Leather Seam, Waxed Stitching, and Brushed Brass Buckle"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0A]/75 via-transparent to-[#120D0A]/25" />

          {/* Sharp Architectural Brass Crosshair Hotspots */}
          {LEATHER_CHAMBER_HOTSPOTS.map((spot, idx) => {
            const isSelected = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                aria-label={`Inspect ${spot.title}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-[#E6C99B]"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-[2px] border font-mono text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'scale-110 border-[#FAF7F1] bg-[#FAF7F1] text-[#1A110B] shadow-[0_0_24px_rgba(250,247,241,0.7)]'
                      : 'border-[#E6C99B]/80 bg-[#1A110B]/85 text-[#FAF7F1] hover:scale-105 hover:bg-[#8B4A24]'
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}

          {/* Bottom Caption Strip inside Macro Viewport */}
          <div className="pointer-events-none absolute right-6 bottom-5 left-6 flex items-center justify-between border-t border-[#FAF7F1]/20 pt-3 text-xs text-[#FAF7F1]/90">
            <span className="tracking-wider uppercase">{activeHotspot.specLabel}</span>
            <span className="font-mono tabular-nums text-[#E8C996]">
              Point 0{LEATHER_CHAMBER_HOTSPOTS.findIndex((h) => h.id === activeId) + 1} / 0
              {LEATHER_CHAMBER_HOTSPOTS.length}
            </span>
          </div>
        </div>

        {/* Right: Open Wall Commentary & Hairline Index (No Enclosed Card Box) */}
        <div className="flex flex-col justify-between px-6 py-10 md:px-12 lg:col-span-5 lg:py-4 lg:pr-14 lg:pl-14">
          <div>
            <div className="text-xs font-semibold tracking-[0.22em] text-[#8B4A24] uppercase">
              {activeHotspot.specLabel}
            </div>

            <motion.div
              key={activeHotspot.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="mt-3 font-display text-3xl font-semibold text-[#1A110B] sm:text-4xl">
                {activeHotspot.title}
              </h3>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#4A3528]">
                {activeHotspot.detail}
              </p>
            </motion.div>
          </div>

          {/* Open Architectural Hairline List */}
          <div className="mt-10 divide-y divide-[#1A110B]/14 border-y border-[#1A110B]/14">
            {LEATHER_CHAMBER_HOTSPOTS.map((spot, idx) => {
              const active = spot.id === activeId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveId(spot.id)}
                  className={`group flex w-full items-center justify-between py-4 text-left transition-colors ${
                    active ? 'text-[#1A110B]' : 'text-[#4A3528] hover:text-[#1A110B]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'font-semibold text-[#8B4A24]' : 'text-[#4A3528]/65'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className={`truncate text-sm ${active ? 'font-semibold' : 'font-normal'}`}>
                      {spot.title}
                    </span>
                  </div>
                  <span
                    className={`ml-4 h-px transition-all duration-200 ${
                      active ? 'w-8 bg-[#8B4A24]' : 'w-3 bg-[#1A110B]/20 group-hover:w-6'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
