import { Award, Target, Eye, Heart } from 'lucide-react';

const achievements = [
  { year: '2024', title: 'Best Gym Award', org: 'Fitness Magazine' },
  { year: '2023', title: 'Top Trainer Team', org: 'National Fitness Awards' },
  { year: '2022', title: 'Community Champion', org: 'City Health Board' },
  { year: '2021', title: 'Excellence in Fitness', org: 'IFBB Affiliate' },
];

const certifications = ['NASM Certified', 'ACE Approved', 'CrossFit Affiliate', 'Yoga Alliance'];

export default function About() {
  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Our Story</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>About <span className='text-gradient'>IronPulse</span></h1>
          </div>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div className='rounded-2xl overflow-hidden'>
              <img src='https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=600&fit=crop' alt='Gym' className='w-full object-cover' />
            </div>
            <div>
              <h2 className='text-3xl font-black uppercase mb-4'>From Garage to Greatness</h2>
              <p className='text-[#a0a0a0] leading-relaxed mb-4'>IronPulse began in 2015 when founder Ahtisham Abbasi converted his garage into a training space. Today we span 15,000 sq ft with 50+ trainers and 15,000 members.</p>
              <p className='text-[#a0a0a0] leading-relaxed'>Our philosophy: every person deserves world-class coaching and a community that believes in them.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='section-padding bg-[#111]'>
        <div className='container-gym'>
          <div className='grid md:grid-cols-3 gap-8'>
            <div className='card-gym text-center'>
              <Target className='w-10 h-10 text-[#ff6b35] mx-auto mb-4' />
              <h3 className='text-xl font-bold text-white uppercase mb-2'>Mission</h3>
              <p className='text-[#a0a0a0] text-sm'>Empower every individual to achieve peak physical and mental potential.</p>
            </div>
            <div className='card-gym text-center'>
              <Eye className='w-10 h-10 text-[#ff6b35] mx-auto mb-4' />
              <h3 className='text-xl font-bold text-white uppercase mb-2'>Vision</h3>
              <p className='text-[#a0a0a0] text-sm'>Become the most trusted fitness brand globally.</p>
            </div>
            <div className='card-gym text-center'>
              <Heart className='w-10 h-10 text-[#ff6b35] mx-auto mb-4' />
              <h3 className='text-xl font-bold text-white uppercase mb-2'>Values</h3>
              <p className='text-[#a0a0a0] text-sm'>Integrity, excellence, inclusivity, relentless progress.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-12'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Recognition</span>
            <h2 className='text-4xl font-black uppercase'>Awards</h2>
          </div>
          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {achievements.map((a) => (
              <div key={a.title} className='card-gym text-center'>
                <Award className='w-8 h-8 text-[#ff6b35] mx-auto mb-3' />
                <div className='text-[#ff6b35] font-bold text-lg'>{a.year}</div>
                <div className='text-white font-medium text-sm'>{a.title}</div>
                <div className='text-[#a0a0a0] text-xs'>{a.org}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='section-padding bg-[#111]'>
        <div className='container-gym'>
          <div className='text-center mb-12'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Standards</span>
            <h2 className='text-4xl font-black uppercase'>Certifications</h2>
          </div>
          <div className='flex flex-wrap justify-center gap-4'>
            {certifications.map((c) => (
              <div key={c} className='px-6 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-white font-medium text-sm hover:border-[#ff6b35] transition-colors'>{c}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
