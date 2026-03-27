"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Globe, Share2, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row pt-20 lg:pt-0">
      {/* Visual Side (Left on Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-primary items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
            alt="Auth Background"
            fill
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent text-white focus:outline-none"></div>
        </div>
        
        <div className="relative z-10 max-w-lg text-center space-y-10 p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-accent/10 backdrop-blur-md border border-accent/20 p-6 rounded-[2rem] inline-block shadow-xl shadow-accent/10"
          >
            <CheckCircle2 className="w-14 h-14 text-accent" />
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl font-black text-white italic leading-tight uppercase tracking-tighter">
            L'Aventure <br />
            Commence <span className="text-accent underline decoration-8 underline-offset-8 decoration-accent/20">Ici</span>.
          </h2>
          <p className="text-slate-400 font-medium text-lg italic max-w-sm mx-auto">
            Rejoignez des milliers de voyageurs qui choisissent l'excellence pour leurs déplacements.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
             <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center space-y-2 backdrop-blur-sm">
                <p className="text-3xl font-black text-white italic">5-Min</p>
                <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em]">Installation</p>
             </div>
             <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col items-center space-y-2 backdrop-blur-sm">
                <p className="text-3xl font-black text-white italic">0-Carte</p>
                <p className="text-[10px] text-accent font-black uppercase tracking-[0.2em]">Réservation</p>
             </div>
          </div>
        </div>
      </div>

      {/* Form Side (Right on Desktop) */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-white lg:bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-12"
        >
          {/* Header */}
          <div className="text-center lg:text-left space-y-6">
            <h1 className="text-5xl font-black text-primary italic uppercase tracking-tighter">
              {mode === "login" ? "Bon Retour" : "Créer un Compte"}
            </h1>
            <p className="text-muted font-bold text-sm tracking-wide">
              {mode === "login" 
                ? "Accédez à votre espace membre et gérez vos réservations en cours." 
                : "Rejoignez la plateforme de location de voitures la plus premium au monde."}
            </p>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-3 bg-white border border-border py-4 rounded-2xl font-black text-primary hover:border-accent transition-all shadow-soft uppercase tracking-widest text-[10px]">
              <Globe className="w-5 h-5 text-accent" />
              <span>Google</span>
            </button>
            <button className="flex items-center justify-center space-x-3 bg-white border border-border py-4 rounded-2xl font-black text-primary hover:border-accent transition-all shadow-soft uppercase tracking-widest text-[10px]">
              <Share2 className="w-5 h-5 text-accent" />
              <span>Facebook</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-[10px] font-black uppercase tracking-[0.3em]">
              <span className="bg-slate-50 lg:bg-slate-50 px-6 text-muted">Ou continuer avec</span>
            </div>
          </div>

          {/* Actual Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {mode === "register" && (
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted uppercase tracking-[0.3em] ml-2">Nom Complet</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-accent transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Jean Dupont"
                    required
                    className="w-full bg-white border border-border rounded-2xl h-16 pl-14 pr-6 text-sm font-bold focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <label className="text-[10px] font-black text-muted uppercase tracking-[0.3em] ml-2">Adresse Email</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-accent transition-colors" />
                <input 
                  type="email" 
                  placeholder="nom@exemple.com"
                  required
                  className="w-full bg-white border border-border rounded-2xl h-16 pl-14 pr-6 text-sm font-bold focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center ml-2">
                <label className="text-[10px] font-black text-muted uppercase tracking-[0.3em]">Mot de passe</label>
                {mode === "login" && (
                  <Link href="#" className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline">Oublié ?</Link>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-accent transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-white border border-border rounded-2xl h-16 pl-14 pr-6 text-sm font-bold focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-premium hover:bg-black transition-all flex items-center justify-center space-x-3 active:scale-95 italic"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{mode === "login" ? "Se Connecter" : "Créer mon Compte"}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Footer Toggle */}
          <div className="text-center pt-8">
            <p className="text-sm font-bold text-muted uppercase tracking-tight">
              {mode === "login" ? "Pas encore membre ?" : "Déjà membre ?"}{" "}
              <button 
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                className="text-accent hover:underline font-black ml-1 uppercase"
              >
                {mode === "login" ? "Commencer" : "S'identifier"}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
