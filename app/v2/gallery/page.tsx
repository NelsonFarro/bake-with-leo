"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Sparkles, Move3d, Layers } from "lucide-react";
import type {
  ShowcaseFinishKey,
  ShowcaseVariant,
} from "@/components/v2/AtelierShowcase3D";

const AtelierShowcase3D = dynamic(
  () => import("@/components/v2/AtelierShowcase3D"),
  { ssr: false }
);

interface CakeItem {
  id: string;
  title: string;
  category: string;
  servings: string;
  flavor: string;
  finish: ShowcaseFinishKey;
  tiers: 1 | 2 | 3;
  layers: { sponge: string; filling: string; frosting: string };
  image: string;
  description: string;
}

const CAKES: CakeItem[] = [
  {
    id: "wedding",
    title: "Ivory Botanical Wedding",
    category: "Wedding",
    servings: "45–60 guests",
    flavor: "Madagascar Vanilla Bean & Berry Compote",
    finish: "vanilla",
    tiers: 3,
    layers: {
      sponge: "Madagascar Vanilla Velvet",
      filling: "House Berry Compote",
      frosting: "Swiss Meringue & Gold Leaf",
    },
    image: "/images/gallery/wedding.png",
    description:
      "Three-tier Swiss meringue buttercream finished with organic pressed florals and gold leaf.",
  },
  {
    id: "floral",
    title: "Pressed Meadow Buttercream",
    category: "Floral",
    servings: "12–16 guests",
    flavor: "Roasted Pistachio & Rosewater",
    finish: "rose",
    tiers: 2,
    layers: {
      sponge: "Roasted Iranian Pistachio",
      filling: "White Chocolate Rose Cream",
      frosting: "Pressed Botanical Buttercream",
    },
    image: "/images/gallery/floral.png",
    description:
      "Delicate hand-piped buttercream palette with seasonal edible petals.",
  },
  {
    id: "truffle",
    title: "70% Belgian Dark Truffle",
    category: "Truffle",
    servings: "8–12 guests",
    flavor: "Belgian Dark Truffle & Sea Salt",
    finish: "truffle",
    tiers: 2,
    layers: {
      sponge: "Single-Origin Dark Cocoa",
      filling: "Whipped 70% Ganache",
      frosting: "Salted Chocolate Couverture",
    },
    image: "/images/gallery/truffle.png",
    description:
      "Rich dark cocoa sponge layered with silky single-origin chocolate ganache.",
  },
  {
    id: "birthday",
    title: "Golden Celebration Tier",
    category: "Birthday",
    servings: "14–18 guests",
    flavor: "Salted Caramel & Hazelnut Praline",
    finish: "caramel",
    tiers: 3,
    layers: {
      sponge: "Brown-Butter Vanilla",
      filling: "Hazelnut Feuilletine Crunch",
      frosting: "Salted Caramel Drip & Gold",
    },
    image: "/images/gallery/birthday.png",
    description:
      "Warm caramel drip, toasted hazelnut crunch, and celebratory gold accents.",
  },
  {
    id: "cupcakes",
    title: "Artisanal Cupcake Box",
    category: "Cupcakes",
    servings: "Box of 12 / 24",
    flavor: "Lemon Curd & Elderflower",
    finish: "vanilla",
    tiers: 1,
    layers: {
      sponge: "Amalfi Lemon Zest",
      filling: "Tangy Lemon Curd Core",
      frosting: "Elderflower Meringue Swirl",
    },
    image: "/images/gallery/cupcakes.png",
    description:
      "Swirled buttercream rosettes over tender vanilla and citrus sponge.",
  },
  {
    id: "game-theme",
    title: "Bespoke Theme Creation",
    category: "Game Theme",
    servings: "18–24 guests",
    flavor: "Belgian Dark Truffle & Sea Salt",
    finish: "truffle",
    tiers: 2,
    layers: {
      sponge: "Belgian Chocolate Fudge",
      filling: "Praline Truffle Mousse",
      frosting: "Hand-Sculpted Couverture",
    },
    image: "/images/gallery/game-theme.png",
    description:
      "Custom sculpted centerpiece crafted with hand-colored chocolate and fondant details.",
  },
];

const CATEGORIES = [
  "All",
  "Wedding",
  "Birthday",
  "Floral",
  "Truffle",
  "Cupcakes",
  "Game Theme",
];

const CATEGORY_3D_MAP: Record<
  string,
  {
    finish: ShowcaseFinishKey;
    tiers: 1 | 2 | 3;
    variant: ShowcaseVariant;
    label: string;
  }
> = {
  All: {
    finish: "vanilla",
    tiers: 3,
    variant: "cake",
    label: "Signature 3-Tier Showcase",
  },
  Wedding: {
    finish: "vanilla",
    tiers: 3,
    variant: "cake",
    label: "3-Tier Bridal Silhouette",
  },
  Birthday: {
    finish: "caramel",
    tiers: 3,
    variant: "cake",
    label: "Caramel & Gold Celebration",
  },
  Floral: {
    finish: "rose",
    tiers: 3,
    variant: "floral",
    label: "3-Tier Cascading Floral Cake",
  },
  Truffle: {
    finish: "truffle",
    tiers: 2,
    variant: "truffle",
    label: "Belgian Truffle & Gold Orbs",
  },
  Cupcakes: {
    finish: "vanilla",
    tiers: 1,
    variant: "cupcakes",
    label: "Artisanal Cupcake Stand",
  },
  "Game Theme": {
    finish: "truffle",
    tiers: 2,
    variant: "game",
    label: "Sculpted Game Controller Cake",
  },
};

export default function V2GalleryPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeCake, setActiveCake] = useState<CakeItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCake(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered =
    selectedCategory === "All"
      ? CAKES
      : CAKES.filter((c) => c.category === selectedCategory);

  const preview3D =
    CATEGORY_3D_MAP[selectedCategory] ?? CATEGORY_3D_MAP.All;

  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
      {/* Split 3D Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
            Curated Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2C1A0E] leading-[1.08]">
            Every Cake Tells a{" "}
            <span className="italic text-[#9A741E]">Sculpted</span> Story
          </h1>
          <p className="text-sm sm:text-base text-[#5C3D2E] leading-relaxed max-w-xl">
            Filter by occasion to preview the 3D silhouette &amp; finish on the
            pedestal, or tap any creation below to inspect its flavor layers.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 pt-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? "bg-[#2C1A0E] text-[#FAF6EF] shadow-sm"
                      : "bg-[#F0E9DC] text-[#5C3D2E] hover:bg-[#E8C97A]/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live 3D Category Preview (unboxed, floating on canvas) */}
        <div className="lg:col-span-6 relative">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1A0E]/90 text-[#FAF6EF] text-[11px] font-medium px-3 py-1">
              <Move3d className="w-3.5 h-3.5 text-[#E8C97A]" />
              Drag 3D Preview
            </span>
            <span className="text-xs font-semibold text-[#5C3D2E]">
              {preview3D.label}
            </span>
          </div>
          <div className="h-[320px] sm:h-[380px] w-full">
            <AtelierShowcase3D
              finish={preview3D.finish}
              tiers={preview3D.tiers}
              variant={preview3D.variant}
            />
          </div>
        </div>
      </section>

      {/* 3D Hover-Depth Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((cake) => (
          <motion.article
            layout
            key={cake.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35 }}
            className="group rounded-3xl bg-[#FFFFFF] border border-[#2C1A0E]/10 overflow-hidden shadow-sm hover:shadow-2xl transition-shadow flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveCake(cake)}
              className="relative h-72 w-full overflow-hidden text-left"
            >
              <Image
                src={`${basePath}${cake.image}`}
                alt={cake.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#FAF6EF]/92 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2C1A0E]">
                {cake.category}
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-[#2C1A0E]/85 text-[#E8C97A] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                Inspect Layers
              </span>
            </button>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <h2 className="font-serif text-2xl text-[#2C1A0E]">
                  {cake.title}
                </h2>
                <p className="text-xs text-[#9A741E] font-medium">
                  {cake.flavor} · {cake.servings}
                </p>
                <p className="text-sm text-[#5C3D2E] leading-relaxed pt-1">
                  {cake.description}
                </p>
              </div>

              <Link
                href={`/v2/info?occasion=${encodeURIComponent(
                  cake.category === "Cupcakes" ? "Cupcake Box" : cake.category
                )}&flavor=${encodeURIComponent(cake.flavor)}#booking`}
                className="inline-flex items-center justify-between w-full rounded-xl bg-[#FAF6EF] hover:bg-[#2C1A0E] text-[#2C1A0E] hover:text-[#FAF6EF] border border-[#2C1A0E]/10 px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Book Similar Cake</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* Lightbox Modal with Layer Breakdown */}
      <AnimatePresence>
        {activeCake && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCake(null)}
            className="fixed inset-0 z-50 bg-[#2C1A0E]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl bg-[#FAF6EF] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveCake(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FAF6EF]/90 text-[#2C1A0E] flex items-center justify-center shadow"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-72 md:h-full min-h-[280px]">
                <Image
                  src={`${basePath}${activeCake.image}`}
                  alt={activeCake.title}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9A741E] font-semibold">
                    {activeCake.category} · {activeCake.servings}
                  </span>
                  <h3 className="font-serif text-3xl text-[#2C1A0E]">
                    {activeCake.title}
                  </h3>
                  <p className="text-sm text-[#5C3D2E] leading-relaxed">
                    {activeCake.description}
                  </p>

                  {/* Layer Stack */}
                  <div className="rounded-2xl bg-[#F0E9DC] p-4 space-y-2 text-xs">
                    <p className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#2C1A0E]">
                      <Layers className="w-3.5 h-3.5 text-[#9A741E]" />
                      Inside the Tiers
                    </p>
                    <div className="space-y-1 text-[#5C3D2E]">
                      <p>
                        <strong className="text-[#2C1A0E]">Sponge:</strong>{" "}
                        {activeCake.layers.sponge}
                      </p>
                      <p>
                        <strong className="text-[#2C1A0E]">Filling:</strong>{" "}
                        {activeCake.layers.filling}
                      </p>
                      <p>
                        <strong className="text-[#2C1A0E]">Finish:</strong>{" "}
                        {activeCake.layers.frosting}
                      </p>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/v2/info?occasion=${encodeURIComponent(
                    activeCake.category === "Cupcakes"
                      ? "Cupcake Box"
                      : activeCake.category
                  )}&flavor=${encodeURIComponent(activeCake.flavor)}#booking`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Reserve This Style
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
