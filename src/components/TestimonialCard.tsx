"use client";

import { Star, Quote } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

export default function TestimonialCard({
  name,
  role,
  image,
  rating,
  text,
}: TestimonialCardProps) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-border shadow-soft hover:shadow-premium transition-all relative group h-full flex flex-col">
      <div className="absolute top-6 right-8 text-accent/10 group-hover:text-accent/20 transition-colors">
        <Quote className="w-12 h-12 fill-current" />
      </div>
      
      <div className="flex items-center space-x-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-yellow-500 fill-yellow-500" : "text-slate-200"
            }`}
          />
        ))}
      </div>

      <p className="text-primary/70 text-sm leading-relaxed mb-8 italic flex-1">
        "{text}"
      </p>

      <div className="flex items-center space-x-4">
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent/20">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-sm font-bold text-primary">{name}</h4>
          <p className="text-[10px] text-muted font-bold uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </div>
  );
}
