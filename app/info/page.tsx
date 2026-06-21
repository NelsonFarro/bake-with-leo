// app/info/page.tsx
"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { MessageSquare, Calendar, Compass, Send } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  occasion: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Leo baked a 3-tier engagement cake for us. Not only was it a visual showpiece, but the Rabdi flavour was a massive hit with all our guests! Highly recommended.",
    author: "Aditi Sharma",
    occasion: "Engagement Ceremony, Bandra"
  },
  {
    quote: "The gamer themed birthday cake for my son was spectacular. Leo took the design concept and elevated it. The chocolate sponge was so moist and rich.",
    author: "Rohan Malhotra",
    occasion: "10th Birthday Theme Cake, Juhu"
  },
  {
    quote: "Custom cupcakes were exquisitely decorated for our baby shower. Leo worked around our budget and delivered them on time. Fantastic service!",
    author: "Priya Nair",
    occasion: "Baby Shower Hampers, Colaba"
  }
];

export default function InfoPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-cream pt-32 pb-24 px-6 min-h-screen">
        <div className="max-w-5xl mx-auto">
          
          {/* How It Works Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-gold font-serif text-sm font-semibold tracking-widest uppercase mb-2 block">
              Process
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-chocolate mb-4 leading-tight">
              How to Order
            </h1>
            <p className="font-sans text-chocolate/70 text-sm font-light leading-relaxed">
              Ordering a custom cake is simple. We work with your occasion, flavour choices, and budget to bake the perfect dessert.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {/* Step 1 */}
            <div className="bg-cream-dark/20 rounded-3xl p-8 border border-cream-dark/50 flex flex-col justify-between items-start h-80 relative shadow-sm">
              <span className="absolute top-6 right-8 text-5xl font-serif text-gold/15 font-black">01</span>
              <div className="p-4 bg-gold/10 text-gold rounded-2xl mb-6">
                <Compass size={24} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-chocolate mb-2">Tell me your dream</h3>
                <p className="font-sans text-chocolate/70 text-xs font-light leading-relaxed">
                  Submit our inquiry form or send a message on WhatsApp. Share your date, budget range, and styling ideas.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-cream-dark/20 rounded-3xl p-8 border border-cream-dark/50 flex flex-col justify-between items-start h-80 relative shadow-sm">
              <span className="absolute top-6 right-8 text-5xl font-serif text-gold/15 font-black">02</span>
              <div className="p-4 bg-gold/10 text-gold rounded-2xl mb-6">
                <Calendar size={24} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-chocolate mb-2">Leo bakes it fresh</h3>
                <p className="font-sans text-chocolate/70 text-xs font-light leading-relaxed">
                  We preheat our oven, whisk premium ingredients, and decorate your cake completely by hand. Never pre-made, ever.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-cream-dark/20 rounded-3xl p-8 border border-cream-dark/50 flex flex-col justify-between items-start h-80 relative shadow-sm">
              <span className="absolute top-6 right-8 text-5xl font-serif text-gold/15 font-black">03</span>
              <div className="p-4 bg-gold/10 text-gold rounded-2xl mb-6">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-chocolate mb-2">Delivered to your door</h3>
                <p className="font-sans text-chocolate/70 text-xs font-light leading-relaxed">
                  Safe, hand-handled delivery across Mumbai. Your showpiece arrives in pristine condition ready to be served.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials Header */}
          <div className="text-center max-w-xl mx-auto mb-16 pt-12 border-t border-chocolate/5">
            <span className="text-gold font-serif text-sm font-semibold tracking-widest uppercase mb-2 block">
              Reviews
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mb-4 leading-tight">
              What People Are Saying
            </h2>
            <p className="font-sans text-chocolate/70 text-sm font-light leading-relaxed">
              Read real feedback from clients across Mumbai who chose Bake with Leo for their custom occasion orders.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-cream border border-cream-dark rounded-3xl p-6 shadow-sm flex flex-col justify-between">
                <span className="text-4xl text-gold font-serif opacity-30 select-none">“</span>
                <p className="font-sans text-chocolate/85 text-xs font-light leading-relaxed italic mb-6">
                  {t.quote}
                </p>
                <div>
                  <h4 className="font-serif text-sm font-bold text-chocolate">{t.author}</h4>
                  <span className="text-[10px] uppercase font-sans tracking-wider text-chocolate-mid/60 font-semibold">{t.occasion}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Box */}
          <div className="w-full bg-chocolate text-cream rounded-3xl p-8 text-center flex flex-col items-center gap-6 shadow-lg">
            <h3 className="font-serif text-2xl font-bold">Ready to make your celebration sweet?</h3>
            <p className="font-sans text-cream/70 text-xs font-light max-w-md leading-relaxed">
              Order customized cupcakes, theme birthday cakes, or bespoke multi-tier wedding cakes. Reach out now!
            </p>
            <Link
              href="/#contact"
              className="bg-gold hover:bg-gold-light text-chocolate font-semibold px-8 py-3.5 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 shadow"
            >
              Start Order Inquiry <Send size={12} />
            </Link>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
