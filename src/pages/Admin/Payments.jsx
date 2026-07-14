import DashboardSidebar from '../../components/DashboardSidebar';
import { useAdminData } from '../../hooks/useAdminData';
import { CreditCard, CheckCircle } from 'lucide-react';

export default function AdminPayments() {
  const { users, memberships } = useAdminData();

  const payments = users.map((u) => {
    const plan = memberships.find((m) => m.name === u.membership) || memberships[0];
    return {
      id: u.id,
      user: u.name,
      plan: plan.name,
      amount: plan.price,
      status: u.status === 'Active' ? 'Paid' : 'Pending',
      date: u.joinDate,
    };
  });

  const totalRevenue = payments.filter((p) => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.filter((p) => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Payment <span className='text-gradient'>Tracking</span></h1>
        <div className='grid sm:grid-cols-3 gap-6 mb-8'>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-xs uppercase'>Total Revenue</div>
            <div className='text-2xl font-black text-green-500 mt-1'>Rs {totalRevenue}</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-xs uppercase'>Pending</div>
            <div className='text-2xl font-black text-yellow-500 mt-1'>Rs {pendingAmount}</div>
          </div>
          <div className='card-gym'>
            <div className='text-[#a0a0a0] text-xs uppercase'>Transactions</div>
            <div className='text-2xl font-black text-[#ff6b35] mt-1'>{payments.length}</div>
          </div>
        </div>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-[#2a2a2a]'>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>User</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Plan</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Amount</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Status</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className='border-b border-[#2a2a2a]/50 hover:bg-[#1a1a1a]'>
                  <td className='py-3 px-4 text-white text-sm'>{p.user}</td>
                  <td className='py-3 px-4 text-[#a0a0a0] text-sm'>{p.plan}</td>
                  <td className='py-3 px-4 text-white text-sm font-medium'>Rs {p.amount}</td>
                  <td className='py-3 px-4'>
                    {p.status === 'Paid' ? (
                      <span className='text-xs text-green-500 flex items-center gap-1'><CheckCircle className='w-3 h-3' /> Paid</span>
                    ) : (
                      <span className='text-xs text-yellow-500 flex items-center gap-1'><CreditCard className='w-3 h-3' /> Pending</span>
                    )}
                  </td>
                  <td className='py-3 px-4 text-[#a0a0a0] text-xs'>{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

