# Petra Aquarium - E-commerce Architecture & Organization System 

Created by PetCorp System Architect

---

## 1. MASTER CATEGORY STRUCTURE
A professional deep-nested ecommerce hierarchy for seamless browsing:

*   **Live Fish**
    *   *Tetras & Barbs* (Neon Tetra, Serpae Tetra, Denison Barb)
    *   *Betta / Fighter Fish* (Fullmoon, Plakat, Crowntail, Samurai)
    *   *Goldfish & Koi* (Oranda, Black Moor, Tricolour Koi, Milky Koi)
    *   *Cichlids & Monsters* (Oscars, Flowerhorn, Arowana, Alligator Gar)
    *   *Gouramis* (Pearl, Moonlight, Giant Black)
    *   *Eels, Loaches & Sharks* (Peacock Eel, Stripe Loach, Red Tail Shark)
    *   *Livebearer & Community* (Guppy, Molly)
    *   *Catfish & Bottom Feeders* (Spotted Catfish, Corydoras, Suckers)
*   **Aquarium Tanks & Bowls**
    *   *Nemo Series Systems* (AT 230 RY, AT 620 RW, etc.)
    *   *Bluepet Series Systems* (BL BY 200, BL BY 800)
    *   *Feed & Cabinet Systems* (3 Feed Cabinet Bluepet)
    *   *Glass Round Bowls* (4", 6", 8", 10", 12")
    *   *Mini & Wall Aquariums* (Betta Double Tanks, Duck Bowls)
*   **Filtration Systems**
    *   *Canister Filters (UV)* (AQ-901B, AQ-905B, AQ-913B)
    *   *Internal Filters* (Sobo FE, HN Series)
    *   *Hang-On Filters* (Sobo WP-628H, WP-508H)
    *   *Sponge & Bio Filters* (Sobo XY-1812, Xinyou, Nemo SF)
*   **Air & Water Pumps**
    *   *Air Pumps & Compressors* (Hailea ACO, Kuku, Sobo SB)
    *   *Submersible Pumps* (DX Series, Sobo WP)
    *   *Power Heads* (Sobo WP-1990, BL Series)
*   **Lighting**
    *   *Clip & Bowl LEDs* 
    *   *T4 Submersible LEDs*
*   **Fish Food**
    *   *Premium Brands* (Taiyo, Optimum, Osaka, Okiko)
    *   *Species-Specific* (Arowana Pro Rich, Betta Champian)
    *   *Live & Frozen Equivalents* (Brine Shrimp Eggs, Dry Worms)
*   **Water Care & Medicine**
    *   *Treatments* (Stress Heal, Micro Life, Plantoz Chlorine Away)
    *   *Medicines* (Betta Cure, Bacti Yellow, Methylene Blue)
*   **Decor, Aquascaping & Accessories**
    *   *Artificial Plants & Toys*
    *   *Hardscape* (Driftwood, White Sand, Red Soil)
    *   *Accessories* (Heaters, Siphons, Glass Dividers, Magnet Cleaners)

---

## 2. PRODUCT NORMALIZATION
Standardized naming taxonomy for search accuracy:
*   *Before:* `FILTER 15W SOBO FE-1502` ➔ *After:* `Sobo FE-1502 Internal Aquarium Filter - 15W`
*   *Before:* `TOP 36/12` ➔ *After:* `Glass Aquarium Top Cover - 36x12 Inch`
*   *Before:* `12. Tiger Oscar` ➔ *After:* `Imported Tiger Oscar Cichlid - Medium`
*   *Before:* `AIR PUMP 5W SOBO SB-648` ➔ *After:* `Sobo SB-648 Aquarium Air Pump - 5W`

---

## 3. PRODUCT ATTRIBUTE SYSTEM
*   **Live Fish Schema:** Species, Size Variant (S/M/L/XL), Temperament, Diet Type, Minimum Tank Size (Gallons/Liters), Water pH Level, Difficulty Level.
*   **Hardware Schema (Filters/Pumps):** Brand, Power Wattage (W), Output/Flow Rate (L/H), Suitable Tank Volume, Dimensions.
*   **Aquarium Schema:** Material (Glass/Acrylic), Volume Capacity, Dimensions (LxWxH), Pre-drilled (Y/N).
*   **Food Schema:** Formulation (Flakes/Pellets/Wafers), Diet Stage (Fry/Adult), Float/Sink Type, Net Weight (g/kg).

---

## 4. FILTER SYSTEM
*   **Live Fish Filters:** Water Type (Tropical/Coldwater), Temperament (Peaceful, Semi-Aggressive, Aggressive), Setup Type (Community, Species-Only, Planted), Care Level (Beginner, Intermediate, Expert).
*   **Equipment Filters:** Wattage (Scale Slider), Flow Rate, Brand Selection, Price Range Slider, Intended Setup (Freshwater vs Marine).

---

## 5. COLLECTIONS & LANDING PAGES
Tailored landing zones to push conversions:
*   **"The Beginner's First Tank"** (Low maintenance fish + starter kits)
*   **"Monster Fish Keepers"** (Arowana, Gars, Large Oscars + High-capacity Canister Filters)
*   **"The Aquascaper's Canvas"** (Driftwood, Sands, CO2 supplies, Nano Fish)
*   **"Premium Imported Showpieces"** (Tricolour Koi, Premium Flowerhorns, Imported Guppy Pairs)
*   **"Automated Aquarium Ecosystems"** (Auto-feeders, Canister UV filters)

---

## 6. WEBSITE MENU STRUCTURE
**Mega Menu Outline:**
*   **Live Pets:** By Type (Betta, Monsters, Tetras) | By Setup (Planted, Coldwater)
*   **Tanks & Furniture:** Nano | Ultra-Clear | Cabinets | Office Setups
*   **Equipment:** Filtration | Lighting | Aeration | Temperature
*   **Aquascaping & Decor:** Substrate | Rocks/Wood | Artificial
*   **Nutrition & Health:** By Brand (Taiyo, Optimum) | Treatments
*   **Help & Services:** Tank Calculator | Sizing Guide | WhatsApp Expert

---

## 7. PRODUCT TAGGING SYSTEM
*   *Fish:* `freshwater`, `beginner-friendly`, `schooling`, `predator`, `imported`, `hardy`, `nano-tank-safe`.
*   *Decor/Substrate:* `ph-neutral`, `aquascape-ready`, `natural`.
*   *Equipment:* `low-wattage`, `silent-operation`, `heavy-duty`.

---

## 8. INVENTORY DATABASE STRUCTURE
Key fields implemented across the scalable DB backend:
`uuid` | `sku` | `upc/barcode` | `name_normalized` | `brand_id` | `category_id` | `base_cost` | `retail_price` (wholesale * 1.7) | `stock_quantity_blr` | `is_live_arrival_guaranteed` | `shipping_tier` (Railway/Bus/Courier)

---

## 9. SEO STRUCTURE
*   **URL Formula:** `petracorp.com/{category}/{brand}-{normalized-product-name}-{attribute}`
    *(e.g., /filtration/sobo-fe-1502-internal-filter-15w)*
*   **Meta Titles:** `[Product Name] | Buy [Brand] online in India | Petra Aquarium`
*   **Blog/Content:** "Ultimate Arowana Care Guide", "Cycling your first Bluepet Tank".

---

## 10. ADVANCED ECOMMERCE FEATURES
*   **Live Fish DOA System:** Integrated "Dead On Arrival" policy checkbox and unboxing video upload module.
*   **Transport Shipping Estimator:** Real-time logic computing Bus vs Railway shipping parameters based on thermal box dimensions.
*   **Tank Compatibility Engine:** AI rules preventing users from adding a Betta and a Tiger Barb to the same cart without a warning flag.
*   **Water Volume Configurator:** Matches selected tanks with required heater wattages instantly.

---

## 11. UI/UX ORGANIZATION
*   **Trust Badges:** "Live Arrival Insurance", "Expert Vet Approved", "Pan-India Shipping".
*   **UX Features:** Sticky "Add to Cart" on mobile, bottom-sheet filters, quick-look specifications overlay, "Chat with Finley (AI)" floating UI.
*   **Product Badges:** "Ships in thermal insulated box", "Requires Heavy Filtration".

---

## 12. DATA CLEANUP RULES
*   **Duplicates:** Merge "Molly - ₹4" and "Imported Moontail Molly - ₹92" into a single Master Product with Size/Variant dropdowns.
*   **Unit Standardization:** Force all wattages to `{X}W`, weights to `{X}g` or `{X}kg`.
*   **Price Formatting:** Always parse local rupee symbols safely out of raw datasets, applying the dynamic 1.7X modifier universally prior to render.

---
*Generated via PetCorp Architecture AI Module.*
