"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Search, Calendar } from "lucide-react";
import Link from "next/link";

export default function StickyBookingBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 800);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 w-full z-40 p-4 md:hidden"
        >
          <div className="glass-morphism rounded-3xl p-4 flex items-center justify-between shadow-premium border-white/40">
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase text-accent tracking-widest leading-none">Réservez</span>
              <span className="text-sm font-black text-primary italic">Prêt à partir ?</span>
            </div>
            
            <Link 
              href="/cars"
              className="bg-primary text-white px-6 py-3 rounded-2xl flex items-center space-x-2 text-xs font-black uppercase tracking-widest shadow-lg shadow-primary/20"
            >
              <span>Chercher</span>
              <Search className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
