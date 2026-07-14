import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function PricingCard({ plan, index }) {
  const name = plan.name || plan.title;
  const period = plan.period || plan.duration;
  const description = plan.description || 'Flexible membership built for consistent training.';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative rounded-2xl p-8 transition-all duration-300 ${
        plan.popular
          ? "bg-gradient-to-b from-[#ff6b35]/20 to-[#111] border-2 border-[#ff6b35]"
          : "bg-[#111] border border-[#2a2a2a] hover:border-[#ff6b35]/50"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
            <Sparkles className="w-3 h-3" />
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">
          {name}
        </h3>
        <p className="text-[#a0a0a0] text-sm">{description}</p>
      </div>

      <div className="text-center mb-8">
        <span className="text-5xl font-black text-white">Rs {plan.price}</span>
        <span className="text-[#a0a0a0] text-sm"> / {period}</span>
      </div>

      <ul className="space-y-4 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm text-[#a0a0a0]">
            <Check className={`w-5 h-5 shrink-0 ${plan.popular ? "text-[#ff6b35]" : "text-green-500"}`} />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        to="/booking"
        className={`block text-center py-3 rounded-lg font-bold uppercase tracking-wider text-sm transition-all duration-300 ${
          plan.popular
            ? "bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] text-white hover:shadow-[0_0_20px_rgba(255,107,53,0.4)]"
            : "bg-[#1a1a1a] border border-[#2a2a2a] text-white hover:border-[#ff6b35]"
        }`}
      >
        Get Started
      </Link>
    </motion.div>
  );
}

