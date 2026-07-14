import { galleryImages } from '../data/mockData';
import ImageWithFallback from '../components/ImageWithFallback';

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
                <ImageWithFallback src={img.src} alt={img.caption} className='w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110' />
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
