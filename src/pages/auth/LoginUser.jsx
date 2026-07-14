import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Dumbbell, Eye, EyeOff, ArrowRight, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/NotificationToast';

export default function LoginUser() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    navigate('/dashboard/user', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const result = login(form.email, form.password);
      if (result.success) {
        if (result.role !== 'user') {
          addToast('This account is not a user account.', 'error');
          navigate(result.role === 'admin' ? '/admin' : '/dashboard/trainer', { replace: true });
          return;
        }
        addToast('Login successful!', 'success');
        navigate('/dashboard/user', { replace: true });
      } else {
        addToast(result.message, 'error');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <Dumbbell className="w-10 h-10 text-[#ff6b35] transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-bold uppercase tracking-wider text-white">
              Iron<span className="text-[#ff6b35]">Pulse</span>
            </span>
          </Link>
          <p className="text-[#a0a0a0] mt-2 text-sm">User login</p>
        </div>

        <div className="card-gym">
          <h2 className="text-xl font-black uppercase mb-6 text-white">Log In (User)</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">Email Address</label>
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
              <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">Password</label>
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
                  <User className="w-4 h-4" /> Log In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center space-y-2">
            <p className="text-[#a0a0a0] text-sm">
              Don&apos;t have a user account?{' '}
              <Link to="/signup/user" className="text-[#ff6b35] hover:underline font-medium">
                Sign up
              </Link>
            </p>
            <p className="text-[#555] text-xs">
              <Link to="/login" className="text-[#a0a0a0] hover:text-white">
                Back to login options
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

