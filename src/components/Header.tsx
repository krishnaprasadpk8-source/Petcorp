import { ShoppingCart, Search, MessageSquareCode, Sparkles, CalendarRange, Menu, X, User, Heart } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onCartToggle: () => void;
  onWishlistToggle: () => void;
  activeCategory: string;
  setActiveCategory: (cat: any) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenAiAssistant: () => void;
  onOpenBooking: () => void;
  onOpenCalculator: () => void;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export default function Header({
  cartCount,
  wishlistCount,
  onCartToggle,
  onWishlistToggle,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  onOpenAiAssistant,
  onOpenBooking,
  onOpenCalculator,
  onOpenAuth,
  onOpenProfile,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const categories = [
    { id: "all", label: "All Products" },
    { id: "live-fish", label: "Live Fish" },
    { id: "aquariums", label: "Aquarium Tanks" },
    { id: "filtration", label: "Filtration" },
    { id: "lighting", label: "Lighting" },
    { id: "fish-food", label: "Fish Food" },
    { id: "water-care", label: "Water Care" },
    { id: "decorations", label: "Decorations" },
    { id: "air-pumps", label: "Air Pumps" },
    { id: "heaters", label: "Heaters" },
    { id: "aquascaping", label: "Aquascaping" },
    { id: "tools", label: "Tools & Maintenance" },
    { id: "auto-feeders", label: "Auto Feeders" },
    { id: "accessories", label: "Accessories" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      {/* Top Banner */}
      <div className="bg-[#0B4F6C] px-4 py-1.5 text-center text-xs font-medium text-white">
        🐾 Pan-India live-track shipping with Live-Arrival Safe Transit Guarantee! Free store pickup in Bangalore.
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Brand Identity / Inline Logo */}
          <div className="flex flex-shrink-0 cursor-pointer items-center gap-3" onClick={() => setActiveCategory("all")}>
            {/* Inline SVG Logo - Stylized Paw merged with Water Droplet */}
            <svg className="h-10 w-10 text-[#0B4F6C]" viewBox="0 0 100 100" fill="currentColor">
              {/* Pet Droplet outer shroud */}
              <path d="M50 15 C15 55, 15 85, 50 85 C85 85, 85 55, 50 15 Z" fill="#0B4F6C"/>
              
              {/* White paw shapes inside the droplet */}
              {/* Center Pad */}
              <ellipse cx="50" cy="62" rx="14" ry="11" fill="#F8F9FA" />
              {/* Left Pad */}
              <circle cx="28" cy="50" r="6" fill="#F8F9FA" />
              {/* Mid Left Pad */}
              <circle cx="39" cy="38" r="6.5" fill="#FF6B35" /> {/* Highlighted with Coral */}
              {/* Mid Right Pad */}
              <circle cx="61" cy="38" r="6.5" fill="#F4C430" /> {/* Highlighted with Gold */}
              {/* Right Pad */}
              <circle cx="72" cy="50" r="6" fill="#F8F9FA" />
            </svg>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#0B4F6C]" id="brand-logo-text">
                PetCorp
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-gray-400">
                by Petra Aquarium
              </span>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Search className="h-5 w-5" />
            </span>
            <input
              type="text"
              placeholder="Search premium aquariums, discus, canister filters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-gray-300 bg-gray-50 py-2.5 pl-10 pr-4 text-sm font-medium transition focus:border-[#0B4F6C] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0B4F6C]"
              id="desktop-search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-gray-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Actions Menu */}
          <div className="flex items-center gap-2">
            
            {/* Calculator tool */}
            <button
              onClick={onOpenCalculator}
              className="flex items-center gap-1.5 rounded-full bg-[#F4C430]/15 px-3.5 py-2 text-xs font-bold text-[#b88c05] transition hover:bg-[#F4C430]/25"
              title="Aquascape Volume & Soil Estimator"
              id="btn-aquascaping-calculator"
            >
              <Sparkles className="h-4 w-4 text-[#F4C430]" fill="#F4C430" />
              <span className="hidden lg:inline">Aquascaping Calc</span>
            </button>

            {/* Custom Consultation */}
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-2 text-xs font-bold text-[#0B4F6C] transition hover:bg-slate-200"
              title="Book Custom Aquarium Install"
              id="btn-custom-consultation"
            >
              <CalendarRange className="h-4 w-4" />
              <span className="hidden lg:inline">Book Service</span>
            </button>

            {/* Chatbot Companion */}
            <button
              onClick={onOpenAiAssistant}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B35]/10 text-[#FF6B35] transition hover:bg-[#FF6B35]/20"
              title="Speak with Finley AI Advisor"
              id="btn-chatbot-companion"
            >
              <MessageSquareCode className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[8px] font-extrabold text-white">
                AI
              </span>
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onWishlistToggle}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-100"
              aria-label="Wishlist"
              title="Wishlist"
              id="btn-wishlist-trigger"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 animate-pulse items-center justify-center rounded-full bg-red-500 text-xs font-extrabold text-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onCartToggle}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#0B4F6C] transition hover:bg-slate-200"
              aria-label="Shopping Cart"
              id="btn-cart-trigger"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 animate-pulse items-center justify-center rounded-full bg-[#FF6B35] text-xs font-extrabold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Trigger */}
            <div className="relative group/auth">
              <button
                onClick={user ? undefined : onOpenAuth}
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#0B4F6C] transition hover:bg-slate-200 overflow-hidden"
                title={user ? "My Profile" : "Sign In"}
                id="btn-auth-trigger"
              >
                {user && user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} className="h-full w-full object-cover" />
                ) : (
                  <User className="h-5 w-5" />
                )}
              </button>
              
              {user && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-white p-2 border border-gray-100 shadow-xl opacity-0 invisible group-hover/auth:opacity-100 group-hover/auth:visible transition-all">
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="text-xs font-bold text-gray-900 truncate">{user.displayName || "Member"}</p>
                    <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                  </div>
                  <button 
                    onClick={onOpenProfile}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-slate-50 rounded-lg transition"
                  >
                    Edit Profile
                  </button>
                  <button 
                    onClick={() => logout()}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 md:hidden"
              id="btn-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search - Only visible on small screens */}
        <div className="relative mb-3 block md:hidden">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search matching pet/aquarium parts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-9 pr-4 text-xs font-semibold focus:border-[#0B4F6C] focus:bg-white focus:outline-none"
            id="mobile-search-input"
          />
        </div>

        {/* Categories Bar (Desktop) */}
        <div className="hidden border-t border-gray-100 py-3.5 md:flex md:items-center md:justify-center md:gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-5 py-2 text-xs font-bold tracking-wide uppercase transition ${
                activeCategory === cat.id
                  ? "bg-[#0B4F6C] text-white shadow-md shadow-[#0B4F6C]/10"
                  : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-black"
              }`}
              id={`cat-btn-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Categories</p>
          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-center rounded-lg py-2.5 text-xs font-extrabold ${
                  activeCategory === cat.id
                    ? "bg-[#0B4F6C] text-white"
                    : "bg-gray-50 text-gray-700 active:bg-gray-100"
                }`}
                id={`mobile-cat-btn-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          
          <div className="border-t border-gray-100 pt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenCalculator();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-[#F4C430]/10 py-2.5 text-xs font-bold text-[#b88c05]"
              id="mobile-btn-calculator"
            >
              <Sparkles className="h-4 w-4" fill="#F4C430" />
              <span>Aquascaping Calculator</span>
            </button>

            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 py-2.5 text-xs font-bold text-[#0B4F6C]"
              id="mobile-btn-booking"
            >
              <CalendarRange className="h-4 w-4" />
              <span>Book Custom Installation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
