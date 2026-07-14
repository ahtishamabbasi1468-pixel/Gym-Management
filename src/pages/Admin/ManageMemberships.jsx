import { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import Modal from '../../components/Modal';
import { useAdminData } from '../../hooks/useAdminData';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function ManageMemberships() {
  const { memberships, addMembership, updateMembership, deleteMembership } = useAdminData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMembership, setEditingMembership] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', period: '', features: '', popular: false });

  const openAdd = () => {
    setEditingMembership(null);
    setForm({ name: '', price: '', period: '', features: '', popular: false });
    setIsModalOpen(true);
  };

  const openEdit = (plan) => {
    setEditingMembership(plan);
    setForm({
      name: plan.name,
      price: String(plan.price),
      period: plan.period,
      features: plan.features.join('\n'),
      popular: plan.popular || false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      features: form.features.split('\n').map((f) => f.trim()).filter(Boolean),
    };
    if (editingMembership) {
      updateMembership({ ...editingMembership, ...payload });
    } else {
      addMembership({ ...payload, id: Date.now() });
    }
    setIsModalOpen(false);
  };

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <div className='flex items-center justify-between mb-8'>
          <h1 className='text-3xl font-black uppercase'>Manage <span className='text-gradient'>Memberships</span></h1>
          <button onClick={openAdd} className='btn-primary flex items-center gap-2'><Plus className='w-4 h-4' /> Add Plan</button>
        </div>
        <div className='grid md:grid-cols-3 gap-6 max-w-5xl'>
          {memberships.map((plan) => (
            <div key={plan.id} className={'card-gym ' + (plan.popular ? 'border-[#ff6b35]' : '')}>
              <div className='text-center mb-4'>
                <h3 className='text-lg font-bold text-white uppercase'>{plan.name}</h3>
                <div className='text-3xl font-black text-white mt-2'>Rs {plan.price}</div>
                <div className='text-[#a0a0a0] text-xs'>/ {plan.period}</div>
              </div>
              <ul className='space-y-2 mb-6'>
                {plan.features.map((f) => (
                  <li key={f} className='text-[#a0a0a0] text-xs'>{f}</li>
                ))}
              </ul>
              <div className='flex gap-2 pt-4 border-t border-[#2a2a2a]'>
                <button onClick={() => openEdit(plan)} className='flex-1 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white text-xs font-medium hover:border-[#ff6b35] transition-colors'><Edit className='w-3 h-3 inline mr-1' /> Edit</button>
                <button onClick={() => deleteMembership(plan.id)} className='flex-1 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white text-xs font-medium hover:border-red-500 transition-colors'><Trash2 className='w-3 h-3 inline mr-1' /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingMembership ? 'Edit Membership' : 'Add Membership'}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Plan Name</label>
            <input type='text' required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className='input-gym' />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Price (PKR)</label>
              <input type='number' required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className='input-gym' />
            </div>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Period</label>
              <select value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} className='input-gym'>
                <option>month</option>
                <option>quarter</option>
                <option>year</option>
              </select>
            </div>
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Features (one per line)</label>
            <textarea required value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} className='input-gym' rows={4} placeholder='Full gym access&#10;Personal trainer&#10;...' />
          </div>
          <label className='flex items-center gap-2 text-[#a0a0a0] text-sm cursor-pointer'>
            <input type='checkbox' checked={form.popular} onChange={(e) => setForm({ ...form, popular: e.target.checked })} className='w-4 h-4 accent-[#ff6b35]' />
            Mark as Popular
          </label>
          <button type='submit' className='btn-primary w-full'>{editingMembership ? 'Update' : 'Add'} Plan</button>
        </form>
      </Modal>
    </div>
  );
}

