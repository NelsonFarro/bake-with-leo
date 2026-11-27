import type { Metadata } from "next";
import V2Navbar from "@/components/v2/V2Navbar";
import V2Footer from "@/components/v2/V2Footer";
import V2WhatsAppFloat from "@/components/v2/V2WhatsAppFloat";

export const metadata: Metadata = {
  title: "Bake with Leo — Artisanal 3D Patisserie & Custom Cakes",
  description:
    "Explore Leo's scroll-driven 3D cake atelier, handcrafted flavors, gallery, and custom cake bookings in Mumbai.",
};

export default function V2Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EF] text-[#2C1A0E]">
      <V2Navbar />
      <main className="flex-1 w-full">{children}</main>
      <V2Footer />
      <V2WhatsAppFloat />
    </div>
  );
}
