import TrainerCard from '../components/TrainerCard';
import { trainers } from '../data/mockData';

export default function Trainers() {
  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Expert Team</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Our <span className='text-gradient'>Trainers</span></h1>
            <p className='text-[#a0a0a0] max-w-2xl mx-auto'>Certified professionals dedicated to your success.</p>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8'>
            {trainers.map((t, i) => (
              <TrainerCard key={t.id} trainer={t} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
