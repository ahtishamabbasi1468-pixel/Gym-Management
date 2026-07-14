import DashboardSidebar from '../../components/DashboardSidebar';
import { userDashboard } from '../../data/mockData';
import { Apple } from 'lucide-react';

export default function Diet() {
  const { diet } = userDashboard;
  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar />
      <main className='flex-1 p-8'>
        <h1 className='text-3xl font-black uppercase mb-8'>Diet <span className='text-gradient'>Plan</span></h1>
        <div className='grid sm:grid-cols-3 gap-4 mb-8'>
          <div className='card-gym text-center'><div className='text-[#a0a0a0] text-xs uppercase'>Calories</div><div className='text-2xl font-bold text-white'>{diet.dailyCalories}</div></div>
          <div className='card-gym text-center'><div className='text-[#a0a0a0] text-xs uppercase'>Protein</div><div className='text-2xl font-bold text-white'>{diet.protein}g</div></div>
          <div className='card-gym text-center'><div className='text-[#a0a0a0] text-xs uppercase'>Carbs</div><div className='text-2xl font-bold text-white'>{diet.carbs}g</div></div>
        </div>
        <div className='space-y-4 max-w-3xl'>
          {diet.meals.map((m) => (
            <div key={m.name} className='card-gym flex items-center justify-between'>
              <div className='flex items-center gap-4'>
                <Apple className='w-5 h-5 text-[#ff6b35]' />
                <div>
                  <div className='text-white font-medium'>{m.name}</div>
                  <div className='text-[#a0a0a0] text-xs'>{m.time}</div>
                </div>
              </div>
              <div className='text-right'>
                <div className='text-white font-bold'>{m.calories} kcal</div>
                <div className='text-[#a0a0a0] text-xs'>P:{m.protein}g C:{m.carbs}g F:{m.fats}g</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

