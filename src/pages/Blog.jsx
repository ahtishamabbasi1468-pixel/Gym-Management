import { blogPosts } from '../data/mockData';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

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
                  <ImageWithFallback src={post.image} alt={post.title} className='w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110' />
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
