import { useEffect, useMemo, useState, useCallback } from 'react';
import { api } from '../../api/api.js';
import AdminDataContext from '../../context/AdminDataContext.jsx';



function normalizeTrainer(t) {
  // Backend shape: { id, experience, specialization, bio, PersonalDetails: {name,email,phone,image_url} }
  const personal = t?.PersonalDetails || {};
  return {
    id: t.id,
    name: personal.name ?? t.name ?? '',
    email: personal.email ?? undefined,
    image: personal.image_url ?? t.image ?? '',
    role: 'trainer',
    experience: t.experience ?? '',
    bio: t.bio ?? '',
    specialization: Array.isArray(t.specialization)
      ? t.specialization
      : t.specialization
        ? [t.specialization]
        : [],
  };
}

function normalizeProgram(p) {
  // Backend shape: { id, title, duration, price, image_url }
  return {
    id: p.id,
    title: p.title,
    category: p.category ?? 'General',
    duration: p.duration,
    price: p.price,
    trainer: p.trainer ?? '—',
    description: p.description ?? '',
  };
}

function normalizeMembership(m) {
  // Backend shape: MembershipPlan { id, title, price, duration, image_url }
  return {
    id: m.id,
    name: m.title,
    price: m.price,
    period: m.duration,
    features: m.features ?? (m.title ? [`${m.title} membership`] : []),
    popular: Boolean(m.popular),
  };
}

function normalizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    membership: u.membership ?? '—',
    status: u.status ?? 'Active',
    joinDate: u.created_at ? new Date(u.created_at).toISOString().split('T')[0] : undefined,
    image: u.image_url ?? undefined,
    role: u.role,
  };
}

export function AdminDataProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [memberships, setMemberships] = useState([]);

  const loadAll = useCallback(async () => {
    const [usersRes, trainersRes, programsRes, membershipsRes] = await Promise.all([
      api.admin.users.list(),
      api.trainers.list(),
      api.programs.list(),
      api.memberships.list(),
    ]);

    setUsers((usersRes || []).map(normalizeUser));
    setTrainers((trainersRes || []).map(normalizeTrainer));
    setPrograms((programsRes || []).map(normalizeProgram));
    setMemberships((membershipsRes || []).map(normalizeMembership));
  }, []);

  useEffect(() => {
    loadAll().catch(() => {
      // keep previous state; UI will show empty if backend is unreachable
    });
  }, [loadAll]);

  const deleteUser = useCallback(
    async (id) => {
      await api.admin.users.delete(id);
      await loadAll();
    },
    [loadAll]
  );

  const updateTrainer = useCallback(
    async (trainer) => {
      // Trainer update endpoint: PUT /api/trainers/{id} expects TrainerData: experience/specialization/bio
      const payload = {
        experience: trainer.experience,
        specialization: Array.isArray(trainer.specialization)
          ? trainer.specialization.join(', ')
          : trainer.specialization,
        bio: trainer.bio,
      };
      await api.trainers.updateProfile(trainer.id, payload);
      await loadAll();
    },
    [loadAll]
  );

  const deleteTrainer = useCallback(
    async (id) => {
      // Backend delete trainer isn't provided separately; try deleting via user delete
      await api.admin.users.delete(id);
      await loadAll();
    },
    [loadAll]
  );

  const addTrainer = useCallback(async () => {
    throw new Error('Add Trainer is not supported via this admin CRUD. Use Trainer Signup instead.');
  }, []);

  const addProgram = useCallback(
    async (program) => {
      const payload = {
        title: program.title,
        duration: program.duration,
        price: program.price,
        image_url: program.image_url ?? program.image ?? undefined,
      };
      await api.programs.create(payload);
      await loadAll();
    },
    [loadAll]
  );

  const updateProgram = useCallback(
    async (program) => {
      const payload = {
        title: program.title,
        duration: program.duration,
        price: program.price,
        image_url: program.image_url ?? program.image ?? undefined,
      };
      await api.programs.update(program.id, payload);
      await loadAll();
    },
    [loadAll]
  );

  const deleteProgram = useCallback(
    async (id) => {
      await api.programs.delete(id);
      await loadAll();
    },
    [loadAll]
  );

  const addMembership = useCallback(
    async (membership) => {
      const payload = {
        title: membership.name,
        price: membership.price,
        duration: membership.period,
        image_url: membership.image_url ?? undefined,
      };
      await api.memberships.create(payload);
      await loadAll();
    },
    [loadAll]
  );

  const updateMembership = useCallback(
    async (membership) => {
      const payload = {
        title: membership.name,
        price: membership.price,
        duration: membership.period,
        image_url: membership.image_url ?? undefined,
      };
      await api.memberships.update(membership.id, payload);
      await loadAll();
    },
    [loadAll]
  );

  const deleteMembership = useCallback(
    async (id) => {
      await api.memberships.delete(id);
      await loadAll();
    },
    [loadAll]
  );

  // Keep compatibility with existing UI: ManageUsers uses addUser/updateUser, but backend only supports delete.
  const addUser = useCallback(async () => {
    throw new Error('Create user is not supported in admin endpoints. Use signup instead.');
  }, []);

  const updateUser = useCallback(async () => {
    throw new Error('Update user is not supported in admin endpoints.');
  }, []);

  const value = useMemo(
    () => ({
      users,
      trainers,
      programs,
      memberships,
      addUser,
      updateUser,
      deleteUser,
      addTrainer,
      updateTrainer,
      deleteTrainer,
      addProgram,
      updateProgram,
      deleteProgram,
      addMembership,
      updateMembership,
      deleteMembership,
    }),
    [
      users,
      trainers,
      programs,
      memberships,
      addUser,
      updateUser,
      deleteUser,
      addTrainer,
      updateTrainer,
      deleteTrainer,
      addProgram,
      updateProgram,
      deleteProgram,
      addMembership,
      updateMembership,
      deleteMembership,
    ]
  );

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
}

