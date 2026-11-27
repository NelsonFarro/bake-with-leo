"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";

export default function V2WhatsAppFloat() {
  return (
    <Link
      href="/v2/info#booking"
      aria-label="Book a custom cake"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#2C1A0E] text-[#FAF6EF] border border-[#C9A84C]/40 px-4 py-3 shadow-lg hover:bg-[#C9A84C] hover:text-[#2C1A0E] transition-all duration-300"
    >
      <CalendarCheck className="w-4 h-4 text-[#E8C97A] group-hover:text-[#2C1A0E] transition-colors" />
      <span className="text-xs font-semibold tracking-wide uppercase">
        Book Cake
      </span>
    </Link>
  );
}
