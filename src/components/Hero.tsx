import { ArrowRight, Waves, Compass, ShieldCheck } from "lucide-react";

interface HeroProps {
  onExploreClick: () => void;
  onConsultationClick: () => void;
}

export default function Hero({ onExploreClick, onConsultationClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-slate-900 pb-16 pt-24 sm:pb-20 sm:pt-32">
      {/* Background Image Overlay with deep slate tint */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="/images/aquascaping_ecommerce_1779306802939.png"
          alt="Premium Underwater Aquascaping"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          
          {/* Main Copy */}
          <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-400">
              <span className="flex h-2 w-2 rounded-full bg-teal-400"></span>
              India's Premier Aquatic Architects
            </div>

            <h1 className="mt-4 font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Everything Your <br />
              <span className="text-[#FF6B35]">Pet Deserves</span>
            </h1>

            <p className="mt-4 font-sans text-base text-gray-300 sm:text-lg">
              Crafting bespoke aquariums, supplying verified healthy exotic species, and sourcing premium nutritional care foods. From Bangalore to every corner of India, we deliver luxury nature ecosystems safely to your doorstep.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B35] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#FF6B35]/25 transition hover:bg-[#e0531e]"
                id="hero-explore-btn"
              >
                Browse Store Catalog
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onConsultationClick}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-400 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                id="hero-consult-btn"
              >
                Custom Design Consultation
              </button>
            </div>
          </div>

          {/* Quick Value Props Cards */}
          <div className="mt-12 col-span-5 hidden lg:block">
            <div className="space-y-4 rounded-2xl bg-white/5 p-6 backdrop-blur-md border border-white/10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#F4C430]">Why Choose PetCorp</p>
              
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B4F6C] text-[#F8F9FA]">
                  <Waves className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Custom Coral & aquascapes</h4>
                  <p className="text-xs text-gray-400">Designed by Bangalore's top certified aquascaping specialists with customized layout matching.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B4F6C] text-[#F8F9FA]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Priority Safe Shipping</h4>
                  <p className="text-xs text-gray-400">We pack livestock with specialized temperature wraps & heavy oxygen. Zero transit stress guaranteed.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B4F6C] text-[#F8F9FA]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Continuous Post-Install Care</h4>
                  <p className="text-xs text-gray-400">Regular water testing, filter health cleaning, and vet recommendations available via subscription contract.</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Small Trust Metrics Bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-8 text-center sm:text-left">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Showroom Location</dt>
              <dd className="mt-1 text-base font-bold text-white price-text">Koramangala, BLR</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Livestock Safe Rate</dt>
              <dd className="mt-1 text-base font-bold text-white price-text">99.4% Delivery Care</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Completed Layouts</dt>
              <dd className="mt-1 text-base font-bold text-white price-text">450+ Luxury Installs</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-400">Assigned Specialists</dt>
              <dd className="mt-1 text-base font-bold text-white price-text">Vets & Aquarists</dd>
            </div>
          </dl>
        </div>

      </div>
    </div>
  );
}
