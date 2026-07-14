import DashboardSidebar from '../../components/DashboardSidebar';
import { userDashboard } from '../../data/mockData';
import { CreditCard, CheckCircle } from 'lucide-react';

export default function Payments() {
  const { payments } = userDashboard;
  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Payment <span className='text-gradient'>History</span></h1>
        <div className='space-y-4 max-w-3xl'>
          {payments.map((p) => (
            <div key={p.id} className='card-gym flex items-center justify-between'>
              <div className='flex items-center gap-4'>
                <CreditCard className='w-5 h-5 text-[#ff6b35]' />
                <div>
                  <div className='text-white font-medium'>{p.description}</div>
                  <div className='text-[#a0a0a0] text-xs'>{p.date} &middot; {p.id}</div>
                </div>
              </div>
              <div className='text-right'>
                <div className='text-white font-bold'>Rs {p.amount}</div>
                <div className='text-green-500 text-xs flex items-center gap-1 justify-end'><CheckCircle className='w-3 h-3' /> {p.status}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

