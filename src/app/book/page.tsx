"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import BookingWizard from "@/components/BookingWizard";

export default function BookPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-amber-500/30 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/20 mb-6">
              <CalendarCheck className="w-8 h-8 text-amber-500" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Book Appointment
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Schedule your visit in just a few clicks. Choose your service,
              barber, and preferred time.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingWizard />
        </div>
      </section>
    </div>
  );
}
