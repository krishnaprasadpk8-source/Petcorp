import { X, Trash2, ShoppingCart } from "lucide-react";
import { Product } from "../types";

interface WishlistManagerProps {
  wishlist: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function WishlistManager({
  wishlist,
  onClose,
  onRemove,
  onAddToCart,
}: WishlistManagerProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300">
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-gray-900">Your Wishlist</h2>
          <button 
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {wishlist.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center opacity-70">
              <p className="text-sm font-semibold text-gray-500 mb-2">Your wishlist is looking a bit empty.</p>
              <button 
                onClick={onClose} 
                className="mt-4 rounded-full bg-[#0B4F6C] px-6 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-[#083A52]"
              >
                Browse Shop
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlist.map((item) => (
                <div key={`wishlist-${item.id}`} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm hover:shadow-md transition">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gray-50 p-2">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </div>
                  
                  <div className="flex flex-1 flex-col justify-center">
                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">{item.category}</p>
                    <div className="mt-2 text-sm font-black text-[#0B4F6C]">
                      ₹{item.price.toLocaleString()}
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="rounded-full p-1.5 text-red-400 hover:bg-red-50 hover:text-red-500 transition"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    
                    <button
                      onClick={() => {
                        onAddToCart(item);
                        onRemove(item.id);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B4F6C]/10 text-[#0B4F6C] hover:bg-[#0B4F6C]/20 transition"
                      title="Move to Cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
