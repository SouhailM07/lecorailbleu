"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export default function FloatingQuickActions() {
  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col space-y-4 md:bottom-8">
      <motion.a
        href="tel:+33100000000"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-premium border border-white/10 hover:bg-secondary transition-colors"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
      
      <motion.a
        href="https://wa.me/33100000000"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-premium hover:brightness-110 transition-all"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.a>
    </div>
  );
}
