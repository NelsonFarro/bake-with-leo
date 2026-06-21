// app/gallery/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { galleryItems, GalleryItem } from "@/data/gallery";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Send } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const CATEGORIES = ["All", "Birthday", "Wedding", "Anniversary", "Theme Cake", "Cupcakes & Hampers", "Other"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handleWhatsAppEnquiry = (itemName: string) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=Hi Leo! I saw your "${itemName}" cake in the gallery and would like to order a similar custom style.`,
      "_blank"
    );
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-cream pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-gold font-serif text-sm font-semibold tracking-widest uppercase mb-2 block">
              Portfolio
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-chocolate mb-4 leading-tight">
              The Cake Gallery
            </h1>
            <p className="font-sans text-chocolate/70 text-sm font-light leading-relaxed">
              Explore some of Leo's finest custom creations hand-crafted for anniversaries, birthdays, weddings, and custom themes across Mumbai.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-chocolate text-cream shadow-sm scale-105"
                    : "bg-cream-dark/40 hover:bg-cream-dark/85 text-chocolate/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedItem(item)}
                  className="group bg-cream-dark/25 rounded-3xl overflow-hidden border border-cream-dark/50 cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-w-768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-chocolate/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="bg-cream text-chocolate font-sans font-semibold text-xs px-5 py-2.5 rounded-full shadow flex items-center gap-1.5 hover:scale-105 transition-transform duration-200">
                        View Details <ExternalLink size={12} />
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-gold font-sans font-bold text-xxs tracking-wider uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-chocolate mt-1 mb-2 group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-sans text-chocolate/70 text-xs font-light line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-chocolate/5">
                      <span className="text-xxs uppercase tracking-wider text-chocolate-mid/50 font-bold">Starting from</span>
                      <span className="font-serif text-sm font-black text-chocolate">₹{item.priceFrom.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />

      {/* Modal Detail View */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 select-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-chocolate/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-4xl bg-cream rounded-3xl overflow-hidden shadow-2xl z-10 border border-cream-dark grid grid-cols-1 md:grid-cols-2"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-cream hover:bg-cream-dark text-chocolate transition-colors duration-200 border border-chocolate/10 cursor-pointer"
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              {/* Image side */}
              <div className="relative aspect-video md:aspect-auto w-full min-h-[300px]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content side */}
              <div className="p-8 flex flex-col justify-between h-full bg-cream">
                <div>
                  <span className="text-gold font-sans font-bold text-xs tracking-widest uppercase">
                    {selectedItem.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-chocolate mt-2 mb-4">
                    {selectedItem.name}
                  </h2>
                  <p className="font-sans text-chocolate/85 text-sm font-light leading-relaxed mb-6">
                    {selectedItem.description}
                  </p>
                  
                  <div className="flex flex-col gap-1 border-t border-b border-chocolate/5 py-4 mb-6">
                    <span className="text-xxs uppercase tracking-wider text-chocolate-mid/50 font-bold">Estimated Cost</span>
                    <span className="font-serif text-2xl font-black text-gold">₹{selectedItem.priceFrom.toLocaleString("en-IN")}+</span>
                    <span className="text-xxs text-chocolate-mid/60 italic font-sans">Final price depends on design complexities, weight, and toppings.</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <button
                    onClick={() => handleWhatsAppEnquiry(selectedItem.name)}
                    className="flex-1 bg-chocolate hover:bg-chocolate-mid text-cream font-semibold py-3.5 rounded-xl text-center text-xs tracking-wider uppercase transition-all duration-300 shadow cursor-pointer"
                  >
                    Enquire on WhatsApp
                  </button>
                  <Link
                    href="/#contact"
                    onClick={() => setSelectedItem(null)}
                    className="flex-1 border border-chocolate hover:bg-cream-dark text-chocolate font-semibold py-3.5 rounded-xl text-center text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    Custom Booking Form <Send size={12} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
