import PricingCard from '../components/PricingCard';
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
