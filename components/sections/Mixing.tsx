// components/sections/Mixing.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowDown } from "lucide-react";

export default function Mixing() {
  const [mixProgress, setMixProgress] = useState(0); // 0 to 100
  const [isStirring, setIsStirring] = useState(false);
  const [spoonPos, setSpoonPos] = useState({ x: 160, y: 100 });
  const bowlContainerRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef<number | null>(null);

  // Function to compute angle of mouse relative to bowl center
  const getAngle = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = clientX - (rect.left + rect.width / 2);
    const y = clientY - (rect.top + rect.height / 2);
    return Math.atan2(y, x) * (180 / Math.PI);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsStirring(true);
    if (bowlContainerRef.current) {
      const rect = bowlContainerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - 24;
      const y = e.clientY - rect.top - 140;
      setSpoonPos({ x, y });
      lastAngleRef.current = getAngle(e.clientX, e.clientY, rect);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isStirring || !bowlContainerRef.current) return;

    const rect = bowlContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 24;
    const y = e.clientY - rect.top - 140;
    setSpoonPos({ x, y });

    const currentAngle = getAngle(e.clientX, e.clientY, rect);

    if (lastAngleRef.current !== null) {
      // Calculate angular delta
      let diff = currentAngle - lastAngleRef.current;
      // Handle wrapping at -180/180
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;

      // Add to mix progress proportional to rotation amount (ignore direction)
      const increment = Math.abs(diff) * 0.18;
      setMixProgress((prev) => Math.min(prev + increment, 100));
    }
    lastAngleRef.current = currentAngle;
  };

  const handlePointerUp = () => {
    setIsStirring(false);
    lastAngleRef.current = null;
  };

  useEffect(() => {
    const handleGlobalPointerUp = () => {
      setIsStirring(false);
      lastAngleRef.current = null;
    };
    window.addEventListener("pointerup", handleGlobalPointerUp);
    return () => window.removeEventListener("pointerup", handleGlobalPointerUp);
  }, []);

  return (
    <section id="story" className="relative min-h-screen py-24 flex items-center justify-center bg-cream-dark/20 border-t border-cream-dark/50 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left: Interactive Mixing Bowl */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-2 lg:order-1">
          <div
            ref={bowlContainerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-cream border-4 border-chocolate shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
            style={{ touchAction: "none" }}
          >
            {/* Batter background color transition */}
            <div
              className="absolute inset-4 rounded-full transition-all duration-300 shadow-inner flex items-center justify-center"
              style={{
                background: mixProgress >= 100 
                  ? "radial-gradient(circle, #3D2314 0%, #26140A 100%)" 
                  : `radial-gradient(circle, rgba(232,201,122,${1 - mixProgress / 100}) 0%, rgba(92,61,46,${mixProgress / 100}) 100%)`,
              }}
            >
              {/* Batter texture blobs (blending raw chunks) */}
              <div
                className="absolute inset-8 rounded-full border border-dashed border-chocolate/5 transition-opacity duration-300"
                style={{ opacity: 1 - mixProgress / 100 }}
              >
                {/* Simulated yolks/flour clumps */}
                <div className="absolute top-8 left-12 w-10 h-10 bg-amber-300 rounded-full blur-sm" />
                <div className="absolute bottom-12 right-12 w-12 h-12 bg-amber-400 rounded-full blur-[6px]" />
                <div className="absolute top-20 right-16 w-16 h-16 bg-white rounded-full opacity-65 blur-md" />
                <div className="absolute bottom-16 left-16 w-14 h-14 bg-white/70 rounded-full blur-md" />
              </div>

              {/* Swirling chocolate ripples (smooth chocolate batter) */}
              <div
                className="absolute inset-0 rounded-full opacity-90 transition-opacity duration-500"
                style={{ opacity: mixProgress / 100 }}
              >
                <div
                  className="absolute inset-4 border-[16px] border-[#4E2D1A] rounded-full border-t-transparent animate-spin"
                  style={{ animationDuration: isStirring ? "1.5s" : "5s" }}
                />
                <div
                  className="absolute inset-10 border-[10px] border-[#2A1509] rounded-full border-b-transparent animate-spin"
                  style={{ animationDuration: isStirring ? "1s" : "3.5s", animationDirection: "reverse" }}
                />
              </div>
            </div>

            {/* Spoon Anchored Under Cursor */}
            <motion.div
              className="absolute w-12 h-40 origin-bottom pointer-events-none z-20"
              style={{
                left: spoonPos.x,
                top: spoonPos.y,
                rotate: lastAngleRef.current !== null ? lastAngleRef.current - 90 : 0,
              }}
            >
              {/* Wooden spoon handle and head */}
              <div className="w-3 h-28 bg-[#d8a878] rounded-t-full mx-auto border border-chocolate shadow" />
              <div className="w-10 h-12 bg-[#c09060] rounded-full border border-chocolate shadow -mt-2 mx-auto flex items-center justify-center text-xs font-serif text-chocolate/40 font-bold select-none">
                🥄
              </div>
            </motion.div>

            {/* Instruction overlay in middle */}
            {mixProgress === 0 && (
              <div className="absolute bg-chocolate/85 text-cream py-2.5 px-5 rounded-full text-xs font-semibold tracking-wider pointer-events-none shadow-md z-30 uppercase animate-pulse">
                Stir Spoon to Mix
              </div>
            )}
            
            {/* Complete Badge overlay */}
            {mixProgress >= 100 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute bg-cream/95 text-emerald-700 px-5 py-2.5 rounded-full font-sans font-bold text-xxs tracking-wider shadow-lg flex items-center gap-2 border border-emerald-600 z-30 animate-pulse"
              >
                <CheckCircle2 size={12} /> Batter is perfectly smooth and glossy! Ready to bake! 🍰
              </motion.div>
            )}
          </div>
        </div>

        {/* Right: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left order-1 lg:order-2">
          <span className="text-[11px] font-mono tracking-[0.22em] text-gold uppercase">
            Stage 2: Blending
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mt-2 mb-6 leading-[1.1] tracking-tighter">
            Mixed with Patience,<br />
            <span className="text-gold italic pb-1 block">Stirred Limitlessly.</span>
          </h2>
          <p className="font-sans text-chocolate/80 text-base sm:text-lg font-light leading-relaxed mb-6">
            A perfect batter has no shortcuts. Grab the spoon and stir for as long as you like. Watch the ingredients slowly blend into a rich, decadent chocolate batter.
          </p>

          <span className="text-xs font-semibold tracking-wider text-chocolate-mid/60 uppercase">
            Interactive Batter Mixing Bowl (Limitless Stirring)
          </span>
        </div>

      </div>

      {/* Bounce scroll down arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none opacity-60">
        <span className="text-xs tracking-widest uppercase font-bold text-chocolate-mid/70">
          Scroll to Bake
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
