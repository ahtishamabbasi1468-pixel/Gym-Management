import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, User, Award, ShieldCheck } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <Dumbbell className="w-10 h-10 text-[#ff6b35] transition-transform group-hover:rotate-12" />
            <span className="text-2xl font-bold uppercase tracking-wider text-white">
              Iron<span className="text-[#ff6b35]">Pulse</span>
            </span>
          </Link>
          <p className="text-[#a0a0a0] mt-2 text-sm">Choose login type</p>
        </div>

        <div className="card-gym space-y-4">
          <h2 className="text-xl font-black uppercase text-white">Login</h2>

          <div className="grid sm:grid-cols-1 gap-3">
            <Link
              to="/login/user"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <User className="w-4 h-4" /> User
            </Link>
            <Link
              to="/login/trainer"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4" /> Trainer
            </Link>
            <Link
              to="/login/admin"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" /> Admin
            </Link>
          </div>

          <div className="pt-6 border-t border-[#2a2a2a] text-center">
            <p className="text-[#a0a0a0] text-sm">
              Don&apos;t have an account?{' '}
              <Link to="/signup/user" className="text-[#ff6b35] hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

