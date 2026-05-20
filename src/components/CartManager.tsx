import { useState } from "react";
import { ShoppingCart, Plus, Minus, Trash2, Ticket, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { CartItem } from "../types";

interface CartManagerProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemoveItem: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function CartManager({ cart, onUpdateQuantity, onRemoveItem, isOpen, onClose }: CartManagerProps) {
  const [coupon, setCoupon] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [shippingMethod, setShippingMethod] = useState<"courier" | "pickup">("courier");
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Calculations
  const itemsSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Custom discount code: PETCORP10 (10%), BIOTOP15 (15% for orders above ₹5000)
  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "PETCORP10") {
      setAppliedDiscount({ code: "PETCORP10", percent: 10 });
      setCoupon("");
    } else if (code === "BIOTOP15") {
      if (itemsSubtotal > 5000) {
        setAppliedDiscount({ code: "BIOTOP15", percent: 15 });
        setCoupon("");
      } else {
        alert("BIOTOP15 coupon requires a minimum subtotal of ₹5,000!");
      }
    } else {
      alert("Invalid coupon code! Try PETCORP10");
    }
  };

  const discountAmount = appliedDiscount ? Math.round((itemsSubtotal * appliedDiscount.percent) / 100) : 0;
  const deliveryCharges = shippingMethod === "pickup" ? 0 : itemsSubtotal > 3000 ? 0 : 350; // free delivery above ₹3,000
  const gstAmount = Math.round((itemsSubtotal - discountAmount) * 0.18); // 18% standard pet/aquarium accessories tax
  const grandTotal = itemsSubtotal - discountAmount + deliveryCharges + gstAmount;

  // WhatsApp Checkout String Generation
  const triggerWhatsAppCheckout = () => {
    if (!checkoutName || !checkoutPhone) {
      alert("Please enter your name and phone number to prepare your WhatsApp order!");
      return;
    }

    let itemsString = cart
      .map((item, idx) => `${idx + 1}. *${item.product.name}* x ${item.quantity} (₹${item.product.price})`)
      .join("\n");

    const messagePayload = `*PETCORP ORDER REQUEST* 🐠🐾
-----------------------------------------
*Customer Details:*
👤 Name: ${checkoutName}
📞 Phone: ${checkoutPhone}
🗺️ Way/Address: ${shippingMethod === "pickup" ? "Pick-Up in Bangalore Showroom" : checkoutAddress || "Pan-India Address info requested"}
📦 Shipping Method: ${shippingMethod === "pickup" ? "Store Pickup (Koramangala)" : "Priority Insured Shipping"}

*Items Ordered:*
${itemsString}

-----------------------------------------
💳 *Summary:*
• Items Subtotal: ₹${itemsSubtotal.toLocaleString()}
• Coupon Applied: ${appliedDiscount ? `${appliedDiscount.code} (-${appliedDiscount.percent}%)` : "None"}
• Discount: -₹${discountAmount.toLocaleString()}
• GST (18%): ₹${gstAmount.toLocaleString()}
• Shipping: ${deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
🔥 *Grand Total:* *₹${grandTotal.toLocaleString()}*

_Please confirm stock and dispatch schedule!_`;

    // Encode payload
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(messagePayload)}`;
    
    // Redirect
    window.open(whatsappUrl, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-container">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-5">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-gray-200">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-[#0B4F6C] text-white">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-[#FF6B35]" />
              <h2 className="font-serif text-lg font-bold">Your Checkout Cart</h2>
            </div>
            <button onClick={onClose} className="rounded-full bg-black/10 hover:bg-black/20 text-white p-1 text-xs font-bold leading-none w-7 h-7 flex items-center justify-center">
              ✕
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <ShoppingBag className="h-16 w-16 mx-auto text-gray-250 mb-3" />
                <p className="font-serif text-base font-bold text-gray-700">Your cart is empty</p>
                <p className="text-xs text-gray-400 mt-1">Explore our premium discus, tanks, and automated filters to fill it up!</p>
                <button onClick={onClose} className="mt-5 rounded-full bg-[#0B4F6C] px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider">
                  Browse Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 border-b border-gray-100 pb-3" id={`cart-item-${item.product.id}`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-16 w-16 rounded-lg object-cover object-center bg-gray-50 shrink-0 border border-gray-150"
                      referrerPolicy="no-referrer"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans text-xs font-bold text-gray-900 line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-[#0B4F6C] font-semibold">{item.product.subcategory}</p>
                      
                      <div className="flex items-center justify-between mt-2.5">
                        {/* Price computation */}
                        <span className="text-xs font-extrabold text-[#0B4F6C] price-text">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>

                        {/* Adjust qty */}
                        <div className="inline-flex items-center rounded-lg bg-gray-100 p-0.5 border border-gray-200">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-gray-500 hover:text-black hover:bg-white rounded"
                            id={`qty-minus-${item.product.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-black price-text">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-gray-500 hover:text-black hover:bg-white rounded"
                            id={`qty-plus-${item.product.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-gray-400 hover:text-red-500 p-1 self-start"
                      title="Delete Product"
                      id={`cart-del-${item.product.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                {/* Shipping Selection */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Distribution Type</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setShippingMethod("courier")}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs font-bold transition ${
                        shippingMethod === "courier"
                          ? "border-[#0B4F6C] bg-white text-[#0B4F6C]"
                          : "border-gray-200 bg-transparent text-gray-500"
                      }`}
                      id="shipping-courier-btn"
                    >
                      <ShoppingBag className="h-4 w-4 mb-1" />
                      <span>Priority Courier</span>
                    </button>

                    <button
                      onClick={() => setShippingMethod("pickup")}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs font-bold transition ${
                        shippingMethod === "pickup"
                          ? "border-[#0B4F6C] bg-white text-[#0B4F6C]"
                          : "border-gray-200 bg-transparent text-gray-500"
                      }`}
                      id="shipping-pickup-btn"
                    >
                      <Store className="h-4 w-4 mb-1" />
                      <span>Showroom Pickup</span>
                    </button>
                  </div>
                  
                  <p className="text-[10px] text-gray-400 leading-snug">
                    {shippingMethod === "courier"
                      ? "• Free shipping on orders above ₹3,000 across India. For aquatic livestock, we custom pack with temperature boxes."
                      : "• Pickup anytime from our main Bangalore showroom in Koramangala. Saves packaging and delivery latency."}
                  </p>
                </div>

                {/* Coupons */}
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Discount Credentials</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="e.g. PETCORP10"
                      className="flex-1 bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 text-xs font-bold uppercase"
                      id="coupon-input-field"
                    />
                    <button
                      onClick={applyCoupon}
                      className="rounded-lg bg-[#0B4F6C] text-white text-xs font-extrabold px-3.5 hover:bg-[#073c52]"
                      id="coupon-apply-btn"
                    >
                      <Ticket className="h-4 w-4 inline mr-1" /> Apply
                    </button>
                  </div>
                  {appliedDiscount && (
                    <div className="text-[11px] text-emerald-600 font-extrabold flex justify-between">
                      <span>✓ Applied `{appliedDiscount.code}`</span>
                      <span>-{appliedDiscount.percent}% discount</span>
                    </div>
                  )}
                  <p className="text-[9px] text-gray-400">
                    💡 Tip: Enter *PETCORP10* to claim an instant 10% catalog discount.
                  </p>
                </div>

                {/* Checkout particulars */}
                <div className="border-t border-gray-150 pt-4 space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Recipient Specifics</p>
                  
                  <input
                    type="text"
                    required
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    placeholder="Reciever Name"
                    className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold"
                    id="checkout-name"
                  />
                  
                  <input
                    type="tel"
                    required
                    value={checkoutPhone}
                    onChange={(e) => setCheckoutPhone(e.target.value)}
                    placeholder="Contact WhatsApp +91..."
                    className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold"
                    id="checkout-phone"
                  />

                  {shippingMethod === "courier" && (
                    <input
                      type="text"
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                      placeholder="Delivery Address, State, Pincode"
                      className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-xs font-semibold"
                      id="checkout-address"
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Checkout Footer Calculation */}
          {cart.length > 0 && (
            <div className="px-6 py-5 border-t border-gray-150 bg-slate-50 text-xs">
              <div className="space-y-1.5 font-bold text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Gross Catalog items:</span>
                  <span className="price-text text-gray-900">{formatPrice(itemsSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Active Coupon Discount:</span>
                    <span className="price-text font-black">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST Regulatory Levy (18%):</span>
                  <span className="price-text text-gray-900">{formatPrice(gstAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Oxygen-Insured Shipping:</span>
                  <span className="price-text text-gray-950">
                    {deliveryCharges === 0 ? "FREE" : formatPrice(deliveryCharges)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-dashed border-gray-300 pt-2 text-sm font-extrabold text-[#0B4F6C]">
                  <span>Estimated Total (INR):</span>
                  <span className="price-text text-base font-black">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Instantly trigger WhatsApp Checkout */}
              <button
                onClick={triggerWhatsAppCheckout}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-3 text-sm font-extrabold text-white transition hover:bg-[#e0531e]"
                id="btn-whatsapp-order"
              >
                <span>Complete Checkout via WhatsApp</span>
              </button>
              
              <div className="mt-2.5 text-center flex items-center justify-center gap-1 text-[10px] text-gray-400 font-semibold">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>PetCorp secure order verification system.</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
