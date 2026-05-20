import { useState, useEffect } from "react";
import { Star, ShieldCheck, Truck, Sparkles, Phone, HelpCircle, Eye, ShoppingCart, CalendarRange, Heart } from "lucide-react";

import Header from "./components/Header";
import HeroBannerSlider from "./components/HeroBannerSlider";
import CategoryScroller from "./components/CategoryScroller";
import WholesaleDeals from "./components/WholesaleDeals";
import ProductCard from "./components/ProductCard";
import AquariumCalculator from "./components/AquariumCalculator";
import ServiceBooking from "./components/ServiceBooking";
import CartManager from "./components/CartManager";
import AiAssistant from "./components/AiAssistant";
import AuthModal from "./components/AuthModal";
import ProfileModal from "./components/ProfileModal";
import WishlistManager from "./components/WishlistManager";

import { PRODUCTS } from "./data/products";
import { Product, CartItem, Reservation } from "./types";

export default function App() {
  // State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("petcorp_cart_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("petcorp_wishlist_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bookingsList, setBookingsList] = useState<Reservation[]>(() => {
    try {
      const saved = localStorage.getItem("petcorp_bookings_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOption, setSortOption] = useState<string>("recommended");

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // Specs Overlap Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem("petcorp_cart_v1", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("petcorp_wishlist_v1", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("petcorp_bookings_v1", JSON.stringify(bookingsList));
  }, [bookingsList]);

  // Handlers
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Dynamically sliding the cart open for absolute UX fluidity!
    setIsCartOpen(true);
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const isWislisted = prev.some((p) => p.id === product.id);
      if (isWislisted) {
        return prev.filter((p) => p.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleUpdateQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleAddBooking = (newBooking: Omit<Reservation, "id" | "status">) => {
    const bk: Reservation = {
      ...newBooking,
      id: `bk-${Date.now()}`,
      status: "pending",
    };
    setBookingsList((prev) => [bk, ...prev]);
  };

  // Filters logic
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subcategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === "price-low") {
      return a.price - b.price;
    }
    if (sortOption === "price-high") {
      return b.price - a.price;
    }
    if (sortOption === "rating") {
      return b.rating - a.rating;
    }
    return 0; // "recommended" - remains order of listing
  });

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll utilities
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA]" id="petcorp-app-root">
      {/* Header bar */}
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onCartToggle={() => setIsCartOpen(!isCartOpen)}
        onWishlistToggle={() => setIsWishlistOpen(!isWishlistOpen)}
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          scrollToSection("products-catalog-section");
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAiAssistant={() => setIsAiOpen(true)}
        onOpenBooking={() => scrollToSection("service-booking-section")}
        onOpenCalculator={() => scrollToSection("aquarium-calculator-section")}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Hero Display banner */}
      <HeroBannerSlider />

      <CategoryScroller
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          scrollToSection("products-catalog-section");
        }}
      />

      {/* Main Content Areas */}
      <main className="flex-grow bg-[#f2f4f8]">
        
        <WholesaleDeals />

        {/* Product Catalog Section */}
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" id="products-catalog-section">
          <div className="bg-[#f0f2f5] p-4 rounded-t-xl">
            <h2 className="font-bold text-xl text-gray-900 tracking-tight mb-2">
              Discover products for you
            </h2>
            {/* Price sort controllers */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <label className="text-xs font-bold text-gray-600 tracking-wide whitespace-nowrap">Sort By:</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="rounded-full border border-gray-300 bg-white px-4 py-2 text-[13px] font-semibold text-gray-800 shadow-sm focus:border-[#0B4F6C] focus:outline-none"
                id="catalog-sort"
              >
                <option value="recommended">Best Match</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="bg-[#f0f2f5] px-4 pb-8 rounded-b-xl">
            {sortedProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
                <HelpCircle className="h-12 w-12 mx-auto text-gray-350 mb-3" />
                <p className="font-serif text-lg font-bold text-gray-800">No products match your parameters.</p>
                <p className="text-xs text-gray-400 mt-1">Try resetting your category tab or refining the search bar keywords.</p>
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-5 rounded-full bg-[#0B4F6C] px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider"
                  id="reset-catalog-filters"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {sortedProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onAddToCart={handleAddToCart}
                    onViewDetails={(prod) => setSelectedProduct(prod)}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.some(w => w.id === p.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* PetCorp Botanical Engineering Lab: Calculator + Booking block */}
        <section className="bg-slate-100 border-t border-b border-gray-200 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            
            <div id="aquarium-calculator-section">
              <AquariumCalculator />
            </div>

            <div id="service-booking-section">
              <ServiceBooking
                onAddBooking={handleAddBooking}
                bookingsList={bookingsList}
              />
            </div>

          </div>
        </section>

        {/* Showroom visual promo banner */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 sm:p-12">
            <div className="absolute inset-0 opacity-25">
              <img
                src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=1200"
                alt="Bengaluru Showroom Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B35]">Showroom Spotlight</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1.5">
                Visit Petra Aquarium Showroom in Bangalore
              </h3>
              <p className="mt-4 text-xs sm:text-sm text-gray-300 leading-relaxed font-semibold">
                Experience massive 6-feet bespoke hardscapes in person at Koramangala. Meet our head aquascapes architect, pick your specimen from our quarantined tanks, and check customized glass structures. Complete custom sizing layouts with live assistance.
              </p>
              
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-extrabold text-[#F4C430] price-text">
                <span>📍 12th Main Road, Koramangala, Bangalore</span>
                <span>⏱️ Open daily: 10:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer block */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              {/* inline logo duplicate for branding consistency */}
              <svg className="h-8 w-8 text-[#FF6B35]" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 15 C15 55, 15 85, 50 85 C85 85, 85 55, 50 15 Z" />
              </svg>
              <div>
                <span className="font-serif text-xl font-bold tracking-tight">PetCorp</span>
                <span className="block text-[8px] tracking-wider uppercase text-gray-500">by Petra Aquarium</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              Delivering premium custom-molded visual nature reef structures, biological filtration power devices, and premium vet-assisted boarding solutions across metropolitan India since 2011.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Expertise Segments</h5>
            <ul className="space-y-1.5 text-xs text-gray-400 font-bold">
              <li className="cursor-pointer hover:text-white" onClick={() => { setActiveCategory("aquariums"); scrollToSection("products-catalog-section"); }}>Rimless Glass Tanks</li>
              <li className="cursor-pointer hover:text-white" onClick={() => { setActiveCategory("fish"); scrollToSection("products-catalog-section"); }}>Show-Grade Red Discus</li>
              <li className="cursor-pointer hover:text-white" onClick={() => { setActiveCategory("plants"); scrollToSection("products-catalog-section"); }}>In-vitro Tissue Cultures</li>
              <li className="cursor-pointer hover:text-white" onClick={() => { setActiveCategory("accessories"); scrollToSection("products-catalog-section"); }}>Automated Canister Filtration</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Helpful Tools</h5>
            <ul className="space-y-1.5 text-xs text-gray-400 font-bold">
              <li className="cursor-pointer hover:text-[#FF6B35]" onClick={() => scrollToSection("aquarium-calculator-section")}>Volume Weight Estimator</li>
              <li className="cursor-pointer hover:text-[#FF6B35]" onClick={() => scrollToSection("service-booking-section")}>Schedule Installation</li>
              <li className="cursor-pointer hover:text-[#FF6B35]" onClick={() => setIsAiOpen(true)}>Consult Finley AI Bot</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h5 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Verified Credentials</h5>
            <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
                <span>Live-Transit Insured Shield</span>
              </div>
              <p className="text-[10px] text-gray-500 leading-normal">
                If fish arrivals present any transportation stress, raise a video claim on WhatsApp within 2 hours of unboxing for instant processing.
              </p>
            </div>
          </div>

        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-gray-600">
          <p>© 2026 PetCorp (Petra Aquarium Ltd). Engineered in Bangalore. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">Live Sizing T&C</span>
            <span className="hover:text-white cursor-pointer">Privacy Guidelines</span>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartManager
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <WishlistManager
          wishlist={wishlist}
          onClose={() => setIsWishlistOpen(false)}
          onRemove={(id) => setWishlist((prev) => prev.filter((p) => p.id !== id))}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* AI Bot Advisor */}
      <AiAssistant
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Detailed Technical Specifications Modal Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden p-4" id="specs-modal-overlay">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          
          <div className="relative bg-white rounded-2xl w-full max-w-xl mx-auto overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
            
            {/* Modal Image Header */}
            <div className="relative overflow-hidden bg-gray-100 shrink-0">
              <div className="aspect-16/9 w-full relative">
                <img
                  src={selectedProduct.images?.studio || selectedProduct.images?.lifestyle || selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Image Set Gallery if available */}
              {selectedProduct.images && (
                <div className="absolute bottom-2 left-2 right-2 flex gap-2 overflow-x-auto pb-1 no-scrollbar drop-shadow-md">
                  {Object.entries(selectedProduct.images).map(([type, url]) => {
                    if (!url) return null;
                    return (
                      <div key={type} className="h-10 w-14 shrink-0 rounded border border-white/50 overflow-hidden bg-white/20 backdrop-blur-sm">
                         <img src={url} alt={`${selectedProduct.name} ${type}`} className="h-full w-full object-cover" />
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white font-bold leading-none hover:bg-black/85 transition"
              >
                ✕
              </button>
            </div>

            {/* Modal Core Specifications */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B35]">
                    {selectedProduct.brand || selectedProduct.category} · {selectedProduct.subcategory}
                  </span>
                  {selectedProduct.care_level && selectedProduct.category === 'live-fish' && (
                     <span className={`px-1.5 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider ${
                       selectedProduct.care_level === 'Beginner' ? 'bg-green-100 text-green-700' :
                       selectedProduct.care_level === 'Advanced' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                     }`}>{selectedProduct.care_level}</span>
                  )}
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-900 mt-1">{selectedProduct.seo_title || selectedProduct.name}</h3>
                
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="flex text-[#F4C430]">
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                  <span className="text-xs font-bold text-gray-800">{selectedProduct.rating.toFixed(1)}</span>
                  <span className="text-xs text-gray-400">({selectedProduct.reviewsCount} customer reviews)</span>
                </div>
              </div>

              <div className="border-t border-gray-150 pt-3">
                <p className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-1.5">Description</p>
                <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                  {selectedProduct.description_long || selectedProduct.longDescription || selectedProduct.description}
                </p>
                {selectedProduct.features && selectedProduct.features.length > 0 && (
                  <ul className="mt-3 list-disc pl-4 text-xs text-gray-600 space-y-1">
                    {selectedProduct.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )}
              </div>

              <div className="border-t border-gray-150 pt-3">
                <p className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Technical Parameters / Specs</p>
                <div className="grid grid-cols-2 gap-2 bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-xs text-gray-600 leading-normal">
                  {selectedProduct.specs && Object.entries(selectedProduct.specs).map(([key, value]) => (
                    <div key={key}>
                      <span className="font-bold text-gray-755 text-gray-800">{key}:</span> <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                  {selectedProduct.specifications && Object.entries(selectedProduct.specifications).map(([key, value]) => (
                    <div key={`spec-${key}`}>
                      <span className="font-bold text-gray-755 text-gray-800">{key}:</span> <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedProduct.search_keywords && selectedProduct.search_keywords.length > 0 && (
                <div className="border-t border-gray-150 pt-3">
                   <p className="text-[10px] text-gray-400 leading-tight">
                     Related keywords: {selectedProduct.search_keywords.slice(0, 5).join(', ')}
                   </p>
                </div>
              )}

              <div className="border-t border-gray-150 pt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400 font-bold block">Current Tariff:</span>
                  <span className="text-lg font-extrabold text-[#0B4F6C] price-text">
                    ₹{selectedProduct.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex gap-2.5">
                  <button
                    onClick={() => handleToggleWishlist(selectedProduct)}
                    className={`inline-flex items-center justify-center rounded-full h-10 w-10 border transition ${
                      wishlist.some(w => w.id === selectedProduct.id)
                        ? "border-red-100 bg-red-50 text-red-500 hover:bg-red-100"
                        : "border-gray-300 bg-white text-gray-400 hover:text-red-500 hover:bg-red-50 border"
                    }`}
                    title="Toggle Wishlist"
                  >
                    <Heart className={`h-4 w-4 ${wishlist.some(w => w.id === selectedProduct.id) ? "fill-current" : ""}`} />
                  </button>
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B35] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#e0531e]"
                    id={`modal-add-${selectedProduct.id}`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>Add To Cart</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProduct(null);
                      setIsAiOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-5 py-2.5 text-xs font-extrabold text-[#0B4F6C] hover:bg-slate-50 transition hidden sm:inline-flex"
                    id={`modal-ai-ask-${selectedProduct.id}`}
                  >
                    <span>Ask Finley</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
