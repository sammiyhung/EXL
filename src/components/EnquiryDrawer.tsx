import React, { useState } from 'react';
import { Check, Copy, Send, Trash2, X } from 'lucide-react';
import { ProductPiece } from '../data/catalogueData';

export interface EnquiryItem {
  id: string;
  product: ProductPiece;
  colour: string;
  variation: string;
  quantity: number;
}

interface EnquiryDrawerProps {
  open: boolean;
  items: EnquiryItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClear: () => void;
}

export const EnquiryDrawer: React.FC<EnquiryDrawerProps> = ({
  open,
  items,
  onClose,
  onRemoveItem,
  onUpdateQty,
  onClear,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const summaryText = [
    `EXL PRODUCT ENQUIRY — ${clientName || 'Showroom Visitor'} (${clientContact || 'Contact pending'})`,
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} | Colour: ${item.colour} | Variation: ${item.variation} | Qty: ${item.quantity}`
    ),
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A110B]/45"
      role="dialog"
      aria-modal="true"
      aria-label="EXL Product Enquiry Selection"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#1A110B]/15 bg-[#FAF7F1] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#1A110B]/12 px-6 py-5">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Direct Concierge
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#1A110B]">
              Enquiry Selection
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Enquiry Drawer"
            className="rounded-md p-2 text-[#4A3528] hover:bg-[#EFE7DA] hover:text-[#1A110B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl font-semibold text-[#1A110B]">
                Your enquiry tray is empty.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4A3528]">
                Explore the Carryverse, Bag Vault, or Product Catalogue and select Enquire on any
                piece to prepare a direct specification request.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#1A110B]/12 border-y border-[#1A110B]/12">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 py-4"
                >
                  <img
                    src={item.product.galleryImages[0]}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-20 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-lg font-semibold text-[#1A110B]">
                      {item.product.name}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-[#8B4A24]">
                      {item.colour} · {item.variation}
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-[2px] border border-[#1A110B]/18 bg-[#FFFFFF]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="px-2.5 py-1 text-xs text-[#1A110B]"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="px-2 font-mono text-xs tabular-nums text-[#1A110B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="px-2.5 py-1 text-xs text-[#1A110B]"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#4A3528]/70 hover:text-[#1A110B]"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-[#1A110B]/12 bg-[#EFE7DA] p-6">
            <div className="grid grid-cols-2 gap-2.5">
              <input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your name"
                className="rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-xs text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
              />
              <input
                value={clientContact}
                onChange={(e) => setClientContact(e.target.value)}
                placeholder="Email or phone"
                className="rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-xs text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
              />
            </div>

            <div className="flex gap-2.5">
              <a
                href={`mailto:concierge@exlleather.example?subject=${encodeURIComponent(
                  'EXL Product Enquiry'
                )}&body=${encodeURIComponent(summaryText)}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-[#1A110B] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FAF7F1] uppercase hover:bg-[#8B4A24]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Enquiry</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-[#1A110B]/25 bg-[#FAF7F1] px-4 py-2.5 text-xs font-medium text-[#1A110B] hover:border-[#8B4A24]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#8B4A24]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClear}
              className="w-full text-center text-[11px] text-[#4A3528] hover:text-[#1A110B]"
            >
              Clear Selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
