"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Move3d,
  Sparkles,
  Flame,
  ChefHat,
  Utensils,
  RotateCcw,
  Thermometer,
  Check,
} from "lucide-react";
import type {
  BakeStage,
  CakePaletteKey,
  DecoToolKey,
  HoverTooltipInfo,
  IngredientKey,
} from "@/components/v2/ArtisanCakeScene";
import BookingForm from "@/components/v2/BookingForm";

const ArtisanCakeScene = dynamic(
  () => import("@/components/v2/ArtisanCakeScene"),
  { ssr: false }
);

const PALETTE_OPTIONS: {
  key: CakePaletteKey;
  label: string;
  swatch: string;
}[] = [
  { key: "vanilla", label: "Vanilla & Gold", swatch: "bg-[#F6EEDF] ring-[#C9A84C]" },
  { key: "truffle", label: "Dark Truffle", swatch: "bg-[#3B2214] ring-[#E8C97A]" },
  { key: "rose", label: "Rose & Pistachio", swatch: "bg-[#E7B6A7] ring-[#89A070]" },
];

const INGREDIENTS: { key: IngredientKey; label: string }[] = [
  { key: "butter", label: "Cultured Butter" },
  { key: "eggs", label: "Farm Eggs" },
  { key: "flour", label: "Organic Flour" },
  { key: "chocolate", label: "Belgian Cocoa" },
];

const DECO_TOOLS: { key: DecoToolKey; label: string; dot: string }[] = [
  { key: "rose", label: "Sugar Rose", dot: "bg-[#D48070]" },
  { key: "macaron", label: "Macaron", dot: "bg-[#A3B88C]" },
  { key: "berry", label: "Berry", dot: "bg-[#6B1D24]" },
  { key: "gold", label: "Gold Leaf", dot: "bg-[#E8C97A]" },
];

function playOvenDing() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = "sine";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(1046.5, ctx.currentTime);
    osc2.frequency.setValueAtTime(1567.98, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.1);
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 1.1);
    osc2.stop(ctx.currentTime + 1.1);
  } catch {
    // Ignore audio errors if blocked
  }
}

export default function V2HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mixRef = useRef<HTMLElement>(null);
  const bakeRef = useRef<HTMLElement>(null);
  const frostRef = useRef<HTMLElement>(null);
  const eatRef = useRef<HTMLElement>(null);
  const bookingRef = useRef<HTMLElement>(null);

  const [palette, setPalette] = useState<CakePaletteKey>("vanilla");
  const [activeChapter, setActiveChapter] = useState(0);

  const [addedIngredients, setAddedIngredients] = useState<IngredientKey[]>([]);
  const [isWhisking, setIsWhisking] = useState(false);
  const [mixFeedback, setMixFeedback] = useState<string | null>(null);
  const [hoverTooltip, setHoverTooltip] = useState<HoverTooltipInfo | null>(null);

  const [bakeStage, setBakeStage] = useState<BakeStage>("idle");
  const [bakeTemp, setBakeTemp] = useState(175);

  const [decoTool, setDecoTool] = useState<DecoToolKey>("rose");
  const [decoCount, setDecoCount] = useState(0);
  const [decoClearSignal, setDecoClearSignal] = useState(0);

  const [eatenSlices, setEatenSlices] = useState<number[]>([]);
  const [resetEatSignal, setResetEatSignal] = useState(0);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  // Deterministic bidirectional chapter detection based on viewport position
  useEffect(() => {
    const sections: [HTMLElement | null, number][] = [
      [heroRef.current, 0],
      [mixRef.current, 1],
      [bakeRef.current, 2],
      [frostRef.current, 3],
      [eatRef.current, 4],
      [bookingRef.current, 5],
    ];

    let rafId = 0;
    const detectActiveChapter = () => {
      const anchorY = window.innerHeight * 0.42;
      let current = 0;

      for (const [el, idx] of sections) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = idx;
        }
      }

      setActiveChapter((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(detectActiveChapter);
    };

    detectActiveChapter();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleAddIngredient = useCallback((ing: IngredientKey) => {
    const messages: Record<IngredientKey, string> = {
      butter: "Folding creamy cultured butter into the bowl...",
      eggs: "Cracking fresh farm eggs into the batter...",
      flour: "Sifting & pouring organic flour...",
      chocolate: "Chopping & dropping 70% Belgian cocoa chunks...",
    };
    setMixFeedback(messages[ing]);
    setAddedIngredients((prev) => (prev.includes(ing) ? prev : [...prev, ing]));
  }, []);

  const handleWhisk = useCallback(() => {
    setMixFeedback("Whipping & emulsifying the batter...");
    setIsWhisking(true);
    setTimeout(() => {
      setIsWhisking(false);
      setMixFeedback(null);
    }, 1800);
  }, []);

  const handleStartBake = useCallback(() => {
    if (bakeStage === "idle") {
      setBakeStage("inside");
      setTimeout(() => {
        setBakeStage("baking");
        setTimeout(() => {
          setBakeStage("done");
          playOvenDing();
        }, 2200);
      }, 650);
    } else if (bakeStage === "done") {
      setBakeStage("out");
    } else if (bakeStage === "out") {
      setBakeStage("idle");
    }
  }, [bakeStage]);

  const handleSliceEaten = useCallback((idx: number) => {
    setEatenSlices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C9A84C] via-[#D4907A] to-[#2C1A0E] origin-left z-50"
      />

      {/* Full-Viewport Fixed 3D Interactive World */}
      <div className="fixed inset-0 w-full h-[100dvh] z-0 bg-[radial-gradient(circle_at_55%_42%,#FAF6EF_0%,#EFE6D5_55%,#E5D8C3_100%)]">
        <ArtisanCakeScene
          scrollProgress={smoothProgress}
          palette={palette}
          interaction={{
            activeChapter,
            addedIngredients,
            isWhisking,
            bakeStage,
            bakeTemp,
            decoTool,
            decoClearSignal,
            eatenSlices,
            resetEatSignal,
          }}
          onAddIngredient={handleAddIngredient}
          onWhisk={handleWhisk}
          onOvenInteract={handleStartBake}
          onDecoPlaced={setDecoCount}
          onSliceEaten={handleSliceEaten}
          onHoverTooltip={setHoverTooltip}
        />
      </div>

      {/* Live 3D Hover Tooltip */}
      {hoverTooltip && activeChapter === 1 && (
        <div
          style={{
            left: hoverTooltip.x + 14,
            top: hoverTooltip.y - 12,
          }}
          className="fixed z-50 pointer-events-none max-w-[230px] rounded-2xl bg-[#2C1A0E]/95 text-[#FAF6EF] px-3.5 py-2.5 shadow-xl border border-[#C9A84C]/35"
        >
          <p className="text-xs font-semibold text-[#E8C97A]">
            {hoverTooltip.title}
          </p>
          <p className="text-[11px] text-[#FAF6EF]/85 leading-snug mt-0.5">
            {hoverTooltip.action}
          </p>
        </div>
      )}

      {/* Floating Bottom-Left 3D Finish & Hint Bar */}
      <div className="fixed bottom-5 left-5 z-40 hidden sm:flex items-center gap-3 rounded-full bg-[#FAF6EF]/88 backdrop-blur-md border border-[#2C1A0E]/12 px-4 py-2.5 shadow-lg">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#2C1A0E]">
          <Move3d className="w-3.5 h-3.5 text-[#9A741E]" />
          Tap / Drag 3D
        </span>
        <span className="h-4 w-px bg-[#2C1A0E]/15" />
        <div className="flex items-center gap-2">
          {PALETTE_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setPalette(opt.key)}
              title={opt.label}
              aria-label={`Switch finish to ${opt.label}`}
              className={`w-5 h-5 rounded-full ${opt.swatch} transition-transform ${
                palette === opt.key
                  ? "ring-2 ring-offset-2 ring-offset-[#FAF6EF] scale-110"
                  : "opacity-75 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scrolling Story Sections */}
      <div className="relative z-10 pointer-events-none">
        {/* HERO: Floating 3D Cake */}
        <section
          ref={heroRef}
          id="hero"
          className="min-h-[108dvh] lg:min-h-[100dvh] max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-start lg:justify-center pt-24 pb-[46dvh] lg:pb-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl space-y-5 pointer-events-auto rounded-3xl bg-[#FAF6EF]/72 backdrop-blur-md border border-[#2C1A0E]/10 p-6 sm:p-8 lg:bg-transparent lg:backdrop-blur-none lg:border-none lg:p-0"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EF]/90 backdrop-blur-sm border border-[#2C1A0E]/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5C3D2E]">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              Interactive 3D Bakery Atelier
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-tight text-[#2C1A0E] leading-[1.05]">
              Slow-Baked Artistry,{" "}
              <span className="italic text-[#9A741E]">Sculpted</span> for Your
              Table.
            </h1>

            <p className="text-base sm:text-lg text-[#3E2719] leading-relaxed max-w-lg">
              Scroll to play through every stage in 3D: mix ingredients on the
              countertop, bake in our hearth oven, decorate your cake, and take
              a slice.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-sm px-7 py-3.5 transition-all shadow-lg"
              >
                Book a Custom Cake
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/v2/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF6EF]/90 backdrop-blur-sm hover:bg-[#E8C97A]/50 text-[#2C1A0E] border border-[#2C1A0E]/15 font-medium text-sm px-6 py-3.5 transition-colors"
              >
                Gallery
              </Link>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5C3D2E]">
              <ArrowDown className="w-4 h-4 animate-bounce text-[#C9A84C]" />
              Scroll to enter the kitchen
            </div>
          </motion.div>
        </section>

        {/* CHAPTER 01: SOURCING & MIXING */}
        <section
          ref={mixRef}
          id="mixing"
          className="min-h-[112dvh] lg:min-h-[100dvh] max-w-7xl mx-auto px-4 sm:px-8 flex items-start lg:items-center pt-24 lg:pt-0 pb-[48dvh] lg:pb-0"
        >
          <div className="pointer-events-auto max-w-md sm:max-w-lg lg:ml-auto rounded-3xl bg-[#FAF6EF]/84 backdrop-blur-md border border-[#2C1A0E]/12 p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A741E]">
                <ChefHat className="w-4 h-4" />
                Chapter 01 · Sourcing &amp; Mixing
              </span>
              <span className="text-xs font-semibold text-[#5C3D2E]">
                {addedIngredients.length}/4 in bowl
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1A0E]">
              Tap the Ingredients on the Counter to Mix
            </h2>
            <p className="text-sm text-[#4B3224] leading-relaxed">
              Hover or tap the 3D butter, flour, cocoa, and eggs arranged in a
              semicircle around the bowl to pour, chop, and whisk!
            </p>

            {mixFeedback && (
              <div className="rounded-xl bg-[#2C1A0E] text-[#E8C97A] px-3.5 py-2 text-xs font-medium">
                {mixFeedback}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {INGREDIENTS.map((ing) => {
                const inBowl = addedIngredients.includes(ing.key);
                return (
                  <button
                    key={ing.key}
                    type="button"
                    onClick={() => handleAddIngredient(ing.key)}
                    disabled={inBowl}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                      inBowl
                        ? "bg-[#2C1A0E] text-[#E8C97A]"
                        : "bg-[#F0E9DC] text-[#2C1A0E] hover:bg-[#E8C97A]/50 border border-[#2C1A0E]/10"
                    }`}
                  >
                    {inBowl && <Check className="w-3.5 h-3.5" />}
                    {ing.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleWhisk}
                disabled={addedIngredients.length === 0 || isWhisking}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C] hover:bg-[#b89438] text-[#2C1A0E] font-semibold text-xs uppercase tracking-wider px-5 py-3 disabled:opacity-45 transition-all"
              >
                {isWhisking ? "Whisking Batter..." : "Whisk Batter"}
              </button>
              {addedIngredients.length > 0 && (
                <button
                  type="button"
                  onClick={() => setAddedIngredients([])}
                  className="inline-flex items-center gap-1 text-xs text-[#5C3D2E] hover:text-[#2C1A0E]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </section>

        {/* CHAPTER 02: SLOW HEARTH BAKING */}
        <section
          ref={bakeRef}
          id="baking"
          className="min-h-[112dvh] lg:min-h-[100dvh] max-w-7xl mx-auto px-4 sm:px-8 flex items-start lg:items-center pt-24 lg:pt-0 pb-[48dvh] lg:pb-0"
        >
          <div className="pointer-events-auto max-w-md sm:max-w-lg lg:mr-auto rounded-3xl bg-[#FAF6EF]/84 backdrop-blur-md border border-[#2C1A0E]/12 p-6 sm:p-8 shadow-xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A741E]">
              <Flame className="w-4 h-4" />
              Chapter 02 · Slow Hearth Baking
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1A0E]">
              Slide Batter In, Set Heat &amp; Wait for the Ding
            </h2>
            <p className="text-sm text-[#4B3224] leading-relaxed">
              Choose your oven temperature, slide the tin onto the rack, and
              watch the sponge rise behind the glass door until it chimes.
            </p>

            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-[#9A741E]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5C3D2E]">
                Temp:
              </span>
              {[160, 175, 190].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setBakeTemp(t)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    bakeTemp === t
                      ? "bg-[#2C1A0E] text-[#FAF6EF]"
                      : "bg-[#F0E9DC] text-[#5C3D2E]"
                  }`}
                >
                  {t}°C
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleStartBake}
                disabled={bakeStage === "inside" || bakeStage === "baking"}
                className="inline-flex items-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-xs uppercase tracking-wider px-6 py-3.5 transition-all disabled:opacity-60"
              >
                {bakeStage === "idle" && "Slide Batter Into Oven"}
                {bakeStage === "inside" && "Closing Door..."}
                {bakeStage === "baking" && `Baking at ${bakeTemp}°C...`}
                {bakeStage === "done" && "Ding! Take Cake Out"}
                {bakeStage === "out" && "Golden & Ready — Bake Again"}
              </button>
            </div>
          </div>
        </section>

        {/* CHAPTER 03: GANACHE & BOTANICALS (INTERACTIVE DECORATOR) */}
        <section
          ref={frostRef}
          id="frosting"
          className="min-h-[112dvh] lg:min-h-[100dvh] max-w-7xl mx-auto px-4 sm:px-8 flex items-start lg:items-center pt-24 lg:pt-0 pb-[48dvh] lg:pb-0"
        >
          <div className="pointer-events-auto max-w-md sm:max-w-lg lg:ml-auto rounded-3xl bg-[#FAF6EF]/84 backdrop-blur-md border border-[#2C1A0E]/12 p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A741E]">
                <Sparkles className="w-4 h-4" />
                Chapter 03 · Ganache &amp; Botanicals
              </span>
              <span className="text-xs font-semibold text-[#5C3D2E]">
                {decoCount} placed
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1A0E]">
              Tap Anywhere on the 3D Cake to Decorate
            </h2>
            <p className="text-sm text-[#4B3224] leading-relaxed">
              Pick a botanical or gold accent below, then click or tap directly
              on the frosted 3D cake tiers to place it!
            </p>

            <div className="flex flex-wrap gap-2">
              {DECO_TOOLS.map((tool) => (
                <button
                  key={tool.key}
                  type="button"
                  onClick={() => setDecoTool(tool.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                    decoTool === tool.key
                      ? "bg-[#2C1A0E] text-[#FAF6EF] shadow"
                      : "bg-[#F0E9DC] text-[#2C1A0E] hover:bg-[#E8C97A]/40"
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${tool.dot}`} />
                  {tool.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-[#F0E9DC]/90 border border-[#C9A84C]/35 px-3.5 py-2.5 text-[11px] text-[#5C3D2E]">
              Note: This is a playful 3D design sandbox for fun — your actual
              bespoke cake will be handcrafted by Leo to your exact brief.
            </div>

            {decoCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDecoClearSignal((c) => c + 1);
                  setDecoCount(0);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C3D2E] hover:text-[#2C1A0E]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Decorations
              </button>
            )}
          </div>
        </section>

        {/* CHAPTER 04: THE MASTERPIECE (CLICK CAKE TO EAT) */}
        <section
          ref={eatRef}
          id="masterpiece"
          className="min-h-[112dvh] lg:min-h-[100dvh] max-w-7xl mx-auto px-4 sm:px-8 flex items-start lg:items-center pt-24 lg:pt-0 pb-[48dvh] lg:pb-0"
        >
          <div className="pointer-events-auto max-w-md sm:max-w-lg lg:mr-auto rounded-3xl bg-[#FAF6EF]/84 backdrop-blur-md border border-[#2C1A0E]/12 p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A741E]">
                <Utensils className="w-4 h-4" />
                Chapter 04 · The Masterpiece
              </span>
              <span className="text-xs font-semibold text-[#5C3D2E]">
                {eatenSlices.length}/6 slices eaten
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C1A0E]">
              {eatenSlices.length === 6
                ? "Every Last Crumb Enjoyed!"
                : "Tap Any Slice on the 3D Cake to Eat It"}
            </h2>
            <p className="text-sm text-[#4B3224] leading-relaxed">
              Click or tap directly on the 3D cake wedges to lift a slice and
              reveal the sponge &amp; Belgian ganache layers inside.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-xs uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                Order a Real One
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              {eatenSlices.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setEatenSlices([]);
                    setResetEatSignal((n) => n + 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F0E9DC] px-4 py-3 text-xs font-semibold text-[#2C1A0E]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore Cake
                </button>
              )}
            </div>
          </div>
        </section>

        {/* BOOKING SECTION */}
        <section
          ref={bookingRef}
          id="booking"
          className="relative py-20 sm:py-28 px-5 sm:px-8 bg-gradient-to-b from-transparent via-[#FAF6EF]/80 to-[#FAF6EF]/95"
        >
          <div className="max-w-4xl mx-auto pointer-events-auto">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
                Bespoke Orders
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#2C1A0E]">
                Reserve Your Celebration Cake
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2E]">
                Choose your date, guest count, and flavor pairing. Your booking
                data is logged directly to the console for Leo&apos;s kitchen.
              </p>
            </div>

            <BookingForm />
          </div>
        </section>
      </div>
    </div>
  );
}
