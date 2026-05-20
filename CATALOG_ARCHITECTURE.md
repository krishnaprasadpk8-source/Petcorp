# Petra Aquarium - Enterprise E-Commerce Catalog Architecture
*Version 1.0 | Prepared by PetCorp System Architect*

---

## 1. MASTER CATEGORY STRUCTURE
A professional, deeply nested hierarchical structure designed for scalability and seamless navigation across mobile and web.

*   **Live Fish & Livestock**
    *   *Bettas & Labyrinth Fish*: Fullmoon, Plakat, Crowntail, Female Bettas, Gouramis.
    *   *Monster Fish & Predators*: Arowana, Alligator Gar, Peacock Bass, Stingrays.
    *   *Cichlids*: Oscars (Tiger, Red Chilli, Copper), Flowerhorn, South American, African.
    *   *Goldfish & Koi*: Oranda, Black Moor, Fancy Goldfish, SK Gold, Veiltail Koi.
    *   *Tetras & Barbs*: Neon, Serpae, Widow Tetra, Tiger Barb, Denison Barb.
    *   *Community & Livebearers*: Guppies, Mollies, Platies, Swordtails.
    *   *Bottom Feeders & Sharks*: Catfish, Suckers, Red Tail Shark, Loaches, Eels.
    *   *Rainbowfish & Exotics*: Parrots (Polar, Red, Yellow), Knife Fish.
    *   *Invertebrates & Amphibians*: Apple Snails, Shrimp, Lobsters/Crayfish.
*   **Aquarium Tanks & Bowls**
    *   *Premium Glass Tanks*: Ultra Clear Tanks, Curved Tanks.
    *   *Nano & Betta Setups*: Mini Aquariums, Wall Bowls, Betta Multi-Tanks.
    *   *Tank & Cabinet Combos*: Nemo Series, Bluepet Series, Feed Cabinet Combos.
    *   *Glass Bowls*: 4" to 12" Hand-blown bowls.
*   **Filtration & Media**
    *   *Canister Filters*: Standard & UV Canisters (Sobo AQ Series).
    *   *Internal Filters*: Sobo FE, HN Series.
    *   *Hang-On-Back (HOB)*: Sobo WP Series.
    *   *Sponge & Bio Filters*: Xinyou, Nemo SF, Hallofeed.
    *   *Top Filters & Filter Media*: Filter Sponges, Bio Rings.
*   **Pumps & Circulation**
    *   *Air Pumps*: Single/Double Way, Battery Operated, Compressors (Hailea).
    *   *Submersible Pumps*: DX Series, Sobo WP Series.
    *   *Power Heads*: Sobo WP Series, BL Series.
*   **Lighting Systems**
    *   *Premium WRGB & Planted Lights*.
    *   *Submersible LEDs*: T4 Range (Single/Multi-colour).
    *   *Nano & Clip Lights*: Bowl LEDs, Clip-on Lamps.
*   **Nutrition & Food**
    *   *Daily Nutrition*: Flakes, Micro Pellets, Community Bits (Taiyo, Optimum).
    *   *Species-Specific*: Arowana Pro Rich, Betta Champian, Cichlid Optimum.
    *   *Live/Frozen Replacements*: Brine Shrimp Eggs, Dry Bloodworms, Algae Wafers.
*   **Care, Treatments & Medications**
    *   *Water Conditioners*: Chlorine Away, Aqua Clear, Stress Heal.
    *   *Medications*: Betta Cure, Paracitol, Methylene Blue, Acriflavine.
    *   *Biological Supplements*: Micro Life, Bactonil.
*   **Decor & Aquascaping**
    *   *Hardscape*: Driftwood, River Sand, White Stone, Red Soil.
    *   *Artificial Plants & Toys*: Silk Plants, Floating Toys, Resin Castles/Statues.
    *   *Backgrounds*: 12" to 24" Reversible Posters.
*   **Accessories & Maintenance**
    *   *Cleaning Tools*: Siphons, Magnet Cleaners, Nets (Artemia, Moina).
    *   *Climate Control*: Submersible Heaters (100W/200W/300W).
    *   *Automation*: Auto Feeders (Sobo, Sunsun).
    *   *Hardware*: Tank Covers, Airline Tubing, Air Stones, Silicon Sealant.

---

## 2. PRODUCT NORMALIZATION
Strict taxonomy enforcement to assure SEO compliance and clean data formatting.

**Bad Naming** ➔ **Standardized Naming**
*   `FILTER 15W SOBO FE-1502` ➔ `Sobo FE-1502 Internal Aquarium Filter - 15W`
*   `TOP 36/12` ➔ `Glass Aquarium Top Cover - 36x12 Inch`
*   `18. Copper Oscar` ➔ `Copper Oscar Cichlid - Medium`
*   `AIR PUMP 5W SOBO SB-648` ➔ `Sobo SB-648 Aquarium Air Pump - 5W`
*   `TETRA BITS 93GM` ➔ `TetraBits Complete Fish Food - 93g`
*   `CAGE PHOENIX BC-101 51x32x30CM` ➔ `Phoenix BC-101 Pet Carrier Cage (51x32x30 cm)`
*   `XX 460 TANK SPARE PUMP` ➔ `Replacement Water Pump for XX-460 Tank`

---

## 3. PRODUCT ATTRIBUTE SYSTEM
Data schemas for structured filtering and comparison.

**Live Fish Attribute Schema:**
*   `Species` / `Scientific Name`
*   `Size Variant` (S / M / L / XL / Jumbo)
*   `Temperament` (Peaceful / Semi-Aggressive / Aggressive)
*   `Water Type` (Freshwater / Brackish / Saltwater)
*   `Minimum Tank Size` (Liters)
*   `Difficulty Level` (Beginner / Intermediate / Expert)
*   `Diet Type` (Carnivore / Herbivore / Omnivore)

**Equipment Attribute Schema:**
*   `Brand`
*   `Power Consumption` (Wattage)
*   `Flow Rate` (L/H)
*   `Suitable Tank Volume` (Liters)
*   `Placement type` (Internal / External / Submersible)
*   `Voltage` (220-240V standard)

**Aquarium Attribute Schema:**
*   `Dimensions` (L x W x H in inches/cm)
*   `Volume Capacity` (Liters)
*   `Material` (Standard Glass / Ultra Clear Low-Iron / Acrylic)
*   `Included Accessories` (Built-in filter / LED)

---

## 4. FILTER SYSTEM
Dynamic sidebar and bottom-sheet filters based on category context.

**Fish Filters:**
*   Temperament (Peaceful → Aggressive slider/checkbox)
*   Care Level (Beginner Friendly)
*   Tank Size Required (Nano-friendly < 20L, Large > 200L)
*   Biotope (Community, Planted Tank Safe, Monster Fish)
*   Price Range

**Equipment Filters:**
*   Brand (Sobo, Hailea, Plantoz, Taiyo)
*   Output Flow Rate (Slider: 100 L/H to 5000+ L/H)
*   Wattage
*   Filter Setup (Canister, HOB, Sponge)

---

## 5. COLLECTIONS & LANDING PAGES
High-conversion, intent-driven shopping hubs.

*   **Best Selling Fish**: Trendy and popular picks (Neon Tetras, Guppies).
*   **Beginner Friendly**: Hardy fish (Mollies, Zebra Danios) + Starter Kits.
*   **Nano Aquarium Setup**: Tiny filters, clip lights, and nano-safe fish (Shrimp, Bettas).
*   **Monster Fish Collection**: Arowanas, Gars, Large Oscars, Red Tail Catfish.
*   **The Aquascaper's Canvas**: Substrates, rocks, driftwood, CO2 setups.
*   **Fish Room Bulk Buys**: Breeder sponges, air compressors (Hailea), 1kg food buckets.
*   **Office Aquarium Collection**: Sleek Nemo/Bluepet tanks + quiet filtration.
*   **Premium Imported Exotics**: Flowerhorns, Show-grade Discus, High-grade Koi.

---

## 6. WEBSITE MENU STRUCTURE
**Mega Menu Hierarchy:**
*   **Live Fish**: [Shop By Type] | [Shop By Habitat] | [New Arrivals]
*   **Aquariums**: [Nano Tanks] | [Ultra Clear] | [Cabinets & Combos] | [Custom Builds]
*   **Equipment**: [Filtration] | [Lighting] | [Pumps & Air] | [Heating]
*   **Aquascaping**: [Substrate] | [Hardscape] | [Live Plants]
*   **Food & Health**: [Daily Food] | [Medication & Water Conditioners]
*   **Learn & Services**: [Care Guides] | [Book Installation] | [Track Order]

**Smart Search Keywords:** Aliases like "fighter" ➔ Betta, "pleco" ➔ Sucker, "motor" ➔ Power head, "medicine" ➔ Treatments.

---

## 7. PRODUCT TAGGING SYSTEM
Automated taxonomy tags for the cross-sell engine.

*   **Tags (Fish)**: `freshwater`, `beginner`, `nano-tank`, `predator`, `imported`, `hardy`, `schooling-fish`, `top-dweller`, `cleanup-crew`.
*   **Tags (Accessories)**: `power-saving`, `ultra-quiet`, `auto-feeder`, `heavy-duty`, `uv-sterilization`, `glass-safe`.

---

## 8. INVENTORY DATABASE STRUCTURE
SQL / NoSQL JSON document structure for extreme scalability.

```json
{
  "id": "prod_10023",
  "sku": "FSH-BET-FLM-01",
  "barcode": "8901234567890",
  "name": "Premium Fullmoon Betta Male",
  "brand": "Petra Livestock",
  "supplier": "Local Breeding Farm A",
  "pricing": {
    "cost": 75,
    "wholesale": 75,
    "retail": 128,
    "margin": 0.41 
  },
  "stock": {
    "available": 45,
    "reserved": 2,
    "warehouse_location": "Aisle-1-Rack-B"
  },
  "categories": ["live-fish", "bettas"],
  "tags": ["beginner", "nano-safe", "carnivore"],
  "shipping": {
    "weight_grams": 150,
    "is_live": true,
    "eligible_methods": ["railway", "bus", "local_delivery"],
    "requires_thermal_box": true
  },
  "policies": {
    "live_arrival_guarantee": true
  }
}
```

---

## 9. SEO STRUCTURE
*   **URL Rules**: `category-slug/brand-normalized-name-variant`
    *   `example.com/live-fish/cichlids/imported-tiger-oscar-medium`
*   **Meta Titles**: `{Product Name} | Buy Online | Petra Aquarium India`
*   **Meta Description**: `Buy healthy {Product Name} online. Pan-India railway & bus shipping. Live arrival guaranteed. Shop premium {Category} at Petra Aquarium.`
*   **Content Strategy**: Heavy interlinking from "Care Guides" directly to the product pages to funnel organic educational traffic into sales.

---

## 10. ADVANCED ECOMMERCE FEATURES
*   **Live Fish DOA System**: Native checkout flow requiring customers to accept the "2-Hour Unboxing Video DOA Policy".
*   **Logistics & Shipping Estimator**: Calculates Bus/Railway volumetric freight based on combo size. Prevents "local-only" items from being shipped pan-India.
*   **Tank Compatibility Engine**: AI checks cart before checkout. If a user adds an Oscar + Neon Tetras, it displays a high-risk warning.
*   **Water Volume Calculator**: Auto-suggests the correct wattage heater or filter GPH based on the tank dimensions entered by the user.

---

## 11. UI/UX ORGANIZATION
*   **Homepage Flow**: Cinematic Video Banner ➔ Trust Badges (Live Arrival Guarantee) ➔ Category Circles ➔ "Trending Exotics" Carousel ➔ "Shop By Tank Setup".
*   **Product Cards**: Auto-play video on hover for live fish. Floating "Quick Add" button. Overlay badges for "Top Rated", "Arriving Soon", or "Beginner Friendly".
*   **Floating Chat**: AI Assistant (Finley) stickied to the bottom right for urgent water parameter questions or compatibility checks.
*   **Delivery Indicators**: Pincode checker directly below the Add To Cart button indicating "Bus Shipping Available".

---

## 12. DATA CLEANUP RULES
*   **Variant Merging**: Group `Guppy Male - ₹12` and `Guppy Male (Big) - ₹29` under one product (`Guppy Male`) with a dropdown for Size (`Standard` / `Jumbo`).
*   **Deduplication**: Aggregate identical accessories sourced from different wholesalers into a single SKU with averaged base costs.
*   **Dimensional Parsing**: Regex match dimensions (e.g., `36/12` = 36" x 12") and standardize to universally understandable formats.

---

## ADDITIONAL ARCHITECTURE SPECIFICATIONS

### Recommended Homepage Layout
1.  **Immersive Hero**: Dark luxury aesthetic. Video background of an Arowana swimming or a crystal-clear aquascape. CTA: "Build Your Ecosystem".
2.  **Trust Bar**: 100% Live Arrival Guarantee | Certified Aquarists | Pan India Safe Transit.
3.  **Category Carousel**: Beautiful glass-morphic pills grouping Top Categories.
4.  **Bionic Recommendations**: "Curated for Your First Tank" (if new user) or "Upgrade Your Monster Setup" (if returning).
5.  **Gallery/Social Proof**: User-submitted Aquascape gallery with shoppable hot-spots directly on the imagery.

### Admin Panel & Warehouse Management
*   **Dashboard**: Segregated into `Livestock` vs `Dry Goods`.
*   **Live Stock Management**: "Quarantine" toggle attribute to automatically hide fish recovering from transport.
*   **Pick & Pack Flow**: Order packing app generates distinct slips for Dry Goods (cardboard box) vs Livestock (Styrofoam box + oxygen + heat/ice packs).

### AI-Powered Smart Search (Finley Engine)
*   **Synonym Mapping**: "Suckermouth" = Pleco = Algae Eater.
*   **Typo Tolerance**: "Arowona", "Flower horn", "Tetara".
*   **Contextual Queries**: Searching "Aggressive setup" returns Oscars, Gars, and heavy-duty canister filters automatically.

### Fish Compatibility Database Structure
A graph-based matrix evaluating:
*   `Predator vs Prey` (Mouth gap vs mature size).
*   `Water Parameters` (pH overlap, Temp overlap).
*   `Territorial Zones` (Top, Mid, Bottom dwell clash).

### Pan-India Live Shipping Workflow
1.  **Order Placed** ➔ Evaluates destination Pincode.
2.  **Route Mapping** ➔ Identifies nearest Railway Hub or direct Bus Route.
3.  **Packing Protocol Trigger** ➔ Generates packing list: `Box Size L`, `Oxygen Vol: High`, `Transit time: 36h`, `Fasting protocol: 24h prior`.
4.  **Customer Notification** ➔ WhatsApp automation sends tracking, pick-up point instructions, and the required acclimation guide. 
