import { Star, ShieldCheck, Heart, Plus } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onViewDetails: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  isWishlisted: boolean;
  key?: string;
}

export default function ProductCard({ product, onAddToCart, onViewDetails, onToggleWishlist, isWishlisted }: ProductCardProps) {
  // Format Indian Price
  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white border border-gray-100 transition hover:-translate-y-1 hover:shadow-lg" id={`product-card-${product.id}`}>
      {/* Product Image Section */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F9FA] p-0 cursor-pointer flex items-center justify-center" onClick={() => onViewDetails(product)}>
        <img
          src={product.images?.thumbnail || product.image || product.images?.studio}
          alt={product.name}
          className="h-full w-full object-cover mix-blend-multiply transition duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Wishlist Button Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute left-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors ${
            isWishlisted ? "text-red-500" : "text-gray-400 hover:text-red-500"
          }`}
          title="Toggle Wishlist"
        >
          <Heart className={`h-4.5 w-4.5 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Floating Add to Cart Button (Yellow +) */}
        {product.inStock && (
           <button
             onClick={(e) => {
               e.stopPropagation();
               onAddToCart(product);
             }}
             className="absolute right-3 bottom-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C430] text-gray-900 shadow-md transition hover:scale-110"
             title="Add to Cart"
             id={`add-btn-${product.id}`}
           >
             <Plus className="h-6 w-6 font-black" />
           </button>
        )}
      </div>

      {/* Main Content Info */}
      <div className="flex flex-1 flex-col p-4 border-t border-gray-100">
        
        <h3 className="font-serif text-[14px] font-semibold text-gray-900 line-clamp-2 leading-snug min-h-[40px] mb-2 cursor-pointer hover:text-[#0B4F6C]" onClick={() => onViewDetails(product)}>
          {product.name}
        </h3>

        {/* Price & Discount row */}
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {discountPercent > 0 && (
             <span className="inline-flex items-center rounded bg-[#cc0c39] px-1.5 py-0.5 text-[11px] font-bold text-white">
               -{discountPercent}%
             </span>
          )}
          <div className="flex items-baseline gap-1">
             <span className="text-lg font-black text-[#0f1111] font-sans">
               {formatPrice(product.price)}
             </span>
             {product.originalPrice && (
               <span className="text-xs text-gray-500 line-through font-medium">
                 {formatPrice(product.originalPrice)}
               </span>
             )}
          </div>
        </div>
        
        {/* Rating Line */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center text-[#de7921]">
            <Star className="h-4 w-4 fill-current" />
            <span className="ml-1 text-xs font-bold">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-[#007185] hover:underline cursor-pointer">{product.reviewsCount}+ bought in past month</span>
        </div>
        
        {!product.inStock && (
          <span className="text-xs font-bold text-red-500 mt-1">Out of stock</span>
        )}

      </div>
    </div>
  );
}
