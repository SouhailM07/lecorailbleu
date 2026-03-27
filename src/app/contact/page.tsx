"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-24 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-black text-accent uppercase tracking-[0.3em]"
          >
            Contactez-nous
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-primary italic uppercase tracking-tighter leading-tight"
          >
            Parlons de Votre <br />
            <span className="text-white bg-primary px-6 py-2 inline-block -rotate-1 rounded-2xl shadow-2xl">Prochain Voyage</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted font-medium pt-4"
          >
            Une question ? Une demande particulière ? Notre équipe est à votre disposition 24/7.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info Cards */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-soft"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-2 italic">Téléphone</h3>
                <p className="text-sm font-bold text-muted">{CONTACT_INFO.phones[0]}</p>
                <p className="text-sm font-bold text-muted">{CONTACT_INFO.phones[1]}</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-soft"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-2 italic">E-mail</h3>
                <p className="text-sm font-bold text-muted">{CONTACT_INFO.email}</p>
                <p className="text-sm font-bold text-muted">support@lecorailbleu.com</p>
              </motion.div>
            </div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-soft flex items-start space-x-6"
            >
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-black text-primary uppercase tracking-widest mb-2 italic">Notre Agence</h3>
                <p className="text-sm font-bold text-muted leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <div className="relative h-64 bg-slate-200 rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-inner group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-50 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-3">
                      <div className="w-3 h-3 bg-accent rounded-full animate-ping" />
                      <span className="text-xs font-black uppercase tracking-widest text-primary">lecorailbleu - El Hamiz</span>
                   </div>
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-premium"
          >
             <div className="flex items-center space-x-4 mb-10">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                   <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-2xl font-black text-primary italic uppercase tracking-tighter">Envoyez un Message</h2>
             </div>

             <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-4">Nom Complet</label>
                      <input 
                        type="text" 
                        placeholder="Jean Dupont"
                        className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-accent outline-none transition-all"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-4">Téléphone</label>
                      <input 
                        type="tel" 
                        placeholder="+213 --- -- -- --"
                        className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-accent outline-none transition-all"
                      />
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-4">Sujet</label>
                   <select className="w-full bg-slate-50 border-none rounded-2xl p-5 text-sm font-bold focus:ring-2 focus:ring-accent outline-none transition-all appearance-none cursor-pointer">
                      <option>Réservation de véhicule</option>
                      <option>Demande de devis</option>
                      <option>Support client</option>
                      <option>Autre demande</option>
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-muted uppercase tracking-widest italic ml-4">Votre Message</label>
                   <textarea 
                     rows={5}
                     placeholder="Comment pouvons-nous vous aider ?"
                     className="w-full bg-slate-50 border-none rounded-3xl p-6 text-sm font-bold focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                   />
                </div>

                <button 
                  className="w-full bg-primary text-white py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] shadow-xl hover:bg-black transition-all flex items-center justify-center space-x-3 italic hover:scale-[1.02] active:scale-95"
                >
                  <span>Envoyer Maintenant</span>
                  <Send className="w-4 h-4 text-accent" />
                </button>
             </form>

             <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-center space-x-8 text-muted">
                <div className="flex items-center space-x-2">
                   <Clock className="w-4 h-4 text-accent" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Réponse en &lt; 2h</span>
                </div>
                <div className="flex items-center space-x-2">
                   <CheckCircle className="w-4 h-4 text-accent" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Support 24/7</span>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="3" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
