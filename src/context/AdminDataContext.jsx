import { createContext } from 'react';

// Context used by AdminDataProvider
export const AdminDataContext = createContext(null);

export default AdminDataContext;

// Re-export provider so imports like:
//   import { AdminDataProvider } from './context/AdminDataContext.jsx'
// keep working.
export { AdminDataProvider } from '../pages/Dashboard/AdminDataContext.jsx';

