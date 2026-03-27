"use client";

import { motion } from "framer-motion";
import { Check, X, Shield, Star, Zap, Info } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Economy",
    price: 49,
    description: "Perfect for budget-conscious travelers and city trips.",
    features: [
      { name: "Fuel-efficient vehicles", included: true },
      { name: "Standard cleaning", included: true },
      { "name": "Basic insurance", included: true },
      { name: "24/7 Roadside assistance", included: true },
      { name: "Priority support", included: false },
      { name: "Zero deductible", included: false },
      { name: "Home delivery", included: false },
    ],
    color: "slate",
    icon: Zap,
  },
  {
    name: "Standard",
    price: 89,
    description: "The ideal balance of comfort, space, and value.",
    features: [
      { name: "Full-size sedans & SUVs", included: true },
      { name: "Premium cleaning", included: true },
      { name: "Collision protection", included: true },
      { name: "24/7 Roadside assistance", included: true },
      { name: "Priority support", included: true },
      { name: "Zero deductible", included: false },
      { name: "Home delivery", included: false },
    ],
    color: "accent",
    icon: Star,
    popular: true,
  },
  {
    name: "Luxury",
    price: 199,
    description: "Ultimate luxury and performance for special occasions.",
    features: [
      { name: "Exotic & Luxury fleet", included: true },
      { name: "Showroom-level detail", included: true },
      { name: "Full comprehensive cover", included: true },
      { name: "24/7 Diamond assistance", included: true },
      { name: "Dedicated concierge", included: true },
      { name: "Zero deductible", included: true },
      { name: "Home delivery", included: true },
    ],
    color: "primary",
    icon: Shield,
  },
];

export default function PricingPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <h2 className="text-xs font-black text-accent uppercase tracking-[0.2em]">Our Plans</h2>
          <h1 className="text-4xl md:text-6xl font-black text-primary italic leading-tight">
            Transparent Pricing <br />
            No <span className="underline decoration-accent underline-offset-8">Hidden Fees</span>.
          </h1>
          <p className="text-lg text-muted font-medium pt-4">
            Choose the rental plan that best suits your journey. Switch or cancel at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-[3rem] p-10 border shadow-soft hover:shadow-premium transition-all group ${
                plan.popular ? "border-accent ring-4 ring-accent/5 scale-105 z-10" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  plan.color === 'accent' ? 'bg-accent/10 text-accent' : 
                  plan.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-500'
                }`}>
                  <plan.icon className="w-7 h-7" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-black text-primary">{plan.name}</h3>
                  <p className="text-sm text-muted font-medium pt-2">{plan.description}</p>
                </div>

                <div className="flex items-baseline">
                  <span className="text-5xl font-black text-primary">${plan.price}</span>
                  <span className="text-muted font-bold text-sm ml-2">/ day</span>
                </div>

                <div className="space-y-4 pt-6 border-t border-slate-100 italic">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start space-x-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-slate-300 flex-shrink-0" />
                      )}
                      <span className={`text-sm font-bold ${feature.included ? "text-primary" : "text-slate-400"}`}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                   href="/cars"
                   className={`w-full py-4 rounded-2xl font-black text-center block transition-all ${
                     plan.popular 
                       ? "bg-accent text-white shadow-lg shadow-accent/20 hover:scale-105" 
                       : "bg-slate-50 text-primary hover:bg-primary hover:text-white"
                   }`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Footnote */}
        <div className="mt-20 text-center">
          <p className="inline-flex items-center space-x-2 text-muted text-sm font-medium bg-white px-6 py-3 rounded-full border border-border shadow-soft">
            <Info className="w-4 h-4 text-accent" />
            <span>All plans include free cancellation up to 24 hours before pickup.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
