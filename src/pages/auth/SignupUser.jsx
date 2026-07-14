import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Dumbbell, Eye, EyeOff, ArrowRight, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/NotificationToast';
import { useAdminData } from '../../hooks/useAdminData';

export default function SignupUser() {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const { addUser } = useAdminData();
  const { showToast } = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });

  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    navigate('/dashboard/user', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const signupData = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        role: 'user',
      };

      const result = signup(signupData);

      if (result.success) {
        const userId = result.user?.id || Date.now();
        addUser({
          id: userId,
          name: form.name,
          email: form.email,
          phone: form.phone,
          membership: 'Basic',
          status: 'Active',
          joinDate: new Date().toISOString().split('T')[0],
        });

        showToast('User account created successfully!', 'success');
        navigate('/dashboard/user', { replace: true });
      } else {
        showToast(result.message, 'error');
      }

      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <Dumbbell className="w-10 h-10 text-[#ff6b35] transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-bold uppercase tracking-wider text-white">
              Iron<span className="text-[#ff6b35]">Pulse</span>
            </span>
          </Link>
          <p className="text-[#a0a0a0] mt-2 text-sm">Create user account</p>
        </div>

        <div className="card-gym">
          <h2 className="text-xl font-black uppercase mb-6 text-white">Sign Up (User)</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-gym w-full"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-gym w-full"
                  placeholder="+92 300 1234567"
                />
              </div>
            </div>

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
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-gym w-full pr-10"
                  placeholder="Min 6 characters"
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

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? (
                'Creating Account...'
              ) : (
                <>
                  <User className="w-4 h-4" /> Create Account <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center">
            <p className="text-[#a0a0a0] text-sm">
              Already have an account?{' '}
              <Link to="/login/user" className="text-[#ff6b35] hover:underline font-medium">
                Log in
              </Link>
            </p>
            <p className="text-[#a0a0a0] text-sm mt-2">
              Need a trainer signup?{' '}
              <Link to="/signup/trainer" className="text-[#ff6b35] hover:underline font-medium">
                Sign up as trainer
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

