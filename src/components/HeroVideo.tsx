"use client";

import { motion } from "framer-motion";

export default function HeroVideo() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 grayscale-[0.2]"
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-black-luxury-car-parked-under-a-yellow-light-42232-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary/90 z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,17,32,0.4)_100%)] z-10" />

      {/* Content Container */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center space-y-12 pb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full mb-4">
             <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
             <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Excellence Automobile</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight italic uppercase tracking-tighter">
            Louez <span className="text-accent">L'Inaccessible</span>. <br />
            <span className="text-white/40">En un clic.</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Profitez d'une flotte exclusive de véhicules premium. 
            Réservation instantanée, service de conciergerie et liberté totale.
          </p>
        </motion.div>
      </div>

      {/* Bottom transition gradient */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-background to-transparent z-20" />
    </div>
  );
}
