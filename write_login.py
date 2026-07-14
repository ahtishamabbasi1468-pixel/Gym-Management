import os

content = r"""import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../components/NotificationToast';

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, isAdmin } = useAuth();
  const { addToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    navigate(isAdmin ? '/admin' : '/dashboard', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const result = login(form.email, form.password);
      if (result.success) {
        addToast('Login successful!', 'success');
        navigate(result.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      } else {
        addToast(result.message, 'error');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <Dumbbell className="w-10 h-10 text-[#ff6b35] transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-bold uppercase tracking-wider text-white">
              Iron<span className="text-[#ff6b35]">Pulse</span>
          </Link>
          <p className="text-[#a0a0a0] mt-2 text-sm">Welcome back! Log in to continue.</p>
        </div>

        <div className="card-gym">
          <h2 className="text-xl font-black uppercase mb-6 text-white">Log In</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-gym w-full"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-gym w-full pr-10"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a0a0a0] hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                'Logging in...'
              ) : (
                <>
                  Log In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center">
            <p className="text-[#a0a0a0] text-sm">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-[#ff6b35] hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>

        <div className="mt-6 text-center">
          <p className="text-[#555] text-xs">
            Admin: <span className="text-[#777]">admin@ironpulse.com</span> /{' '}
            <span className="text-[#777]">admin123</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
"""

with open('src/pages/Login.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Login.jsx written successfully")
