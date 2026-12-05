import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/catalogueData';
import { ExlMonogram } from './ExlMonogram';

interface MaterialStudy {
  id: string;
  title: string;
  subtitle: string;
  finishNote: string;
  image: string;
  swatchStyle: string;
}

const MATERIAL_STUDIES: MaterialStudy[] = [
  {
    id: 'pebble-grain',
    title: 'Full-Grain Pebbled Hide',
    subtitle: 'Tactile surface depth',
    finishNote:
      'Chosen for natural grain topography, structured silhouette retention, and supple hand-feel.',
    image: IMAGES.chamber,
    swatchStyle: 'linear-gradient(135deg, #8B4A24 0%, #3E2112 100%)',
  },
  {
    id: 'waxed-stitch',
    title: 'Waxed Linen Saddle Stitch',
    subtitle: 'Reinforced seam tension',
    finishNote:
      'Angled stitch geometry locks panels together under daily weight without cutting the hide fibres.',
    image: IMAGES.stitchMacro,
    swatchStyle: 'linear-gradient(135deg, #C8A26B 0%, #6D4B28 100%)',
  },
  {
    id: 'brushed-brass',
    title: 'Brushed Champagne Hardware',
    subtitle: 'Architectural metal accents',
    finishNote:
      'Directionally brushed metal clasps, D-rings, and base studs stamped with the EXL emblem.',
    image: IMAGES.womensBag,
    swatchStyle: 'linear-gradient(135deg, #E7CFA5 0%, #99733F 100%)',
  },
  {
    id: 'burnished-edge',
    title: 'Layered Burnished Edges',
    subtitle: 'Sealed architectural profile',
    finishNote:
      'Smoothed, pigmented, and sealed cut edges that preserve crisp lines along gussets and straps.',
    image: IMAGES.mensPair,
    swatchStyle: 'linear-gradient(135deg, #2A1A12 0%, #0D0907 100%)',
  },
];

export const InsideTheCraft: React.FC = () => {
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MATERIAL_STUDIES[0].id);
  const current =
    MATERIAL_STUDIES.find((m) => m.id === selectedMaterialId) ?? MATERIAL_STUDIES[0];

  return (
    <section
      id="inside-craft"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(160deg, #EFE7DA 0%, #F7F3EB 52%, #E8DDD0 100%)',
      }}
    >
      {/* Subtle Animated SVG Saddle-Stitch Architectural Path */}
      <svg
        className="pointer-events-none absolute top-0 left-0 h-full w-full opacity-25"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M-40 160 C 320 60, 620 260, 960 140 C 1220 50, 1380 180, 1500 120"
          stroke="#9A7039"
          strokeWidth="1.5"
          strokeDasharray="10 10"
          initial={{ pathLength: 0.2, opacity: 0.35 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M-40 560 C 280 480, 680 640, 1020 520 C 1240 440, 1380 540, 1500 500"
          stroke="#8B4A24"
          strokeWidth="1.5"
          strokeDasharray="8 12"
          initial={{ pathLength: 0.2, opacity: 0.35 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.1, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Unboxed Full-Width Material Workbench Stage */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 04 · Inside the Craft &amp; Brand Mark
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-[#1A110B] [text-wrap:balance] sm:text-5xl">
              EXL — Carry Your World.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A3528]">
              From everyday essentials to professional equipment, personal accessories and travel
              companions, EXL creates carrying solutions that combine thoughtful design,
              functionality and distinctive craftsmanship.
            </p>

            {/* Frameless Edge-to-Edge Material Plate + Hairline Selector Bar */}
            <div className="mt-10">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#1A110B] shadow-[0_28px_60px_-16px_rgba(26,17,11,0.28)]">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0A]/88 via-[#120D0A]/25 to-transparent" />
                <div className="absolute right-6 bottom-5 left-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <div className="text-xs tracking-[0.2em] text-[#E6C99B] uppercase">
                      {current.subtitle}
                    </div>
                    <div className="mt-1 font-display text-2xl font-medium text-[#FAF7F1] sm:text-3xl">
                      {current.title}
                    </div>
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-[#FAF7F1]/85">
                    {current.finishNote}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[#1A110B]/14 border-b border-[#1A110B]/14 sm:grid-cols-4">
                {MATERIAL_STUDIES.map((study) => {
                  const active = study.id === selectedMaterialId;
                  return (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => setSelectedMaterialId(study.id)}
                      className={`relative flex items-center gap-3 px-4 py-4 text-left transition-colors ${
                        active ? 'bg-[#FAF7F1]/75 font-semibold' : 'hover:bg-[#FAF7F1]/45'
                      }`}
                    >
                      <span
                        className="h-5 w-5 shrink-0 rounded-[2px] border border-[#1A110B]/25"
                        style={{ background: study.swatchStyle }}
                      />
                      <span className="truncate text-xs text-[#1A110B]">
                        {study.title.split(' ')[0]} {study.title.split(' ')[1]}
                      </span>
                      {active && (
                        <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#8B4A24]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Open EXL Monogram Identity Wall (Zero Outer Card Wrapper) */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#1A110B]/14 lg:pl-10">
            <div className="text-xs font-semibold tracking-[0.22em] text-[#8B4A24] uppercase">
              Architectural Identity System
            </div>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#1A110B]">
              The Interlocked EXL Mark
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4A3528]">
              Engineered as a shared structural chassis where the central X bridges E and L—built to
              stamp leather hides, cast solid bag clasps, and scale down to a 16px favicon.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {/* 1. Primary Metallic Hardware Specimen */}
              <div className="flex flex-col items-center justify-center rounded-[2px] bg-[#1A110B] p-6 text-center">
                <ExlMonogram variant="primary" size={64} tone="champagne" />
                <span className="mt-3 text-[11px] tracking-wide text-[#FAF7F1]/75">
                  Primary Hardware Emblem
                </span>
              </div>

              {/* 2. Blind-Embossed Leather Stamp Specimen */}
              <div
                className="flex flex-col items-center justify-center rounded-[2px] p-6 text-center shadow-inner"
                style={{
                  background: 'linear-gradient(145deg, #8B4A24 0%, #5B2E14 100%)',
                }}
              >
                <ExlMonogram variant="monochrome" size={64} tone="embossed" />
                <span className="mt-3 text-[11px] tracking-wide text-[#FAF7F1]/85">
                  Blind-Embossed Leather Stamp
                </span>
              </div>

              {/* 3. Full Brand Lockup Plaque */}
              <div className="col-span-2 flex flex-col items-center justify-center rounded-[2px] border border-[#1A110B]/15 bg-[#FFFFFF] px-5 py-6">
                <ExlMonogram variant="lockup" size={48} tone="espresso" />
                <span className="mt-4 text-center text-[11px] text-[#4A3528]">
                  Full House Lockup · Exceptional Leather Apparels
                </span>
              </div>

              {/* 4. Simplified Favicon / Seal Hairline Strip */}
              <div className="col-span-2 flex items-center justify-between border-y border-[#1A110B]/15 py-4">
                <div className="flex items-center gap-3.5">
                  <ExlMonogram variant="favicon" size={38} />
                  <div>
                    <div className="text-xs font-semibold text-[#1A110B]">
                      Simplified Icon &amp; Product Pin
                    </div>
                    <div className="text-[11px] text-[#4A3528]">
                      Legible from 16px favicon to zipper puller
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
