// components/sections/Masterpiece.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { OCCASIONS, BUDGET_RANGES } from "@/lib/constants";

// Form validation schema with eventDate set at least 4 days in advance
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  email: z.string().email("Please enter a valid email address"),
  occasion: z.string().min(1, "Please select an occasion"),
  eventDate: z.string().refine((val) => {
    const selected = new Date(val);
    const minDate = new Date();
    minDate.setHours(0, 0, 0, 0);
    minDate.setDate(minDate.getDate() + 4);
    return selected >= minDate;
  }, "Cake orders require at least 4 days advance notice"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(10, "Tell me a bit more about your custom request (min 10 characters)"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Masterpiece() {
  const [bites, setBites] = useState(0); // 0 (whole slice) to 4 (eaten / empty plate)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [occasionOpen, setOccasionOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);

  const occasionRef = useRef<HTMLDivElement>(null);
  const budgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        occasionRef.current &&
        !occasionRef.current.contains(event.target as Node)
      ) {
        setOccasionOpen(false);
      }
      if (
        budgetRef.current &&
        !budgetRef.current.contains(event.target as Node)
      ) {
        setBudgetOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      occasion: "",
      budget: "",
    }
  });

  const selectedOccasion = watch("occasion");
  const selectedBudget = watch("budget");

  const getMinDateString = () => {
    const date = new Date();
    date.setDate(date.getDate() + 4); // 4 days from now (June 22 -> June 26)
    return date.toISOString().split("T")[0];
  };

  const handleBite = () => {
    if (bites < 4) {
      setBites((prev) => prev + 1);
    }
  };

  const handleResetCake = () => {
    setBites(0);
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setFormSubmitted(true);
        reset();
      } else {
        setSubmitError(result.error || "Something went wrong. Please try again or reach out on WhatsApp.");
      }
    } catch (err) {
      setSubmitError("Failed to submit form. Check your internet connection or message on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // SVG cake slice bite levels
  const getBiteEmoji = () => {
    if (bites === 0) return "🍰"; // Whole slice
    if (bites === 1) return "🍰"; // First bite (simulated by overlay/crumbs)
    if (bites === 2) return "🧁"; // Remaining cupcake piece
    if (bites === 3) return "🍪"; // Crumb cookie piece
    return "🍽️"; // Empty plate
  };

  return (
    <section id="contact" className="relative min-h-screen py-24 flex items-center justify-center bg-cream border-t border-cream-dark/50 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Left: Contact Form / Order Request */}
        <div className="lg:col-span-7 flex flex-col items-start w-full">
          <span className="text-[11px] font-mono tracking-[0.22em] text-gold uppercase mb-2">
            Order Form
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-chocolate mb-4 leading-[1.1] tracking-tighter">
            Ready for a slice of magic?<br />
            <span className="text-gold italic pb-1 block">Let's design and bake your dream cake.</span>
          </h2>
          <p className="font-sans text-chocolate/70 text-sm font-light leading-relaxed mb-8 max-w-xl">
            Fill out the details of your occasion below. Leo will review your design requests and get back to you with custom styling concepts and pricing quotes within 24 hours.
          </p>

          <div className="w-full bg-cream-dark/30 rounded-3xl p-6 sm:p-8 border border-cream-dark shadow-sm">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5 w-full"
                >
                  {submitError && (
                    <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Your Name *</label>
                      <input
                        type="text"
                        {...register("name")}
                        className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                        placeholder="e.g. Leo"
                      />
                      {errors.name && <span className="text-xxs text-rose-500 font-semibold">{errors.name.message}</span>}
                    </div>

                    {/* WhatsApp Mobile */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">WhatsApp Mobile *</label>
                      <input
                        type="tel"
                        {...register("phone")}
                        className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                        placeholder="e.g. 9876543210"
                      />
                      {errors.phone && <span className="text-xxs text-rose-500 font-semibold">{errors.phone.message}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Email Address *</label>
                      <input
                        type="email"
                        {...register("email")}
                        className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                        placeholder="leo@example.com"
                      />
                      {errors.email && <span className="text-xxs text-rose-500 font-semibold">{errors.email.message}</span>}
                    </div>

                     {/* Occasion */}
                     <div ref={occasionRef} className="flex flex-col gap-1.5 relative z-40">
                       <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Occasion *</label>
                       <input type="hidden" {...register("occasion")} />
                       <button
                         type="button"
                         onClick={() => {
                           setOccasionOpen(!occasionOpen);
                           setBudgetOpen(false);
                         }}
                         className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none text-left flex justify-between items-center cursor-pointer select-none"
                       >
                         <span className={selectedOccasion ? "text-chocolate" : "text-chocolate-mid/45"}>
                           {selectedOccasion || "Select Occasion"}
                         </span>
                         <svg className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${occasionOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                         </svg>
                       </button>
                       <AnimatePresence>
                         {occasionOpen && (
                           <motion.div
                             initial={{ opacity: 0, y: -8 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -8 }}
                             className="absolute top-[105%] left-0 right-0 bg-cream border border-chocolate/15 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto"
                           >
                             {OCCASIONS.map((occ) => (
                               <div
                                 key={occ}
                                 onClick={() => {
                                   setValue("occasion", occ, { shouldValidate: true });
                                   setOccasionOpen(false);
                                 }}
                                 className="px-4 py-2.5 hover:bg-cream-dark text-sm cursor-pointer transition-colors duration-150 text-chocolate first:rounded-t-xl last:rounded-b-xl select-none"
                               >
                                 {occ}
                               </div>
                             ))}
                           </motion.div>
                         )}
                       </AnimatePresence>
                       {errors.occasion && <span className="text-xxs text-rose-500 font-semibold">{errors.occasion.message}</span>}
                     </div>
                   </div>
 
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                     {/* Event Date */}
                     <div className="flex flex-col gap-1.5 relative z-30">
                       <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Event Date *</label>
                       <input
                         type="date"
                         min={getMinDateString()}
                         {...register("eventDate")}
                         className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200 cursor-pointer"
                       />
                       {errors.eventDate && <span className="text-xxs text-rose-500 font-semibold">{errors.eventDate.message}</span>}
                     </div>
 
                     {/* Budget Range */}
                     <div ref={budgetRef} className="flex flex-col gap-1.5 relative z-35">
                       <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Estimated Budget *</label>
                       <input type="hidden" {...register("budget")} />
                       <button
                         type="button"
                         onClick={() => {
                           setBudgetOpen(!budgetOpen);
                           setOccasionOpen(false);
                         }}
                         className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none text-left flex justify-between items-center cursor-pointer select-none"
                       >
                         <span className={selectedBudget ? "text-chocolate" : "text-chocolate-mid/45"}>
                           {selectedBudget || "Select Budget"}
                         </span>
                         <svg className={`w-4 h-4 text-chocolate/50 transition-transform duration-200 ${budgetOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                         </svg>
                       </button>
                       <AnimatePresence>
                         {budgetOpen && (
                           <motion.div
                             initial={{ opacity: 0, y: -8 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0, y: -8 }}
                             className="absolute top-[105%] left-0 right-0 bg-cream border border-chocolate/15 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto"
                           >
                             {BUDGET_RANGES.map((b) => (
                               <div
                                 key={b}
                                 onClick={() => {
                                   setValue("budget", b, { shouldValidate: true });
                                   setBudgetOpen(false);
                                 }}
                                 className="px-4 py-2.5 hover:bg-cream-dark text-sm cursor-pointer transition-colors duration-150 text-chocolate first:rounded-t-xl last:rounded-b-xl select-none"
                               >
                                 {b}
                               </div>
                             ))}
                           </motion.div>
                         )}
                       </AnimatePresence>
                       {errors.budget && <span className="text-xxs text-rose-500 font-semibold">{errors.budget.message}</span>}
                     </div>
                   </div>

                  {/* Message details */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/70">Describe your Dream Cake *</label>
                    <textarea
                      rows={4}
                      {...register("message")}
                      className="w-full bg-cream border border-chocolate/10 focus:border-gold rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200 resize-none"
                      placeholder="Share your design concept, flavour requests, serving count, or other details..."
                    />
                    {errors.message && <span className="text-xxs text-rose-500 font-semibold">{errors.message.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-chocolate hover:bg-chocolate-mid text-cream font-semibold rounded-xl tracking-wider transition-all duration-300 shadow-md cursor-pointer disabled:opacity-50 mt-2"
                  >
                    {isSubmitting ? "Sending Request..." : "Send Order Inquiry"}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center text-center py-12 px-6 bg-cream border border-emerald-100 rounded-3xl"
                >
                  <CheckCircle2 size={56} className="text-emerald-500 mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-chocolate mb-2">
                    Inquiry Sent Successfully!
                  </h3>
                  <p className="font-sans text-sm text-chocolate-mid/80 max-w-sm mb-8 leading-relaxed">
                    Thank you! Leo will review your custom requests and reach out via WhatsApp/email within 24 hours to design your special cake. 🎂
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-semibold text-gold hover:text-gold-light border-b border-gold pb-0.5 tracking-wider cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Click to Eat Cake simulation */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="w-80 h-80 sm:w-96 sm:h-96 bg-cream-dark/45 backdrop-blur-sm rounded-3xl p-6 border border-cream-dark shadow-md flex flex-col items-center justify-between relative select-none">
            <div className="text-center">
              <h4 className="font-serif text-lg font-bold text-chocolate">
                Artisan Cake Slice
              </h4>
              <p className="text-xxs text-chocolate-mid/60 font-sans mt-0.5">
                {bites === 4
                  ? "You finished your serving!"
                  : "Click the slice to take a bite!"}
              </p>
            </div>

            {/* Clickable Cake Arena */}
            <div
              onClick={handleBite}
              className="relative w-48 h-48 flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 z-10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={bites}
                  initial={{ scale: 0.85, rotate: -5, opacity: 0 }}
                  animate={{ scale: 1.0, rotate: 0, opacity: 1 }}
                  exit={{ scale: 0.85, rotate: 5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 250, damping: 14 }}
                  className="text-8xl md:text-9xl filter drop-shadow-md select-none"
                >
                  {getBiteEmoji()}
                </motion.div>
              </AnimatePresence>

              {/* Bite crumbs overlay */}
              {bites > 0 && bites < 4 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-sm absolute top-10 right-10 animate-bounce">✨</span>
                  <span className="text-xs absolute bottom-12 left-10">🧁</span>
                </div>
              )}
            </div>

            {/* Cake details info / Reset button */}
            <div className="h-10 flex items-center justify-center">
              {bites === 4 ? (
                <button
                  onClick={handleResetCake}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold hover:text-gold-light transition-colors duration-200 cursor-pointer bg-chocolate px-4 py-2 rounded-full shadow-sm"
                >
                  <RotateCcw size={12} /> Another serving?
                </button>
              ) : bites > 0 ? (
                <button
                  onClick={handleResetCake}
                  className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/50 hover:text-gold transition-colors duration-200 cursor-pointer"
                >
                  Reset Slice
                </button>
              ) : (
                <span className="text-xxs font-bold uppercase tracking-wider text-chocolate-mid/30">
                  Ready to serve
                </span>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
