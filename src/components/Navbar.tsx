"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, User, Smartphone } from "lucide-react";
import Image from "next/image";

const navItems = [
  { name: "Accueil", href: "/" },
  { name: "Véhicules", href: "/cars" },
  { name: "Services", href: "/#services" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-primary/80 backdrop-blur-xl py-3 border-b border-white/10 shadow-premium" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 bg-white rounded-2xl p-1 shadow-lg shadow-white/10 group-hover:rotate-6 transition-transform">
               <Image 
                 src="https://lecorailbleu.com/wp-content/uploads/2025/02/cropped-logo-removebg.png"
                 alt="Le Corail Bleu"
                 fill
                 className="object-contain p-1"
               />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-black tracking-tight ${scrolled ? 'text-white' : 'text-white'} transition-colors italic uppercase leading-none`}>
                lecorailbleu
              </span>
              <span className="text-[8px] font-black text-white/40 uppercase tracking-[0.2em] mt-1">Location de Voitures</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-bold text-white/70 hover:text-accent uppercase tracking-widest transition-all relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/auth"
              className="text-sm font-bold text-white/80 hover:text-white transition-colors flex items-center space-x-2 border-r border-white/20 pr-6"
            >
              <User className="w-4 h-4 text-accent" />
              <span>Connexion</span>
            </Link>
            <Link
              href="/cars"
              className="bg-accent text-primary px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-accent/20 active:scale-95 bg-gradient-to-r from-accent to-[#4ADE80]"
            >
              Réserver
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-accent transition-colors"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 h-screen w-full bg-primary/98 backdrop-blur-2xl z-50 overflow-hidden md:hidden"
          >
             <div className="flex flex-col h-full items-center justify-center p-8 space-y-8">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-4xl font-black text-white hover:text-accent uppercase tracking-tighter italic transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}

                <div className="pt-12 w-full flex flex-col space-y-4">
                  <Link
                    href="/auth"
                    className="flex items-center justify-center space-x-2 px-8 py-5 text-xl font-bold text-white rounded-3xl border border-white/10 glass-dark"
                    onClick={() => setIsOpen(false)}
                  >
                    <User className="w-6 h-6 text-accent" />
                    <span>Mon Compte</span>
                  </Link>
                  <Link
                    href="/cars"
                    className="flex items-center justify-center bg-accent text-primary px-8 py-5 text-xl font-black rounded-3xl uppercase tracking-widest shadow-xl shadow-accent/20"
                    onClick={() => setIsOpen(false)}
                  >
                    Réserver Maintenant
                  </Link>
                </div>
                
                <div className="absolute bottom-12 flex space-x-6">
                   <div className="flex flex-col items-center">
                      <Smartphone className="w-6 h-6 text-accent mb-2" />
                      <span className="text-[10px] font-black uppercase text-white/30 tracking-widest">App Only</span>
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
