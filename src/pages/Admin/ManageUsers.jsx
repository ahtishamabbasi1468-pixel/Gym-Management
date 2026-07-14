import { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import Modal from '../../components/Modal';
import { useAdminData } from '../../hooks/useAdminData';
import { Search, Edit, Trash2, Plus } from 'lucide-react';

export default function ManageUsers() {
  const { users, addUser, updateUser, deleteUser } = useAdminData();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', membership: 'Basic', status: 'Active' });

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingUser(null);
    setForm({ name: '', email: '', phone: '', membership: 'Basic', status: 'Active' });
    setIsModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, phone: user.phone, membership: user.membership, status: user.status });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({ ...editingUser, ...form });
    } else {
      addUser({ ...form, joinDate: new Date().toISOString().split('T')[0] });
    }
    setIsModalOpen(false);
  };

  return (
    <div className='flex min-h-screen bg-[#0a0a0a]'>
      <DashboardSidebar type='admin' />
      <main className='flex-1 p-8'>
        <div className='flex items-center justify-between mb-8'>
          <h1 className='text-3xl font-black uppercase'>Manage <span className='text-gradient'>Users</span></h1>
          <button onClick={openAdd} className='btn-primary flex items-center gap-2'><Plus className='w-4 h-4' /> Add User</button>
        </div>
        <div className='card-gym mb-6'>
          <div className='flex items-center gap-3'>
            <Search className='w-5 h-5 text-[#a0a0a0]' />
            <input type='text' placeholder='Search users...' value={search} onChange={(e) => setSearch(e.target.value)} className='bg-transparent text-white placeholder-[#a0a0a0] outline-none flex-1' />
          </div>
        </div>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-[#2a2a2a]'>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Name</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Email</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Membership</th>
                <th className='text-left text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Status</th>
                <th className='text-right text-[#a0a0a0] text-xs uppercase tracking-wider py-3 px-4'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className='border-b border-[#2a2a2a]/50 hover:bg-[#1a1a1a]'>
                  <td className='py-3 px-4'>
                    <div className='flex items-center gap-3'>
                      <img
                        src={u.image || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop'}
                        alt={u.name}
                        className='w-9 h-9 rounded-full object-cover border border-[#2a2a2a]'
                      />
                      <div>
                        <div className='text-white text-sm font-medium'>{u.name}</div>
                        {u.phone && <div className='text-[#555] text-xs'>{u.phone}</div>}
                      </div>
                    </div>
                  </td>
                  <td className='py-3 px-4 text-[#a0a0a0] text-sm'>{u.email}</td>
                  <td className='py-3 px-4 text-[#a0a0a0] text-sm'>{u.membership}</td>
                  <td className='py-3 px-4'><span className={'text-xs px-2 py-1 rounded-full ' + (u.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500')}>{u.status}</span></td>
                  <td className='py-3 px-4 text-right'>
                    <button onClick={() => openEdit(u)} className='text-[#a0a0a0] hover:text-[#ff6b35] mr-3'><Edit className='w-4 h-4 inline' /></button>
                    <button onClick={() => deleteUser(u.id)} className='text-[#a0a0a0] hover:text-red-500'><Trash2 className='w-4 h-4 inline' /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingUser ? 'Edit User' : 'Add User'}>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Name</label>
            <input type='text' required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className='input-gym' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Email</label>
            <input type='email' required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className='input-gym' />
          </div>
          <div>
            <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Phone</label>
            <input type='text' value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className='input-gym' />
          </div>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Membership</label>
              <select value={form.membership} onChange={(e) => setForm({ ...form, membership: e.target.value })} className='input-gym'>
                <option>Basic</option>
                <option>Premium</option>
                <option>Elite</option>
              </select>
            </div>
            <div>
              <label className='text-[#a0a0a0] text-xs uppercase block mb-1'>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className='input-gym'>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
          <button type='submit' className='btn-primary w-full'>{editingUser ? 'Update' : 'Add'} User</button>
        </form>
      </Modal>
    </div>
  );
}

