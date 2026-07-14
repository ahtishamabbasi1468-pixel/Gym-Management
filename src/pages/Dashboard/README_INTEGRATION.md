This file tracks progress for backend integration of Dashboard/Admin screens.

- Auth wired to backend API client:
  - src/context/AuthContext.jsx
  - src/api/api.js

Pending (to be done):
- Replace src/pages/Dashboard/AdminDataContext.jsx mock/localStorage with backend calls.
- Integrate user/trainer Booking & Contact pages with backend.

Notes:
- Admin screens currently depend on AdminDataContext shape. When switching to backend, ensure the context provides the expected fields:
  - users: {id,name,email,phone,membership,status,joinDate,image?}
  - trainers: {id,name,role,experience,specialization,image,email,bio}
  - programs: {id,title,category,duration,price,trainer,description}
  - memberships: {id,title,price,duration,image_url}

