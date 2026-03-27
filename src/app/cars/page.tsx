"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Grid, List, Filter, Search, ArrowUpDown } from "lucide-react";
import CarCard from "@/components/CarCard";
import FilterSidebar from "@/components/FilterSidebar";
import { CARS } from "@/data/mockData";

export default function CarsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-4">
             <h1 className="text-xs font-black text-accent uppercase tracking-[0.3em]">Notre Flotte</h1>
             <h2 className="text-5xl font-black text-primary italic uppercase tracking-tighter">
                Trouvez votre <br />
                <span className="text-white bg-primary px-4 py-1 inline-block -rotate-1 rounded-lg">Véhicule Idéal</span>
             </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-soft">
              <button
                onClick={() => setView("grid")}
                className={`p-2.5 rounded-xl transition-all ${
                  view === "grid" ? "bg-primary text-white shadow-lg" : "text-muted hover:bg-slate-50"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2.5 rounded-xl transition-all ${
                  view === "list" ? "bg-primary text-white shadow-lg" : "text-muted hover:bg-slate-50"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center space-x-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl font-black text-primary text-xs uppercase tracking-widest hover:border-accent transition-all shadow-soft"
            >
              <Filter className="w-4 h-4 text-accent" />
              <span>Filtres</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters - Sidebar toggleable on mobile */}
          <div className={`lg:w-80 ${isFilterOpen ? "block" : "hidden lg:block"}`}>
            <FilterSidebar />
          </div>

          {/* Results Grid */}
          <div className="flex-1 space-y-12">
            <div className={`grid gap-8 ${view === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
              {CARS.map((car, i) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                   <CarCard {...car} />
                </motion.div>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="flex justify-center pt-8">
              <div className="flex space-x-2">
                 {[1, 2, 3].map((num) => (
                    <button key={num} className={`w-12 h-12 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${num === 1 ? 'bg-accent text-primary shadow-lg shadow-accent/20' : 'bg-white text-muted hover:border-accent border border-transparent shadow-soft'}`}>
                       {num}
                    </button>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
