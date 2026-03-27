"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Fuel, Settings, Users, ArrowRight } from "lucide-react";

interface CarCardProps {
  id: string;
  name: string;
  type: string;
  image: string;
  price: number;
  rating: number;
  transmission: string;
  fuelType: string;
  capacity?: number;
}

export default function CarCard({
  id,
  name,
  type,
  image,
  price,
  rating,
  transmission,
  fuelType,
  capacity = 4,
}: CarCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-premium transition-all duration-300 border border-border group"
    >
      {/* Image Container */}
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-primary">{rating}</span>
        </div>
        <div className="absolute top-4 left-4 bg-accent/90 text-white px-3 py-1 rounded-full text-xs font-semibold">
          {type}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
              {name}
            </h3>
            <p className="text-muted text-sm font-medium">Daily Rental</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary">${price}</span>
            <span className="text-muted text-sm">/day</span>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-4 py-4 border-y border-border mb-6">
          <div className="flex flex-col items-center space-y-1">
            <Fuel className="w-5 h-5 text-accent" />
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">{fuelType}</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <Settings className="w-5 h-5 text-accent" />
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">{transmission}</span>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <Users className="w-5 h-5 text-accent" />
            <span className="text-[10px] text-muted font-bold uppercase tracking-wider">{capacity} seats</span>
          </div>
        </div>

        {/* Action */}
        <Link
          href={`/cars/${id}`}
          className="flex items-center justify-center space-x-2 w-full bg-slate-50 text-primary py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all group/btn"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
