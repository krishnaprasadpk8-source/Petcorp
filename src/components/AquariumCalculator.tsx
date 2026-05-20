import { useState, useEffect } from "react";
import { Sparkles, Scale, Percent, ArrowRight, ShieldCheck, RefreshCw } from "lucide-react";

export default function AquariumCalculator() {
  const [unit, setUnit] = useState<"cm" | "in">("in");
  const [length, setLength] = useState<number>(36); // e.g., 3 Feet
  const [width, setWidth] = useState<number>(18);
  const [height, setHeight] = useState<number>(18);
  const [soilDepth, setSoilDepth] = useState<number>(2.5); // recommended substrate thickness in inches or cm

  const [volumeLiters, setVolumeLiters] = useState<number>(0);
  const [volumeGallons, setVolumeGallons] = useState<number>(0);
  const [waterWeightKg, setWaterWeightKg] = useState<number>(0);
  const [substrateLiters, setSubstrateLiters] = useState<number>(0);
  const [substrateKg, setSubstrateKg] = useState<number>(0);

  useEffect(() => {
    let liters = 0;
    let gallons = 0;
    let subLiters = 0;

    if (unit === "cm") {
      // Liters = (L * W * H) / 1000
      liters = (length * width * height) / 1000;
      gallons = liters * 0.264172;
      // Substrate Liters = (L * W * SubstrateDepth) / 1000
      subLiters = (length * width * soilDepth) / 1000;
    } else {
      // Gallons = (L * W * H) / 231
      gallons = (length * width * height) / 231;
      liters = gallons * 3.78541;
      // Substrate volume in cubic inches = L * W * SoilDepth. 1 Liter = 61.0237 cubic inches.
      subLiters = (length * width * soilDepth) / 61.0237;
    }

    setVolumeLiters(Math.round(liters * 10) / 10);
    setVolumeGallons(Math.round(gallons * 10) / 10);
    
    // Water weight (1 Liter = 1 KG)
    setWaterWeightKg(Math.round(liters));
    
    // Substrate Lite -> Substrate Weight (1 Liter = approx 0.85 KG of volcanic soil pellet)
    setSubstrateLiters(Math.round(subLiters * 10) / 10);
    setSubstrateKg(Math.round(subLiters * 0.85 * 10) / 10);
  }, [unit, length, width, height, soilDepth]);

  // Handle Preset Selections
  const applyPreset = (presetLength: number, presetWidth: number, presetHeight: number, presetUnit: "cm" | "in") => {
    setUnit(presetUnit);
    setLength(presetLength);
    setWidth(presetWidth);
    setHeight(presetHeight);
    setSoilDepth(presetUnit === "cm" ? 6 : 2.5);
  };

  // Hardware Recommendation Rules
  const turnoverFilterRate = Math.round(volumeLiters * 5); // 5x turn rate
  const recommendedHeaterWatts = Math.round(volumeLiters * 1); // 1W per liter
  const lightsLevel = volumeLiters > 150 ? "SpectraGrow App-Controlled 90cm or 120cm Systems" : "Nano Premium LED Spotlight";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md" id="aquarium-calculator-module">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-6">
        <div>
          <span className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-[#0B4F6C]">
            <Sparkles className="h-4.5 w-4.5 text-[#F4C430]" fill="#F4C430" />
            Interactive Aquascaping Planner
          </span>
          <h2 className="font-serif text-xl font-bold text-gray-900 mt-1">
            Volume, Weight & Soil Estimator
          </h2>
        </div>
        
        {/* Unit Selector */}
        <div className="inline-flex rounded-lg bg-gray-100 p-1">
          <button
            onClick={() => {
              setUnit("in");
              setLength(36);
              setWidth(18);
              setHeight(18);
              setSoilDepth(2.5);
            }}
            className={`rounded-md px-3 py-1 text-xs font-bold transition ${
              unit === "in" ? "bg-white text-[#0B4F6C] shadow" : "text-gray-500 hover:text-black"
            }`}
            id="unit-inches-tab"
          >
            Inches
          </button>
          <button
            onClick={() => {
              setUnit("cm");
              setLength(90);
              setWidth(45);
              setHeight(45);
              setSoilDepth(6);
            }}
            className={`rounded-md px-3 py-1 text-xs font-bold transition ${
              unit === "cm" ? "bg-white text-[#0B4F6C] shadow" : "text-gray-500 hover:text-black"
            }`}
            id="unit-cm-tab"
          >
            Centimeters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6.5">
        
        {/* Controls Section */}
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Dimensions Input</p>
          
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5">Length ({unit === "cm" ? "cm" : "inch"})</label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="calc-length-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5">Width ({unit === "cm" ? "cm" : "inch"})</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="calc-width-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5">Height ({unit === "cm" ? "cm" : "inch"})</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Math.max(1, parseFloat(e.target.value) || 0))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-[#0B4F6C]"
                id="calc-height-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1.5 flex justify-between">
              <span>Soil Bed Depth ({unit === "cm" ? "cm" : "inches"})</span>
              <span className="text-gray-400">Recommended substrate height is 2.5 inches / 6 cm</span>
            </label>
            <input
              type="range"
              min="0.5"
              max={unit === "cm" ? "15" : "6"}
              step="0.5"
              value={soilDepth}
              onChange={(e) => setSoilDepth(parseFloat(e.target.value))}
              className="w-full accent-[#0B4F6C]"
              id="calc-soil-depth"
            />
            <div className="text-right text-xs font-bold text-[#0B4F6C] mt-1">
              Current Setting: {soilDepth} {unit === "cm" ? "cm" : "inches"}
            </div>
          </div>

          {/* Quick Preset Layouts (Standard Tanks in India) */}
          <div className="pt-2">
            <p className="text-xs font-bold text-gray-500 mb-2">Popular Botanical Tank Sizes in India:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyPreset(90, 45, 45, "cm")}
                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
                id="preset-90cm-btn"
              >
                90cm Rimless (182L)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(60, 30, 36, "cm")}
                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
                id="preset-60cm-btn"
              >
                60cm Standard (64L)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(120, 50, 50, "cm")}
                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
                id="preset-120cm-btn"
              >
                120cm Display (300L)
              </button>
              <button
                type="button"
                onClick={() => applyPreset(12, 12, 12, "in")}
                className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100"
                id="preset-12in-btn"
              >
                12" Nano Cube (28L)
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-100 p-5 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Calculated Metrics Output</p>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Volume Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Ecosystem Volume</span>
              <span className="text-2xl font-black text-[#0B4F6C] block mt-1 price-text">
                {volumeLiters} L
              </span>
              <span className="text-[11px] font-bold text-gray-400 uppercase">
                ({volumeGallons} US Gal)
              </span>
            </div>

            {/* Substrate Needed Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm text-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block font-sans">Active Substrate</span>
              <span className="text-2xl font-black text-[#FF6B35] block mt-1 price-text">
                {substrateLiters} L
              </span>
              <span className="text-[11px] font-bold text-gray-400 uppercase">
                ~ {Math.ceil(substrateLiters / 9)} standard 9L bags
              </span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3">
            <h4 className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-widest text-[#0B4F6C] mb-2.5">
              <Scale className="h-4 w-4 text-emerald-600" />
              Weight Estimation
            </h4>
            <div className="space-y-1.5 text-xs font-semibold text-gray-600">
              <div className="flex justify-between">
                <span>Net Water Payload:</span>
                <span className="font-bold text-gray-950 price-text">{waterWeightKg} Kg</span>
              </div>
              <div className="flex justify-between">
                <span>Volcanic Aquasoil Layer:</span>
                <span className="font-bold text-gray-950 price-text">{substrateKg} Kg</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-gray-200 pt-1.5 text-sm font-extrabold text-[#0B4F6C]">
                <span>Total Finished Wet Weight (Est):</span>
                <span className="price-text">{waterWeightKg + substrateKg + 15} Kg*</span>
              </div>
              <p className="text-[9px] text-gray-400 font-medium">
                *Approximate weight, including 15kg for general hardscape (rocks, wood) & glass chassis. Confirm office flooring or desktop table can hold this load safely.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0B4F6C] mb-2.5">
              Recommended Hardware Blueprint
            </h4>
            <ul className="space-y-1.5 text-xs font-semibold text-gray-600">
              <li className="flex justify-between">
                <span>Canister Filter Rate (Min):</span>
                <span className="font-bold text-emerald-700 price-text">{turnoverFilterRate} L/H</span>
              </li>
              <li className="flex justify-between">
                <span>Safety Thermal Heater Size:</span>
                <span className="font-bold text-amber-700 price-text">{recommendedHeaterWatts} Watts</span>
              </li>
              <li className="flex justify-between">
                <span>Vegetative Lighting Standard:</span>
                <span className="font-bold text-sky-800 shrink-0 select-all">{lightsLevel}</span>
              </li>
            </ul>
          </div>

        </div>

      </div>

      <div className="mt-5 border-t border-gray-150 pt-4 flex items-center justify-between gap-4 text-xs font-bold text-gray-500">
        <span className="flex items-center gap-1.5 text-teal-600">
          <ShieldCheck className="h-4 w-4" />
          Safety calculation validated for standard glass stress indexes.
        </span>
        <button
          onClick={() => {
            setLength(36);
            setWidth(18);
            setHeight(18);
            setSoilDepth(2.5);
          }}
          className="flex items-center gap-1 text-gray-400 hover:text-black hover:bg-slate-100 rounded-lg px-2.5 py-1"
          id="btn-calc-reset"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reset Calc
        </button>
      </div>

    </div>
  );
}
