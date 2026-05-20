import { ShoppingCart, Star, Eye, ShieldCheck, Heart } from "lucide-react";

// For the icon names, we'll use emojis or simple svgs inline, or real images from products
const CATEGORIES = [
  { id: "all", name: "Craxy Prices", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=100&q=80", tag: "Hot" },
  { id: "live-fish", name: "Live Fish", image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=100&q=80" },
  { id: "aquariums", name: "Aquariums", image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=100&q=80" },
  { id: "heaters", name: "Heaters", image: "https://images.unsplash.com/photo-1517740209638-341eec7d3298?w=100&q=80" },
  { id: "decor", name: "Decor", image: "https://images.unsplash.com/photo-1520302630592-fac87d60e7e1?w=100&q=80" },
  { id: "plants", name: "Plants", image: "https://images.unsplash.com/photo-1528114036125-927cbcd97435?w=100&q=80" },
  { id: "accessories", name: "Tools", image: "https://images.unsplash.com/photo-1550974164-966a3375cb98?w=100&q=80" },
];

interface CategoryScrollerProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export default function CategoryScroller({ activeCategory, setActiveCategory }: CategoryScrollerProps) {
  return (
    <div className="w-full bg-white border-b border-gray-200 py-3 mt-4 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-4 sm:gap-8 overflow-x-auto no-scrollbar items-start pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="flex flex-col items-center gap-2 min-w-[72px] group"
            >
              <div className={`relative h-16 w-16 overflow-hidden rounded-full border-2 transition-all p-0.5 ${activeCategory === cat.id ? 'border-[#0B4F6C] shadow-md scale-105' : 'border-transparent hover:border-gray-300'}`}>
                {cat.tag && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-b-md z-10 whitespace-nowrap">
                    {cat.tag}
                  </span>
                )}
                <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                   <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                </div>
              </div>
              <span className={`text-xs font-semibold whitespace-nowrap ${activeCategory === cat.id ? 'text-[#0B4F6C]' : 'text-gray-700'}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
