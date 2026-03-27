"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  role,
  content,
  avatar,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-soft hover:shadow-premium transition-all duration-500 flex flex-col space-y-8 relative group hover-lift">
      <div className="absolute top-10 right-10 text-accent/10 group-hover:text-accent/20 transition-colors">
        <Quote className="w-16 h-16 fill-current" />
      </div>

      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "text-accent fill-accent" : "text-slate-200"
            }`}
          />
        ))}
      </div>

      <p className="text-lg text-primary font-medium leading-relaxed italic relative z-10">
        "{content}"
      </p>

      <div className="flex items-center space-x-4 pt-4 border-t border-slate-50">
        <div className="relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-soft">
          <Image
            src={avatar}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="text-base font-black text-primary uppercase tracking-tight italic">{name}</h4>
          <p className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">{role}</p>
        </div>
      </div>
    </div>
  );
}
