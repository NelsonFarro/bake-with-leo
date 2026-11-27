import Link from "next/link";
import { AtSign, MapPin, Phone, Clock } from "lucide-react";
import BakeWithLeoLogo from "@/components/v2/BakeWithLeoLogo";

export default function V2Footer() {
  return (
    <footer className="relative z-20 bg-[#2C1A0E] text-[#FAF6EF] border-t border-[#C9A84C]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF6EF]/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BakeWithLeoLogo className="w-12 h-12" />
              <div>
                <p className="font-serif text-2xl font-semibold tracking-tight">
                  Bake with Leo
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#E8C97A]">
                  Small-Batch Artisanal Patisserie
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF6EF]/75 leading-relaxed max-w-md">
              Hand-whisked sponge, cultured buttercream, and bespoke celebration
              cakes crafted to order in Mumbai. Every tier is baked fresh for
              your table.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#E8C97A] font-semibold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EF]/80">
              <li>
                <Link href="/v2/home" className="hover:text-[#E8C97A] transition-colors">
                  3D Atelier Story
                </Link>
              </li>
              <li>
                <Link href="/v2/gallery" className="hover:text-[#E8C97A] transition-colors">
                  Cake Gallery
                </Link>
              </li>
              <li>
                <Link href="/v2/about" className="hover:text-[#E8C97A] transition-colors">
                  Our Craft &amp; Story
                </Link>
              </li>
              <li>
                <Link href="/v2/info" className="hover:text-[#E8C97A] transition-colors">
                  Flavors &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/v2/info#booking" className="hover:text-[#E8C97A] transition-colors">
                  Book a Custom Cake
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#E8C97A] font-semibold">
              Kitchen &amp; Orders
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6EF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <span>Bandra West, Mumbai — Deliveries across Mumbai</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span>Everyday, 9:00 AM – 8:00 PM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span>Custom orders: 48–72 hrs notice recommended</span>
              </li>
              <li className="pt-1">
                <a
                  href="https://www.instagram.com/bakewithleo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#E8C97A] hover:underline"
                >
                  <AtSign className="w-4 h-4" />
                  @bakewithleo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EF]/55">
          <p>© {new Date().getFullYear()} Bake with Leo. Handcrafted in Mumbai.</p>
          <p>Warm Artisanal Edition · v2</p>
        </div>
      </div>
    </footer>
  );
}
