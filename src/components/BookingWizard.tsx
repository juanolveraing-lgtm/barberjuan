"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  User,
  Scissors,
  Phone,
  CalendarDays,
} from "lucide-react";
import { services, Service } from "@/lib/services";
import { barbers } from "@/lib/barbers";
import { formatPrice, generateTimeSlots } from "@/lib/utils";
import ServiceCard from "./ServiceCard";
import BarberCard from "./BarberCard";

const STEPS = [
  { id: 1, title: "Service", icon: Scissors },
  { id: 2, title: "Barber", icon: User },
  { id: 3, title: "Date", icon: Calendar },
  { id: 4, title: "Time", icon: Clock },
  { id: 5, title: "Details", icon: Phone },
  { id: 6, title: "Confirm", icon: CalendarDays },
];

interface BookingData {
  services: Service[];
  barber: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
}

export default function BookingWizard() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingData>({
    services: [],
    barber: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
  });
  const [isConfirmed, setIsConfirmed] = useState(false);

  const totalPrice = booking.services.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = booking.services.reduce((sum, s) => sum + s.duration, 0);

  const handleServiceToggle = (service: Service) => {
    setBooking((prev) => ({
      ...prev,
      services: prev.services.some((s) => s.id === service.id)
        ? prev.services.filter((s) => s.id !== service.id)
        : [...prev.services, service],
    }));
  };

  const handleBarberSelect = (barberId: string) => {
    setBooking((prev) => ({ ...prev, barber: barberId }));
  };

  const getDaysInMonth = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: (Date | null)[] = [];

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      if (date.getDay() !== 0) {
        days.push(date);
      }
    }

    return days;
  };

  const timeSlots = generateTimeSlots();

  const handleSubmit = () => {
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto text-center py-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
        >
          <Check className="w-12 h-12 text-green-500" />
        </motion.div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
          Booking Confirmed!
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Thank you, {booking.name}! Your appointment has been booked
          successfully.
        </p>

        <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-6 text-left max-w-md mx-auto">
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
            Appointment Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Services:</span>
              <span className="text-slate-800 dark:text-white">
                {booking.services.map((s) => s.name).join(", ")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Barber:</span>
              <span className="text-slate-800 dark:text-white">
                {barbers.find((b) => b.id === booking.barber)?.name || "Any"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date:</span>
              <span className="text-slate-800 dark:text-white">
                {new Date(booking.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Time:</span>
              <span className="text-slate-800 dark:text-white">{booking.time}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-3 mt-3">
              <span className="text-slate-500">Total:</span>
              <span className="text-amber-600 font-semibold">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          A confirmation has been sent to {booking.email}
        </p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  step >= s.id
                    ? "bg-amber-500 border-amber-500 text-white"
                    : "border-slate-300 dark:border-slate-600 text-slate-400"
                }`}
              >
                {step > s.id ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <s.icon className="w-5 h-5" />
                )}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`hidden sm:block w-12 lg:w-24 h-0.5 mx-2 ${
                    step > s.id
                      ? "bg-amber-500"
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {STEPS.map((s) => (
            <span
              key={s.id}
              className={`text-xs hidden sm:block ${
                step >= s.id
                  ? "text-amber-600"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              {s.title}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Select Your Service{booking.services.length > 0 ? "s" : ""}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  selected={booking.services.some((s) => s.id === service.id)}
                  onSelect={() => handleServiceToggle(service)}
                  selectable
                />
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Choose Your Barber
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.button
                onClick={() => handleBarberSelect("any")}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-center ${
                  booking.barber === "any"
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-500/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
                  <User className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white">
                  Any
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  First Available
                </p>
              </motion.button>
              {barbers.map((barber) => (
                <BarberCard
                  key={barber.id}
                  barber={barber}
                  selected={booking.barber === barber.id}
                  onSelect={() => handleBarberSelect(barber.id)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Pick a Date
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <div className="grid grid-cols-7 gap-2 text-center mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div
                    key={day}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {getDaysInMonth().map((date, i) => (
                  <button
                    key={i}
                    onClick={() =>
                      date && setBooking((prev) => ({ ...prev, date: date.toISOString() }))
                    }
                    disabled={!date}
                    className={`p-3 rounded-lg text-sm transition-all ${
                      !date
                        ? "invisible"
                        : date.toISOString().split("T")[0] === booking.date.split("T")[0]
                        ? "bg-amber-500 text-white"
                        : "hover:bg-amber-100 dark:hover:bg-amber-900/30 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {date?.getDate()}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Select a Time
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {timeSlots.map((time) => (
                <motion.button
                  key={time}
                  onClick={() => setBooking((prev) => ({ ...prev, time }))}
                  className={`p-3 rounded-lg text-sm font-medium transition-all ${
                    booking.time === time
                      ? "bg-amber-500 text-white"
                      : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-500 text-slate-700 dark:text-slate-300"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {time}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div
            key="step-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Your Details
            </h2>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={booking.name}
                  onChange={(e) =>
                    setBooking((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={booking.phone}
                  onChange={(e) =>
                    setBooking((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={booking.email}
                  onChange={(e) =>
                    setBooking((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="john@example.com"
                />
              </div>
            </div>
          </motion.div>
        )}

        {step === 6 && (
          <motion.div
            key="step-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Confirm Your Booking
            </h2>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Services:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.services.map((s) => s.name).join(", ") || "None selected"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Barber:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.barber === "any"
                      ? "Any Available"
                      : barbers.find((b) => b.id === booking.barber)?.name}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Date:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.date
                      ? new Date(booking.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })
                      : "Not selected"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Time:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.time || "Not selected"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Name:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.name || "Not provided"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Phone:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.phone || "Not provided"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Email:</span>
                  <span className="text-slate-800 dark:text-white font-medium">
                    {booking.email || "Not provided"}
                  </span>
                </div>
                <div className="flex justify-between py-4">
                  <span className="text-lg text-slate-500">Total:</span>
                  <span className="text-2xl font-bold text-amber-600">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => setStep(step - 1)}
          disabled={step === 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
            step === 1
              ? "opacity-50 cursor-not-allowed text-slate-400"
              : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        {step < 6 ? (
          <button
            onClick={() => setStep(step + 1)}
            disabled={
              (step === 1 && booking.services.length === 0) ||
              (step === 2 && !booking.barber) ||
              (step === 3 && !booking.date) ||
              (step === 4 && !booking.time)
            }
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              (step === 1 && booking.services.length === 0) ||
              (step === 2 && !booking.barber) ||
              (step === 3 && !booking.date) ||
              (step === 4 && !booking.time)
                ? "opacity-50 cursor-not-allowed bg-slate-300 text-slate-500"
                : "bg-amber-600 hover:bg-amber-700 text-white"
            }`}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!booking.name || !booking.phone || !booking.email}
            className={`flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition-colors ${
              !booking.name || !booking.phone || !booking.email
                ? "opacity-50 cursor-not-allowed bg-slate-300 text-slate-500"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            Confirm Booking
            <Check className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
