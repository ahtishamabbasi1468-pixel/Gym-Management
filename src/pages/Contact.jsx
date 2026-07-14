import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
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
                    <div className='text-[#a0a0a0] text-sm'>Rawalpindi, Punjab<br/>Pakistan</div>





                  </div>
                </div>
                <div className='flex items-start gap-4'>
                  <Phone className='w-6 h-6 text-[#ff6b35] shrink-0' />
                  <div>
                    <div className='text-white font-medium'>Phone</div>
                    <div className='text-[#a0a0a0] text-sm'>+92 300 1234567</div>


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
                  src='https://www.google.com/maps?q=Rawalpindi%2C%20Punjab%2C%20Pakistan&output=embed'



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
