import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, X } from 'lucide-react';
import { COLLECTION_WORLDS, ProductPiece } from '../data/catalogueData';

interface ProductDetailModalProps {
  product: ProductPiece | null;
  onClose: () => void;
  onAddEnquiry: (product: ProductPiece, selectedColour: string, selectedVariation: string) => void;
  onCustomiseInStudio: (product: ProductPiece) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddEnquiry,
  onCustomiseInStudio,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColour, setSelectedColour] = useState(
    product?.availableColours[0] ?? 'Warm Cognac'
  );
  const [selectedVariation, setSelectedVariation] = useState(
    product?.variations[0] ?? 'Standard Configuration'
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) return null;

  const world = COLLECTION_WORLDS.find((w) => w.key === product.collection);
  const gallery = product.galleryImages.length > 0 ? product.galleryImages : [];

  const handleEnquire = () => {
    onAddEnquiry(product, selectedColour, selectedVariation);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A110B]/60 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] shadow-2xl lg:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Product Presentation"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] text-[#1A110B] hover:border-[#8B4A24]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Product Gallery Stage */}
        <div className="flex flex-col justify-between bg-[#EFE7DA] p-6 lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#E4D8C5]">
            <img
              src={gallery[activeImageIdx] ?? gallery[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`h-16 w-24 shrink-0 overflow-hidden border transition-all ${
                    idx === activeImageIdx
                      ? 'border-[#8B4A24] ring-1 ring-[#8B4A24]'
                      : 'border-[#1A110B]/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Specifications & Enquiry Actions */}
        <div className="flex flex-col justify-between p-7 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              {world?.shortLabel ?? product.collection} · {product.category}
            </div>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#1A110B]">
              {product.name}
            </h3>
            <div className="mt-2 text-xs font-medium text-[#4A3528]">
              {product.availability} · {product.priceLabel}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A3528]">{product.description}</p>

            {/* Colour Finishes */}
            <div className="mt-6">
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#4A3528]/75 uppercase">
                Available Colours
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.availableColours.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setSelectedColour(col)}
                    className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedColour === col
                        ? 'border-[#1A110B] bg-[#1A110B] text-[#FAF7F1]'
                        : 'border-[#1A110B]/18 text-[#4A3528] hover:border-[#8B4A24]'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Variations */}
            <div className="mt-5">
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#4A3528]/75 uppercase">
                Configuration Variations
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variations.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariation(v)}
                    className={`rounded-[2px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedVariation === v
                        ? 'border-[#8B4A24] bg-[#8B4A24]/15 text-[#1A110B]'
                        : 'border-[#1A110B]/18 text-[#4A3528] hover:border-[#8B4A24]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Material & Dimension Specification Rows */}
            <div className="mt-6 space-y-3 border-t border-[#1A110B]/12 pt-5 text-xs">
              <div>
                <span className="font-semibold text-[#4A3528]">Materials: </span>
                <span className="text-[#1A110B]">{product.materialDetails}</span>
              </div>
              <div>
                <span className="font-semibold text-[#4A3528]">Dimensions: </span>
                <span className="text-[#1A110B]">{product.dimensions}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#1A110B]/12 pt-5">
            <button
              type="button"
              onClick={handleEnquire}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#1A110B] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F1] uppercase transition-colors hover:bg-[#8B4A24]"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added to Enquiry Selection</span>
                </>
              ) : (
                <span>Add to Enquiry Selection</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onCustomiseInStudio(product);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-[#1A110B]/25 bg-[#EFE7DA] px-5 py-2.5 text-xs font-medium text-[#1A110B] transition-colors hover:border-[#8B4A24]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8B4A24]" />
              <span>Request Custom Specification in Studio</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
