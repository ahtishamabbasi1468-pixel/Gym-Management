const fs = require('fs');

const pages = {
  'src/pages/About.jsx': `import { Award, Target, Eye, Heart } from 'lucide-react';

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
              <p className='text-[#a0a0a0] leading-relaxed mb-4'>IronPulse began in 2015 when founder Alex Steele converted his garage into a training space. Today we span 15,000 sq ft with 50+ trainers and 15,000 members.</p>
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
`,

  'src/pages/Services.jsx': `import ProgramCard from '../components/ProgramCard';
import { programs } from '../data/mockData';

export default function Services() {
  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>What We Offer</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Our <span className='text-gradient'>Programs</span></h1>
            <p className='text-[#a0a0a0] max-w-2xl mx-auto'>Scientifically designed programs for every fitness level and goal.</p>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8'>
            {programs.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
`,

  'src/pages/Membership.jsx': `import PricingCard from '../components/PricingCard';
import { membershipPlans } from '../data/mockData';
import { Check, Gift } from 'lucide-react';

export default function Membership() {
  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Pricing</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Membership <span className='text-gradient'>Plans</span></h1>
            <p className='text-[#a0a0a0] max-w-2xl mx-auto'>Flexible options that fit your lifestyle. No hidden fees, cancel anytime.</p>
          </div>
          <div className='grid md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
            {membershipPlans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className='section-padding bg-[#111]'>
        <div className='container-gym'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div>
              <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Special Offer</span>
              <h2 className='text-4xl font-black uppercase mb-6'>New Member <span className='text-gradient'>Discount</span></h2>
              <p className='text-[#a0a0a0] leading-relaxed mb-6'>Sign up this month and get 20% off your first quarterly membership plus a free personal training session.</p>
              <ul className='space-y-3'>
                {['20% off first quarter', 'Free PT session', 'Free body composition scan', 'Complimentary gym bag'].map((item) => (
                  <li key={item} className='flex items-center gap-3 text-[#a0a0a0] text-sm'>
                    <Check className='w-5 h-5 text-[#ff6b35]' /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className='card-gym text-center py-12'>
              <Gift className='w-16 h-16 text-[#ff6b35] mx-auto mb-6' />
              <div className='text-6xl font-black text-gradient mb-2'>20%</div>
              <div className='text-white font-medium uppercase tracking-wider mb-6'>Off First Quarter</div>
              <a href='/booking' className='btn-primary'>Claim Offer</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,

  'src/pages/Trainers.jsx': `import TrainerCard from '../components/TrainerCard';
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
`,

  'src/pages/Gallery.jsx': `import { galleryImages } from '../data/mockData';
import { useState } from 'react';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? galleryImages : galleryImages.filter((i) => i.type === filter);

  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Visual Tour</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Photo <span className='text-gradient'>Gallery</span></h1>
          </div>
          <div className='flex justify-center gap-3 mb-10'>
            {['all', 'gym', 'transformation'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={'px-5 py-2 rounded-full text-sm font-medium uppercase tracking-wider transition-all ' + (filter === f ? 'bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] text-white' : 'bg-[#1a1a1a] text-[#a0a0a0] border border-[#2a2a2a] hover:border-[#ff6b35]')}
              >
                {f}
              </button>
            ))}
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {filtered.map((img) => (
              <div key={img.id} className='rounded-xl overflow-hidden group'>
                <img src={img.src} alt={img.caption} className='w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110' />
                <div className='p-4 bg-[#111] border-x border-b border-[#2a2a2a]'>
                  <p className='text-white text-sm font-medium'>{img.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
`,

  'src/pages/Contact.jsx': `import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Get In Touch</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Contact <span className='text-gradient'>Us</span></h1>
          </div>
          <div className='grid lg:grid-cols-2 gap-12'>
            <div>
              <h2 className='text-2xl font-bold text-white uppercase mb-6'>Visit Our Gym</h2>
              <div className='space-y-5 mb-10'>
                <div className='flex items-start gap-4'>
                  <MapPin className='w-6 h-6 text-[#ff6b35] shrink-0' />
                  <div>
                    <div className='text-white font-medium'>Address</div>
                    <div className='text-[#a0a0a0] text-sm'>123 Fitness Avenue, Downtown<br/>New York, NY 10001</div>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <Phone className='w-6 h-6 text-[#ff6b35] shrink-0' />
                  <div>
                    <div className='text-white font-medium'>Phone</div>
                    <div className='text-[#a0a0a0] text-sm'>+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <Mail className='w-6 h-6 text-[#ff6b35] shrink-0' />
                  <div>
                    <div className='text-white font-medium'>Email</div>
                    <div className='text-[#a0a0a0] text-sm'>info@ironpulse.com</div>
                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <Clock className='w-6 h-6 text-[#ff6b35] shrink-0' />
                  <div>
                    <div className='text-white font-medium'>Hours</div>
                    <div className='text-[#a0a0a0] text-sm'>Mon-Fri: 5AM-11PM<br/>Sat-Sun: 6AM-10PM</div>
                  </div>
                </div>
              </div>
              <div className='rounded-xl overflow-hidden border border-[#2a2a2a]'>
                <iframe
                  src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2!2d-73.98!3d40.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzAwLjAiTiA3M8KwNTgnNDguMCJX!5e0!3m2!1sen!2sus!4v1'
                  width='100%'
                  height='250'
                  style={{ border: 0 }}
                  allowFullScreen=''
                  loading='lazy'
                  referrerPolicy='no-referrer-when-downgrade'
                  title='Gym Location'
                />
              </div>
            </div>
            <div className='card-gym'>
              <h2 className='text-2xl font-bold text-white uppercase mb-6'>Send a Message</h2>
              <form onSubmit={handleSubmit} className='space-y-5'>
                <div>
                  <label className='text-[#a0a0a0] text-sm mb-2 block'>Name</label>
                  <input type='text' value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className='input-gym' required />
                </div>
                <div>
                  <label className='text-[#a0a0a0] text-sm mb-2 block'>Email</label>
                  <input type='email' value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className='input-gym' required />
                </div>
                <div>
                  <label className='text-[#a0a0a0] text-sm mb-2 block'>Message</label>
                  <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} rows='5' className='input-gym resize-none' required />
                </div>
                <button type='submit' className='btn-primary w-full flex items-center justify-center gap-2'>
                  <Send className='w-4 h-4' /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,

  'src/pages/Blog.jsx': `import { blogPosts } from '../data/mockData';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function Blog() {
  return (
    <div className='pt-20'>
      <section className='section-padding bg-[#0a0a0a]'>
        <div className='container-gym'>
          <div className='text-center mb-16'>
            <span className='text-[#ff6b35] text-sm font-bold uppercase tracking-wider mb-4 block'>Knowledge Hub</span>
            <h1 className='text-5xl md:text-6xl font-black uppercase mb-6'>Fitness <span className='text-gradient'>Blog</span></h1>
          </div>
          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8'>
            {blogPosts.map((post) => (
              <article key={post.id} className='card-gym group'>
                <div className='rounded-xl overflow-hidden mb-5'>
                  <img src={post.image} alt={post.title} className='w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110' />
                </div>
                <div className='flex items-center gap-4 mb-3'>
                  <span className='text-xs bg-[#ff6b35]/10 text-[#ff6b35] px-3 py-1 rounded-full font-medium uppercase'>{post.category}</span>
                  <span className='text-[#a0a0a0] text-xs flex items-center gap-1'><Calendar className='w-3 h-3' /> {post.date}</span>
                </div>
                <h3 className='text-lg font-bold text-white mb-3 leading-snug'>{post.title}</h3>
                <p className='text-[#a0a0a0] text-sm leading-relaxed mb-4'>{post.excerpt}</p>
                <div className='flex items-center justify-between pt-4 border-t border-[#2a2a2a]'>
                  <span className='text-[#a0a0a0] text-xs'>By {post.author}</span>
                  <span className='text-[#a0a0a0] text-xs flex items-center gap-1'><Clock className='w-3 h-3' /> {post.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
`,

  'src/pages/Booking.jsx': `import { useState } from 'react';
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
`,
};

for (const [file, content] of Object.entries(pages)) {
  fs.writeFileSync(file, content);
  console.log('Created:', file);
}

console.log('All pages created!');

