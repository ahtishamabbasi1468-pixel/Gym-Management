import { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import Modal from '../../components/Modal';
import { useAdminData } from '../../hooks/useAdminData';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function ManageTrainers() {
  const { trainers, addTrainer, updateTrainer, deleteTrainer } = useAdminData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', experience: '', specialization: '', image: '', bio: '' });

  const openAdd = () => {
    setEditingTrainer(null);
    setForm({ name: '', role: '', experience: '', specialization: '', image: '', bio: '' });
    setIsModalOpen(true);
  };

  const openEdit = (trainer) => {
    setEditingTrainer(trainer);
    setForm({
      name: trainer.name,
      role: trainer.role,
      experience: trainer.experience,
      specialization: trainer.specialization.join(', '),
      image: trainer.image,
      bio: trainer.bio || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      specialization: form.specialization.split(',').map((s) => s.trim()).filter(Boolean),
    };
    if (editingTrainer) {
      updateTrainer({ ...editingTrainer, ...payload });
    } else {
      addTrainer({ ...payload, id: Date.now() });
    }
    setIsModalOpen(false);
  };

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <div className='flex items-center justify-between mb-8'>
          <h1 className='text-3xl font-black uppercase'>Manage <span className='text-gradient'>Trainers</span></h1>
          <button onClick={openAdd} className='btn-primary flex items-center gap-2'><Plus className='w-4 h-4' /> Add Trainer</button>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {trainers.map((t) => (
            <div key={t.id} className='card-gym'>
              <div className='flex items-center gap-4 mb-4'>
                <img src={t.image} alt={t.name} className='w-14 h-14 rounded-full object-cover' />
                <div>
                  <div className='text-white font-bold'>{t.name}</div>
                  <div className='text-[#ff6b35] text-xs'>{t.role}</div>
                  {t.email && <div className='text-[#555] text-xs'>{t.email}</div>}
                </div>
              </div>
              <div className='text-[#a0a0a0] text-sm mb-2'>{t.experience} experience</div>
              {t.bio && <div className='text-[#555] text-xs mb-4 line-clamp-2'>{t.bio}</div>}
              <div className='flex gap-2 mb-2 flex-wrap'>
                {t.specialization.slice(0, 3).map((s) => (
                  <span key={s} className='text-xs bg-[#1a1a1a] text-[#a0a0a0] px-2 py-1 rounded-full'>{s}</span>
                ))}
              </div>
              {t.certifications?.length > 0 && (
                <div className='flex gap-1 mb-4 flex-wrap'>
                  {t.certifications.slice(0, 2).map((c) => (
                    <span key={c} className='text-xs bg-[#ff6b35]/10 text-[#ff6b35] px-2 py-0.5 rounded-full'>{c}</span>
                  ))}
                  {t.certifications.length > 2 && <span className='text-xs text-[#555]'>+{t.certifications.length - 2}</span>}
                </div>
              )}
              <div className='flex gap-2 pt-4 border-t border-[#2a2a2a]'>
                <button onClick={() => openEdit(t)} className='flex-1 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white text-xs font-medium hover:border-[#ff6b35] transition-colors'><Edit className='w-3 h-3 inline mr-1' /> Edit</button>
                <button onClick={() => deleteTrainer(t.id)} className='flex-1 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white text-xs font-medium hover:border-red-500 transition-colors'><Trash2 className='w-3 h-3 inline mr-1' /> Remove</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingTrainer ? 'Edit Trainer' : 'Add Trainer'}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Name</label>
            <input type='text' required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className='input-gym' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Role</label>
            <input type='text' required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className='input-gym' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Experience</label>
            <input type='text' required value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className='input-gym' placeholder='e.g. 8+ years' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Specializations (comma separated)</label>
            <input type='text' required value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className='input-gym' placeholder='Fat Loss, Bodybuilding, Rehab' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Image URL</label>
            <input type='url' value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className='input-gym' placeholder='https://...' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Bio</label>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} className='input-gym' rows={3} />
          </div>
          <button type='submit' className='btn-primary w-full'>{editingTrainer ? 'Update' : 'Add'} Trainer</button>
        </form>
      </Modal>
    </div>
  );
}

