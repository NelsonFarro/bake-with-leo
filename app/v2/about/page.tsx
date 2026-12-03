"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Wheat, HeartHandshake, Sparkles, Move3d } from "lucide-react";

const AtelierShowcase3D = dynamic(
  () => import("@/components/v2/AtelierShowcase3D"),
  { ssr: false }
);

const PILLARS = [
  {
    icon: Wheat,
    title: "Small-Batch Ingredients",
    body: "Cultured butter, single-origin Belgian couverture, organic stone-milled flour, and zero artificial premixes.",
  },
  {
    icon: Sparkles,
    title: "Sculpted by Hand",
    body: "Every buttercream rosette, ganache collar, and sugar flower is piped fresh the morning of your celebration.",
  },
  {
    icon: HeartHandshake,
    title: "Tailored to Your Table",
    body: "From 100% eggless celebration cakes to multi-tier wedding centerpieces delivered chilled across Mumbai.",
  },
];

const TIMELINE = [
  {
    year: "2019",
    title: "Late-Night Sponge Experiments",
    body: "Started testing Swiss meringue ratios and single-origin cocoa blends in a tiny Bandra home kitchen.",
  },
  {
    year: "2022",
    title: "Bespoke Celebration Studio",
    body: "Expanded into custom multi-tier wedding & milestone commissions with temperature-controlled Mumbai delivery.",
  },
  {
    year: "Today",
    title: "The Interactive 3D Atelier",
    body: "Combining slow-baked artisanal craft with a tactile 3D tasting experience for every celebration.",
  },
];

export default function V2AboutPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const craftRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: craftRef,
    offset: ["start end", "end start"],
  });
  const smoothExplode = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
  });

  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-7xl mx-auto px-5 sm:px-8 space-y-24">
      {/* Split Story Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
            Behind the Apron
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2C1A0E] leading-[1.08]">
            Hi, I&apos;m Leo—I Bake With Patience, Butter &amp; Warmth.
          </h1>
          <p className="text-base text-[#5C3D2E] leading-relaxed">
            What started as late-night sponge experiments in a Bandra home
            kitchen grew into a bespoke patisserie studio. I believe a
            celebration cake should taste even better than it looks—balanced in
            sweetness, rich in real ingredients, and memorable at the first
            forkful.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/v2/info#booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-sm px-7 py-3.5 transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/v2/home"
              className="inline-flex items-center gap-2 rounded-full bg-[#F0E9DC] text-[#2C1A0E] border border-[#2C1A0E]/15 font-medium text-sm px-6 py-3.5 hover:bg-[#E8C97A]/40 transition-colors"
            >
              Explore 3D Atelier
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6"
        >
          <div className="relative h-[420px] sm:h-[520px] w-full [mask-image:radial-gradient(ellipse_at_center,black_64%,transparent_98%)]">
            <Image
              src={`${basePath}/images/leo.jpeg`}
              alt="Leo in the bakery kitchen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </section>

      {/* Scroll-Driven 3D Craft Anatomy & Timeline */}
      <section
        ref={craftRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1A0E]/90 text-[#FAF6EF] text-[11px] font-medium px-3 py-1">
              <Move3d className="w-3.5 h-3.5 text-[#E8C97A]" />
              Scroll-Exploded 3D
            </span>
            <span className="text-xs font-semibold text-[#5C3D2E]">
              3-Tier Anatomy
            </span>
          </div>
          <div className="h-[360px] sm:h-[420px] w-full">
            <AtelierShowcase3D
              finish="caramel"
              tiers={3}
              explodeProgress={smoothExplode}
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
            Studio Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C1A0E]">
            Built Layer by Layer Since 2019
          </h2>

          <div className="relative pl-6 border-l-2 border-[#C9A84C]/40 space-y-8 pt-2">
            {TIMELINE.map((item) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45 }}
                className="relative rounded-2xl bg-[#FFFFFF] border border-[#2C1A0E]/10 p-6 shadow-sm"
              >
                <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-[#C9A84C] ring-4 ring-[#FAF6EF]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A741E]">
                  {item.year}
                </span>
                <h3 className="font-serif text-2xl text-[#2C1A0E] mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C3D2E] leading-relaxed mt-2">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Artisanal Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.title}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-[#FFFFFF] border border-[#2C1A0E]/10 p-7 space-y-4 shadow-sm"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#F0E9DC] flex items-center justify-center text-[#9A741E]">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-2xl text-[#2C1A0E]">
                {pillar.title}
              </h2>
              <p className="text-sm text-[#5C3D2E] leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
