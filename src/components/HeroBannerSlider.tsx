import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BANNERS = [
  {
    id: "promo-1",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200",
    title: "Get 50% cashback",
    subtitle: "Everything under ₹299",
    color: "from-pink-500 to-purple-600",
    textPosition: "left"
  },
  {
    id: "promo-2",
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=1200",
    title: "Premium Aquarium Setups",
    subtitle: "Free White Glove Delivery",
    color: "from-[#0B4F6C] to-blue-900",
    textPosition: "bottom"
  },
  {
    id: "promo-3",
    image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&q=80&w=1200",
    title: "Live Fish Bonanza",
    subtitle: "Unlimited 5% cashback with PetCorp Card",
    color: "from-cyan-600 to-[#0B4F6C]",
    textPosition: "right"
  }
];

export default function HeroBannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideTo = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 overflow-hidden rounded-lg">
      <div 
        className="flex transition-transform duration-500 ease-out h-[250px] sm:h-[400px]"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {BANNERS.map((banner) => (
          <div key={banner.id} className="min-w-full h-full relative cursor-pointer">
            <img 
              src={banner.image} 
              alt={banner.title} 
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} opacity-40`}></div>
            
            <div className={`absolute inset-0 p-6 sm:p-12 flex flex-col justify-center ${
              banner.textPosition === 'left' ? 'items-start text-left' :
              banner.textPosition === 'right' ? 'items-end text-right' :
              'items-start justify-end text-left'
            }`}>
              <h2 className="text-white text-3xl sm:text-5xl font-black tracking-tight mb-2 max-w-md drop-shadow-md">
                {banner.title}
              </h2>
              <p className="text-white text-lg sm:text-xl font-bold bg-black/30 px-3 py-1 rounded inline-block backdrop-blur-sm">
                {banner.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => slideTo((currentIndex - 1 + BANNERS.length) % BANNERS.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center bg-white/80 rounded-full text-slate-800 shadow-lg hover:bg-white transition"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button 
        onClick={() => slideTo((currentIndex + 1) % BANNERS.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center bg-white/80 rounded-full text-slate-800 shadow-lg hover:bg-white transition"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {BANNERS.map((_, idx) => (
          <button
            key={idx}
            className={`h-2.5 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-white' : 'w-2.5 bg-white/50'}`}
            onClick={() => slideTo(idx)}
          />
        ))}
      </div>
    </div>
  );
}
