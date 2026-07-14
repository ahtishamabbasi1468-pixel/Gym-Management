import DashboardSidebar from '../../components/DashboardSidebar';
import { useAdminData } from '../../hooks/useAdminData';
import { Users, CreditCard, UserPlus, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { users, trainers, programs, memberships } = useAdminData();

  const stats = [
    { icon: Users, label: 'Total Users', value: users.length, color: 'text-[#ff6b35]' },
    { icon: UserPlus, label: 'Trainers', value: trainers.length, color: 'text-green-500' },
    { icon: CreditCard, label: 'Programs', value: programs.length, color: 'text-blue-500' },
    { icon: TrendingUp, label: 'Plans', value: memberships.length, color: 'text-purple-500' },
  ];

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Admin <span className='text-gradient'>Dashboard</span></h1>
        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          {stats.map((s) => (
            <div key={s.label} className='card-gym'>
              <div className='flex items-center justify-between'>
                <div>
                  <div className='text-[#a0a0a0] text-xs uppercase'>{s.label}</div>
                  <div className={'text-2xl font-black mt-1 ' + s.color}>{s.value}</div>
                </div>
                <s.icon className={'w-8 h-8 ' + s.color + ' opacity-50'} />
              </div>
            </div>
          ))}
        </div>
        <div className='grid lg:grid-cols-2 gap-6'>
          <div className='card-gym'>
            <h3 className='text-lg font-bold uppercase mb-4'>Recent Users</h3>
            <div className='space-y-3'>
              {users.slice(0, 5).map((u) => (
                <div key={u.id} className='flex items-center justify-between py-2 border-b border-[#2a2a2a]/50 last:border-0'>
                  <div>
                    <div className='text-white text-sm font-medium'>{u.name}</div>
                    <div className='text-[#a0a0a0] text-xs'>{u.email}</div>
                  </div>
                  <span className={'text-xs px-2 py-1 rounded-full ' + (u.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500')}>{u.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className='card-gym'>
            <h3 className='text-lg font-bold uppercase mb-4'>Active Trainers</h3>
            <div className='space-y-3'>
              {trainers.slice(0, 5).map((t) => (
                <div key={t.id} className='flex items-center gap-3 py-2 border-b border-[#2a2a2a]/50 last:border-0'>
                  <img src={t.image} alt={t.name} className='w-8 h-8 rounded-full object-cover' />
                  <div>
                    <div className='text-white text-sm font-medium'>{t.name}</div>
                    <div className='text-[#a0a0a0] text-xs'>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

