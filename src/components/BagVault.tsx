import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  COLLECTION_WORLDS,
  CollectionKey,
  ProductPiece,
} from '../data/catalogueData';

interface BagVaultProps {
  products: ProductPiece[];
  onInspectProduct: (product: ProductPiece) => void;
  onJumpToCatalogue: (collection: CollectionKey) => void;
}

export const BagVault: React.FC<BagVaultProps> = ({
  products,
  onInspectProduct,
  onJumpToCatalogue,
}) => {
  const vaultWorlds = COLLECTION_WORLDS;
  const [activeWorldKey, setActiveWorldKey] = useState<CollectionKey>('womens');
  const activeWorld =
    vaultWorlds.find((w) => w.key === activeWorldKey) ?? vaultWorlds[0];

  const vaultPieces = products.filter((p) => p.collection === activeWorldKey);
  const orbitPool = vaultPieces.length > 0 ? vaultPieces : products.slice(0, 4);
  const [spotlightId, setSpotlightId] = useState<string>(orbitPool[0]?.id ?? '');

  const spotlightPiece =
    orbitPool.find((p) => p.id === spotlightId) ?? orbitPool[0] ?? products[0];

  const handleSelectWorld = (key: CollectionKey) => {
    setActiveWorldKey(key);
    const matching = products.filter((p) => p.collection === key);
    if (matching[0]) {
      setSpotlightId(matching[0].id);
    }
  };

  return (
    <section
      id="bag-vault"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 md:py-32"
    >
      {/* Dynamic Spatial Environment Backdrop Morphing with Selected Collection Room */}
      <div className="pointer-events-none absolute inset-0 transition-opacity duration-500">
        <img
          src={activeWorld.backdropImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-22 transition-all duration-700"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${activeWorld.accentTone}`}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 72% 45%, rgba(255, 251, 245, 0.55) 0%, rgba(240, 230, 214, 0.78) 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Room Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 02 · The Bag Vault
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-[#1A110B] [text-wrap:balance] sm:text-5xl">
              Step inside seven distinct carry compartments.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A3528]">
            Each vault chamber shifts atmosphere and architecture to match its collection—from
            sculpted women&apos;s silhouettes to configurable specialty equipment cases.
          </p>
        </div>

        {/* Unboxed Hairline Architectural Room Switcher */}
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#1A110B]/15 pb-3">
          {vaultWorlds.map((world) => {
            const active = world.key === activeWorldKey;
            return (
              <button
                key={world.key}
                type="button"
                onClick={() => handleSelectWorld(world.key)}
                className={`relative pb-3 text-xs tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'font-semibold text-[#1A110B]'
                    : 'font-medium text-[#4A3528]/75 hover:text-[#1A110B]'
                }`}
              >
                <span>{world.shortLabel}</span>
                {active && (
                  <span className="absolute right-0 -bottom-px left-0 h-[2px] bg-[#8B4A24]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Open Gallery Showcase (Zero Container Cards) */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Open Wall Narrative & Typographic Category Index */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
                {activeWorld.label}
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1A110B] sm:text-4xl">
                {activeWorld.subtitle}
              </h3>

              {activeWorld.note && (
                <p className="mt-5 border-y border-[#8B4A24]/25 py-3 text-xs leading-relaxed text-[#4A3528]">
                  {activeWorld.note}
                </p>
              )}

              {/* Unboxed typographic category constellation */}
              <div className="mt-8">
                <div className="text-[11px] font-semibold tracking-[0.22em] text-[#4A3528]/75 uppercase">
                  Formats in this Compartment
                </div>
                <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1.5 text-xs leading-relaxed text-[#1A110B]">
                  {activeWorld.categories.slice(0, 14).map((cat, index) => (
                    <React.Fragment key={cat}>
                      <span>{cat}</span>
                      {index < Math.min(13, activeWorld.categories.length - 1) && (
                        <span className="text-[#8B4A24]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                  {activeWorld.categories.length > 14 && (
                    <span className="font-semibold text-[#8B4A24]">
                      +{activeWorld.categories.length - 14} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#1A110B]/15 pt-6">
              <button
                type="button"
                onClick={() => onJumpToCatalogue(activeWorld.key)}
                className="group inline-flex items-center gap-2.5 rounded-[2px] bg-[#1A110B] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#FAF7F1] uppercase transition-colors hover:bg-[#8B4A24] whitespace-nowrap shrink-0"
              >
                <span>Open Full Compartment</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <span className="font-mono text-xs tabular-nums text-[#4A3528]">
                {activeWorld.categories.length} Categories
              </span>
            </div>
          </div>

          {/* Right: Overlapping Sculptural Product Display + Open Orbit Strip */}
          <div className="lg:col-span-7">
            {spotlightPiece && (
              <motion.div
                key={spotlightPiece.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="relative"
              >
                {/* Floating Product Photograph overlapping architectural backdrop plate */}
                <div className="grid items-end gap-8 md:grid-cols-12">
                  <div
                    onClick={() => onInspectProduct(spotlightPiece)}
                    className="group relative cursor-pointer md:col-span-8"
                  >
                    <div
                      className="pointer-events-none absolute -top-4 -right-4 bottom-6 left-6 border border-[#8B4A24]/30"
                      aria-hidden="true"
                    />
                    <div className="relative overflow-hidden bg-[#EAE0D0] shadow-[0_32px_64px_-16px_rgba(26,17,11,0.34)]">
                      <img
                        src={spotlightPiece.galleryImages[0] ?? activeWorld.backdropImage}
                        alt={spotlightPiece.name}
                        referrerPolicy="no-referrer"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Open Asymmetric Spec Caption overlapping beside image */}
                  <div className="md:col-span-4 md:pb-4">
                    <div className="text-[11px] font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
                      {spotlightPiece.category}
                    </div>
                    <h4 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#1A110B] sm:text-3xl">
                      {spotlightPiece.name}
                    </h4>
                    <p className="mt-3 text-xs leading-relaxed text-[#4A3528]">
                      {spotlightPiece.description}
                    </p>
                    <div className="mt-4 text-xs text-[#4A3528]/85">
                      {spotlightPiece.availableColours.join(' / ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(spotlightPiece)}
                      className="group mt-6 inline-flex items-center gap-2 border-b border-[#1A110B] pb-1 text-xs font-semibold tracking-[0.16em] text-[#1A110B] uppercase transition-colors hover:border-[#8B4A24] hover:text-[#8B4A24] whitespace-nowrap"
                    >
                      <span>Expand Product Stage</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Unboxed Horizontal Floor Track Selector */}
            <div className="mt-10 border-t border-[#1A110B]/15 pt-5">
              <div className="mb-4 text-[11px] font-semibold tracking-[0.22em] text-[#4A3528]/75 uppercase">
                Gallery Pedestal · Select Silhouette
              </div>
              <div className="grid divide-y divide-[#1A110B]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {products.slice(0, 3).map((item, idx) => {
                  const selected = spotlightPiece?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpotlightId(item.id)}
                      className={`group flex items-center gap-3 py-3 text-left transition-colors sm:px-4 sm:py-1 sm:first:pl-0 sm:last:pr-0 ${
                        selected ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.galleryImages[0]}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-14 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-[#8B4A24]">0{idx + 1}</div>
                        <div
                          className={`truncate text-xs ${
                            selected ? 'font-semibold text-[#1A110B]' : 'font-medium text-[#4A3528]'
                          }`}
                        >
                          {item.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
