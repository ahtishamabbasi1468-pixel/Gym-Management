import { useState } from 'react';
import { trainers, programs, timeSlots } from '../data/mockData';
import { Calendar, Clock, User, CheckCircle } from 'lucide-react';

export default function Booking() {
  const [step, setStep] = useState(1);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => { setConfirmed(false); setStep(1); setSelectedTrainer(null); setSelectedProgram(null); setSelectedDate(''); setSelectedTime(''); }, 3000);
  };

  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym max-w-4xl'>
          <div className='text-center mb-12'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Reservations</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Book a <span className='text-gradient'>Session</span></h1>
          </div>

          {confirmed ? (
            <div className='card-gym text-center py-16'>
              <CheckCircle className='w-16 h-16 text-green-500 mx-auto mb-6' />
              <h2 className='text-2xl font-bold text-white uppercase mb-2'>Booking Confirmed!</h2>
              <p className='text-[#a0a0a0]'>See you at the gym!</p>
            </div>
          ) : (
            <div className='space-y-8'>
              {step === 1 && (
                <div>
                  <h2 className='text-xl font-bold text-white uppercase mb-6 flex items-center gap-2'><User className='w-5 h-5 text-[#ff6b35]' /> Select Trainer</h2>
                  <div className='grid sm:grid-cols-2 gap-4'>
                    {trainers.map((t) => (
                      <button key={t.id} onClick={() => setSelectedTrainer(t)} className={'card-gym text-left flex items-center gap-4 ' + (selectedTrainer?.id === t.id ? 'border-[#ff6b35]' : '')}>
                        <img src={t.image} alt={t.name} className='w-14 h-14 rounded-full object-cover' />
                        <div>
                          <div className='text-white font-medium'>{t.name}</div>
                          <div className='text-[#a0a0a0] text-xs'>{t.role}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className='mt-6 text-right'>
                    <button onClick={() => selectedTrainer && setStep(2)} className={'btn-primary ' + (!selectedTrainer && 'opacity-50 cursor-not-allowed')} disabled={!selectedTrainer}>Next</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className='text-xl font-bold text-white uppercase mb-6'>Select Program</h2>
                  <div className='grid sm:grid-cols-2 gap-4'>
                    {programs.map((p) => (
                      <button key={p.id} onClick={() => setSelectedProgram(p)} className={'card-gym text-left ' + (selectedProgram?.id === p.id ? 'border-[#ff6b35]' : '')}>
                        <div className='text-white font-medium'>{p.title}</div>
                        <div className='text-[#a0a0a0] text-xs'>{p.duration} &middot; {p.price}</div>
                      </button>
                    ))}
                  </div>
                  <div className='mt-6 flex justify-between'>
                    <button onClick={() => setStep(1)} className='btn-secondary'>Back</button>
                    <button onClick={() => selectedProgram && setStep(3)} className={'btn-primary ' + (!selectedProgram && 'opacity-50 cursor-not-allowed')} disabled={!selectedProgram}>Next</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className='text-xl font-bold text-white uppercase mb-6 flex items-center gap-2'><Calendar className='w-5 h-5 text-[#ff6b35]' /> Pick Date & Time</h2>
                  <div className='mb-6'>
                    <label className='text-[#a0a0a0] text-sm mb-2 block'>Date</label>
                    <input type='date' value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className='input-gym w-auto' />
                  </div>
                  <div className='mb-6'>
                    <label className='text-[#a0a0a0] text-sm mb-2 block'>Time Slot</label>
                    <div className='grid grid-cols-3 sm:grid-cols-5 gap-3'>
                      {timeSlots.map((time) => (
                        <button key={time} onClick={() => setSelectedTime(time)} className={'py-2 px-3 rounded-lg text-sm border transition-all ' + (selectedTime === time ? 'bg-[#ff6b35] text-white border-[#ff6b35]' : 'bg-[#1a1a1a] text-[#a0a0a0] border-[#2a2a2a] hover:border-[#ff6b35]')}>
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className='mt-6 flex justify-between'>
                    <button onClick={() => setStep(2)} className='btn-secondary'>Back</button>
                    <button onClick={() => selectedDate && selectedTime && handleConfirm()} className={'btn-primary ' + (!(selectedDate && selectedTime) && 'opacity-50 cursor-not-allowed')} disabled={!(selectedDate && selectedTime)}>Confirm Booking</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
