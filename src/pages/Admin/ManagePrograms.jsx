import { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import Modal from '../../components/Modal';
import { useAdminData } from '../../hooks/useAdminData';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function ManagePrograms() {
  const { programs, addProgram, updateProgram, deleteProgram } = useAdminData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [form, setForm] = useState({ title: '', category: '', duration: '', price: '', trainer: '', description: '' });

  const openAdd = () => {
    setEditingProgram(null);
    setForm({ title: '', category: '', duration: '', price: '', trainer: '', description: '' });
    setIsModalOpen(true);
  };

  const openEdit = (program) => {
    setEditingProgram(program);
    setForm({
      title: program.title,
      category: program.category,
      duration: program.duration,
      price: program.price,
      trainer: program.trainer,
      description: program.description,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProgram) {
      updateProgram({ ...editingProgram, ...form });
    } else {
      addProgram({ ...form, id: Date.now() });
    }
    setIsModalOpen(false);
  };

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <div className='flex items-center justify-between mb-8'>
          <h1 className='text-3xl font-black uppercase'>Manage <span className='text-gradient'>Programs</span></h1>
          <button onClick={openAdd} className='btn-primary flex items-center gap-2'><Plus className='w-4 h-4' /> Add Program</button>
        </div>
        <div className='space-y-4 max-w-4xl'>
          {programs.map((p) => (
            <div key={p.id} className='card-gym flex items-center justify-between'>
              <div>
                <div className='text-white font-bold'>{p.title}</div>
                <div className='text-[#a0a0a0] text-xs'>{p.category} &middot; {p.duration} &middot; {p.price} &middot; Trainer: {p.trainer}</div>
              </div>
              <div className='flex gap-2'>
                <button onClick={() => openEdit(p)} className='p-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#a0a0a0] hover:text-[#ff6b35] hover:border-[#ff6b35] transition-colors'><Edit className='w-4 h-4' /></button>
                <button onClick={() => deleteProgram(p.id)} className='p-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-[#a0a0a0] hover:text-red-500 hover:border-red-500 transition-colors'><Trash2 className='w-4 h-4' /></button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingProgram ? 'Edit Program' : 'Add Program'}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Title</label>
            <input type='text' required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className='input-gym' />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className='input-gym'>
                <option>Weight Training</option>
                <option>Cardio</option>
                <option>Personal Training</option>
                <option>CrossFit</option>
                <option>Yoga</option>
                <option>Zumba</option>
              </select>
            </div>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Duration</label>
              <input type='text' required value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className='input-gym' placeholder='e.g. 45 min' />
            </div>
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Price</label>
              <input type='text' required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className='input-gym' placeholder='e.g. Rs 500/session' />
            </div>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Trainer Name</label>
              <input type='text' required value={form.trainer} onChange={(e) => setForm({ ...form, trainer: e.target.value })} className='input-gym' />
            </div>
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className='input-gym' rows={3} />
          </div>
          <button type='submit' className='btn-primary w-full'>{editingProgram ? 'Update' : 'Add'} Program</button>
        </form>
      </Modal>
    </div>
  );
}

