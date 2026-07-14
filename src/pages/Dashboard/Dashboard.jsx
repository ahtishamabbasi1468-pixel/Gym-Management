import { Link } from 'react-router-dom';
import DashboardSidebar from '../../components/DashboardSidebar';

import { userDashboard } from '../../data/mockData';
import { User, Dumbbell, Apple, TrendingUp, CalendarCheck, CreditCard, ArrowRight } from 'lucide-react';


const cards = [

  { name: 'Profile', path: '/dashboard/profile', icon: User },
  { name: 'Workouts', path: '/dashboard/workouts', icon: Dumbbell },
  { name: 'Diet Plan', path: '/dashboard/diet', icon: Apple },
  { name: 'Progress', path: '/dashboard/progress', icon: TrendingUp },
  { name: 'Attendance', path: '/dashboard/attendance', icon: CalendarCheck },
  { name: 'Payments', path: '/dashboard/payments', icon: CreditCard },
];

export default function Dashboard() {
  const { profile } = userDashboard;

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>

        <div className='mb-8'>
          <h1 className='text-3xl font-black uppercase mb-2'>Welcome back, <span className='text-gradient'>{profile.name}</span></h1>
          <p className='text-[#a0a0a0]'>Here is your fitness overview for today.</p>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Membership</div>
            <div className='text-2xl font-bold text-white'>{profile.membership}</div>
            <div className='text-xs text-[#a0a0a0] mt-1'>Expires: {profile.membershipExpiry}</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Current Weight</div>
            <div className='text-2xl font-bold text-white'>{profile.weight} kg</div>
            <div className='text-xs text-green-500 mt-1'>-6 kg from start</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Goal</div>
            <div className='text-2xl font-bold text-white'>{profile.goal}</div>
          </div>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {cards.map((card) => (
            <Link key={card.name} to={card.path} className='card-gym group hover:border-[#ff6b35]'>
              <div className='flex items-center justify-between mb-4'>
                <card.icon className='w-8 h-8 text-[#ff6b35]' />
                <ArrowRight className='w-5 h-5 text-[#a0a0a0] group-hover:text-[#ff6b35] transition-colors' />
              </div>
              <h3 className='text-lg font-bold text-white uppercase'>{card.name}</h3>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

