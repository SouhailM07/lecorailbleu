"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Fuel, Settings, Users, CheckCircle, Shield, Zap } from "lucide-react";
import { CARS } from "@/data/mockData";
import BookingCard from "@/components/BookingCard";
import CarCard from "@/components/CarCard";
import { notFound } from "next/navigation";

export default function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const car = CARS.find((c) => c.id === id);

  if (!car) {
    notFound();
  }

  const relatedCars = CARS.filter((c) => c.id !== id).slice(0, 3);

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs / Back */}
        <Link 
          href="/cars" 
          className="inline-flex items-center space-x-2 text-muted hover:text-primary transition-colors mb-12 group font-bold"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Fleet</span>
        </Link>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Content (Left) */}
          <div className="flex-1 space-y-12">
            {/* Gallery */}
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-video w-full rounded-[3rem] overflow-hidden bg-slate-100 border border-border shadow-soft"
              >
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-contain p-12"
                />
                <div className="absolute top-8 left-8 bg-accent text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">
                  {car.type}
                </div>
              </motion.div>
              
              <div className="grid grid-cols-4 gap-4 md:gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative aspect-square rounded-2xl md:rounded-3xl overflow-hidden border-2 border-slate-100 hover:border-accent transition-all cursor-pointer shadow-soft group">
                    <Image
                      src={car.image}
                      alt={`${car.name} thumbnail ${i}`}
                      fill
                      className="object-contain p-4 group-hover:scale-110 transition-transform"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-yellow-500 font-black">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-xl">{car.rating}</span>
                  <span className="text-muted text-sm">(124 reviews)</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-primary italic leading-tight">
                  {car.name}
                </h1>
              </div>

              <p className="text-lg text-muted leading-relaxed max-w-2xl">
                {car.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-50 p-8 rounded-[2rem]">
                <div className="flex items-center space-x-4">
                  <div className="bg-white p-3 rounded-2xl shadow-soft">
                    <Fuel className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted font-black uppercase tracking-widest">Fuel Type</p>
                    <p className="text-sm font-bold text-primary">{car.fuelType}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white p-3 rounded-2xl shadow-soft">
                    <Settings className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted font-black uppercase tracking-widest">Transmission</p>
                    <p className="text-sm font-bold text-primary">{car.transmission}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white p-3 rounded-2xl shadow-soft">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted font-black uppercase tracking-widest">Capacity</p>
                    <p className="text-sm font-bold text-primary">{car.capacity} Seats</p>
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-6 pt-8 border-t border-slate-100">
                <h3 className="text-xl font-black text-primary italic">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {car.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3 text-muted">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm font-bold">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3 p-4 rounded-2xl border border-slate-100 bg-slate-50">
                  <Shield className="w-5 h-5 text-accent opacity-60" />
                  <span className="text-xs font-bold text-primary">Fully Insured</span>
                </div>
                <div className="flex items-center space-x-3 p-4 rounded-2xl border border-slate-100 bg-slate-50">
                  <Zap className="w-5 h-5 text-accent opacity-60" />
                  <span className="text-xs font-bold text-primary">Self Pickup</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar (Right) */}
          <div className="lg:w-96 flex-shrink-0">
            <BookingCard price={car.price} />
          </div>
        </div>

        {/* Related Cars Section */}
        <section className="mt-32 pt-20 border-t border-slate-100">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-3xl font-black text-primary italic">Related Vehicles</h3>
            <Link href="/cars" className="text-sm font-bold text-accent hover:underline">View Fleet</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedCars.map((relatedCar) => (
              <CarCard key={relatedCar.id} {...relatedCar} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
