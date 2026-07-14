import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Menu, X, User, LayoutDashboard, Shield, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Membership", path: "/membership" },
  { name: "Trainers", path: "/trainers" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#2a2a2a]">
      <div className="container-gym">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <Dumbbell className="w-8 h-8 text-[#ff6b35] transition-transform group-hover:rotate-12" />
            <span className="text-xl font-bold uppercase tracking-wider">
              Iron<span className="text-[#ff6b35]">Pulse</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm font-medium uppercase tracking-wider transition-colors ${
                  location.pathname === link.path
                    ? "text-[#ff6b35]"
                    : "text-[#a0a0a0] hover:text-white"
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#ff6b35]"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {!isAuthPage && (
              <>
                {isAuthenticated ? (
                  <>
                    {isAdmin ? (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2 text-sm font-medium text-[#a0a0a0] hover:text-white transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        Admin Panel
                      </Link>
                    ) : (
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2 text-sm font-medium text-[#a0a0a0] hover:text-white transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </Link>
                    )}
                    <div className="flex items-center gap-3 pl-3 border-l border-[#2a2a2a]">
                      <span className="text-sm text-white font-medium">{currentUser?.name}</span>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-1 text-sm text-[#a0a0a0] hover:text-red-500 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="text-sm font-medium text-[#a0a0a0] hover:text-white transition-colors"
                    >
                      Log In
                    </Link>
                    <Link to="/signup" className="btn-primary text-sm py-2 px-5">
                      Sign Up
                    </Link>
                    <Link to="/booking" className="btn-primary text-sm py-2 px-5">
                      Book Now
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0a0a] border-t border-[#2a2a2a] overflow-hidden"
          >
            <div className="container-gym py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium uppercase tracking-wider ${
                    location.pathname === link.path
                      ? "text-[#ff6b35]"
                      : "text-[#a0a0a0]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-[#2a2a2a]">
                {isAuthenticated ? (
                  <>
                    {isAdmin ? (
                      <Link
                        to="/admin"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 text-sm text-[#a0a0a0]"
                      >
                        <Shield className="w-4 h-4" /> Admin Panel
                      </Link>
                    ) : (
                      <Link
                        to="/dashboard"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2 text-sm text-[#a0a0a0]"
                      >
                        <User className="w-4 h-4" /> Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => { handleLogout(); setIsOpen(false); }}
                      className="flex items-center gap-2 text-sm text-red-500"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="text-sm text-[#a0a0a0]"
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="btn-primary text-center text-sm"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary text-center text-sm"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

