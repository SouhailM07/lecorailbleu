"use client";

import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Grid, List as ListIcon } from "lucide-react";
import FilterSidebar from "@/components/FilterSidebar";
import CarCard from "@/components/CarCard";
import { CARS } from "@/data/mockData";
import { useState } from "react";

export default function CarsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-black text-primary italic">Browse Fleet</h1>
            <p className="text-muted font-medium">Showing {CARS.length} premium vehicles available for you</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white p-1 rounded-xl border border-border flex items-center shadow-soft">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-primary text-white shadow-md" : "text-muted hover:text-primary"}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-primary text-white shadow-md" : "text-muted hover:text-primary"}`}
              >
                <ListIcon className="w-5 h-5" />
              </button>
            </div>
            
            <select className="bg-white border border-border rounded-xl px-4 py-2.5 text-sm font-bold text-primary shadow-soft outline-none focus:ring-2 focus:ring-accent cursor-pointer">
              <option>Sort by: Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest First</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <FilterSidebar />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div 
              layout
              className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}
            >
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
            </motion.div>

            {/* Pagination Placeholder */}
            <div className="mt-16 flex justify-center">
              <nav className="flex items-center space-x-2">
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-xl font-bold transition-all border ${
                      page === 1 
                        ? "bg-primary text-white border-primary shadow-lg" 
                        : "bg-white text-muted border-border hover:border-accent hover:text-accent shadow-soft"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
