import { motion } from "framer-motion";
import { Clock, User, Dumbbell, Heart, Flame, Flower2, Music } from "lucide-react";

import { Link } from "react-router-dom";
import ImageWithFallback from "./ImageWithFallback";




const iconMap = {
  Dumbbell,
  Heart,
  User,
  Flame,
  Flower2,
  Music,
};

export default function ProgramCard({ program, index }) {
  const Icon = iconMap[program.icon] || Dumbbell;
  const features = Array.isArray(program.features) ? program.features : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-gym group"
    >
      <div className="rounded-xl overflow-hidden mb-5">
        <ImageWithFallback
          src={program.image_url || program.image}
          alt={program.title}
          className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff3b30]/20 to-[#ff6b35]/20 border border-[#ff6b35]/30 flex items-center justify-center">
          <Icon className="w-6 h-6 text-[#ff6b35]" />
        </div>
        <div>
          <span className="text-xs text-[#ff6b35] uppercase tracking-wider font-medium">
            {program.category}
          </span>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">
            {program.title}
          </h3>
        </div>
      </div>

      <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">
        {program.description}
      </p>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#1a1a1a] rounded-lg p-3 text-center">
          <Clock className="w-4 h-4 text-[#ff6b35] mx-auto mb-1" />
          <span className="text-xs text-[#a0a0a0]">{program.duration}</span>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-3 text-center">
          <span className="text-[#ff6b35] font-bold mx-auto mb-1">Rs</span>
          <span className="text-xs text-[#a0a0a0]">{program.price}</span>
        </div>
        <div className="bg-[#1a1a1a] rounded-lg p-3 text-center">
          <User className="w-4 h-4 text-[#ff6b35] mx-auto mb-1" />
          <span className="text-xs text-[#a0a0a0]">{program.trainer}</span>
        </div>
      </div>

      <ul className="space-y-2 mb-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-[#a0a0a0]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b35]" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to="/booking"
        className="block text-center py-3 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-white text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:border-[#ff6b35] hover:bg-[#ff6b35]/10"
      >
        Book Session
      </Link>
    </motion.div>
  );
}

