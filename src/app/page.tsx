"use client";

import { motion } from "framer-motion";
import { 
  Shield, 
  Zap, 
  Headphones, 
  Calendar, 
  CheckCircle2,
  Users,
  Compass,
  Star,
  ArrowRight,
  Phone,
  MessageCircle
} from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import BookingFormFloating from "@/components/BookingFormFloating";
import HorizontalScroller from "@/components/HorizontalScroller";
import TestimonialCard from "@/components/TestimonialCard";
import FloatingQuickActions from "@/components/FloatingQuickActions";
import StickyBookingBar from "@/components/StickyBookingBar";
import { TESTIMONIALS, STATS } from "@/data/mockData";
import Link from "next/link";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background relative">
      <HeroVideo />
      <BookingFormFloating />

      {/* Quick Stats Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {STATS.map((stat, i) => (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="flex flex-col items-center text-center space-y-2 p-8 rounded-3xl bg-white shadow-soft border border-slate-100 hover-lift"
              >
                <span className="text-4xl font-black text-primary italic uppercase tracking-tighter">{stat.value}</span>
                <span className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Car Showcase Section */}
      <HorizontalScroller />

      {/* Services Section */}
      <section id="services" className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-xs font-black text-accent uppercase tracking-[0.3em]">Nos Services</h2>
            <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter">
              Une Expérience <br />
              <span className="gradient-text">Sans Compromis</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Compass, title: "Location Simple", desc: "Réservez votre véhicule en quelques clics via notre plateforme." },
              { icon: Users, title: "Avec Chauffeur", desc: "Profitez d'un trajet serein avec nos chauffeurs professionnels." },
              { icon: Shield, title: "Transfert Aéroport", desc: "Accueil personnalisé et ponctualité garantie pour vos vols." },
              { icon: Headphones, title: "Service 24/7", desc: "Une assistance dédiée disponible à chaque instant de votre voyage." },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-10 rounded-[2.5rem] glass-dark border-white/5 space-y-6 group hover:border-accent/30 transition-all duration-500"
              >
                <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                  <service.icon className="w-7 h-7 text-accent group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-white">{service.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Split Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-6">
                <h2 className="text-xs font-black text-accent uppercase tracking-[0.3em]">Pourquoi Nous ?</h2>
                <h3 className="text-5xl font-black text-primary leading-tight italic uppercase tracking-tighter">
                  L'excellence <br />
                  <span className="text-accent underline decoration-8 underline-offset-8 decoration-accent/20">Redéfinie</span>
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { title: "Réservation Rapide", desc: "Validation en moins de 60 secondes." },
                  { title: "Prix Transparents", desc: "Aucun frais caché, assurance incluse." },
                  { title: "Support Client", desc: "Une équipe à votre écoute 24h/24." },
                  { title: "Large Flotte", desc: "Plus de 100 modèles luxe et sport." },
                ].map((point, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="mt-1">
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-lg font-black text-primary uppercase tracking-tight italic">{point.title}</h4>
                       <p className="text-muted-foreground text-sm font-medium">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link 
                href="/about"
                className="inline-flex items-center space-x-4 text-primary font-black uppercase tracking-widest group border-b-2 border-slate-100 pb-2 hover:border-accent transition-all"
              >
                 <span>Découvrir notre histoire</span>
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:h-[700px] w-full"
            >
              <div className="absolute inset-4 border-2 border-accent/20 rounded-[4rem] -rotate-3 transition-transform group-hover:rotate-0" />
              <div className="relative h-full w-full rounded-[4rem] overflow-hidden shadow-premium">
                <Image
                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
                  alt="Luxury Interior"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-20">
            <h2 className="text-xs font-black text-accent uppercase tracking-[0.3em]">Témoignages</h2>
            <h3 className="text-5xl font-black text-primary italic uppercase tracking-tighter">Ils nous font confiance</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-premium text-center space-y-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50" />
            
            <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
              <h2 className="text-5xl md:text-7xl font-black text-white italic leading-tight uppercase tracking-tighter">
                Réservez <br />
                <span className="text-accent underline decoration-8 underline-offset-8 decoration-accent/20">Maintenant</span>
              </h2>
              <p className="text-slate-400 text-xl font-medium">
                Notre flotte vous attend. Contactez-nous pour une offre personnalisée.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 relative z-10">
              <button className="bg-accent text-primary px-12 py-6 rounded-[2rem] font-black text-xl hover:scale-105 active:scale-95 transition-all flex items-center space-x-4 shadow-xl shadow-accent/20 uppercase tracking-widest italic group">
                <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                <span>Appeler</span>
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-white/20 active:scale-95 transition-all flex items-center space-x-4 shadow-xl uppercase tracking-widest italic group">
                <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* UX Enhancements */}
      <FloatingQuickActions />
      <StickyBookingBar />
    </div>
  );
}
