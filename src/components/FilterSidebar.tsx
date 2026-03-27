"use client";

import { useState } from "react";
import { ChevronDown, Filter, Zap, Clock, ShieldCheck } from "lucide-react";

const filters = [
  {
    title: "Car Type",
    options: ["Economy", "Standard", "Luxury", "SUVs", "Electric", "Convertible"],
  },
  {
    title: "Brand",
    options: ["Tesla", "BMW", "Mercedes", "Audi", "Porsche", "Toyota"],
  },
  {
    title: "Transmission",
    options: ["Automatic", "Manual"],
  },
  {
    title: "Fuel Type",
    options: ["Gasoline", "Electric", "Hybrid", "Diesel"],
  },
];

export default function FilterSidebar() {
  const [price, setPrice] = useState(500);

  return (
    <aside className="w-full lg:w-72 space-y-8 bg-white p-6 rounded-3xl border border-border sticky top-24">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-primary flex items-center space-x-2">
          <Filter className="w-5 h-5 text-accent" />
          <span>Filters</span>
        </h2>
        <button className="text-xs font-bold text-accent hover:underline">Reset</button>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <label className="text-sm font-bold text-primary">Max Price</label>
          <span className="text-accent font-bold">${price}</span>
        </div>
        <input
          type="range"
          min="50"
          max="1000"
          step="10"
          value={price}
          onChange={(e) => setPrice(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent"
        />
        <div className="flex justify-between text-[10px] text-muted font-bold uppercase tracking-wider">
          <span>$50</span>
          <span>$1000</span>
        </div>
      </div>

      {/* Dynamic Filter Sections */}
      {filters.map((section) => (
        <div key={section.title} className="space-y-4 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between group cursor-pointer">
            <h3 className="text-sm font-bold text-primary">{section.title}</h3>
            <ChevronDown className="w-4 h-4 text-muted group-hover:text-accent transition-colors" />
          </div>
          <div className="space-y-3">
            {section.options.map((option) => (
              <label key={option} className="flex items-center space-x-3 group cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-lg border-border text-accent focus:ring-accent transition-all cursor-pointer"
                />
                <span className="text-sm text-muted group-hover:text-primary transition-colors font-medium">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}

      {/* Why Book with Us (Sidebar Mini) */}
      <div className="bg-slate-50 p-4 rounded-2xl space-y-4">
        <div className="flex items-start space-x-3">
          <Zap className="w-4 h-4 text-accent mt-0.5" />
          <div>
            <p className="text-xs font-bold text-primary">Instant Confirmation</p>
            <p className="text-[10px] text-muted">Book and drive in minutes</p>
          </div>
        </div>
        <div className="flex items-start space-x-3">
          <Clock className="w-4 h-4 text-accent mt-0.5" />
          <div>
            <p className="text-xs font-bold text-primary">24/7 Road Assistance</p>
            <p className="text-[10px] text-muted">We're always here to help</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
