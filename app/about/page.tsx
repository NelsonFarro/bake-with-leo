// app/about/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { motion } from "framer-motion";
import { Award, ShieldAlert, Sparkles } from "lucide-react";
import { INSTAGRAM_URL } from "@/lib/constants";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-cream pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-gold font-serif text-sm font-semibold tracking-widest uppercase mb-2 block">
              Meet The Maker
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-chocolate mb-4 leading-tight">
              About Leo
            </h1>
            <p className="font-sans text-chocolate/70 text-sm font-light leading-relaxed">
              Discover the story behind Bake with Leo, a small Bandra-based patisserie making celebrations memorable across Mumbai.
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            {/* Left: Portrait Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-80 h-[400px] sm:w-96 sm:h-[480px] rounded-3xl overflow-hidden border-8 border-cream-dark shadow-xl">
                <Image
                  src="/images/leo.png"
                  alt="Leo the Baker"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right: Personal Bio */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <span className="text-gold font-serif text-sm font-semibold tracking-widest uppercase">
                Artisan Baker
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mt-2 mb-6 leading-tight">
                "Simple ingredients,<br />
                <span className="text-gold italic">extraordinary memories."</span>
              </h2>
              
              <div className="font-sans text-chocolate/85 text-sm sm:text-base font-light flex flex-col gap-5 leading-relaxed">
                <p>
                  Welcome! I'm Leo, a self-taught pastry chef based in Bandra, Mumbai. My passion for baking started in my home kitchen, turning flour, sugar, and butter into delicious treats for family gatherings.
                </p>
                <p>
                  What started as a hobby soon grew into <strong>Bake with Leo</strong>. I realized that a cake isn't just dessert; it is the center of a celebration. That's why I refuse mass-production methods. Every order is baked fresh from scratch, customized to fit your theme, flavor profile, and budget.
                </p>
                <p>
                  From luxurious multi-tier wedding cakes decorated with handcrafted sugar flowers to playful custom theme cupcakes, I supervise every single piping detail myself.
                </p>
              </div>

              <div className="flex gap-4 mt-8">
                <Link
                  href="/#contact"
                  className="bg-chocolate hover:bg-chocolate-mid text-cream font-semibold px-6 py-3 rounded-xl shadow-sm text-xs tracking-wider uppercase transition-all duration-300"
                >
                  Order a Custom Cake
                </Link>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-chocolate hover:bg-cream-dark text-chocolate font-semibold px-6 py-3 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5"
                >
                  Follow on Instagram <InstagramIcon size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Core Stats / Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-chocolate/5">
            {/* Stat 1 */}
            <div className="bg-cream-dark/20 rounded-2xl p-6 border border-cream-dark/50 flex items-start gap-4">
              <div className="p-3 bg-gold/10 text-gold rounded-xl">
                <Sparkles size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-chocolate">100% Customized</h4>
                <p className="font-sans text-chocolate/70 text-xs font-light mt-1.5 leading-relaxed">
                  No fixed templates or menus. Tell me your budget and event theme, and I'll create a completely bespoke design and flavour profile.
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="bg-cream-dark/20 rounded-2xl p-6 border border-cream-dark/50 flex items-start gap-4">
              <div className="p-3 bg-gold/10 text-gold rounded-xl">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-chocolate">100+ Cakes Delivered</h4>
                <p className="font-sans text-chocolate/70 text-xs font-light mt-1.5 leading-relaxed">
                  Trusted by hundreds of families in Mumbai for birthdays, anniversaries, corporate celebrations, and communions.
                </p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="bg-cream-dark/20 rounded-2xl p-6 border border-cream-dark/50 flex items-start gap-4">
              <div className="p-3 bg-gold/10 text-gold rounded-xl">
                <ShieldAlert size={20} />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-chocolate">Pan-Mumbai Delivery</h4>
                <p className="font-sans text-chocolate/70 text-xs font-light mt-1.5 leading-relaxed">
                  Safe, hand-delivered shipping coordinates in temperature-controlled boxes from South Mumbai to the suburbs.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
