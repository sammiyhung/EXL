import { useEffect, useState } from 'react';
import { Bag3DStage } from './components/Bag3DStage';
import { BagVault } from './components/BagVault';
import { CarryLab } from './components/CarryLab';
import { CarryverseNav } from './components/CarryverseNav';
import { CinematicSplash } from './components/CinematicSplash';
import { CustomStudio } from './components/CustomStudio';
import { EnquiryDrawer, EnquiryItem } from './components/EnquiryDrawer';
import { Footer } from './components/Footer';
import { InsideTheCraft } from './components/InsideTheCraft';
import { LeatherChamber } from './components/LeatherChamber';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductUniverse } from './components/ProductUniverse';
import { CollectionKey, INITIAL_PRODUCTS, ProductPiece } from './data/catalogueData';
import { HardwareFinishId, LeatherHideId } from './three/buildLeatherBag';

const CATALOGUE_STORAGE_KEY = 'exl_carryverse_catalogue_v1';
const INTRO_SESSION_KEY = 'exl_intro_seen_session_v1';
const INTRO_SKIP_PREF_KEY = 'exl_intro_skip_pref_v1';

export default function App() {
  const [skipIntroPref, setSkipIntroPref] = useState<boolean>(() => {
    try {
      return localStorage.getItem(INTRO_SKIP_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      const rememberedSkip = localStorage.getItem(INTRO_SKIP_PREF_KEY) === 'true';
      const seenSession = sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
      return !rememberedSkip && !seenSession;
    } catch {
      return true;
    }
  });

  const [products, setProducts] = useState<ProductPiece[]>(() => {
    try {
      const saved = localStorage.getItem(CATALOGUE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to defaults
    }
    return INITIAL_PRODUCTS;
  });

  const [activeCollection, setActiveCollection] = useState<CollectionKey | 'all'>('all');
  const [inspectedProduct, setInspectedProduct] = useState<ProductPiece | null>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>([]);
  const [customPreset, setCustomPreset] = useState<{
    hide?: LeatherHideId;
    hardware?: HardwareFinishId;
    silhouette?: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CATALOGUE_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  const handleToggleSkipPref = (val: boolean) => {
    setSkipIntroPref(val);
    try {
      localStorage.setItem(INTRO_SKIP_PREF_KEY, val ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
  };

  const handleCompleteSplash = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setShowSplash(false);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowSplash(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectWorld = (worldKey: CollectionKey) => {
    setActiveCollection(worldKey);
    scrollToSection('product-universe');
  };

  const handleAddEnquiry = (
    product: ProductPiece,
    colour?: string,
    variation?: string
  ) => {
    const chosenColour = colour || product.availableColours[0] || 'Atelier Standard';
    const chosenVariation = variation || product.variations[0] || 'Standard';
    const key = `${product.id}__${chosenColour}__${chosenVariation}`;

    setEnquiryItems((prev) => {
      const existing = prev.find((item) => item.id === key);
      if (existing) {
        return prev.map((item) =>
          item.id === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: key,
          product,
          colour: chosenColour,
          variation: chosenVariation,
          quantity: 1,
        },
      ];
    });
  };

  const handleSaveProduct = (piece: ProductPiece) => {
    setProducts((prev) => [piece, ...prev]);
  };

  const handleResetCatalogue = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  const totalEnquiryCount = enquiryItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#1A110B]">
      {/* Cinematic EXL Animated Splash Introduction (Main showroom loads cleanly behind it) */}
      {showSplash && (
        <CinematicSplash
          onComplete={handleCompleteSplash}
          skipPref={skipIntroPref}
          onToggleSkipPref={handleToggleSkipPref}
        />
      )}

      <CarryverseNav
        enquiryCount={totalEnquiryCount}
        onOpenEnquiry={() => setEnquiryOpen(true)}
        onNavigateSection={scrollToSection}
        onSelectWorld={handleSelectWorld}
      />

      <main>
        {/* Opening Carryverse 360° Ultra-Realistic 3D Stage */}
        <Bag3DStage
          onExploreCollection={() => scrollToSection('bag-vault')}
          onDiscoverExl={() => scrollToSection('leather-chamber')}
          onOpenCustomWithSpec={(hide, hardware) => {
            setCustomPreset({ hide, hardware, silhouette: 'Personalised Leather Bag' });
            scrollToSection('custom-studio');
          }}
        />

        {/* Room 01: The Leather Chamber */}
        <LeatherChamber />

        {/* Room 02: The Bag Vault */}
        <BagVault
          products={products}
          onInspectProduct={(piece) => setInspectedProduct(piece)}
          onJumpToCatalogue={handleSelectWorld}
        />

        {/* Room 03: The Carry Lab */}
        <CarryLab
          products={products}
          onExploreFiltered={handleSelectWorld}
          onInspectProduct={(piece) => setInspectedProduct(piece)}
          onOpenBespokeForProfile={(profileTitle) => {
            setCustomPreset({ silhouette: `Custom Layout — ${profileTitle}` });
            scrollToSection('custom-studio');
          }}
        />

        {/* Room 04: Inside the Craft & EXL Monogram Identity */}
        <InsideTheCraft />

        {/* Room 05: Expandable Product Universe (Categories A - G) & Atelier Manager */}
        <ProductUniverse
          products={products}
          activeCollection={activeCollection}
          onChangeCollection={setActiveCollection}
          onInspectProduct={(piece) => setInspectedProduct(piece)}
          onAddEnquiry={(piece) => {
            handleAddEnquiry(piece);
            setEnquiryOpen(true);
          }}
          onSaveProduct={handleSaveProduct}
          onResetCatalogue={handleResetCatalogue}
          onOpenCustomForCategory={(catName) => {
            setCustomPreset({ silhouette: catName });
            scrollToSection('custom-studio');
          }}
        />

        {/* Room 06: The EXL Custom Studio */}
        <CustomStudio initialPreset={customPreset} />
      </main>

      <Footer onNavigateSection={scrollToSection} onReplayIntro={handleReplayIntro} />

      {/* Product Detail Transformation Modal */}
      <ProductDetailModal
        key={inspectedProduct?.id ?? 'none'}
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddEnquiry={(piece, colour, variation) => handleAddEnquiry(piece, colour, variation)}
        onCustomiseInStudio={(piece) => {
          setCustomPreset({ silhouette: piece.name });
          scrollToSection('custom-studio');
        }}
      />

      {/* Slide-Over Enquiry Selection Drawer */}
      <EnquiryDrawer
        open={enquiryOpen}
        items={enquiryItems}
        onClose={() => setEnquiryOpen(false)}
        onRemoveItem={(id) =>
          setEnquiryItems((prev) => prev.filter((item) => item.id !== id))
        }
        onUpdateQty={(id, delta) =>
          setEnquiryItems((prev) =>
            prev
              .map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + delta } : item
              )
              .filter((item) => item.quantity > 0)
          )
        }
        onClear={() => setEnquiryItems([])}
      />
    </div>
  );
}
