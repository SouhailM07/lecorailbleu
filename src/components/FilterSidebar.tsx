"use client";

import { motion } from "framer-motion";
import { ChevronDown, SlidersHorizontal, Car, Fuel, Shield, Users } from "lucide-react";
import { useState } from "react";

const filterSections = [
  {
    title: "Type de véhicule",
    icon: Car,
    options: ["Tous", "Berline Luxe", "Sportive", "SUV Premium", "Cabriolet"],
  },
  {
    title: "Carburant",
    icon: Fuel,
    options: ["Tous", "Électrique", "Essence", "Hybride", "Diesel"],
  },
  {
    title: "Transmission",
    icon: Shield,
    options: ["Tous", "Automatique", "Manuelle", "PDK"],
  },
  {
    title: "Passagers",
    icon: Users,
    options: ["2+", "4+", "5+", "7+"],
  },
];

export default function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([50, 500]);

  return (
    <div className="space-y-8 sticky top-28">
      {/* Search Bar - Integrated in Filter */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-soft space-y-6">
        <h3 className="text-[10px] font-black text-accent uppercase tracking-[0.3em] italic flex items-center space-x-2">
           <SlidersHorizontal className="w-4 h-4" />
           <span>Filtres Avancés</span>
        </h3>

        {/* Price Ranger */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <label className="text-xs font-black text-primary uppercase tracking-widest italic">Prix / Jour</label>
            <span className="text-accent font-black italic">50 - 500 DZD</span>
          </div>
          <input
            type="range"
            min="50"
            max="500"
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>

        {/* Accordions */}
        <div className="space-y-6 pt-6 border-t border-slate-50">
          {filterSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <button className="flex items-center justify-between w-full group">
                <div className="flex items-center space-x-3">
                  <section.icon className="w-5 h-5 text-slate-300 group-hover:text-accent transition-colors" />
                  <span className="text-xs font-black text-primary uppercase tracking-widest italic">{section.title}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-300" />
              </button>
              
              <div className="grid grid-cols-2 gap-2">
                {section.options.map((option) => (
                  <button
                    key={option}
                    className="px-3 py-2.5 rounded-xl border border-border text-[9px] font-black text-muted uppercase tracking-widest hover:border-accent hover:text-accent hover:bg-accent/5 transition-all text-left"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button className="w-full bg-primary text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:bg-black transition-all italic">
          Réinitialiser
        </button>
      </div>

      {/* Promo Card */}
      <div className="bg-primary rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
         <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-accent/30 transition-colors" />
         <div className="relative z-10 space-y-4">
            <h4 className="text-xl font-black italic uppercase tracking-tighter leading-tight">Offre de <br /><span className="text-accent">Dernière Minute</span></h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">-20% sur toutes les locations de plus de 3 jours cette semaine.</p>
            <button className="text-[10px] font-black text-accent uppercase tracking-widest border-b border-accent/30 hover:border-accent transition-all pb-1 pt-2">En savoir plus</button>
         </div>
      </div>
    </div>
  );
}
