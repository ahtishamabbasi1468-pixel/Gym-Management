import { createContext, useCallback, useEffect, useState } from 'react';
import { clearSession, getSession, loginSimple, setSession, signupSimple } from '../utils/simpleAuthStore';

export const AuthContext = createContext(null);


function pickSafeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    image_url: user.image_url,
  };
}


export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);



  // Restore session on mount (simple/local auth)
  useEffect(() => {
    const storedUser = getSession();
    if (storedUser) setCurrentUser(storedUser);
  }, []);

  // Persist current user
  useEffect(() => {
    setSession(currentUser);
  }, [currentUser]);

  const login = useCallback(async (email, password) => {
    const result = loginSimple({ email, password });
    if (!result.success) return result;
    const safeUser = pickSafeUser(result.user);
    setCurrentUser(safeUser);
    return { success: true, role: safeUser?.role, message: 'Login successful!' };
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setCurrentUser(null);
  }, []);

  const signup = useCallback(async (data) => {
    const result = signupSimple({
      name: data?.name,
      email: data?.email,
      password: data?.password,
      phone: data?.phone,
      role: data?.role,
    });

    if (!result.success) return result;

    const safeUser = pickSafeUser(result.user);
    setCurrentUser(safeUser);
    return { success: true, role: safeUser?.role, user: safeUser };
  }, []);



  // Profile update API not implemented yet; keep a local-only fallback.
  const updateProfile = useCallback((updates) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);


  const isAuthenticated = !!currentUser;
  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated,
        isAdmin,
        login,
        logout,
        signup,
        updateProfile,
        allUsers: [],

      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

