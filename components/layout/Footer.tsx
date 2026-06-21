// components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/constants";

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

export default function Footer() {
  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi Leo! I'd like to ask about a custom cake order.`,
      "_blank"
    );
  };

  return (
    <footer className="bg-chocolate text-cream pt-16 pb-8 border-t border-chocolate-mid">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-serif text-3xl font-bold tracking-wide hover:text-gold transition-colors duration-300">
            Bake with Leo
          </Link>
          <p className="font-sans text-cream/70 text-sm max-w-xs font-light leading-relaxed">
            Crafting custom, artisanal cakes and pastries to make your Mumbai celebrations truly magical.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-chocolate-mid hover:bg-gold text-cream hover:text-chocolate transition-all duration-300 shadow-sm"
              aria-label="Instagram Profile"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg font-semibold tracking-wider text-gold mb-6 uppercase text-xs">
            Explore
          </h4>
          <div className="flex flex-col gap-3">
            <Link href="/#story" className="text-cream/75 hover:text-gold text-sm font-light transition-colors duration-200">
              The Interactive Story
            </Link>
            <Link href="/gallery" className="text-cream/75 hover:text-gold text-sm font-light transition-colors duration-200">
              Cake Gallery
            </Link>
            <Link href="/about" className="text-cream/75 hover:text-gold text-sm font-light transition-colors duration-200">
              About Leo
            </Link>
            <Link href="/info" className="text-cream/75 hover:text-gold text-sm font-light transition-colors duration-200">
              How to Order & Testimonials
            </Link>
          </div>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-serif text-lg font-semibold tracking-wider text-gold mb-6 uppercase text-xs">
            Mumbai Patisserie
          </h4>
          <div className="flex flex-col gap-3 text-sm text-cream/75 font-light">
            <p>📍 Wadala, Mumbai</p>
            <p>🕒 Mon – Sat: 9:00 AM – 8:00 PM</p>
            <button
              onClick={handleWhatsApp}
              className="text-gold hover:text-gold-light transition-colors duration-200 text-left font-medium flex items-center gap-1.5 mt-2"
            >
              Order via WhatsApp <Send size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-cream/40 font-light">
          © {new Date().getFullYear()} Bake with Leo. All rights reserved.
        </p>
        <p className="text-xs text-cream/40 font-light flex items-center gap-1">
          Made with <span className="text-rose">❤️</span> in Mumbai
        </p>
      </div>
    </footer>
  );
}
