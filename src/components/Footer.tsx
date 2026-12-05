import React from 'react';
import { ExlMonogram } from './ExlMonogram';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onReplayIntro }) => {
  return (
    <footer
      className="border-t border-[#1A110B]/15 py-16 text-[#1A110B]"
      style={{
        background: 'linear-gradient(180deg, #EFE7DA 0%, #E3D7C4 100%)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Lockup & Positioning */}
          <div className="md:col-span-5">
            <ExlMonogram variant="lockup" size={54} tone="espresso" />
            <p className="mt-5 font-display text-2xl font-semibold text-[#1A110B]">
              EXL — Carry Your World.
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#4A3528]">
              From everyday essentials to professional equipment, personal accessories and travel
              companions, EXL creates carrying solutions that combine thoughtful design,
              functionality and distinctive craftsmanship.
            </p>
          </div>

          {/* Carryverse Destinations */}
          <div className="md:col-span-3">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Carryverse
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A3528]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('carryverse-opening')}
                  className="hover:text-[#1A110B]"
                >
                  360° Bag Stage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('leather-chamber')}
                  className="hover:text-[#1A110B]"
                >
                  The Leather Chamber
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('bag-vault')}
                  className="hover:text-[#1A110B]"
                >
                  The Bag Vault
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('carry-lab')}
                  className="hover:text-[#1A110B]"
                >
                  The Carry Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('product-universe')}
                  className="hover:text-[#1A110B]"
                >
                  Catalogue Universe
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('custom-studio')}
                  className="hover:text-[#1A110B]"
                >
                  EXL Custom Studio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="border-b border-[#8B4A24]/40 pb-0.5 text-xs font-semibold tracking-wider text-[#8B4A24] uppercase hover:text-[#1A110B]"
                >
                  Replay Brand Film
                </button>
              </li>
            </ul>
          </div>

          {/* Editable Brand Contact & Social Channels */}
          <div className="md:col-span-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Atelier Concierge &amp; Channels
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-[#4A3528]">
              <div>
                <span className="font-medium text-[#1A110B]">Email: </span>
                <a
                  href="mailto:concierge@exlleather.example"
                  className="hover:text-[#8B4A24]"
                >
                  concierge@exlleather.example
                </a>
              </div>
              <div>
                <span className="font-medium text-[#1A110B]">Showroom: </span>
                <span>Flagship Atelier Address (Editable Brand Details)</span>
              </div>
              <div>
                <span className="font-medium text-[#1A110B]">Direct Line / WhatsApp: </span>
                <span>Available via Custom Studio &amp; Enquiry Tray</span>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-[#8B4A24]">
                <a href="#custom-studio" className="hover:underline">
                  Instagram
                </a>
                <a href="#custom-studio" className="hover:underline">
                  LinkedIn
                </a>
                <a href="#custom-studio" className="hover:underline">
                  Pinterest
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1A110B]/12 pt-6 text-xs text-[#4A3528] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} EXL — Exceptional Leather Apparels. All rights reserved.</span>
          <span>Specifications &amp; bespoke commissions confirmed directly with the EXL atelier.</span>
        </div>
      </div>
    </footer>
  );
};
