import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Dumbbell,
  Apple,
  TrendingUp,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  Users,
  Award,
  Layers,
  Receipt,
  BarChart3,
  LogOut,
  ChevronRight,
} from "lucide-react";

const userLinks = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", path: "/dashboard/profile", icon: User },
  { name: "Workouts", path: "/dashboard/workouts", icon: Dumbbell },
  { name: "Diet Plan", path: "/dashboard/diet", icon: Apple },
  { name: "Progress", path: "/dashboard/progress", icon: TrendingUp },
  { name: "Attendance", path: "/dashboard/attendance", icon: CalendarCheck },
  { name: "Payments", path: "/dashboard/payments", icon: CreditCard },
];

const adminLinks = [
  { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { name: "Users", path: "/admin/users", icon: Users },
  { name: "Trainers", path: "/admin/trainers", icon: Award },
  { name: "Programs", path: "/admin/programs", icon: Layers },
  { name: "Memberships", path: "/admin/memberships", icon: Receipt },
  { name: "Payments", path: "/admin/payments", icon: CreditCard },
  { name: "Analytics", path: "/admin/analytics", icon: BarChart3 },
];

export default function DashboardSidebar({ type = "user" }) {
  const location = useLocation();
  const links = type === "admin" ? adminLinks : userLinks;

  return (
    <aside className="w-64 bg-[#111] border-r border-[#2a2a2a] min-h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff3b30]/20 to-[#ff6b35]/20 border border-[#ff6b35]/30 flex items-center justify-center">
            {type === "admin" ? (
              <ShieldIcon className="w-5 h-5 text-[#ff6b35]" />
            ) : (
              <User className="w-5 h-5 text-[#ff6b35]" />
            )}
          </div>
          <div>
            <h2 className="text-white font-bold uppercase tracking-wider text-sm">
              {type === "admin" ? "Admin Panel" : "My Dashboard"}
            </h2>
            <p className="text-[#a0a0a0] text-xs">
              {type === "admin" ? "Manage everything" : "Track your fitness"}
            </p>
          </div>
        </div>

        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#ff3b30]/20 to-[#ff6b35]/10 text-[#ff6b35] border border-[#ff6b35]/30"
                    : "text-[#a0a0a0] hover:bg-[#1a1a1a] hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10 pt-6 border-t border-[#2a2a2a]">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#a0a0a0] hover:bg-[#1a1a1a] hover:text-white transition-all"
          >
            <LogOut className="w-4 h-4" />
            Back to Website
          </Link>
        </div>
      </div>
    </aside>
  );
}

function ShieldIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

