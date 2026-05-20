export default function WholesaleDeals() {
  const deals = [
    {
      id: 1,
      title: "Live Fishes",
      badge: "Under ₹299",
      image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=500&q=80",
    },
    {
      id: 2,
      title: "Aquarium Tanks",
      badge: "Starting ₹179",
      image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=500&q=80",
    },
    {
      id: 3,
      title: "Accessories",
      badge: "Under ₹199",
      image: "https://images.unsplash.com/photo-1517740209638-341eec7d3298?w=500&q=80",
    },
    {
      id: 4,
      title: "Shop all deals",
      badge: "Get 50% Cashback",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&q=80",
      isSpecial: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
        Wholesale prices + Free delivery always
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {deals.map(deal => (
          <div key={deal.id} className="relative bg-gray-100 rounded-lg overflow-hidden group cursor-pointer aspect-square sm:aspect-[4/5] flex flex-col">
            <div className="flex-1 relative overflow-hidden">
               <img 
                 src={deal.image} 
                 alt={deal.title} 
                 className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
               />
               
               {/* Sunburst badge */}
               <div className="absolute bottom-2 right-2">
                 <div className="relative flex items-center justify-center h-14 w-14 sm:h-16 sm:w-16">
                    {/* CSS starburst shape */}
                    <div className="absolute inset-0 bg-[#F4C430] rotate-45 transform"></div>
                    <div className="absolute inset-0 bg-[#F4C430] rotate-12 transform scale-95"></div>
                    <div className="absolute inset-0 bg-[#F4C430] -rotate-12 transform scale-95"></div>
                    <div className="absolute inset-0 bg-[#F4C430] rounded-full scale-105"></div>
                    
                    <span className="relative z-10 text-center font-black text-xs sm:text-sm text-gray-900 leading-tight p-1">
                      {deal.badge.split(' ').map((word, i) => (
                         <span key={i} className={i === 1 ? 'block text-sm sm:text-base' : 'block text-[10px] sm:text-xs'}>{word}</span>
                      ))}
                    </span>
                 </div>
               </div>
            </div>
            <div className="p-3 bg-white border-t border-gray-100">
               <h3 className="font-semibold text-sm text-gray-800">{deal.title}</h3>
            </div>
          </div>
        ))}
      </div>
      
      <button className="text-[#0B4F6C] font-semibold text-sm mt-4 hover:underline">
        See all deals
      </button>
    </div>
  );
}
