"use client";

import { motion } from "framer-motion";
import { Check, X, Shield, Star, Zap, Info } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Économie",
    price: 49,
    description: "Parfait pour les budgets maîtrisés et les trajets urbains.",
    features: [
      { name: "Véhicules économes", included: true },
      { name: "Nettoyage standard", included: true },
      { name: "Assurance de base", included: true },
      { name: "Assistance 24/7", included: true },
      { name: "Support prioritaire", included: false },
      { name: "Zéro franchise", included: false },
      { name: "Livraison à domicile", included: false },
    ],
    color: "slate",
    icon: Zap,
  },
  {
    name: "Standard",
    price: 89,
    description: "L'équilibre idéal entre confort, espace et valeur.",
    features: [
      { name: "Berlines et SUVs spacieux", included: true },
      { name: "Nettoyage premium", included: true },
      { name: "Protection collisions", included: true },
      { name: "Assistance 24/7", included: true },
      { name: "Support prioritaire", included: true },
      { name: "Zéro franchise", included: false },
      { name: "Livraison à domicile", included: false },
    ],
    color: "accent",
    icon: Star,
    popular: true,
  },
  {
    name: "Luxe",
    price: 199,
    description: "L'expérience de conduite ultime pour vos grandes occasions.",
    features: [
      { name: "Flotte d'exception & Sport", included: true },
      { name: "Nettoyage prestige", included: true },
      { name: "Couverture intégrale", included: true },
      { name: "Assistance Diamant 24/7", included: true },
      { name: "Conciergerie dédiée", included: true },
      { name: "Zéro franchise", included: true },
      { name: "Livraison à domicile", included: true },
    ],
    color: "primary",
    icon: Shield,
  },
];

export default function PricingPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-24 max-w-4xl mx-auto">
          <h2 className="text-xs font-black text-accent uppercase tracking-[0.3em]">Nos Tarifs</h2>
          <h1 className="text-5xl md:text-7xl font-black text-primary italic uppercase tracking-tighter leading-tight">
            Transparence Totale <br />
            <span className="text-white bg-primary px-6 py-2 inline-block -rotate-1 rounded-2xl">Sans Frais Cachés</span>
          </h1>
          <p className="text-xl text-muted font-medium pt-4">
            Choisissez le forfait qui correspond à votre voyage. Modifiez ou annulez à tout moment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-[3rem] p-12 border shadow-soft hover:shadow-premium transition-all group hover-lift ${
                plan.popular ? "border-accent ring-8 ring-accent/5 scale-105 z-10" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-primary px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-xl">
                  Le Plus Populaire
                </div>
              )}

              <div className="space-y-8">
                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${
                  plan.color === 'accent' ? 'bg-accent/10 text-accent' : 
                  plan.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'
                }`}>
                  <plan.icon className="w-8 h-8" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-primary uppercase tracking-tighter italic">{plan.name}</h3>
                  <p className="text-sm text-muted font-bold pt-2">{plan.description}</p>
                </div>

                <div className="flex items-baseline">
                  <span className="text-6xl font-black text-primary italic">{plan.price * 100} DZD</span>
                  <span className="text-muted font-black text-[10px] uppercase tracking-widest ml-4">/ JOUR</span>
                </div>

                <div className="space-y-5 pt-8 border-t border-slate-50 italic">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start space-x-4">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-slate-200 flex-shrink-0" />
                      )}
                      <span className={`text-sm font-bold uppercase tracking-wide ${feature.included ? "text-primary" : "text-slate-300"}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                   href="/cars"
                   className={`w-full py-5 rounded-[1.5rem] font-black text-center block transition-all uppercase tracking-widest text-xs ${
                     plan.popular 
                       ? "bg-accent text-primary shadow-xl shadow-accent/20 hover:scale-105 active:scale-95" 
                       : "bg-primary text-white hover:bg-black"
                   }`}
                >
                  Choisir {plan.name}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Footnote */}
        <div className="mt-24 text-center">
          <p className="inline-flex items-center space-x-3 text-muted text-sm font-bold bg-white px-8 py-4 rounded-3xl border border-border shadow-soft uppercase tracking-widest">
            <Info className="w-5 h-5 text-accent" />
            <span>Tous nos forfaits incluent l'annulation gratuite jusqu'à 24h avant.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
