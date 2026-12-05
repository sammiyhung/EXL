import React, { useState } from 'react';
import { ArrowUpRight, Briefcase, ChevronDown, Menu, X } from 'lucide-react';
import { COLLECTION_WORLDS, CollectionKey } from '../data/catalogueData';
import { ExlMonogram } from './ExlMonogram';

interface CarryverseNavProps {
  enquiryCount: number;
  onOpenEnquiry: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectWorld: (world: CollectionKey) => void;
}

const DESTINATIONS = [
  { id: 'leather-chamber', label: 'Leather Chamber' },
  { id: 'bag-vault', label: 'Bag Vault' },
  { id: 'carry-lab', label: 'Carry Lab' },
  { id: 'inside-craft', label: 'Craft' },
  { id: 'product-universe', label: 'Archive' },
];

export const CarryverseNav: React.FC<CarryverseNavProps> = ({
  enquiryCount,
  onOpenEnquiry,
  onNavigateSection,
  onSelectWorld,
}) => {
  const [worldsOpen, setWorldsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleJump = (id: string) => {
    setWorldsOpen(false);
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-[#1A110B]/12 bg-[#FAF7F1]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3 md:px-12">
        {/* Zone 1: Architectural Brand Identity */}
        <button
          type="button"
          onClick={() => handleJump('carryverse-opening')}
          className="flex shrink-0 items-center gap-3 text-left whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#8B4A24]"
        >
          <ExlMonogram variant="primary" size={36} tone="bronze" />
          <span className="font-display text-lg font-semibold tracking-[0.22em] text-[#1A110B]">
            EXL
          </span>
        </button>

        {/* Zone 2: Clean Unboxed Showroom Navigation */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Carryverse Showroom Rooms"
        >
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleJump(dest.id)}
              className="group relative py-1 text-xs font-medium tracking-[0.12em] text-[#1A110B]/80 uppercase transition-colors duration-150 hover:text-[#8B4A24] whitespace-nowrap shrink-0"
            >
              <span>{dest.label}</span>
              <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#8B4A24] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}

          <button
            type="button"
            onMouseEnter={() => setWorldsOpen(true)}
            onClick={() => setWorldsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 border-b py-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
              worldsOpen
                ? 'border-[#8B4A24] text-[#8B4A24]'
                : 'border-transparent text-[#1A110B] hover:border-[#8B4A24]/50 hover:text-[#8B4A24]'
            }`}
          >
            <span>Rooms A–G</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                worldsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </nav>

        {/* Zone 3: Sharp Architectural Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleJump('custom-studio')}
            className="hidden border-b border-[#1A110B]/30 py-1 text-xs font-medium tracking-[0.12em] text-[#1A110B] uppercase transition-colors hover:border-[#8B4A24] hover:text-[#8B4A24] sm:inline-flex whitespace-nowrap shrink-0"
          >
            Custom Studio
          </button>

          <button
            type="button"
            onClick={onOpenEnquiry}
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#1A110B] px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#FAF7F1] uppercase transition-colors hover:bg-[#8B4A24] whitespace-nowrap shrink-0"
            aria-label="Open Enquiry Selection"
          >
            <Briefcase className="h-3.5 w-3.5 text-[#E6C99B]" />
            <span>Enquiry</span>
            <span className="font-mono text-[11px] tabular-nums text-[#E6C99B]">
              ({enquiryCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#1A110B]/20 text-[#1A110B] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Architectural Showroom Floorplan Index (No Boxed Grid Cards) */}
      {worldsOpen && (
        <div
          onMouseLeave={() => setWorldsOpen(false)}
          className="hidden border-t border-[#1A110B]/12 bg-[#FAF7F1] shadow-2xl lg:block"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-7 md:px-12">
            <div className="mb-5 flex items-center justify-between border-b border-[#1A110B]/10 pb-3">
              <div className="text-[11px] font-semibold tracking-[0.24em] text-[#8B4A24] uppercase">
                Showroom Directory · Enter Any Collection Room
              </div>
              <button
                type="button"
                onClick={() => setWorldsOpen(false)}
                className="text-xs font-medium text-[#1A110B]/60 hover:text-[#1A110B]"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-4 divide-x divide-[#1A110B]/10">
              {COLLECTION_WORLDS.slice(0, 4).map((world) => (
                <button
                  key={world.key}
                  type="button"
                  onClick={() => {
                    setWorldsOpen(false);
                    onSelectWorld(world.key);
                  }}
                  className="group flex flex-col justify-between px-5 py-2 text-left transition-colors first:pl-0 hover:bg-[#EFE7DA]/55"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl font-semibold text-[#1A110B] group-hover:text-[#8B4A24]">
                        {world.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8B4A24] opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A3528]">
                      {world.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 font-mono text-[11px] tabular-nums text-[#8B4A24]">
                    {world.categories.length} Categories
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-[#1A110B]/10 border-t border-[#1A110B]/10 pt-5">
              {COLLECTION_WORLDS.slice(4).map((world) => (
                <button
                  key={world.key}
                  type="button"
                  onClick={() => {
                    setWorldsOpen(false);
                    onSelectWorld(world.key);
                  }}
                  className="group flex flex-col justify-between px-5 py-2 text-left transition-colors first:pl-0 hover:bg-[#EFE7DA]/55"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xl font-semibold text-[#1A110B] group-hover:text-[#8B4A24]">
                        {world.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8B4A24] opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4A3528]">
                      {world.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 font-mono text-[11px] tabular-nums text-[#8B4A24]">
                    {world.categories.length} Categories
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Touch Navigation Sheet */}
      {mobileMenuOpen && (
        <div className="border-t border-[#1A110B]/12 bg-[#FAF7F1] px-6 py-6 shadow-2xl lg:hidden">
          <div className="divide-y divide-[#1A110B]/10">
            {[...DESTINATIONS, { id: 'custom-studio', label: 'Custom Studio' }].map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => handleJump(dest.id)}
                className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-[#1A110B] hover:text-[#8B4A24]"
              >
                <span>{dest.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8B4A24]" />
              </button>
            ))}
          </div>

          <div className="mt-5 border-t border-[#1A110B]/12 pt-4">
            <div className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Collection Rooms A–G
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {COLLECTION_WORLDS.map((world) => (
                <button
                  key={world.key}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectWorld(world.key);
                  }}
                  className="border-b border-[#1A110B]/20 pb-0.5 font-medium text-[#1A110B] hover:border-[#8B4A24] hover:text-[#8B4A24]"
                >
                  {world.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
