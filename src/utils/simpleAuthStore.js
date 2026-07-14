const USERS_KEY = 'gym_simple_users_v1';
const SESSION_KEY = 'gym_simple_session_v1';

function loadUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveUsers(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setSession(user) {
  if (!user) {
    window.localStorage.removeItem(SESSION_KEY);
    return;
  }
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSession() {
  window.localStorage.removeItem(SESSION_KEY);
}

export function signupSimple({ name, email, password, phone, role }) {
  const users = loadUsers();
  const normalizedEmail = String(email || '').trim().toLowerCase();

  if (!normalizedEmail || !password) {
    return { success: false, message: 'Email and password are required' };
  }

  if (users.some((u) => String(u.email).trim().toLowerCase() === normalizedEmail)) {
    return { success: false, message: 'Email already exists' };
  }

  const user = {
    id: Date.now(),
    name: String(name || '').trim(),
    email: normalizedEmail,
    phone: String(phone || '').trim(),
    role: role || 'user',
    password, // stored only for demo/simple local auth
  };

  users.push(user);
  saveUsers(users);

  // return safe user
  const { password: _pw, ...safeUser } = user;
  return { success: true, user: safeUser };
}

export function loginSimple({ email, password }) {
  const users = loadUsers();
  const normalizedEmail = String(email || '').trim().toLowerCase();

  const user = users.find(
    (u) => String(u.email).trim().toLowerCase() === normalizedEmail && u.password === password
  );

  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }

  const { password: _pw, ...safeUser } = user;
  return { success: true, user: safeUser };
}

