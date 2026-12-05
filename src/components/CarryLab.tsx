import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass } from 'lucide-react';
import {
  CARRY_LAB_PROFILES,
  COLLECTION_WORLDS,
  CollectionKey,
  IMAGES,
  ProductPiece,
} from '../data/catalogueData';

interface CarryLabProps {
  products: ProductPiece[];
  onExploreFiltered: (collection: CollectionKey) => void;
  onInspectProduct: (product: ProductPiece) => void;
  onOpenBespokeForProfile: (profileTitle: string) => void;
}

export const CarryLab: React.FC<CarryLabProps> = ({
  products,
  onExploreFiltered,
  onInspectProduct,
  onOpenBespokeForProfile,
}) => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(CARRY_LAB_PROFILES[0].id);

  const profile =
    CARRY_LAB_PROFILES.find((p) => p.id === selectedProfileId) ?? CARRY_LAB_PROFILES[0];

  const matchedProducts = products.filter((item) =>
    item.carryProfiles.includes(profile.id)
  );

  return (
    <section
      id="carry-lab"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 text-[#16100B] md:py-32"
      style={{
        background:
          'linear-gradient(155deg, #F3EDE2 0%, #E7DDD0 52%, #DFD1BF 100%)',
      }}
    >
      {/* Warm Travertine & Photographic Depth Layer */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMAGES.travelStage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-10 mix-blend-multiply"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(200, 162, 107, 0.25) 0%, transparent 55%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#16100B]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 03 · The Carry Lab
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.08] text-[#16100B] [text-wrap:balance] sm:text-5xl">
              Begin with what matters inside.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#16100B]/75">
            Select what you carry day to day. The Carry Lab aligns compartment geometry and EXL
            collections around your essentials.
          </p>
        </div>

        {/* Open Architectural Ledger Split (Zero Nested Cards) */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Vertical Loadout Ledger */}
          <div className="divide-y divide-[#16100B]/14 border-y border-[#16100B]/14 lg:col-span-5">
            {CARRY_LAB_PROFILES.map((item, idx) => {
              const active = item.id === profile.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedProfileId(item.id)}
                  className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`pt-1 font-mono text-xs tabular-nums ${
                        active ? 'font-semibold text-[#8B4A24]' : 'text-[#16100B]/45'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <div
                        className={`font-display text-2xl transition-colors ${
                          active
                            ? 'font-semibold text-[#16100B]'
                            : 'font-medium text-[#16100B]/75 group-hover:text-[#16100B]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A3528]">{item.prompt}</p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`mt-2 h-4 w-4 shrink-0 transition-all ${
                      active
                        ? 'translate-x-0 text-[#8B4A24] opacity-100'
                        : '-translate-x-2 text-[#16100B]/30 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Open Architectural Output & Unboxed Matched Silhouettes */}
          <motion.div
            key={profile.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-7 lg:pl-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              <Compass className="h-3.5 w-3.5" />
              <span>Recommended Carry Architecture</span>
            </div>
            <h3 className="mt-3 font-display text-3xl font-semibold text-[#16100B] sm:text-4xl">
              {profile.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#16100B]/80">
              {profile.compartmentFocus}
            </p>

            <div className="mt-6">
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#16100B]/55 uppercase">
                Ideal EXL Formats
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium text-[#16100B]">
                {profile.suggestedSilhouettes.map((sil, i) => (
                  <React.Fragment key={sil}>
                    <span>{sil}</span>
                    {i < profile.suggestedSilhouettes.length - 1 && (
                      <span className="text-[#8B4A24]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-b border-[#16100B]/14 pb-8">
              {profile.recommendedCollections.map((colKey) => {
                const world = COLLECTION_WORLDS.find((w) => w.key === colKey);
                if (!world) return null;
                return (
                  <button
                    key={colKey}
                    type="button"
                    onClick={() => onExploreFiltered(colKey)}
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#16100B] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F4EFE6] uppercase transition-colors hover:bg-[#8B4A24] whitespace-nowrap"
                  >
                    <span>Explore {world.shortLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => onOpenBespokeForProfile(profile.title)}
                className="border-b border-[#16100B]/40 pb-1 text-xs font-semibold tracking-[0.14em] text-[#16100B] uppercase transition-colors hover:border-[#8B4A24] hover:text-[#8B4A24] whitespace-nowrap"
              >
                Request Custom Layout
              </button>
            </div>

            {/* Matched Silhouettes as Open Photographic Plates (No Cards Inside Cards) */}
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {matchedProducts.slice(0, 2).map((piece) => (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => onInspectProduct(piece)}
                  className="group flex flex-col text-left"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] shadow-[0_24px_48px_-14px_rgba(22,16,11,0.22)]">
                    <img
                      src={piece.galleryImages[0]}
                      alt={piece.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4">
                    <div className="text-[11px] font-semibold tracking-[0.18em] text-[#8B4A24] uppercase">
                      {piece.category}
                    </div>
                    <div className="mt-1 font-display text-2xl font-semibold text-[#16100B] group-hover:text-[#8B4A24]">
                      {piece.name}
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#4A3528]">
                      <span>Inspect specifications</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
