"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Headphones, 
  Calendar, 
  CheckCircle2 
} from "lucide-react";
import SearchBar from "@/components/SearchBar";
import CarCard from "@/components/CarCard";
import TestimonialCard from "@/components/TestimonialCard";
import { CARS, TESTIMONIALS } from "@/data/mockData";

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
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const featuredCars = CARS.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-accent/20 backdrop-blur-md border border-accent/20 px-4 py-2 rounded-full">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-widest">Premium Car Rental</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1]">
              Rent Your <span className="gradient-text">Dream Car</span> Today
            </h1>
            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              Choose from a wide range of premium and affordable vehicles. 
              Seamless booking, 24/7 support, and the best rates guaranteed.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/cars"
                className="bg-accent text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
              >
                <span>Browse Cars</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search Bar Integration */}
      <SearchBar />

      {/* Featured Cars Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-black text-accent uppercase tracking-[0.2em]">Our Fleet</h2>
              <h3 className="text-4xl font-black text-primary italic">Featured Vehicles</h3>
            </div>
            <Link 
              href="/cars" 
              className="group flex items-center space-x-2 text-primary font-bold hover:text-accent transition-colors pb-1 border-b-2 border-slate-100 hover:border-accent"
            >
              <span>View All Cars</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredCars.map((car) => (
              <motion.div key={car.id} variants={itemVariants}>
                <CarCard {...car} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 skew-x-12 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <h2 className="text-xs font-black text-accent uppercase tracking-[0.2em]">Why Us</h2>
                <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">
                  Driving Your <br />
                  <span className="text-accent underline decoration-4 underline-offset-8">Satisfaction</span> Forward
                </h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Shield, title: "Secure Booking", desc: "Your data and payments are always protected." },
                  { icon: Zap, title: "Fast Delivery", desc: "Get your car delivered in under 60 minutes." },
                  { icon: Headphones, title: "24/7 Support", desc: "Our team is always here to assist you." },
                  { icon: Calendar, title: "Flexible Dates", desc: "Change or cancel your booking easily." },
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="bg-white/10 p-3 rounded-2xl h-fit">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-white">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[600px] w-full"
            >
              <div className="absolute inset-0 bg-accent rounded-[3rem] rotate-3 -z-10 shadow-premium"></div>
              <div className="relative h-full w-full rounded-[3rem] overflow-hidden border-8 border-primary shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1000&auto=format&fit=crop"
                  alt="Quality Service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-premium border border-border hidden md:flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <p className="text-3xl font-black text-primary">15k+</p>
                  <p className="text-xs font-bold text-muted uppercase tracking-wider">Happy Clients</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-xs font-black text-accent uppercase tracking-[0.2em]">Client Stories</h2>
            <h3 className="text-4xl font-black text-primary italic">What Renters Say</h3>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div key={i} variants={itemVariants}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-premium group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            
            <div className="relative z-10 text-center space-y-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                Ready to Experience <br /> the <span className="underline decoration-white/30">Road?</span>
              </h2>
              <p className="text-white/80 text-lg font-medium">
                Reserve your premium vehicle in less than 2 minutes. 
                No credit card required for the initial reservation.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <Link
                  href="/cars"
                  className="bg-white text-accent px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform"
                >
                  Book My Car Now
                </Link>
                <Link
                  href="/contact"
                  className="bg-transparent text-white border-2 border-white/20 px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
