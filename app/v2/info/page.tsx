"use client";

import { Suspense, useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Move3d, Sparkles } from "lucide-react";
import BookingForm from "@/components/v2/BookingForm";
import type { ShowcaseFinishKey } from "@/components/v2/AtelierShowcase3D";

const AtelierShowcase3D = dynamic(
  () => import("@/components/v2/AtelierShowcase3D"),
  { ssr: false }
);

const MENU_PAIRINGS: {
  name: string;
  notes: string;
  price: string;
  finish: ShowcaseFinishKey;
}[] = [
  {
    name: "Belgian Dark Truffle & Sea Salt",
    notes: "70% Callebaut dark chocolate sponge, whipped ganache, flaky sea salt.",
    price: "From ₹1,800 / kg",
    finish: "truffle",
  },
  {
    name: "Madagascar Vanilla Bean & Berry Compote",
    notes: "Velvet vanilla sponge, house-simmered strawberry & raspberry compote, Swiss meringue.",
    price: "From ₹1,650 / kg",
    finish: "vanilla",
  },
  {
    name: "Roasted Pistachio & Rosewater",
    notes: "Toasted Iranian pistachio crumb, subtle Damascus rose cream, white chocolate.",
    price: "From ₹2,100 / kg",
    finish: "rose",
  },
  {
    name: "Salted Caramel & Hazelnut Praline",
    notes: "Brown-butter sponge, slow-cooked caramel, crisp feuilletine praline.",
    price: "From ₹1,950 / kg",
    finish: "caramel",
  },
];

const FAQS = [
  {
    q: "How far in advance should I book my cake?",
    a: "We recommend booking 48–72 hours ahead for signature cakes and 2–3 weeks in advance for multi-tier wedding or sculpted theme cakes.",
  },
  {
    q: "Do you offer 100% eggless options?",
    a: "Yes! Every flavor on our menu can be baked 100% eggless without compromising on crumb softness or richness.",
  },
  {
    q: "Where in Mumbai do you deliver?",
    a: "We deliver chilled across South Mumbai, Bandra, Khar, Santacruz, Juhu, Andheri, Powai, and Thane via dedicated temperature-controlled couriers.",
  },
];

function flavorToFinish(flavor: string): ShowcaseFinishKey {
  const lower = flavor.toLowerCase();
  if (lower.includes("truffle") || lower.includes("espresso")) return "truffle";
  if (lower.includes("rose") || lower.includes("pistachio")) return "rose";
  if (lower.includes("caramel") || lower.includes("praline")) return "caramel";
  return "vanilla";
}

function sizeToTiers(size: string): 1 | 2 | 3 {
  if (size.includes("Three-Tier")) return 3;
  if (size.includes("Two-Tier") || size.includes("2 kg")) return 2;
  return 1;
}

function InfoBookingSection({
  selectedFlavorOverride,
  onConfigChange,
}: {
  selectedFlavorOverride?: string;
  onConfigChange: (cfg: { finish: ShowcaseFinishKey; tiers: 1 | 2 | 3; label: string }) => void;
}) {
  const searchParams = useSearchParams();
  const occasion = searchParams.get("occasion") || undefined;
  const flavor = selectedFlavorOverride || searchParams.get("flavor") || undefined;

  const handleSelectionChange = useCallback(
    ({ size, flavor: f }: { size: string; flavor: string }) => {
      onConfigChange({
        finish: flavorToFinish(f),
        tiers: sizeToTiers(size),
        label: `${size} · ${f}`,
      });
    },
    [onConfigChange]
  );

  return (
    <BookingForm
      defaultOccasion={occasion}
      defaultFlavor={flavor}
      onSelectionChange={handleSelectionChange}
    />
  );
}

export default function V2InfoPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedMenuFlavor, setSelectedMenuFlavor] = useState<string | undefined>(
    undefined
  );
  const [cakeConfig, setCakeConfig] = useState<{
    finish: ShowcaseFinishKey;
    tiers: 1 | 2 | 3;
    label: string;
  }>({
    finish: "truffle",
    tiers: 1,
    label: "1 kg (8–12 guests) · Belgian Dark Truffle & Sea Salt",
  });

  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
          Tasting Menu &amp; 3D Configurator
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2C1A0E]">
          Flavors, Sizing &amp; Custom Bookings
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D2E] leading-relaxed">
          Tap any flavor below to preview its finish on the 3D cake, then
          customize your tier count and date in the live booking studio.
        </p>
      </div>

      {/* Interactive Flavor Menu Grid */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#2C1A0E]">
          Signature Flavor Pairings{" "}
          <span className="text-sm font-sans font-normal text-[#5C3D2E]">
            (click to preview in 3D)
          </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MENU_PAIRINGS.map((item) => {
            const active = selectedMenuFlavor === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setSelectedMenuFlavor(item.name);
                  setCakeConfig((prev) => ({
                    ...prev,
                    finish: item.finish,
                  }));
                  document
                    .getElementById("booking")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`text-left rounded-2xl border p-6 flex flex-col justify-between space-y-3 transition-all ${
                  active
                    ? "bg-[#2C1A0E] text-[#FAF6EF] border-[#C9A84C] shadow-lg"
                    : "bg-[#FFFFFF] text-[#2C1A0E] border-[#2C1A0E]/10 hover:border-[#C9A84C] shadow-sm"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl">{item.name}</h3>
                    <Sparkles
                      className={`w-4 h-4 shrink-0 ${
                        active ? "text-[#E8C97A]" : "text-[#C9A84C]"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      active ? "text-[#FAF6EF]/80" : "text-[#5C3D2E]"
                    }`}
                  >
                    {item.notes}
                  </p>
                </div>
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    active ? "text-[#E8C97A]" : "text-[#9A741E]"
                  }`}
                >
                  {item.price}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live 3D Configurator + Booking Form Split */}
      <section
        id="booking"
        className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Sticky 3D Preview synced to form (unboxed, floating on canvas) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2C1A0E]/90 text-[#FAF6EF] text-[11px] font-medium px-3 py-1">
              <Move3d className="w-3.5 h-3.5 text-[#E8C97A]" />
              Live 3D Configurator
            </span>
            <span className="text-xs font-semibold text-[#9A741E]">
              {cakeConfig.tiers} {cakeConfig.tiers === 1 ? "Tier" : "Tiers"}
            </span>
          </div>

          <div className="h-[340px] sm:h-[400px] w-full">
            <AtelierShowcase3D
              finish={cakeConfig.finish}
              tiers={cakeConfig.tiers}
            />
          </div>

          <div className="text-center px-4 py-2 text-xs text-[#5C3D2E]">
            <strong className="text-[#2C1A0E]">Previewing:</strong>{" "}
            {cakeConfig.label}
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-[#FFFFFF] border border-[#2C1A0E]/12 p-10 text-sm text-[#5C3D2E]">
                Loading booking form...
              </div>
            }
          >
            <InfoBookingSection
              selectedFlavorOverride={selectedMenuFlavor}
              onConfigChange={setCakeConfig}
            />
          </Suspense>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-5 max-w-4xl">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#2C1A0E]">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl bg-[#F0E9DC]/70 border border-[#2C1A0E]/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-[#2C1A0E]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#5C3D2E] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#5C3D2E] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
