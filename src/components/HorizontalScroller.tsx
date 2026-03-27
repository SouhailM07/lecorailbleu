"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import CarCard from "./CarCard";
import { CARS } from "@/data/mockData";
import { useRef } from "react";

export default function HorizontalScroller() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <h2 className="text-xs font-black text-accent uppercase tracking-[0.2em]">Sélection Premium</h2>
            <h3 className="text-4xl md:text-5xl font-black text-primary italic leading-tight uppercase tracking-tighter">
              Explorez notre <br />
              <span className="text-white bg-primary px-4 py-1 inline-block -rotate-1 rounded-lg">Flotte d'exception</span>
            </h3>
          </div>
          <div className="hidden md:flex space-x-4">
             <button 
               onClick={() => scroll("left")}
               className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all active:scale-90"
             >
                <ChevronLeft className="w-6 h-6" />
             </button>
             <button 
               onClick={() => scroll("right")}
               className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-all active:scale-90"
             >
                <ChevronRight className="w-6 h-6" />
             </button>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto space-x-8 px-4 sm:px-6 lg:px-[calc((100vw-1280px)/2+2rem)] pb-12 hide-scrollbar scroll-smooth snap-x snap-mandatory"
      >
        {CARS.map((car) => (
          <motion.div 
            key={car.id} 
            className="flex-shrink-0 w-[320px] md:w-[400px] snap-center"
            whileHover={{ y: -10 }}
          >
            <CarCard {...car} />
          </motion.div>
        ))}
        
        {/* Placeholder for "View All" card */}
        <div className="flex-shrink-0 w-[320px] md:w-[400px] bg-slate-50 rounded-[3rem] border border-dashed border-slate-300 flex flex-col items-center justify-center text-center p-12 space-y-6 group cursor-pointer hover:bg-slate-100 transition-colors">
           <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight className="w-6 h-6 text-accent" />
           </div>
           <div>
              <p className="text-xl font-black text-primary">Voir plus</p>
              <p className="text-sm text-muted font-bold">Découvrez tous nos 100+ véhicules</p>
           </div>
        </div>
      </div>
    </section>
  );
}
