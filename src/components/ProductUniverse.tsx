import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COLLECTION_WORLDS,
  CollectionKey,
  IMAGES,
  ProductPiece,
} from '../data/catalogueData';
import { ExlSelect } from './ExlSelect';

interface ProductUniverseProps {
  products: ProductPiece[];
  activeCollection: CollectionKey | 'all';
  onChangeCollection: (col: CollectionKey | 'all') => void;
  onInspectProduct: (product: ProductPiece) => void;
  onAddEnquiry: (product: ProductPiece) => void;
  onSaveProduct: (piece: ProductPiece) => void;
  onResetCatalogue: () => void;
  onOpenCustomForCategory: (categoryName: string) => void;
}

export const ProductUniverse: React.FC<ProductUniverseProps> = ({
  products,
  activeCollection,
  onChangeCollection,
  onInspectProduct,
  onAddEnquiry,
  onSaveProduct,
  onResetCatalogue,
  onOpenCustomForCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [managerOpen, setManagerOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const [draftName, setDraftName] = useState('');
  const [draftCollection, setDraftCollection] = useState<CollectionKey>('womens');
  const [draftCategory, setDraftCategory] = useState('Luxury handbags');
  const [draftDescription, setDraftDescription] = useState('');
  const [draftColours, setDraftColours] = useState('Warm Cognac, Deep Espresso');
  const [draftMaterial, setDraftMaterial] = useState('Confirmed on enquiry');
  const [draftDimensions, setDraftDimensions] = useState('Configurable');
  const [draftPrice, setDraftPrice] = useState('Available on Enquiry');
  const [draftAvailability, setDraftAvailability] = useState<ProductPiece['availability']>(
    'Configurable on Order'
  );

  const activeWorld = useMemo(
    () => COLLECTION_WORLDS.find((w) => w.key === activeCollection) ?? null,
    [activeCollection]
  );

  const availableCategories = useMemo(() => {
    if (activeWorld) return activeWorld.categories;
    return Array.from(new Set(COLLECTION_WORLDS.flatMap((w) => w.categories)));
  }, [activeWorld]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (activeCollection !== 'all' && item.collection !== activeCollection) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.availableColours.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [products, activeCollection, selectedCategory, searchQuery]);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    if (!carouselRef.current) return;
    const step = 420;
    carouselRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleCreatePiece = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim()) return;
    const world = COLLECTION_WORLDS.find((w) => w.key === draftCollection);
    const newPiece: ProductPiece = {
      id: `exl-custom-${Date.now()}`,
      name: draftName.trim(),
      collection: draftCollection,
      category: draftCategory,
      description:
        draftDescription.trim() ||
        'Administrator-configured EXL piece available for individual or institutional enquiry.',
      availableColours: draftColours
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      materialDetails: draftMaterial.trim() || 'Confirmed on enquiry',
      dimensions: draftDimensions.trim() || 'Configurable',
      priceLabel: draftPrice.trim() || 'Available on Enquiry',
      availability: draftAvailability,
      variations: ['Standard Atelier Configuration'],
      galleryImages: [world?.backdropImage ?? IMAGES.chamber],
      carryProfiles: ['everyday'],
    };
    onSaveProduct(newPiece);
    setDraftName('');
    setDraftDescription('');
    setManagerOpen(false);
  };

  return (
    <section
      id="product-universe"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(180deg, #F7F2E9 0%, #EFE6D8 45%, #F5EFE4 100%)',
      }}
    >
      {/* Layered Warm Photographic Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={activeWorld?.backdropImage ?? IMAGES.mensPair}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-10 mix-blend-multiply transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F1]/82 via-[#F3ECE0]/78 to-[#F6F1E7]/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header & Atelier Admin Action */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A110B]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 05 · Archive Gallery &amp; Categories A–G
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-[#1A110B] [text-wrap:balance] sm:text-5xl">
              Everything designed to carry what matters.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setManagerOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#1A110B]/25 bg-[#FAF7F1] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#1A110B] uppercase transition-colors hover:border-[#8B4A24] whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B4A24]" />
              <span>Configure Catalogue</span>
            </button>
          </div>
        </div>

        {/* Unboxed Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-5 border-b border-[#1A110B]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Underline Collection Tabs (Zero Pill Buttons) */}
          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            <button
              type="button"
              onClick={() => {
                onChangeCollection('all');
                setSelectedCategory('all');
              }}
              className={`relative pb-1.5 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                activeCollection === 'all'
                  ? 'font-semibold text-[#1A110B]'
                  : 'font-medium text-[#4A3528]/75 hover:text-[#1A110B]'
              }`}
            >
              <span>All Worlds</span>
              {activeCollection === 'all' && (
                <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#8B4A24]" />
              )}
            </button>
            {COLLECTION_WORLDS.map((world) => {
              const active = activeCollection === world.key;
              return (
                <button
                  key={world.key}
                  type="button"
                  onClick={() => {
                    onChangeCollection(world.key);
                    setSelectedCategory('all');
                  }}
                  className={`relative pb-1.5 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'font-semibold text-[#1A110B]'
                      : 'font-medium text-[#4A3528]/75 hover:text-[#1A110B]'
                  }`}
                >
                  <span>{world.shortLabel}</span>
                  {active && (
                    <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#8B4A24]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search & Custom EXL Category Dropdown */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[220px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8B4A24]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search silhouettes, hides..."
                aria-label="Search EXL catalogue"
                className="w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] py-2 pr-3 pl-9 text-xs text-[#1A110B] placeholder-[#4A3528]/55 focus:border-[#8B4A24] focus:outline-none"
              />
            </div>

            <ExlSelect
              value={selectedCategory}
              onChange={setSelectedCategory}
              ariaLabel="Filter by product category"
              size="sm"
              align="right"
              className="min-w-[210px]"
              options={[
                { value: 'all', label: `All Categories (${availableCategories.length})` },
                ...availableCategories.map((cat) => ({ value: cat, label: cat })),
              ]}
            />
          </div>
        </div>

        {/* Full-Width Unboxed Discovery Gallery Promenade */}
        <div className="mt-10">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Showroom Promenade · {filteredProducts.length} Showcase Pieces
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('prev')}
                aria-label="Previous showcase piece"
                className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] text-[#1A110B] transition-colors hover:border-[#8B4A24]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('next')}
                aria-label="Next showcase piece"
                className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] text-[#1A110B] transition-colors hover:border-[#8B4A24]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="border-y border-[#1A110B]/15 py-14 text-center">
              <p className="font-display text-3xl font-semibold text-[#1A110B]">
                No configured showcase pieces match this exact filter yet.
              </p>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#4A3528]">
                EXL supports custom and configurable categories across all collections. Request a
                bespoke build or add a piece via Configure Catalogue.
              </p>
              <div className="mt-6 flex justify-center gap-5">
                <button
                  type="button"
                  onClick={() => {
                    onChangeCollection('all');
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="border-b border-[#1A110B]/40 pb-1 text-xs font-semibold tracking-[0.14em] text-[#1A110B] uppercase"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCustomForCategory(
                      selectedCategory !== 'all' ? selectedCategory : 'Custom EXL Silhouette'
                    )
                  }
                  className="rounded-[2px] bg-[#1A110B] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FAF7F1] uppercase hover:bg-[#8B4A24]"
                >
                  Enquire Custom Build
                </button>
              </div>
            </div>
          ) : (
            <div
              ref={carouselRef}
              className="-mx-6 flex snap-x snap-mandatory gap-8 overflow-x-auto px-6 pb-6 md:-mx-12 md:px-12"
            >
              {filteredProducts.map((piece, idx) => {
                const isWide = idx % 3 === 0;
                return (
                  <article
                    key={piece.id}
                    className={`group relative shrink-0 snap-start transition-transform duration-300 ${
                      isWide ? 'w-[86vw] sm:w-[480px]' : 'w-[80vw] sm:w-[360px]'
                    }`}
                  >
                    {/* Unboxed Frameless Product Plate */}
                    <div
                      onClick={() => onInspectProduct(piece)}
                      className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-[#EAE0D0] shadow-[0_24px_52px_-16px_rgba(26,17,11,0.26)]"
                    >
                      <img
                        src={piece.galleryImages[0]}
                        alt={piece.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Open Architectural Caption Directly on Canvas */}
                    <div className="pt-5">
                      <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-[#8B4A24] uppercase">
                        <span>{piece.category}</span>
                        <span className="text-[#4A3528]/75">{piece.availability}</span>
                      </div>
                      <h3
                        onClick={() => onInspectProduct(piece)}
                        className="mt-2 cursor-pointer font-display text-2xl font-semibold text-[#1A110B] transition-colors group-hover:text-[#8B4A24]"
                      >
                        {piece.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4A3528]">
                        {piece.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-[#1A110B]/12 pt-3.5 text-xs">
                        <span className="font-medium text-[#4A3528]">{piece.priceLabel}</span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onInspectProduct(piece)}
                            className="border-b border-[#1A110B]/35 pb-0.5 text-xs font-semibold tracking-wider text-[#1A110B] uppercase transition-colors hover:border-[#8B4A24] hover:text-[#8B4A24]"
                          >
                            Inspect
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddEnquiry(piece)}
                            className="rounded-[2px] bg-[#1A110B] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#FAF7F1] uppercase transition-colors hover:bg-[#8B4A24]"
                          >
                            Enquire
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Complete Expandable Category Architecture (A through G) — Open Architectural Ledger */}
        <div className="mt-20 border-t border-[#1A110B]/18 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-semibold tracking-[0.24em] text-[#8B4A24] uppercase">
                Complete Architectural Directory · A – G
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1A110B] sm:text-4xl">
                Every carrying category across all seven EXL collections
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#4A3528]">
              Select any category below to filter the showroom promenade or initiate a custom
              specification brief for configurable and bespoke builds.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#1A110B]/14 border-y border-[#1A110B]/14">
            {COLLECTION_WORLDS.filter((w) =>
              activeCollection === 'all' ? true : w.key === activeCollection
            ).map((world) => (
              <div
                key={world.key}
                className="grid items-start gap-6 py-8 lg:grid-cols-12"
              >
                {/* Collection Heading & Note */}
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <h4 className="font-display text-2xl font-semibold text-[#1A110B]">
                      {world.label}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[#8B4A24]">
                      ({world.categories.length})
                    </span>
                  </div>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#4A3528]">
                    {world.subtitle}
                  </p>
                  {world.note && (
                    <p className="mt-2 text-[11px] leading-relaxed text-[#8B4A24]">
                      {world.note}
                    </p>
                  )}
                </div>

                {/* Unboxed Inline Typographic Category Links (Zero Pill Capsules) */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs lg:col-span-6">
                  {world.categories.map((cat, idx) => {
                    const active = selectedCategory === cat;
                    return (
                      <React.Fragment key={cat}>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeCollection(world.key);
                            setSelectedCategory(cat);
                          }}
                          className={`border-b pb-0.5 text-left transition-colors ${
                            active
                              ? 'border-[#8B4A24] font-semibold text-[#8B4A24]'
                              : 'border-transparent text-[#1A110B]/85 hover:border-[#8B4A24]/60 hover:text-[#8B4A24]'
                          }`}
                        >
                          {cat}
                        </button>
                        {idx < world.categories.length - 1 && (
                          <span className="text-[#8B4A24]/45" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Right Action */}
                <div className="lg:col-span-2 lg:text-right">
                  <button
                    type="button"
                    onClick={() => onOpenCustomForCategory(world.label)}
                    className="inline-flex items-center gap-1.5 border-b border-[#8B4A24]/50 pb-0.5 text-xs font-semibold tracking-wider text-[#8B4A24] uppercase transition-colors hover:border-[#1A110B] hover:text-[#1A110B] whitespace-nowrap"
                  >
                    <span>Request Build</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Atelier Catalogue Manager Drawer/Modal */}
      {managerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="EXL Atelier Catalogue Manager"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#1A110B]/12 pb-4">
              <div>
                <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
                  Atelier Catalogue Manager
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#1A110B]">
                  Add or Configure Confirmed EXL Products
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setManagerOpen(false)}
                className="rounded-[2px] p-2 text-[#4A3528] hover:bg-[#EFE7DA] hover:text-[#1A110B]"
                aria-label="Close Catalogue Manager"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePiece} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">Product Name</label>
                  <input
                    required
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="e.g., EXL Structured Physician Case"
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">Collection</label>
                  <ExlSelect
                    value={draftCollection}
                    onChange={(val) => {
                      const col = val as CollectionKey;
                      setDraftCollection(col);
                      const world = COLLECTION_WORLDS.find((w) => w.key === col);
                      if (world?.categories[0]) setDraftCategory(world.categories[0]);
                    }}
                    ariaLabel="Collection"
                    size="md"
                    className="mt-1.5"
                    options={COLLECTION_WORLDS.map((w) => ({
                      value: w.key,
                      label: w.label,
                    }))}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">Category</label>
                  <ExlSelect
                    value={draftCategory}
                    onChange={setDraftCategory}
                    ariaLabel="Category"
                    size="md"
                    className="mt-1.5"
                    options={(
                      COLLECTION_WORLDS.find((w) => w.key === draftCollection)?.categories ?? []
                    ).map((cat) => ({ value: cat, label: cat }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">
                    Availability Status
                  </label>
                  <ExlSelect
                    value={draftAvailability}
                    onChange={(val) =>
                      setDraftAvailability(val as ProductPiece['availability'])
                    }
                    ariaLabel="Availability Status"
                    size="md"
                    className="mt-1.5"
                    options={[
                      { value: 'Showcase Piece', label: 'Showcase Piece' },
                      { value: 'Configurable on Order', label: 'Configurable on Order' },
                      { value: 'Bespoke Commission', label: 'Bespoke Commission' },
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#4A3528]">Description</label>
                <textarea
                  rows={2}
                  value={draftDescription}
                  onChange={(e) => setDraftDescription(e.target.value)}
                  placeholder="Describe silhouette, compartments, and intended carry purpose..."
                  className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">
                    Confirmed Colours (comma-separated)
                  </label>
                  <input
                    value={draftColours}
                    onChange={(e) => setDraftColours(e.target.value)}
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">
                    Price / Quote Label
                  </label>
                  <input
                    value={draftPrice}
                    onChange={(e) => setDraftPrice(e.target.value)}
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">
                    Material Details
                  </label>
                  <input
                    value={draftMaterial}
                    onChange={(e) => setDraftMaterial(e.target.value)}
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">Dimensions</label>
                  <input
                    value={draftDimensions}
                    onChange={(e) => setDraftDimensions(e.target.value)}
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FFFFFF] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1A110B]/12 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onResetCatalogue();
                    setManagerOpen(false);
                  }}
                  className="text-xs text-[#4A3528] hover:text-[#1A110B]"
                >
                  Restore Default Catalogue
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setManagerOpen(false)}
                    className="rounded-[2px] border border-[#1A110B]/20 px-4 py-2 text-xs text-[#4A3528]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-[2px] bg-[#1A110B] px-5 py-2 text-xs font-semibold tracking-wider text-[#FAF7F1] uppercase hover:bg-[#8B4A24]"
                  >
                    Add Piece to Showroom
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
