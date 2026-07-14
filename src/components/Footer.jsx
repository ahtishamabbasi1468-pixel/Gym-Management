import { Link } from "react-router-dom";
import { Dumbbell, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a]">
      <div className="container-gym py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <Dumbbell className="w-8 h-8 text-[#ff6b35]" />
              <span className="text-xl font-bold uppercase tracking-wider">
                Iron<span className="text-[#ff6b35]">Pulse</span>
              </span>
            </Link>
            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">
              Transform your body and mind at IronPulse Gym. State-of-the-art equipment, expert trainers, and a community that pushes you to be your best.
            </p>
            <div className="flex gap-4">
              {['IG', 'YT', 'FB', 'TW'].map((label, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-[#a0a0a0] hover:text-[#ff6b35] hover:border-[#ff6b35] transition-all text-xs font-bold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["About Us", "Services", "Membership", "Trainers", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-[#a0a0a0] text-sm hover:text-[#ff6b35] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Programs</h3>
            <ul className="space-y-3">
              {["Weight Training", "Cardio Programs", "Personal Training", "CrossFit", "Yoga Flow", "Zumba Dance"].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-[#a0a0a0] text-sm hover:text-[#ff6b35] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#a0a0a0] text-sm">
                <MapPin className="w-5 h-5 text-[#ff6b35] shrink-0 mt-0.5" />
                <span>Rawalpindi, Punjab<br />Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-[#a0a0a0] text-sm">
                <Phone className="w-5 h-5 text-[#ff6b35] shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-[#a0a0a0] text-sm">
                <Mail className="w-5 h-5 text-[#ff6b35] shrink-0" />
                <span>info@ironpulse.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-[#2a2a2a] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#a0a0a0] text-sm">
            &copy; {new Date().getFullYear()} IronPulse Gym. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-[#a0a0a0] text-sm hover:text-[#ff6b35] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

