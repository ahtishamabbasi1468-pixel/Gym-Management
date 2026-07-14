import { motion } from "framer-motion";
import { Award, Clock } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback";

export default function TrainerCard({ trainer, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-gym group overflow-hidden"
    >
      <div className="relative overflow-hidden rounded-xl mb-6">
        <ImageWithFallback
          src={trainer.image}
          alt={trainer.name}
          className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 text-xs text-white/80">
            <Clock className="w-3 h-3" />
            {trainer.experience}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-1">
          {trainer.name}
        </h3>
        <p className="text-[#ff6b35] text-sm font-medium">{trainer.role}</p>
      </div>

      <p className="text-[#a0a0a0] text-sm leading-relaxed mb-4 line-clamp-3">
        {trainer.bio}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {(Array.isArray(trainer.specialization) ? trainer.specialization : []).map(
          (spec) => (
            <span
              key={spec}
              className="text-xs bg-[#1a1a1a] border border-[#2a2a2a] text-[#a0a0a0] px-3 py-1 rounded-full"
            >
              {spec}
            </span>
          )
        )}

        {!Array.isArray(trainer.specialization) || trainer.specialization.length === 0 ? (
          <span className="text-xs text-[#a0a0a0]">No specializations</span>
        ) : null}
      </div>

      <div className="pt-4 border-t border-[#2a2a2a]">
        <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
          <Award className="w-4 h-4 text-[#ff6b35]" />
          <span>
            {Array.isArray(trainer.certifications) && trainer.certifications.length > 0
              ? trainer.certifications.join(" \u2022 ")
              : "No certifications"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

