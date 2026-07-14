import { useContext } from 'react';
import AdminDataContext from '../context/AdminDataContext.jsx';


export function useAdminData() {
  const context = useContext(AdminDataContext);
  if (!context) throw new Error('useAdminData must be used within AdminDataProvider');
  return context;
}

