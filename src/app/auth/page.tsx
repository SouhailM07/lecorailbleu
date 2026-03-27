"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Globe, Share2, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";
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
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-md text-center space-y-8 p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-3xl inline-block"
          >
            <CheckCircle2 className="w-12 h-12 text-accent" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white italic leading-tight">
            The Journey <br />
            Starts <span className="text-accent underline decoration-4 underline-offset-8">Here</span>.
          </h2>
          <p className="text-slate-300 font-medium leading-relaxed">
            Join thousands of satisfied travelers who choose AutoHire for their premium transport needs.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
                <p className="text-2xl font-black text-white">5-Min</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Setup</p>
             </div>
             <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
                <p className="text-2xl font-black text-white">No-Card</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Reserve</p>
             </div>
          </div>
        </div>
      </div>

      {/* Form Side (Right on Desktop) */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-20">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-12"
        >
          {/* Header */}
          <div className="text-center lg:text-left space-y-4">
            <h1 className="text-4xl font-black text-primary italic">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-muted font-medium">
              {mode === "login" 
                ? "Access your dashboard and manage your fleet rentals." 
                : "Join the most premium car rental platform on the globe."}
            </p>
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center space-x-2 bg-white border border-border py-3 rounded-2xl font-bold text-primary hover:bg-slate-50 transition-colors shadow-soft">
              <Globe className="w-5 h-5" />
              <span className="text-sm">Google</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-white border border-border py-3 rounded-2xl font-bold text-primary hover:bg-slate-50 transition-colors shadow-soft">
              <Share2 className="w-5 h-5" />
              <span className="text-sm">Facebook</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-xs font-black uppercase tracking-widest">
              <span className="bg-slate-50 px-4 text-muted">Or continue with</span>
            </div>
          </div>

          {/* Actual Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === "register" && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-accent transition-colors" />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    required
                    className="w-full bg-white border border-border rounded-2xl h-14 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  required
                  className="w-full bg-white border border-border rounded-2xl h-14 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[10px] font-black text-muted uppercase tracking-widest italic">Password</label>
                {mode === "login" && (
                  <Link href="#" className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline">Forgot?</Link>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  required
                  className="w-full bg-white border border-border rounded-2xl h-14 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-accent outline-none shadow-soft group-focus-within:shadow-accent/5 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-4 rounded-2xl font-black text-sm shadow-premium hover:bg-secondary transition-all flex items-center justify-center space-x-2 relative overflow-hidden"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{mode === "login" ? "Sign In Now" : "Create My Account"}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Footer Toggle */}
          <div className="text-center pt-8 italic">
            <p className="text-sm font-bold text-muted">
              {mode === "login" ? "Don't have an account?" : "Already a member?"}{" "}
              <button 
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                className="text-accent hover:underline ml-1"
              >
                {mode === "login" ? "Get Started" : "Sign In"}
              </button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
