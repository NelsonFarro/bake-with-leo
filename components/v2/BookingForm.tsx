"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Sparkles, Calendar, Users, Cake } from "lucide-react";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(8, "Please enter a valid phone / WhatsApp number"),
  eventDate: z.string().min(1, "Please select an event date"),
  occasion: z.string().min(1, "Please select an occasion"),
  size: z.string().min(1, "Please select a cake size"),
  flavor: z.string().min(1, "Please choose a flavor pairing"),
  dietary: z.string().min(1, "Please select a dietary preference"),
  notes: z.string().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  defaultOccasion?: string;
  defaultFlavor?: string;
  onSelectionChange?: (selection: { size: string; flavor: string }) => void;
}

const OCCASIONS = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Floral Celebration",
  "Corporate / Milestone",
  "Cupcake Box",
  "Custom Theme",
];

const SIZES = [
  "0.5 kg (4–6 guests)",
  "1 kg (8–12 guests)",
  "2 kg (18–24 guests)",
  "Two-Tier (30–45 guests)",
  "Three-Tier Bespoke (50+ guests)",
];

const FLAVORS = [
  "Belgian Dark Truffle & Sea Salt",
  "Madagascar Vanilla Bean & Berry Compote",
  "Roasted Pistachio & Rosewater",
  "Salted Caramel & Hazelnut Praline",
  "Lemon Curd & Elderflower",
  "Classic Espresso Tiramisu",
];

const DIETARY = ["Classic (with Egg)", "100% Eggless", "Gluten-Friendly"];

export default function BookingForm({
  defaultOccasion,
  defaultFlavor,
  onSelectionChange,
}: BookingFormProps) {
  const [submittedData, setSubmittedData] = useState<
    (BookingFormValues & { referenceId: string; submittedAt: string }) | null
  >(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      occasion: defaultOccasion || "Birthday",
      size: "1 kg (8–12 guests)",
      flavor: defaultFlavor || "Belgian Dark Truffle & Sea Salt",
      dietary: "Classic (with Egg)",
      notes: "",
    },
  });

  const watchedSize = watch("size");
  const watchedFlavor = watch("flavor");

  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange({ size: watchedSize, flavor: watchedFlavor });
    }
  }, [watchedSize, watchedFlavor, onSelectionChange]);

  useEffect(() => {
    if (defaultOccasion) setValue("occasion", defaultOccasion);
    if (defaultFlavor) setValue("flavor", defaultFlavor);
  }, [defaultOccasion, defaultFlavor, setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    const referenceId = `LEO-${Math.floor(100000 + Math.random() * 900000)}`;
    const submittedAt = new Date().toISOString();
    const payload = {
      referenceId,
      submittedAt,
      ...values,
    };

    console.log("🎂 [Bake With Leo v2] New Cake Booking Received:", payload);
    console.table(payload);

    setSubmittedData(payload);
  };

  return (
    <div className="rounded-3xl bg-[#FFFFFF] border border-[#2C1A0E]/12 shadow-xl p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {submittedData ? (
          <motion.div
            key="receipt"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="space-y-6 py-4"
          >
            <div className="flex items-center gap-3 text-[#2C1A0E]">
              <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 flex items-center justify-center text-[#9A741E]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#5C3D2E]">
                  Booking Logged · {submittedData.referenceId}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                  We have your cake request, {submittedData.fullName}!
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#5C3D2E] leading-relaxed">
              Your booking details have been printed to the browser console
              (DevTools → Console). Leo will review your flavor, tier, and
              date availability and follow up within 24 hours.
            </p>

            <div className="rounded-2xl bg-[#FAF6EF] border border-[#2C1A0E]/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#5C3D2E]/70 block">
                  Occasion &amp; Size
                </span>
                <span className="font-medium text-[#2C1A0E]">
                  {submittedData.occasion} · {submittedData.size}
                </span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#5C3D2E]/70 block">
                  Event Date
                </span>
                <span className="font-medium text-[#2C1A0E]">
                  {submittedData.eventDate}
                </span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#5C3D2E]/70 block">
                  Flavor Pairing
                </span>
                <span className="font-medium text-[#2C1A0E]">
                  {submittedData.flavor}
                </span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#5C3D2E]/70 block">
                  Dietary
                </span>
                <span className="font-medium text-[#2C1A0E]">
                  {submittedData.dietary}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedData(null);
                reset();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2C1A0E] text-[#FAF6EF] px-6 py-3 text-sm font-medium hover:bg-[#5C3D2E] transition-colors"
            >
              Submit Another Booking
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.22em] text-[#9A741E] font-semibold">
                Reserve Your Bake Date
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2C1A0E]">
                Custom Cake Booking
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  Full Name *
                </label>
                <input
                  {...register("fullName")}
                  placeholder="Aarav Mehta"
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#B44332] mt-1">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="aarav@example.com"
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                />
                {errors.email && (
                  <p className="text-xs text-[#B44332] mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  {...register("phone")}
                  placeholder="+91 98200 00000"
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                />
                {errors.phone && (
                  <p className="text-xs text-[#B44332] mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                  Event Date *
                </label>
                <input
                  type="date"
                  {...register("eventDate")}
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                />
                {errors.eventDate && (
                  <p className="text-xs text-[#B44332] mt-1">
                    {errors.eventDate.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  <Cake className="w-3.5 h-3.5 text-[#C9A84C]" />
                  Occasion *
                </label>
                <select
                  {...register("occasion")}
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                >
                  {OCCASIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  <Users className="w-3.5 h-3.5 text-[#C9A84C]" />
                  Size &amp; Servings *
                </label>
                <select
                  {...register("size")}
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                >
                  {SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  Flavor Pairing *
                </label>
                <select
                  {...register("flavor")}
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                >
                  {FLAVORS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                  Dietary Preference *
                </label>
                <select
                  {...register("dietary")}
                  className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C]"
                >
                  {DIETARY.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C3D2E] mb-1.5">
                Design Notes, Colors, or Inscription
              </label>
              <textarea
                {...register("notes")}
                rows={3}
                placeholder="Tell us about your theme, florals, message on the cake, or Mumbai delivery neighborhood..."
                className="w-full rounded-xl bg-[#FAF6EF] border border-[#2C1A0E]/15 px-4 py-3 text-sm text-[#2C1A0E] focus:outline-none focus:border-[#C9A84C] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#2C1A0E] hover:bg-[#C9A84C] text-[#FAF6EF] hover:text-[#2C1A0E] font-semibold text-sm px-8 py-3.5 transition-all duration-300 shadow-md disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              {isSubmitting ? "Logging Booking..." : "Request Cake Booking"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
