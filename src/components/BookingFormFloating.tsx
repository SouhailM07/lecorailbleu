"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Car, ArrowRight, Search } from "lucide-react";
import { useState } from "react";

export default function BookingFormFloating() {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative -mt-24 z-30 max-w-6xl mx-auto px-4 w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="glass-morphism rounded-[3rem] p-8 md:p-12 shadow-premium border-white/40 group overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-accent/10 transition-colors" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-end relative z-10">
          {/* Pickup Location */}
          <div className="space-y-3">
             <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-2 flex items-center space-x-2">
                <MapPin className="w-3 h-3 text-accent" />
                <span>Lieu de retrait</span>
             </label>
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Paris, Orly..." 
                  className="w-full bg-white/50 border border-border h-16 rounded-2xl px-6 text-sm font-bold focus:ring-2 focus:ring-accent outline-none focus:bg-white transition-all shadow-soft"
                />
             </div>
          </div>

          {/* Dates */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
             <div className="space-y-3">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-2 flex items-center space-x-2">
                   <Calendar className="w-3 h-3 text-accent" />
                   <span>Départ</span>
                </label>
                <input 
                  type="date" 
                  className="w-full bg-white/50 border border-border h-16 rounded-2xl px-6 text-sm font-bold focus:ring-2 focus:ring-accent outline-none focus:bg-white transition-all shadow-soft"
                />
             </div>
             <div className="space-y-3">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-2 flex items-center space-x-2">
                   <Calendar className="w-3 h-3 text-accent" />
                   <span>Arrivée</span>
                </label>
                <input 
                  type="date" 
                  className="w-full bg-white/50 border border-border h-16 rounded-2xl px-6 text-sm font-bold focus:ring-2 focus:ring-accent outline-none focus:bg-white transition-all shadow-soft"
                />
             </div>
          </div>

          {/* Car Type / Action */}
          <div className="flex space-x-4">
             <div className="flex-1 space-y-3">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-2 flex items-center space-x-2">
                   <Car className="w-3 h-3 text-accent" />
                   <span>Type</span>
                </label>
                <select className="w-full bg-white/50 border border-border h-16 rounded-2xl px-6 text-sm font-bold focus:ring-2 focus:ring-accent outline-none focus:bg-white transition-all shadow-soft appearance-none">
                   <option>Tous les modèles</option>
                   <option>Berline Luxe</option>
                   <option>Sportive</option>
                   <option>SUV Premium</option>
                </select>
             </div>
             
             <button className="bg-primary text-white h-16 w-16 flex items-center justify-center rounded-2xl hover:bg-accent hover:text-primary transition-all shadow-lg shadow-primary/20 group/btn active:scale-90">
                <Search className="w-6 h-6 group-hover/btn:scale-125 transition-transform" />
             </button>
          </div>
        </div>

        {/* Quick Suggestions */}
        <div className="mt-8 flex flex-wrap gap-4 border-t border-black/5 pt-8">
           <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mr-2 mt-2">Populaire :</span>
           {["Aéroport CDG", "Gare du Nord", "Monaco", "Courchevel"].map((loc) => (
              <button key={loc} className="px-4 py-2 rounded-full border border-border text-[10px] font-black text-primary uppercase tracking-widest hover:border-accent hover:text-accent transition-all bg-white/30 backdrop-blur-sm">
                 {loc}
              </button>
           ))}
        </div>
      </motion.div>
    </div>
  );
}
