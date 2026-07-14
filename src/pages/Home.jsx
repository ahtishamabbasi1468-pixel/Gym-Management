import { Link } from "react-router-dom";
import { ArrowRight, Star, Zap } from "lucide-react";
import HeroSection from "../components/HeroSection";
import TrainerCard from "../components/TrainerCard";
import PricingCard from "../components/PricingCard";
import ImageWithFallback from "../components/ImageWithFallback";
import { trainers, membershipPlans } from "../data/mockData";

const highlights = [
  { title: "Premium Equipment", desc: "Over 200 pieces of top-tier machines and free weights." },
  { title: "Expert Trainers", desc: "50+ certified professionals across all disciplines." },
  { title: "Proven Results", desc: "98% of members achieve goals within 6 months." },
  { title: "Safe Environment", desc: "24/7 security, sanitized equipment, injury prevention." },
];

const testimonials = [
  { name: "Michael Torres", role: "Member since 2023", text: "IronPulse changed my life. Lost 30 lbs in 4 months!", stars: 5 },
  { name: "Jessica Wang", role: "Member since 2024", text: "Best gym ever. Equipment is always clean, classes amazing!", stars: 5 },
  { name: "David Brown", role: "Member since 2022", text: "Competition-grade racks and bumper plates. Highly recommend.", stars: 5 },
];

export default function Home() {
  return (
    <div>
      <HeroSection />

      <section className="section-padding bg-[#0a0a0a]">
        <div className="container-gym">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block">About IronPulse</span>
              <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">
                More Than Just a <span className="text-gradient">Gym</span>
              </h2>
              <p className="text-[#a0a0a0] leading-relaxed mb-6">
                Founded in 2015, IronPulse has grown from a garage gym to a top fitness center. Our mission: world-class facilities, expert coaching, and a community that pushes you beyond limits.
              </p>
              <Link to="/about" className="btn-secondary inline-flex items-center gap-2">Our Story <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <ImageWithFallback src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=600&fit=crop" alt="Gym" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-[#111] border border-[#2a2a2a] rounded-xl p-6">
                <div className="text-4xl font-black text-gradient">10+</div>
                <div className="text-[#a0a0a0] text-sm uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#111]">
        <div className="container-gym">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase">Built for <span className="text-gradient">Serious</span> Athletes</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div key={item.title} className="card-gym text-center">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-3">{item.title}</h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0a0a0a]">
        <div className="container-gym">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block">Our Team</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">Meet Your <span className="text-gradient">Trainers</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.slice(0, 3).map((trainer, i) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/trainers" className="btn-secondary inline-flex items-center gap-2">View All Trainers <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#111]">
        <div className="container-gym">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block">Pricing</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">Choose Your <span className="text-gradient">Plan</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {membershipPlans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#0a0a0a]">
        <div className="container-gym">
          <div className="text-center mb-16">
            <span className="text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase">What Members <span className="text-gradient">Say</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="card-gym">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#ff8c42] fill-[#ff8c42]" />
                  ))}
                </div>
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff3b30] to-[#ff6b35] flex items-center justify-center text-white font-bold text-sm">{t.name.charAt(0)}</div>
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-[#a0a0a0] text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-[#ff3b30]/10 to-[#ff6b35]/10 border-y border-[#2a2a2a]">
        <div className="container-gym text-center">
          <Zap className="w-12 h-12 text-[#ff6b35] mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-6">Ready for Your <span className="text-gradient">Transformation</span>?</h2>
          <p className="text-[#a0a0a0] max-w-2xl mx-auto mb-10">Join thousands of members who changed their lives. Your first session is on us.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="btn-primary flex items-center gap-2">Book Free Trial <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/membership" className="btn-secondary">View Plans</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
