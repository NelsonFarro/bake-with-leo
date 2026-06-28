// components/sections/Frosting.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowDown } from "lucide-react";

interface DecoratorTool {
  id: string;
  name: string;
  type: "frosting" | "topping";
  colorClass?: string;
  hex?: string;
  emoji?: string;
  description: string;
}

const DECORATOR_TOOLS: DecoratorTool[] = [
  { id: "gold", name: "Gold Frosting", type: "frosting", colorClass: "bg-gold", hex: "#C9A84C", description: "Shimmering luxury gold buttercream" },
  { id: "rose", name: "Rose Frosting", type: "frosting", colorClass: "bg-rose", hex: "#D4907A", description: "Chic floral raspberry frosting" },
  { id: "chocolate", name: "Choc Frosting", type: "frosting", colorClass: "bg-chocolate", hex: "#2C1A0E", description: "Decadent dark truffle ganache" },
  { id: "cherry", name: "Cherry", type: "topping", emoji: "🍒", description: "Fresh glazed maraschino cherry" },
  { id: "flake", name: "Gold Flakes", type: "topping", emoji: "✨", description: "Edible 24k gold leaf flakes" },
  { id: "chips", name: "Choc Chips", type: "topping", emoji: "🍫", description: "Decadent dark chocolate chunks" },
];

interface PlacedDecoration {
  spotId: string;
  type: "frosting" | "topping";
  value: string; // hex color or emoji symbol
}

export default function Frosting() {
  const [activeTool, setActiveTool] = useState<string>("rose");
  const [decorations, setDecorations] = useState<Record<string, PlacedDecoration>>({});
  const [isPiping, setIsPiping] = useState(false);

  // Spot layout for 3 tiers
  const TIER_SPOTS = {
    top: ["top-1", "top-2"],
    mid: ["mid-1", "mid-2", "mid-3"],
    bottom: ["bot-1", "bot-2", "bot-3", "bot-4"]
  };

  const allSpotIds = [...TIER_SPOTS.top, ...TIER_SPOTS.mid, ...TIER_SPOTS.bottom];

  const handleDecorate = (spotId: string) => {
    if (decorations[spotId]) return;

    const tool = DECORATOR_TOOLS.find((t) => t.id === activeTool);
    if (!tool) return;

    setDecorations((prev) => ({
      ...prev,
      [spotId]: {
        spotId,
        type: tool.type,
        value: tool.type === "frosting" ? (tool.hex || "#D4907A") : (tool.emoji || "🍒")
      }
    }));
  };

  const handleSpotEnter = (spotId: string) => {
    if (isPiping) {
      handleDecorate(spotId);
    }
  };

  const handleReset = () => {
    setDecorations({});
  };

  const isCompleted = Object.keys(decorations).length >= allSpotIds.length;
  const currentToolObj = DECORATOR_TOOLS.find((t) => t.id === activeTool);

  return (
    <section className="relative min-h-screen py-24 flex items-center justify-center bg-cream-dark/20 border-t border-cream-dark/50 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left: Interactive Multi-Tier Decorator */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1">
          <div className="w-full max-w-lg bg-cream border-4 border-chocolate rounded-3xl p-6 shadow-xl flex flex-col items-center select-none">
            
            {/* Tool Selector header */}
            <div className="w-full flex justify-between items-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-chocolate-mid/70">
                Choose Decoration & Frosting Tool
              </span>
              {Object.keys(decorations).length > 0 && (
                <button
                  onClick={handleReset}
                  className="text-xs font-semibold text-chocolate/50 hover:text-gold cursor-pointer"
                >
                  Reset Design
                </button>
              )}
            </div>

            {/* Toolbox Selection */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 w-full mb-8">
              {DECORATOR_TOOLS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setActiveTool(opt.id)}
                  className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-all duration-300 cursor-pointer ${
                    activeTool === opt.id
                      ? "border-chocolate bg-cream-dark shadow-sm scale-105"
                      : "border-chocolate/10 bg-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {opt.type === "frosting" ? (
                    <div className={`w-8 h-8 rounded-full shadow-inner border border-chocolate/5 ${opt.colorClass}`} />
                  ) : (
                    <div className="w-8 h-8 flex items-center justify-center text-xl bg-cream border border-chocolate/5 rounded-full shadow-inner">{opt.emoji}</div>
                  )}
                  <span className="text-[10px] font-bold tracking-wider uppercase text-chocolate text-center">
                    {opt.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Decorator Canvas */}
            <div
              onPointerDown={() => setIsPiping(true)}
              onPointerUp={() => setIsPiping(false)}
              onPointerLeave={() => setIsPiping(false)}
              style={{ touchAction: "none" }}
              className="relative w-80 h-[380px] bg-cream-dark/40 rounded-2xl border-2 border-dashed border-chocolate/20 flex flex-col justify-end items-center pb-8 cursor-crosshair overflow-hidden"
            >
              {/* Tier 3: Top Tier */}
              <div className="relative w-28 h-14 bg-cream border-4 border-chocolate rounded-lg shadow-md flex items-center justify-center z-10 -mb-1">
                <span className="text-[10px] font-serif text-chocolate-mid/20 font-bold uppercase tracking-widest">Top Tier</span>
                {/* Spots Top */}
                <div className="absolute -top-5 left-0 right-0 h-6 flex justify-around px-4">
                  {TIER_SPOTS.top.map((spotId, i) => {
                    const dec = decorations[spotId];
                    return (
                      <div
                        key={spotId}
                        onPointerEnter={() => handleSpotEnter(spotId)}
                        onPointerDown={() => handleDecorate(spotId)}
                        className="relative w-5 h-5 bg-chocolate/5 border border-dashed border-chocolate/10 rounded-full cursor-pointer flex items-center justify-center z-40"
                      >
                        <AnimatePresence>
                          {dec && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 15 }}
                              style={dec.type === "frosting" ? { backgroundColor: dec.value } : {}}
                              className={`absolute w-6 h-6 rounded-full border border-chocolate shadow-sm flex items-center justify-center text-xs ${dec.type === "topping" ? "bg-cream" : ""}`}
                            >
                              {dec.type === "topping" ? dec.value : "🌸"}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tier 2: Middle Tier */}
              <div className="relative w-40 h-16 bg-cream border-4 border-chocolate rounded-lg shadow-md flex items-center justify-center z-20 -mb-1">
                <span className="text-[10px] font-serif text-chocolate-mid/20 font-bold uppercase tracking-widest">Mid Tier</span>
                {/* Spots Middle */}
                <div className="absolute -top-5 left-0 right-0 h-6 flex justify-around px-4">
                  {TIER_SPOTS.mid.map((spotId, i) => {
                    const dec = decorations[spotId];
                    return (
                      <div
                        key={spotId}
                        onPointerEnter={() => handleSpotEnter(spotId)}
                        onPointerDown={() => handleDecorate(spotId)}
                        className="relative w-5 h-5 bg-chocolate/5 border border-dashed border-chocolate/10 rounded-full cursor-pointer flex items-center justify-center z-40"
                      >
                        <AnimatePresence>
                          {dec && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 15 }}
                              style={dec.type === "frosting" ? { backgroundColor: dec.value } : {}}
                              className={`absolute w-6 h-6 rounded-full border border-chocolate shadow-sm flex items-center justify-center text-xs ${dec.type === "topping" ? "bg-cream" : ""}`}
                            >
                              {dec.type === "topping" ? dec.value : "🌸"}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tier 1: Bottom Tier */}
              <div className="relative w-52 h-20 bg-cream border-4 border-chocolate rounded-lg shadow-md flex items-center justify-center z-30">
                <span className="text-[10px] font-serif text-chocolate-mid/20 font-bold uppercase tracking-widest">Base Tier</span>
                {/* Spots Bottom */}
                <div className="absolute -top-5 left-0 right-0 h-6 flex justify-around px-2">
                  {TIER_SPOTS.bottom.map((spotId, i) => {
                    const dec = decorations[spotId];
                    return (
                      <div
                        key={spotId}
                        onPointerEnter={() => handleSpotEnter(spotId)}
                        onPointerDown={() => handleDecorate(spotId)}
                        className="relative w-5 h-5 bg-chocolate/5 border border-dashed border-chocolate/10 rounded-full cursor-pointer flex items-center justify-center z-40"
                      >
                        <AnimatePresence>
                          {dec && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 15 }}
                              style={dec.type === "frosting" ? { backgroundColor: dec.value } : {}}
                              className={`absolute w-6 h-6 rounded-full border border-chocolate shadow-sm flex items-center justify-center text-xs ${dec.type === "topping" ? "bg-cream" : ""}`}
                            >
                              {dec.type === "topping" ? dec.value : "🌸"}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stand */}
              <div className="w-56 h-4 bg-chocolate/30 rounded-full mb-1 z-30" />

              {/* Instruction banner */}
              {Object.keys(decorations).length === 0 && (
                <div className="absolute top-6 bg-chocolate/85 text-cream py-2 px-4 rounded-full text-xxs font-semibold tracking-wider pointer-events-none shadow-md z-40 uppercase animate-pulse">
                  Drag / Click across spots to decorate 3-Tiers
                </div>
              )}
            </div>

            {/* Complete Badge */}
            {isCompleted && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-6 flex items-center gap-1 text-emerald-600 font-semibold text-xs uppercase tracking-wider"
              >
                <CheckCircle2 size={14} /> Perfectly Decorated Masterpiece!
              </motion.div>
            )}
          </div>
        </div>

        {/* Right: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left order-1 lg:order-2">
          <span className="text-[11px] font-mono tracking-[0.22em] text-gold uppercase">
            Stage 4: Decorating
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mt-2 mb-6 leading-[1.1] tracking-tighter">
            Finished by Hand,<br />
            <span className="text-gold italic pb-1 block">Designed with Love.</span>
          </h2>
          <p className="font-sans text-chocolate/80 text-base sm:text-lg font-light leading-relaxed mb-6">
            The final touch is where the magic comes together. Select from gold, rose, or chocolate frostings, or garnish with cherries, flakes, and chips to customize Leo's signature 3-tier celebration sponge.
          </p>

          <div className="flex flex-col gap-2 border-l-2 border-gold pl-4 italic text-sm text-chocolate-mid/80 font-serif">
            <p>"{currentToolObj?.description}"</p>
          </div>
        </div>

      </div>

      {/* Bounce scroll down arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none opacity-60">
        <span className="text-xs tracking-widest uppercase font-bold text-chocolate-mid/70">
          Scroll to Slice
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-chocolate" />
        </motion.div>
      </div>
    </section>
  );
}
