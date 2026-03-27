"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ShieldCheck, CheckCircle, Info } from "lucide-react";

export default function BookingCard({ price }: { price: number }) {
  return (
    <div className="bg-white rounded-3xl border border-border shadow-premium p-8 sticky top-24">
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-100">
        <div>
          <span className="text-3xl font-black text-primary italic uppercase tracking-tighter">{price} <span className="text-[10px] text-muted not-italic">DZD</span></span>
          <span className="text-muted font-bold text-sm ml-1 italic tracking-widest uppercase">/ jour</span>
        </div>
        <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center space-x-1">
          <CheckCircle className="w-3 h-3" />
          <span>Disponible</span>
        </div>
      </div>

      <div className="space-y-6 mb-8">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] italic">Date de Départ</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input 
                type="date" 
                className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-xs font-bold focus:ring-2 focus:ring-accent outline-none uppercase tracking-widest"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] italic">Date de Retour</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input 
                type="date" 
                className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-xs font-bold focus:ring-2 focus:ring-accent outline-none uppercase tracking-widest"
              />
            </div>
          </div>
        </div>

        {/* Location Selection */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-muted uppercase tracking-[0.2em] italic">Lieu de Prise en Charge</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
            <select className="w-full bg-slate-50 border-none rounded-xl h-11 pl-10 pr-4 text-[10px] font-black uppercase tracking-widest focus:ring-2 focus:ring-accent outline-none cursor-pointer appearance-none">
              <option>El Hamiz, Alger</option>
              <option>Aéroport d'Alger</option>
              <option>Alger Centre</option>
            </select>
          </div>
        </div>

        {/* Insurance Checkbox */}
        <label className="flex items-center space-x-4 p-5 rounded-[2rem] bg-slate-50 group cursor-pointer border border-transparent hover:border-accent transition-all duration-300">
          <div className="relative flex items-center">
            <input 
              type="checkbox" 
              className="w-5 h-5 rounded-lg border-border text-accent focus:ring-accent cursor-pointer"
            />
          </div>
          <div className="flex-1">
            <p className="text-[10px] font-black text-primary uppercase tracking-widest group-hover:text-accent transition-colors italic">Assurance Premium</p>
            <p className="text-[9px] text-muted font-bold uppercase tracking-tight">Couverture totale (+500 DZD/jour)</p>
          </div>
          <ShieldCheck className="w-5 h-5 text-accent opacity-50" />
        </label>
      </div>

      {/* Summary */}
      <div className="bg-slate-50 p-6 rounded-[2rem] space-y-4 mb-8 border border-slate-100">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
          <span className="text-muted italic">Total pour 3 jours</span>
          <span className="text-primary">{price * 3} DZD</span>
        </div>
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
          <span className="text-muted italic">Frais & Taxes</span>
          <span className="text-primary">1 500 DZD</span>
        </div>
        <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs font-black text-primary uppercase tracking-[0.2em] italic">Total Estimé</span>
          <span className="text-2xl font-black text-accent italic">{price * 3 + 1500} DZD</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-primary text-white py-5 rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-premium hover:bg-black transition-all flex items-center justify-center space-x-3 italic"
      >
        <span>Confirmer la Réservation</span>
      </motion.button>
      <p className="text-[9px] text-center text-muted mt-6 flex items-center justify-center space-x-2 font-black uppercase tracking-widest">
        <Info className="w-3 h-3 text-accent" />
        <span>Aucune carte de crédit requise</span>
      </p>
    </div>
  );
}
