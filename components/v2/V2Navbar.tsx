"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import BakeWithLeoLogo from "@/components/v2/BakeWithLeoLogo";

const NAV_LINKS = [
  { href: "/v2/home", label: "Atelier" },
  { href: "/v2/gallery", label: "Gallery" },
  { href: "/v2/about", label: "Our Craft" },
  { href: "/v2/info", label: "Menu & Booking" },
];

export default function V2Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF6EF]/90 backdrop-blur-md border-b border-[#2C1A0E]/10 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <Link
          href="/v2/home"
          className="group flex items-center gap-2.5 text-[#2C1A0E]"
        >
          <BakeWithLeoLogo className="w-10 h-10 group-hover:scale-105 transition-transform" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight">
              Bake with Leo
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#5C3D2E]/80">
              Mumbai Atelier
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#F0E9DC]/80 backdrop-blur-sm border border-[#2C1A0E]/10 px-2 py-1.5">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  active
                    ? "text-[#FAF6EF]"
                    : "text-[#2C1A0E]/80 hover:text-[#2C1A0E]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="v2-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#2C1A0E] -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/v2/info#booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C] hover:bg-[#b89438] text-[#2C1A0E] font-medium text-sm px-5 py-2.5 transition-all shadow-sm hover:shadow"
          >
            <Sparkles className="w-4 h-4" />
            Book a Cake
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 rounded-full bg-[#F0E9DC] border border-[#2C1A0E]/10 flex items-center justify-center text-[#2C1A0E]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-3 rounded-2xl bg-[#FAF6EF] border border-[#2C1A0E]/15 shadow-xl p-4 space-y-2"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? "bg-[#2C1A0E] text-[#FAF6EF]"
                      : "text-[#2C1A0E] hover:bg-[#F0E9DC]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/v2/info#booking"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#C9A84C] text-[#2C1A0E] font-semibold py-3 mt-2"
            >
              <Sparkles className="w-4 h-4" />
              Book a Custom Cake
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
