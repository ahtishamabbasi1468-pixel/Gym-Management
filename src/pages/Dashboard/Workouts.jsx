import DashboardSidebar from '../../components/DashboardSidebar';
import { userDashboard } from '../../data/mockData';
import { CheckCircle2, Circle, Dumbbell } from 'lucide-react';

export default function Workouts() {
  const { workouts } = userDashboard;
  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Workout <span className='text-gradient'>Plan</span></h1>
        <div className='space-y-4 max-w-2xl'>
          {workouts.map((w) => (
            <div key={w.day} className={'card-gym flex items-center gap-4 ' + (w.completed ? 'border-green-500/30' : '')}>
              {w.completed ? <CheckCircle2 className='w-6 h-6 text-green-500 shrink-0' /> : <Circle className='w-6 h-6 text-[#a0a0a0] shrink-0' />}
              <div className='flex-1'>
                <div className='text-white font-medium'>{w.day}</div>
                <div className='text-[#a0a0a0] text-sm'>{w.exercise}</div>
              </div>
              <Dumbbell className='w-5 h-5 text-[#ff6b35]' />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

