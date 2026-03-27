"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ShieldCheck, CheckCircle, Info } from "lucide-react";

export default function BookingCard({ price }: { price: number }) {
  return (
    <div className="bg-white rounded-3xl border border-border shadow-premium p-8 sticky top-24">
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-100">
        <div>
          <span className="text-3xl font-black text-primary">${price}</span>
          <span className="text-muted font-bold text-sm ml-1">/ day</span>
        </div>
        <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
          <CheckCircle className="w-3 h-3" />
          <span>Available</span>
        </div>
      </div>

      <div className="space-y-6 mb-8">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-muted uppercase tracking-wider">Pickup Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input 
                type="date" 
                className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-accent outline-none"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-muted uppercase tracking-wider">Return Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="date" 
                className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-accent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Location Selection */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-muted uppercase tracking-wider">Pickup Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
            <select className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-accent outline-none cursor-pointer">
              <option>San Francisco Airport</option>
              <option>Los Angeles Downtown</option>
              <option>Miami Beach</option>
            </select>
          </div>
        </div>

        {/* Insurance Checkbox */}
        <label className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-50 group cursor-pointer border border-transparent hover:border-accent transition-all">
          <div className="relative flex items-center">
            <input 
              type="checkbox" 
              className="w-5 h-5 rounded-lg border-border text-accent focus:ring-accent cursor-pointer"
            />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-primary group-hover:text-accent transition-colors">Premium Insurance</p>
            <p className="text-[10px] text-muted">Full collision & theft coverage (+$15/day)</p>
          </div>
          <ShieldCheck className="w-5 h-5 text-accent opacity-50" />
        </label>
      </div>

      {/* Summary */}
      <div className="bg-slate-50 p-4 rounded-2xl space-y-3 mb-8">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-muted">Total for 3 days</span>
          <span className="text-primary font-bold">${price * 3}</span>
        </div>
        <div className="flex justify-between text-xs font-medium">
          <span className="text-muted">Taxes & Fees</span>
          <span className="text-primary font-bold">$45.00</span>
        </div>
        <div className="pt-3 border-t border-slate-200 flex justify-between items-center">
          <span className="text-sm font-bold text-primary uppercase tracking-tight">Estimated Total</span>
          <span className="text-xl font-black text-accent">${price * 3 + 45}</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary text-white py-4 rounded-xl font-bold text-sm shadow-premium hover:bg-secondary transition-all flex items-center justify-center space-x-2"
      >
        <span>Confirm Booking</span>
      </motion.button>
      <p className="text-[10px] text-center text-muted mt-4 flex items-center justify-center space-x-1">
        <Info className="w-3 h-3" />
        <span>No credit card required to reserve</span>
      </p>
    </div>
  );
}
