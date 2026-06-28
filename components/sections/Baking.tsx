// components/sections/Baking.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowDown } from "lucide-react";

export default function Baking() {
  const [temperature, setTemperature] = useState(100); // range: 100°C to 220°C
  const [isBaking, setIsBaking] = useState(false);
  const [bakeComplete, setBakeComplete] = useState(false);

  const targetTemp = 180;
  const isCorrectTemp = Math.abs(temperature - targetTemp) < 5;

  const handleStartBake = () => {
    if (!isCorrectTemp || isBaking) return;
    setIsBaking(true);
    // Simulate baking duration
    setTimeout(() => {
      setBakeComplete(true);
      setIsBaking(false);
    }, 4500);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isBaking || bakeComplete) return;
    setTemperature(Number(e.target.value));
  };

  return (
    <section className="relative min-h-screen py-24 flex items-center justify-center bg-cream border-t border-cream-dark/50 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left: Text Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <span className="text-[11px] font-mono tracking-[0.22em] text-gold uppercase">
            Stage 3: Baking
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mt-2 mb-6 leading-[1.1] tracking-tighter">
            Poured with Precision,<br />
            <span className="text-gold italic pb-1 block">Baked to Golden Perfection.</span>
          </h2>
          <p className="font-sans text-chocolate/80 text-base sm:text-lg font-light leading-relaxed mb-6">
            We preheat our custom convection ovens to exactly 180°C. This allows the cake sponge to rise uniformly, trapping the tiny air pockets and creating a fluffy texture that melts in your mouth.
          </p>

          {/* Temperature controller UI */}
          <div className="w-full bg-cream-dark/60 rounded-2xl p-6 border border-cream-dark shadow-sm mb-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="font-sans text-sm font-bold text-chocolate-mid">
                Oven Thermostat Control
              </span>
              <span
                className={`font-serif text-xl font-bold px-3 py-1.5 rounded-lg border ${
                  isCorrectTemp
                    ? "bg-amber-100 border-amber-300 text-amber-800"
                    : "bg-cream border-chocolate/10 text-chocolate/60"
                }`}
              >
                {temperature}°C
              </span>
            </div>

            <input
              type="range"
              min="100"
              max="220"
              value={temperature}
              onChange={handleSliderChange}
              disabled={isBaking || bakeComplete}
              className="w-full accent-chocolate cursor-pointer"
            />
            
            <div className="flex justify-between text-xxs font-sans text-chocolate/40 font-semibold uppercase">
              <span>100°C</span>
              <span className="text-gold font-bold">Target: 180°C</span>
              <span>220°C</span>
            </div>

            {/* Preheat Button */}
            {!bakeComplete && (
              <button
                onClick={handleStartBake}
                disabled={!isCorrectTemp || isBaking}
                className={`w-full py-3 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer shadow ${
                  isCorrectTemp
                    ? "bg-gold hover:bg-gold-light text-chocolate hover:scale-[1.02]"
                    : "bg-chocolate/10 text-chocolate/30 cursor-not-allowed"
                }`}
              >
                {isBaking ? "Baking in Progress..." : isCorrectTemp ? "Start Baking" : "Set Thermostat to 180°C"}
              </button>
            )}

            {bakeComplete && (
              <div className="flex flex-col gap-2.5 items-center w-full">
                <div className="flex items-center justify-center gap-1.5 text-emerald-600 font-semibold text-sm">
                  <CheckCircle2 size={16} /> Cake baked successfully!
                </div>
                <button
                  onClick={() => {
                    setBakeComplete(false);
                    setTemperature(100);
                  }}
                  className="text-xs font-bold uppercase tracking-wider text-chocolate/50 hover:text-gold transition-colors duration-200 cursor-pointer"
                >
                  Reset Oven
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Retro Oven Simulation */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <div className="relative w-85 h-85 sm:w-96 sm:h-96 bg-chocolate-mid rounded-3xl border-8 border-chocolate shadow-xl p-6 flex flex-col justify-between overflow-hidden">
            {/* Oven controls bar */}
            <div className="flex justify-between items-center border-b border-chocolate/20 pb-4">
              <div className="flex gap-2">
                <div className={`w-3.5 h-3.5 rounded-full ${isCorrectTemp ? "bg-amber-400 shadow-md shadow-amber-400" : "bg-chocolate/40"}`} />
                <div className={`w-3.5 h-3.5 rounded-full ${isBaking ? "bg-red-500 shadow-md shadow-red-500 animate-pulse" : "bg-chocolate/40"}`} />
              </div>
              
              {/* Dial Knobs */}
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full border border-chocolate/35 bg-[#e0d0b0] relative shadow-inner">
                  <div className="w-1 h-2.5 bg-chocolate absolute left-2 top-0" style={{ transformOrigin: "bottom center", transform: `rotate(${(temperature - 100) * 2}deg)` }} />
                </div>
                <div className="w-5 h-5 rounded-full border border-chocolate/35 bg-[#e0d0b0] relative shadow-inner">
                  <div className="w-1 h-2.5 bg-chocolate absolute left-2 top-0" style={{ transformOrigin: "bottom center", transform: isBaking ? "rotate(90deg)" : "rotate(0deg)" }} />
                </div>
              </div>
            </div>

            {/* Oven window inside */}
            <div
              className={`relative flex-1 rounded-xl mt-4 border-4 border-chocolate bg-[#1c110d] shadow-inner overflow-hidden flex items-end justify-center pb-6 transition-colors duration-1000 ${
                isBaking || bakeComplete ? "bg-amber-950/30" : ""
              }`}
            >
              {/* Oven heating glow overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-amber-500/20 via-amber-500/5 to-transparent pointer-events-none transition-opacity duration-1000"
                style={{ opacity: isBaking || bakeComplete ? 1 : 0 }}
              />

              {/* Glowing heating coils at top */}
              <div className="absolute top-2 left-4 right-4 h-1 flex justify-around">
                <div className={`h-full w-full rounded transition-all duration-1000 ${isBaking ? "bg-orange-500 shadow-md shadow-orange-500" : "bg-stone-700"}`} />
              </div>

              {/* Oven Rack lines */}
              <div className="absolute bottom-10 left-2 right-2 h-0.5 bg-stone-700/80 z-0 flex justify-between">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-0.5 h-6 bg-stone-700/80 -mt-3" />
                ))}
              </div>

              {/* Baking Pan */}
              <div className="relative w-40 h-16 bg-stone-500 rounded-b-lg border-2 border-stone-600 z-10 shadow-lg flex items-end justify-center">
                {/* rising batter */}
                <motion.div
                  className="w-full bg-[#fceec5] rounded-t-lg border-t border-amber-300"
                  initial={{ height: "15%" }}
                  animate={{
                    height: bakeComplete ? "75%" : isBaking ? "75%" : "15%",
                    backgroundColor: bakeComplete ? "#c68d4c" : isBaking ? "#d8b280" : "#fceec5",
                  }}
                  transition={{
                    duration: 4.5,
                    ease: "easeOut",
                  }}
                />
              </div>

              {/* Steam particles when baking */}
              {isBaking && (
                <div className="absolute top-8 flex gap-4 text-lg opacity-60 z-20">
                  <motion.span animate={{ y: [0, -22], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="select-none">💨</motion.span>
                  <motion.span animate={{ y: [0, -27], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: 0.4 }} className="select-none">💨</motion.span>
                  <motion.span animate={{ y: [0, -19], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.8 }} className="select-none">💨</motion.span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Bounce scroll down arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 pointer-events-none opacity-60">
        <span className="text-xs tracking-widest uppercase font-bold text-chocolate-mid/70">
          Scroll to Frost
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
