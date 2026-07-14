import DashboardSidebar from '../../components/DashboardSidebar';
import { userDashboard } from '../../data/mockData';
import { CalendarCheck, Clock } from 'lucide-react';

export default function Attendance() {
  const { attendance } = userDashboard;
  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Attendance <span className='text-gradient'>History</span></h1>
        <div className='space-y-4 max-w-3xl'>
          {attendance.map((a) => (
            <div key={a.date} className='card-gym flex items-center justify-between'>
              <div className='flex items-center gap-4'>
                <CalendarCheck className='w-5 h-5 text-[#ff6b35]' />
                <div>
                  <div className='text-white font-medium'>{a.date}</div>
                  <div className='text-[#a0a0a0] text-xs flex items-center gap-1'><Clock className='w-3 h-3' /> {a.duration}</div>
                </div>
              </div>
              <div className='text-right'>
                <div className='text-[#a0a0a0] text-xs'>Check-in</div>
                <div className='text-white font-medium'>{a.checkIn}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

