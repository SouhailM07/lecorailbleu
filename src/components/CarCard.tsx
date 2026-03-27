"use client";

import { motion } from "framer-motion";
import { Fuel, Shield, Users, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CarCardProps {
  id: string;
  name: string;
  brand: string;
  type: string;
  price: number;
  image: string;
  fuel: string;
  transmission: string;
  seats: number;
  rating: number;
  reviews: number;
}

export default function CarCard({
  id,
  name,
  brand,
  type,
  price,
  image,
  fuel,
  transmission,
  seats,
  rating,
  reviews,
}: CarCardProps) {
  return (
    <div className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500 flex flex-col h-full hover-lift">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={`${brand} ${name}`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-6 left-6 flex space-x-2">
           <span className="bg-primary/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/10">
              {type}
           </span>
        </div>
        <div className="absolute top-6 right-6">
           <div className="bg-accent text-primary p-3 rounded-2xl shadow-lg shadow-accent/20 transition-transform group-hover:rotate-12">
              <ArrowUpRight className="w-5 h-5" />
           </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] mb-1">{brand}</p>
            <h3 className="text-2xl font-black text-primary italic uppercase tracking-tighter">{name}</h3>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black text-primary italic">{price} DZD</p>
            <p className="text-[10px] font-black text-muted uppercase tracking-widest">/ jour</p>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-50">
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 space-y-2">
            <Fuel className="w-4 h-4 text-accent" />
            <span className="text-[9px] font-black text-primary uppercase tracking-widest">{fuel}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 space-y-2">
            <Shield className="w-4 h-4 text-accent" />
            <span className="text-[9px] font-black text-primary uppercase tracking-widest">{transmission}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 space-y-2">
            <Users className="w-4 h-4 text-accent" />
            <span className="text-[9px] font-black text-primary uppercase tracking-widest">{seats} PL.</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-accent fill-accent" />
            <span className="font-black text-sm text-primary">{rating}</span>
            <span className="text-muted text-[10px] font-bold uppercase">({reviews} avis)</span>
          </div>
          <Link 
            href={`/cars/${id}`}
            className="text-[10px] font-black text-primary uppercase tracking-widest border-b border-accent hover:text-accent transition-colors"
          >
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
}
