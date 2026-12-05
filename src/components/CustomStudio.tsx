import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, ImagePlus, Send } from 'lucide-react';
import { IMAGES } from '../data/catalogueData';
import { HardwareFinishId, HARDWARE_FINISHES, LeatherHideId, LEATHER_HIDES } from '../three/buildLeatherBag';
import { ExlMonogram } from './ExlMonogram';
import { ExlSelect } from './ExlSelect';

interface CustomStudioProps {
  initialPreset?: {
    hide?: LeatherHideId;
    hardware?: HardwareFinishId;
    silhouette?: string;
  } | null;
}

const BESPOKE_FORMATS = [
  'Personalised Leather Bag',
  'Executive Briefcase / Work Carrier',
  'Corporate Leather Gifts / Branded Set',
  'Custom-Sized Travel or Equipment Case',
  'Matching Bag & Organiser Suite',
  'Bulk & Institutional Order',
];

export const CustomStudio: React.FC<CustomStudioProps> = ({ initialPreset }) => {
  const [bagFormat, setBagFormat] = useState(
    initialPreset?.silhouette || BESPOKE_FORMATS[0]
  );
  const [hideId, setHideId] = useState<LeatherHideId>(initialPreset?.hide || 'cognac');
  const [hardwareId, setHardwareId] = useState<HardwareFinishId>(
    initialPreset?.hardware || 'champagne'
  );
  const [monogramText, setMonogramText] = useState('');
  const [dimensionsNote, setDimensionsNote] = useState('');
  const [interiorNote, setInteriorNote] = useState('');
  const [quantityMode, setQuantityMode] = useState<'single' | 'corporate'>('single');
  const [quantityCount, setQuantityCount] = useState('1');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!initialPreset) return;
    if (initialPreset.hide) setHideId(initialPreset.hide);
    if (initialPreset.hardware) setHardwareId(initialPreset.hardware);
    if (initialPreset.silhouette) setBagFormat(initialPreset.silhouette);
  }, [initialPreset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setReferencePreview(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hideLabel = LEATHER_HIDES[hideId].label;
    const hwLabel = HARDWARE_FINISHES[hardwareId].label;
    const brief = [
      'EXL CUSTOM STUDIO — QUOTATION BRIEF',
      `Client: ${contactName || 'Prospective Client'} (${contactEmail || 'Email provided on contact'})`,
      `Format: ${bagFormat}`,
      `Order Scope: ${quantityMode === 'corporate' ? `Institutional / Bulk (${quantityCount} units)` : 'Individual Commission (1 unit)'}`,
      `Preferred Leather Tone: ${hideLabel}`,
      `Hardware Finish: ${hwLabel}`,
      `Monogramming: ${monogramText.trim() || 'EXL Standard Stamp Only'}`,
      `Dimensions / Fit Notes: ${dimensionsNote.trim() || 'Standard EXL proportions'}`,
      `Compartment / Special Requirements: ${interiorNote.trim() || 'Atelier recommended layout'}`,
      referencePreview ? 'Reference Image: Attached locally for consultation' : 'Reference Image: None',
    ].join('\n');

    setSubmittedBrief(brief);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard restricted
    }
  };

  const activeHide = LEATHER_HIDES[hideId];
  const activeHardware = HARDWARE_FINISHES[hardwareId];

  return (
    <section
      id="custom-studio"
      className="relative overflow-hidden border-t border-[#1A110B]/12 py-24 md:py-32"
      style={{
        background:
          'linear-gradient(150deg, #EFE7DA 0%, #F7F2E9 55%, #E7DDD0 100%)',
      }}
    >
      {/* Layered Warm Showroom Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMAGES.chamber}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-10 mix-blend-multiply"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(200, 162, 107, 0.22) 0%, rgba(246, 241, 231, 0.9) 68%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A110B]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#8B4A24] uppercase">
              Room 06 · The EXL Custom Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] text-[#1A110B] [text-wrap:balance] sm:text-5xl">
              Commission a bespoke build or institutional edition.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A3528]">
            Specify your format, preferred leather &amp; hardware pairing, custom compartments, or
            monogram details to prepare a direct quotation brief with EXL.
          </p>
        </div>

        {/* Open Split-Room Atelier Consultation Table (Zero Enclosing Card Boxes) */}
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Physical Leather & Monogram Specimen Plaque */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#8B4A24] uppercase">
              Live Material &amp; Embossing Specimen
            </div>

            <div
              className="relative mt-5 flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[2px] border p-6 shadow-[0_28px_56px_-16px_rgba(26,17,11,0.32)] transition-colors duration-300"
              style={{
                backgroundColor: activeHide.hex,
                borderColor: activeHardware.hex,
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0)',
                backgroundSize: '12px 12px',
              }}
            >
              {/* Corner Brass Studs */}
              <span
                className="absolute top-3 left-3 h-2 w-2 rounded-[1px]"
                style={{ backgroundColor: activeHardware.hex }}
              />
              <span
                className="absolute top-3 right-3 h-2 w-2 rounded-[1px]"
                style={{ backgroundColor: activeHardware.hex }}
              />
              <span
                className="absolute bottom-3 left-3 h-2 w-2 rounded-[1px]"
                style={{ backgroundColor: activeHardware.hex }}
              />
              <span
                className="absolute bottom-3 right-3 h-2 w-2 rounded-[1px]"
                style={{ backgroundColor: activeHardware.hex }}
              />

              <ExlMonogram
                variant="primary"
                size={84}
                tone={hideId === 'ivory' ? 'espresso' : 'champagne'}
              />

              <div
                className="mt-4 font-display text-2xl tracking-[0.25em] uppercase"
                style={{
                  color: hideId === 'ivory' ? '#120D0A' : activeHardware.hex,
                }}
              >
                {monogramText.trim() ? monogramText.toUpperCase().slice(0, 6) : 'BESPOKE'}
              </div>

              <div
                className="mt-2 text-[11px] tracking-wider uppercase"
                style={{
                  color: hideId === 'ivory' ? 'rgba(18,13,10,0.72)' : 'rgba(244,239,230,0.75)',
                }}
              >
                {activeHide.label} · {activeHardware.label}
              </div>
            </div>

            <div className="mt-7 divide-y divide-[#1A110B]/12 border-y border-[#1A110B]/12 text-xs text-[#4A3528]">
              <div className="flex justify-between py-3">
                <span>Selected Format</span>
                <span className="font-semibold text-[#1A110B]">{bagFormat}</span>
              </div>
              <div className="flex justify-between py-3">
                <span>Hide Tone</span>
                <span className="font-semibold text-[#1A110B]">{activeHide.label}</span>
              </div>
              <div className="flex justify-between py-3">
                <span>Hardware Finish</span>
                <span className="font-semibold text-[#1A110B]">{activeHardware.label}</span>
              </div>
            </div>
          </div>

          {/* Right Open Consultation Specification Sheet */}
          <div className="border-t border-[#1A110B]/14 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            {submittedBrief ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3 text-[#8B4A24]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h3 className="font-display text-3xl font-semibold text-[#1A110B]">
                    Custom Specification Brief Ready
                  </h3>
                </div>
                <p className="text-sm text-[#4A3528]">
                  Your EXL bespoke brief has been compiled. Copy the specification below or send it
                  directly via email to the EXL atelier for quotation and material confirmation.
                </p>

                <pre className="overflow-x-auto rounded-[2px] border border-[#1A110B]/15 bg-[#EFE7DA] p-5 font-mono text-xs leading-relaxed text-[#1A110B]">
                  {submittedBrief}
                </pre>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#1A110B] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF7F1] uppercase hover:bg-[#8B4A24]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Specification Brief'}</span>
                  </button>

                  <a
                    href={`mailto:concierge@exlleather.example?subject=${encodeURIComponent(
                      `EXL Custom Studio Enquiry: ${bagFormat}`
                    )}&body=${encodeURIComponent(submittedBrief)}`}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-[#1A110B]/25 bg-[#FAF7F1] px-5 py-3 text-xs font-semibold tracking-wider text-[#1A110B] uppercase hover:border-[#8B4A24]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#8B4A24]" />
                    <span>Open in Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="border-b border-[#1A110B]/30 pb-0.5 text-xs text-[#4A3528] hover:text-[#1A110B]"
                  >
                    Edit Requirements
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Bag Format / Commission Type
                    </label>
                    <ExlSelect
                      value={bagFormat}
                      onChange={setBagFormat}
                      ariaLabel="Bag Format or Commission Type"
                      size="md"
                      className="mt-1.5"
                      options={[
                        ...BESPOKE_FORMATS.map((fmt) => ({ value: fmt, label: fmt })),
                        ...(BESPOKE_FORMATS.includes(bagFormat)
                          ? []
                          : [{ value: bagFormat, label: bagFormat }]),
                      ]}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">Order Scope</label>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setQuantityMode('single');
                          setQuantityCount('1');
                        }}
                        className={`rounded-[2px] border py-2.5 text-xs font-medium transition-colors ${
                          quantityMode === 'single'
                            ? 'border-[#1A110B] bg-[#1A110B] text-[#FAF7F1]'
                            : 'border-[#1A110B]/20 bg-[#FAF7F1] text-[#4A3528]'
                        }`}
                      >
                        Personalised Single
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQuantityMode('corporate');
                          if (quantityCount === '1') setQuantityCount('25');
                        }}
                        className={`rounded-[2px] border py-2.5 text-xs font-medium transition-colors ${
                          quantityMode === 'corporate'
                            ? 'border-[#1A110B] bg-[#1A110B] text-[#FAF7F1]'
                            : 'border-[#1A110B]/20 bg-[#FAF7F1] text-[#4A3528]'
                        }`}
                      >
                        Corporate / Bulk
                      </button>
                    </div>
                  </div>
                </div>

                {/* Hide & Hardware Selectors */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Preferred Leather
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(Object.keys(LEATHER_HIDES) as LeatherHideId[]).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setHideId(id)}
                          className={`inline-flex items-center gap-2 rounded-[2px] border px-3 py-1.5 text-xs transition-colors ${
                            hideId === id
                              ? 'border-[#8B4A24] bg-[#FAF7F1] font-semibold text-[#1A110B]'
                              : 'border-[#1A110B]/18 bg-[#FAF7F1]/60 text-[#4A3528] hover:border-[#8B4A24]'
                          }`}
                        >
                          <span
                            className="h-3 w-3 rounded-[1px] border border-[#1A110B]/30"
                            style={{ backgroundColor: LEATHER_HIDES[id].hex }}
                          />
                          <span>{LEATHER_HIDES[id].label.split(' ')[1]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Hardware Tone
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(Object.keys(HARDWARE_FINISHES) as HardwareFinishId[]).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setHardwareId(id)}
                          className={`rounded-[2px] border px-3 py-1.5 text-xs transition-colors ${
                            hardwareId === id
                              ? 'border-[#8B4A24] bg-[#FAF7F1] font-semibold text-[#1A110B]'
                              : 'border-[#1A110B]/18 bg-[#FAF7F1]/60 text-[#4A3528] hover:border-[#8B4A24]'
                          }`}
                        >
                          {HARDWARE_FINISHES[id].label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Monogram Initials (Optional)
                    </label>
                    <input
                      maxLength={6}
                      value={monogramText}
                      onChange={(e) => setMonogramText(e.target.value)}
                      placeholder="e.g., A.M."
                      className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-sm text-[#1A110B] uppercase focus:border-[#8B4A24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Estimated Dimensions
                    </label>
                    <input
                      value={dimensionsNote}
                      onChange={(e) => setDimensionsNote(e.target.value)}
                      placeholder='e.g., Fits 16" laptop'
                      className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                    />
                  </div>
                  {quantityMode === 'corporate' && (
                    <div>
                      <label className="block text-xs font-medium text-[#4A3528]">Quantity</label>
                      <input
                        type="number"
                        min={1}
                        value={quantityCount}
                        onChange={(e) => setQuantityCount(e.target.value)}
                        className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 font-mono text-sm tabular-nums text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A3528]">
                    Interior Compartments &amp; Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={interiorNote}
                    onChange={(e) => setInteriorNote(e.target.value)}
                    placeholder="Specify padded device bays, tool loops, colour contrast stitching, or custom case layout..."
                    className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                  />
                </div>

                {/* Reference Image Upload + Contact Details */}
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Reference Image (Optional)
                    </label>
                    <label className="mt-1.5 flex cursor-pointer items-center gap-2 rounded-[2px] border border-dashed border-[#8B4A24]/50 bg-[#FAF7F1] px-3 py-2 text-xs text-[#4A3528] hover:border-[#8B4A24]">
                      <ImagePlus className="h-4 w-4 text-[#8B4A24]" />
                      <span className="truncate">
                        {referencePreview ? 'Image Attached' : 'Upload Reference'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">Your Name</label>
                    <input
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A3528]">
                      Email or WhatsApp
                    </label>
                    <input
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="mt-1.5 w-full rounded-[2px] border border-[#1A110B]/20 bg-[#FAF7F1] px-3 py-2 text-sm text-[#1A110B] focus:border-[#8B4A24] focus:outline-none"
                    />
                  </div>
                </div>

                {referencePreview && (
                  <div className="flex items-center gap-3 border-y border-[#1A110B]/15 py-2.5">
                    <img
                      src={referencePreview}
                      alt="Uploaded custom reference"
                      className="h-12 w-16 object-cover"
                    />
                    <span className="text-xs text-[#4A3528]">
                      Reference image attached locally for your quotation brief.
                    </span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#1A110B] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FAF7F1] uppercase transition-colors hover:bg-[#8B4A24]"
                  >
                    <span>Generate Custom Quotation Brief</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
