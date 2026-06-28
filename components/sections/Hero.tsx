// components/sections/Hero.tsx
"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, CheckCircle2 } from "lucide-react";

interface Ingredient {
  id: string;
  name: string;
  renderSVG: (color: string) => React.ReactNode;
  emoji: string;
  color: string;
  defaultX: number;
  defaultY: number;
  description: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: "egg",
    name: "Eggs",
    emoji: "🥚",
    color: "text-amber-600",
    defaultX: -60,
    defaultY: -100,
    description: "Freshly selected standard eggs",
    renderSVG: () => (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.5 2 5.5 6.5 5.5 12C5.5 17.5 8.5 22 12 22C15.5 22 18.5 17.5 18.5 12C18.5 6.5 15.5 2 12 2Z" fill="#FBF3D5" stroke="#B08D46" strokeWidth="1.5"/>
        <path d="M11 6C9 7.5 8.5 10 9 12" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    id: "flour",
    name: "Flour",
    emoji: "🌾",
    color: "text-stone-600",
    defaultX: 120,
    defaultY: -120,
    description: "Standard all-purpose wheat flour",
    renderSVG: () => (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="5" width="12" height="15" rx="2" fill="#EAE5D9" stroke="#5C3D2E" strokeWidth="1.5"/>
        <path d="M6 9H18M6 16H18" stroke="#5C3D2E" strokeWidth="1.5"/>
        <path d="M10 12L12 14L14 12" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: "butter",
    name: "Butter",
    emoji: "🧈",
    color: "text-yellow-600",
    defaultX: -140,
    defaultY: 20,
    description: "Fresh market butter, carefully chosen",
    renderSVG: () => (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 13L7 9H19L15 13H3Z" fill="#FFE27D" stroke="#D4A017" strokeWidth="1.5"/>
        <rect x="3" y="13" width="12" height="6" fill="#FFD33D" stroke="#D4A017" strokeWidth="1.5"/>
        <path d="M15 13L19 9V15L15 19V13Z" fill="#F4C41B" stroke="#D4A017" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    id: "sugar",
    name: "Sugar",
    emoji: "🍬",
    color: "text-rose-600",
    defaultX: 140,
    defaultY: 10,
    description: "Fine white granulated sugar",
    renderSVG: () => (
      <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 6C7 4.34315 8.34315 3 10 3H14C15.6569 3 17 4.34315 17 6V20H7V6Z" fill="#F4E9E6" stroke="#D4907A" strokeWidth="1.5"/>
        <circle cx="12" cy="11" r="2.5" fill="#E8C97A"/>
        <line x1="9" y1="16" x2="15" y2="16" stroke="#D4907A" strokeWidth="1.5"/>
      </svg>
    )
  },
];

export default function Hero() {
  const [addedIngredients, setAddedIngredients] = useState<string[]>([]);
  const [hoveredInfo, setHoveredInfo] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bowlRef = useRef<HTMLDivElement>(null);

  const handleDragEnd = (event: any, info: any, id: string) => {
    if (!bowlRef.current || addedIngredients.includes(id)) return;

    const bowlRect = bowlRef.current.getBoundingClientRect();
    const dropX = info.point.x;
    const dropY = info.point.y;
    const padding = 50; // generous drop zone margin

    if (
      dropX >= bowlRect.left - padding &&
      dropX <= bowlRect.right + padding &&
      dropY >= bowlRect.top - padding &&
      dropY <= bowlRect.bottom + padding
    ) {
      setAddedIngredients((prev) => [...prev, id]);
    }
  };

  const isCompleted = addedIngredients.length === INGREDIENTS.length;

  const handleReset = () => {
    setAddedIngredients([]);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-cream px-6">
      {/* Background elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-rose/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left: Text column */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[11px] font-mono tracking-[0.22em] text-gold uppercase">
              Bespoke Mumbai Baker
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-chocolate leading-[1.05] tracking-tighter">
              Every occasion.<br />
              Every flavour.<br />
              <span className="text-gold italic pb-1 block">Baked for you.</span>
            </h1>
            <p className="font-sans text-chocolate/80 text-base sm:text-lg max-w-md font-light leading-relaxed">
              Custom-crafted cakes and desserts, hand-piped and baked fresh in Mumbai. Experience the magic from scratch.
            </p>

            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                href="#contact"
                className="bg-chocolate hover:bg-chocolate-mid text-cream font-semibold px-8 py-3.5 rounded-full border border-chocolate hover:border-chocolate-mid shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                Order Custom Cake
              </Link>
              <Link
                href="/gallery"
                className="bg-transparent hover:bg-cream-dark text-chocolate font-semibold px-8 py-3.5 rounded-full border border-chocolate/20 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                See Gallery
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right: Drag and Drop game container */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center min-h-[480px] relative">
          {/* Interactive Game Card */}
          <div
            ref={cardRef}
            className="w-full max-w-lg bg-cream-dark/45 backdrop-blur-sm rounded-3xl p-8 border border-cream-dark shadow-md flex flex-col items-center relative overflow-hidden"
          >
            {/* Title / Status */}
            <div className="text-center mb-10 z-10">
              <h3 className="font-serif text-xl font-bold text-chocolate">
                {isCompleted ? "Ingredients Prep Completed!" : "Stage 1: Prep the Ingredients"}
              </h3>
              <p className="text-xs text-chocolate-mid/70 font-sans mt-1">
                {isCompleted
                  ? "Now, scroll down to the next section to mix the batter."
                  : "Drag the floating ingredients into the bowl to prepare the batter!"}
              </p>
            </div>

            {/* Reset Button */}
            {addedIngredients.length > 0 && (
              <button
                onClick={handleReset}
                className="absolute top-4 right-4 text-xs font-semibold text-chocolate/65 hover:text-gold cursor-pointer z-20"
              >
                Reset Prep
              </button>
            )}

            {/* Hover Tooltip display */}
            <div className="h-6 text-xs text-chocolate-mid/60 italic font-sans mb-4 z-10">
              {hoveredInfo || (isCompleted ? "" : "Hover over ingredients to inspect them")}
            </div>

            {/* Active Area container */}
            <div className="relative w-full h-[260px] flex items-end justify-center mb-4">
              {/* Bowl */}
              <div
                ref={bowlRef}
                className="relative w-64 h-38 rounded-b-full border-b-[10px] border-x-[10px] border-t-[8px] border-chocolate bg-[#FAF6EE] flex flex-col items-center justify-center shadow-2xl transition-all duration-300 z-10 overflow-hidden"
              >
                {/* Gold rim on bowl top */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gold" />

                {/* Transformed ingredient states inside bowl */}
                {addedIngredients.includes("flour") && (
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 120, damping: 12 }}
                    className="absolute bottom-0 left-0 right-0 h-16 bg-stone-100/95 border-t border-stone-200 z-1"
                  />
                )}
                {addedIngredients.includes("egg") && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, y: -40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 180, damping: 10, delay: 0.1 }}
                    className="absolute bottom-2 left-12 w-12 h-8 bg-amber-400 rounded-full blur-[1.5px] z-2 border border-amber-300/40 flex items-center justify-center shadow-inner"
                  >
                    <div className="w-5 h-5 bg-amber-500 rounded-full" />
                  </motion.div>
                )}
                {addedIngredients.includes("sugar") && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.85, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="absolute bottom-0 left-4 right-4 h-12 bg-white/60 blur-[2px] z-3 pointer-events-none"
                  />
                )}
                {addedIngredients.includes("butter") && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, y: -30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 150, damping: 10 }}
                    className="absolute bottom-3 right-10 w-12 h-9 bg-yellow-200 rounded-md border-2 border-yellow-300 z-4 shadow-md"
                  />
                )}

                {addedIngredients.length === 0 && (
                  <span className="text-xs text-chocolate/30 font-sans tracking-wider uppercase font-bold">
                    Drop Here
                  </span>
                )}
              </div>

              {/* Floating Ingredients */}
              {INGREDIENTS.map((ing) => {
                const isAdded = addedIngredients.includes(ing.id);
                return (
                  <AnimatePresence key={ing.id}>
                    {!isAdded && (
                      <motion.div
                        drag
                        dragConstraints={cardRef}
                        dragElastic={0.5}
                        onDragEnd={(e, info) => handleDragEnd(e, info, ing.id)}
                        whileDrag={{ scale: 1.15, zIndex: 30 }}
                        onHoverStart={() => setHoveredInfo(`${ing.name}: ${ing.description}`)}
                        onHoverEnd={() => setHoveredInfo(null)}
                        className="absolute cursor-grab active:cursor-grabbing hover:scale-110 transition-transform duration-300 z-20"
                        style={{
                          left: `calc(50% + ${ing.defaultX}px - 24px)`,
                          top: `calc(40% + ${ing.defaultY}px - 24px)`,
                        }}
                        animate={{
                          y: [0, -8, 0],
                        }}
                        transition={{
                          y: {
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }}
                      >
                        {ing.renderSVG(ing.color)}
                      </motion.div>
                    )}
                  </AnimatePresence>
                );
              })}
            </div>

            {/* Bottom complete badge */}
            {isCompleted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 text-emerald-600 font-semibold text-sm mt-2"
              >
                <CheckCircle2 size={16} /> All ingredients prepped!
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Bounce scroll down arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none opacity-60">
        <span className="text-xs tracking-widest uppercase font-bold text-chocolate-mid/70">
          Scroll to Mix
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
