import DashboardSidebar from '../../components/DashboardSidebar';
import { useAdminData } from '../../hooks/useAdminData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function Analytics() {
  const { users, memberships } = useAdminData();

  const membershipCounts = memberships.map((m) => ({
    name: m.name,
    users: users.filter((u) => u.membership === m.name).length,
  }));

  const statusCounts = [
    { name: 'Active', value: users.filter((u) => u.status === 'Active').length },
    { name: 'Inactive', value: users.filter((u) => u.status === 'Inactive').length },
  ];

  const COLORS = ['#ff6b35', '#ff3b30'];

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Analytics & <span className='text-gradient'>Reports</span></h1>
        <div className='grid lg:grid-cols-2 gap-6 mb-6'>
          <div className='card-gym'>
            <h3 className='text-lg font-bold uppercase mb-4'>Users by Membership</h3>
            <ResponsiveContainer width='100%' height={250}>
              <BarChart data={membershipCounts}>
                <CartesianGrid strokeDasharray='3 3' stroke='#2a2a2a' />
                <XAxis dataKey='name' stroke='#a0a0a0' fontSize={12} />
                <YAxis stroke='#a0a0a0' fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #2a2a2a', borderRadius: '8px' }} />
                <Bar dataKey='users' fill='#ff6b35' radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className='card-gym'>
            <h3 className='text-lg font-bold uppercase mb-4'>User Status</h3>
            <ResponsiveContainer width='100%' height={250}>
              <PieChart>
                <Pie data={statusCounts} cx='50%' cy='50%' outerRadius={80} dataKey='value' label>
                  {statusCounts.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #2a2a2a', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className='card-gym'>
          <h3 className='text-lg font-bold uppercase mb-4'>Membership Revenue</h3>
          <ResponsiveContainer width='100%' height={250}>
            <LineChart data={memberships.map((m) => ({ name: m.name, revenue: m.price * (users.filter((u) => u.membership === m.name).length || 1) }))}>
              <CartesianGrid strokeDasharray='3 3' stroke='#2a2a2a' />
              <XAxis dataKey='name' stroke='#a0a0a0' fontSize={12} />
              <YAxis stroke='#a0a0a0' fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #2a2a2a', borderRadius: '8px' }} />
              <Line type='monotone' dataKey='revenue' stroke='#ff6b35' strokeWidth={2} dot={{ fill: '#ff6b35' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}

