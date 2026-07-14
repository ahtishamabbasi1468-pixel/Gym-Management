import { Link } from 'react-router-dom';
import DashboardSidebar from '../../components/DashboardSidebar';
import { trainers, userDashboard } from '../../data/mockData';
import { User, Dumbbell, Apple, TrendingUp, CalendarCheck, CreditCard, ArrowRight, ShieldCheck } from 'lucide-react';

const trainerCards = [
  { name: 'My Profile', path: '/dashboard/profile', icon: User },
  { name: 'Client Workouts', path: '/dashboard/workouts', icon: Dumbbell },
  { name: 'Diet Suggestions', path: '/dashboard/diet', icon: Apple },
  { name: 'Client Progress', path: '/dashboard/progress', icon: TrendingUp },
  { name: 'Attendance', path: '/dashboard/attendance', icon: CalendarCheck },
  { name: 'Payments', path: '/dashboard/payments', icon: CreditCard },
];

export default function TrainerDashboard() {
  // Demo: local trainer identity from mockData; backend integration can replace this.
  const trainer = trainers[0];

  // Reuse existing dashboard sections (workouts/diet/...) as they already render generic content.
  const { profile } = userDashboard;

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='trainer' />
      <main className='flex-1 p-8'>
        <div className='mb-8'>
          <h1 className='text-3xl font-black uppercase mb-2'>Coach Dashboard, <span className='text-gradient'>{trainer?.name}</span></h1>
          <p className='text-[#a0a0a0]'>Track clients, schedules, and overall results.</p>
        </div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Clients</div>
            <div className='text-2xl font-bold text-white'>24</div>
            <div className='text-xs text-[#a0a0a0] mt-1'>Active this week</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Avg. Progress</div>
            <div className='text-2xl font-bold text-white'>+7.2%</div>
            <div className='text-xs text-green-500 mt-1'>On track</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-sm uppercase tracking-wider mb-1'>Focus</div>
            <div className='text-2xl font-bold text-white'>Diet + Strength</div>
            <div className='text-xs text-[#a0a0a0] mt-1'>Goal: {profile?.goal}</div>
          </div>
        </div>

        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {trainerCards.map((card) => (
            <Link key={card.name} to={card.path} className='card-gym group hover:border-[#ff6b35]'>
              <div className='flex items-center justify-between mb-4'>
                <card.icon className='w-8 h-8 text-[#ff6b35]' />
                <ArrowRight className='w-5 h-5 text-[#a0a0a0] group-hover:text-[#ff6b35] transition-colors' />
              </div>
              <h3 className='text-lg font-bold text-white uppercase'>{card.name}</h3>
              <div className='mt-3 flex items-center gap-2 text-xs text-[#a0a0a0]'>
                <ShieldCheck className='w-4 h-4 text-[#ff6b35]' />
                Coach tools
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

