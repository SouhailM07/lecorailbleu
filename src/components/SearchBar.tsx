"use client";

import { useState } from "react";
import { Search, MapPin, Calendar, Car } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState("pickup");

  return (
    <div className="w-full max-w-6xl mx-auto -mt-12 relative z-10 px-4">
      <div className="bg-white rounded-3xl shadow-premium border border-border p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Pickup Location */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center space-x-2">
              <MapPin className="w-3 h-3 text-accent" />
              <span>Pickup Location</span>
            </label>
            <select className="bg-slate-50 border-none rounded-xl h-12 px-4 text-sm font-medium focus:ring-2 focus:ring-accent transition-all cursor-pointer outline-none">
              <option>Select Location</option>
              <option>San Francisco Airport</option>
              <option>Los Angeles Downtown</option>
              <option>Miami Beach</option>
              <option>New York City</option>
            </select>
          </div>

          {/* Dropoff Location */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center space-x-2">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span>Drop-off Location</span>
            </label>
            <select className="bg-slate-50 border-none rounded-xl h-12 px-4 text-sm font-medium focus:ring-2 focus:ring-accent transition-all cursor-pointer outline-none">
              <option>Same as Pickup</option>
              <option>San Francisco Airport</option>
              <option>Los Angeles Downtown</option>
              <option>Miami Beach</option>
            </select>
          </div>

          {/* Pickup Date */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center space-x-2">
              <Calendar className="w-3 h-3 text-accent" />
              <span>Pickup Date</span>
            </label>
            <input 
              type="date" 
              className="bg-slate-50 border-none rounded-xl h-12 px-4 text-sm font-medium focus:ring-2 focus:ring-accent transition-all outline-none"
            />
          </div>

          {/* Return Date */}
          <div className="flex flex-col space-y-2">
            <label className="text-xs font-bold text-muted uppercase tracking-wider flex items-center space-x-2">
              <Calendar className="w-3 h-3 text-slate-400" />
              <span>Return Date</span>
            </label>
            <input 
              type="date" 
              className="bg-slate-50 border-none rounded-xl h-12 px-4 text-sm font-medium focus:ring-2 focus:ring-accent transition-all outline-none"
            />
          </div>

          {/* Car Type & Search Button */}
          <div className="flex flex-col space-y-4 justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-accent text-white h-12 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-accent/20 hover:bg-blue-600 transition-colors"
            >
              <Search className="w-5 h-5" />
              <span>Search Cars</span>
            </motion.button>
          </div>
        </div>
        
        {/* Car Type Mini Filters */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-4">
          <span className="text-xs font-bold text-muted flex items-center mr-2 uppercase tracking-tight">Popular Types:</span>
          {["All", "Economy", "Luxury", "SUVs", "Electric"].map((type) => (
            <button
              key={type}
              className={`text-xs font-semibold px-4 py-1.5 rounded-full transition-all border ${
                type === "All" ? "bg-primary text-white border-primary" : "text-muted border-border hover:border-accent hover:text-accent"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
