import DashboardSidebar from '../../components/DashboardSidebar';
import { userDashboard } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

export default function Progress() {
  const { progress } = userDashboard;
  const [height, setHeight] = useState(180);
  const [weight, setWeight] = useState(82);
  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Progress <span className='text-gradient'>Tracker</span></h1>
        <div className='grid lg:grid-cols-2 gap-8 mb-8'>
          <div className='card-gym'>
            <h3 className='text-lg font-bold text-white uppercase mb-4'>Weight History</h3>
            <ResponsiveContainer width='100%' height={250}>
              <LineChart data={progress.weightHistory}>
                <CartesianGrid strokeDasharray='3 3' stroke='#2a2a2a' />
                <XAxis dataKey='month' stroke='#a0a0a0' />
                <YAxis stroke='#a0a0a0' />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#2a2a2a' }} />
                <Line type='monotone' dataKey='weight' stroke='#ff6b35' strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className='card-gym'>
            <h3 className='text-lg font-bold text-white uppercase mb-4'>BMI Calculator</h3>
            <div className='space-y-4'>
              <div>
                <label className='text-[#a0a0a0] text-sm'>Height (cm)</label>
                <input type='number' value={height} onChange={(e) => setHeight(Number(e.target.value))} className='input-gym mt-1' />
              </div>
              <div>
                <label className='text-[#a0a0a0] text-sm'>Weight (kg)</label>
                <input type='number' value={weight} onChange={(e) => setWeight(Number(e.target.value))} className='input-gym mt-1' />
              </div>
              <div className='text-center py-6 bg-[#1a1a1a] rounded-xl'>
                <div className='text-4xl font-black text-gradient'>{bmi}</div>
                <div className='text-[#a0a0a0] text-sm mt-1'>BMI</div>
              </div>
            </div>
          </div>
        </div>
        <div className='card-gym'>
          <h3 className='text-lg font-bold text-white uppercase mb-4'>Body Measurements</h3>
          <div className='grid sm:grid-cols-4 gap-6'>
            {Object.entries(progress.bodyMeasurements).map(([key, val]) => (
              <div key={key} className='text-center'>
                <div className='text-3xl font-black text-gradient'>{val}</div>
                <div className='text-[#a0a0a0] text-xs uppercase tracking-wider mt-1'>{key}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

