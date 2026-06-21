// components/layout/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Story", href: "/#story" },
    { name: "Gallery", href: "/gallery" },
    { name: "About Leo", href: "/about" },
    { name: "How to Order", href: "/info" },
  ];

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi Leo! I'd like to ask about a custom cake order.`,
      "_blank"
    );
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-cream/90 backdrop-blur-md border-b border-cream-dark shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link
            href="/"
            className="font-serif text-2xl font-bold tracking-wide text-chocolate hover:text-gold transition-colors duration-300"
          >
            Bake with Leo
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-sans text-sm font-medium text-chocolate/85 hover:text-gold transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            <button
              onClick={handleWhatsApp}
              className="bg-chocolate hover:bg-chocolate-mid text-cream text-xs font-semibold px-5 py-2.5 rounded-full border border-chocolate hover:border-chocolate-mid shadow-sm transition-all duration-300 flex items-center gap-1.5 cursor-pointer hover:scale-105"
            >
              Order Now <ArrowRight size={13} />
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-chocolate hover:text-gold transition-colors duration-200"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-chocolate flex flex-col justify-between p-8 transition-all duration-500 ease-in-out md:hidden ${
          isMobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-16">
            <span className="font-serif text-2xl font-bold tracking-wide text-cream">
              Bake with Leo
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-cream hover:text-gold transition-colors duration-200"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-3xl font-light text-cream/90 hover:text-gold transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              handleWhatsApp();
            }}
            className="w-full bg-gold hover:bg-gold-light text-chocolate font-semibold py-4 rounded-full transition-all duration-300 text-center"
          >
            Order via WhatsApp
          </button>
          <p className="text-cream/50 text-xs text-center font-light">
            Custom Cakes & Pastries • Delivered Across Mumbai
          </p>
        </div>
      </div>
    </>
  );
}
