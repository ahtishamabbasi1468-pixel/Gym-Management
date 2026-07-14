// Local mock data used by pages that are not fully integrated with backend yet.
// Backend integration will replace these values page-by-page.

export const timeSlots = [
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '16:00',
  '17:00',
  '18:00',
];

export const trainers = [
  {
    id: 1,
    name: 'Ahtisham',
    role: 'trainer',
    experience: '8+ years',
    specialization: ['Fat Loss', 'Bodybuilding', 'Rehab'],
    bio: 'Strong coaching for results.',
    image: 'https://images.unsplash.com/photo-1500679462260-1c3b6e0c2c1f?w=200&h=200&fit=crop',
    email: 'ahtisham@example.com',
    phone: '+92 300 1234567',
  },
  {
    id: 2,
    name: 'Ali Khan',
    role: 'trainer',
    experience: '5+ years',
    specialization: ['Strength', 'Mobility'],
    bio: 'Movement first, then strength.',
    image: 'https://images.unsplash.com/photo-1520975916090-3105956dac38?w=200&h=200&fit=crop',
    email: 'ali@example.com',
    phone: '+92 300 1234567',
  },
  {
    id: 3,
    name: 'Hammad',
    role: 'trainer',
    experience: '10+ years',
    specialization: ['Rehab', 'Performance'],
    bio: 'Train smart and recover well.',
    image: 'https://images.unsplash.com/photo-1549833349-6a8fe54e7f93?w=200&h=200&fit=crop',
    email: 'hammad@example.com',
    phone: '+92 300 1234567',
  },
];

export const programs = [
  {
    id: 1,
    title: 'Fat Loss Program',
    duration: '4 Weeks',
    price: 1500,
    image_url: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b47?w=600&h=400&fit=crop',
    category: 'Weight Loss',
    trainer: 'Ahtisham',
    description: 'A structured plan to burn fat and build lean muscle.',
    features: ['Weekly training plan', 'Nutrition guidance', 'Progress check-ins'],
    icon: 'Flame',
    trainer_id: 1,
  },
  {
    id: 2,
    title: 'Strength Builder',
    duration: '6 Weeks',
    price: 2000,
    image_url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&h=400&fit=crop',
    category: 'Strength',
    trainer: 'Hammad',
    description: 'Progressive overload focusing on major lifts.',
    features: ['Compound lift coaching', 'Strength tracking', 'Form correction'],
    icon: 'Dumbbell',
    trainer_id: 3,
  },
  {
    id: 3,
    title: 'Mobility & Core',
    duration: '3 Weeks',
    price: 1500,
    image_url: 'https://images.unsplash.com/photo-1517964603305-7a61f74f5f5b?w=600&h=400&fit=crop',
    category: 'Mobility',
    trainer: 'Sara Khan',
    description: 'Improve mobility, balance, and core stability.',
    features: ['Core stability work', 'Mobility drills', 'Recovery routines'],
    icon: 'Heart',
    trainer_id: 2,
  },
];

export const membershipPlans = [
  {
    id: 1,
    title: 'Basic',
    price: 1500,
    duration: '1 Month',
    image_url: 'https://images.unsplash.com/photo-1526401485004-2aa7f3b39c5a?w=600&h=400&fit=crop',
    popular: false,
    features: ['Gym access', 'Basic classes'],
  },
  {
    id: 2,
    title: 'Premium',
    price: 3500,
    duration: '3 Months',
    image_url: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b47?w=600&h=400&fit=crop',
    popular: true,
    features: ['Gym access', 'Unlimited classes', 'Progress tracking'],
  },
  {
    id: 3,
    title: 'Elite',
    price: 7500,
    duration: '6 Months',
    image_url: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&h=400&fit=crop',
    popular: false,
    features: ['Gym access', 'Unlimited classes', '1-on-1 session'],
  },
];

export const galleryImages = [
  { id: 1, type: 'gym', src: 'https://images.unsplash.com/photo-1583454110551-4a1b5e9f8d2c?w=900&h=700&fit=crop', caption: 'Modern training zone' },
  { id: 2, type: 'gym', src: 'https://images.unsplash.com/photo-1517964603305-7a61f74f5f5b?w=900&h=700&fit=crop', caption: 'Strength equipment' },
  { id: 3, type: 'transformation', src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&h=700&fit=crop', caption: 'Consistency pays off' },
  { id: 4, type: 'transformation', src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&h=700&fit=crop', caption: 'Mindset shift' },
  { id: 5, type: 'gym', src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&h=700&fit=crop', caption: 'Cardio + conditioning' },
  { id: 6, type: 'transformation', src: 'https://images.unsplash.com/photo-1526401485004-2aa7f3b39c5a?w=900&h=700&fit=crop', caption: 'Lean gains' },
];

export const blogPosts = [
  {
    id: 1,
    category: 'Nutrition',
    title: 'Protein 101: How Much Do You Need?',
    excerpt: 'Understand daily protein targets, timing, and simple food swaps.',
    image: 'https://images.unsplash.com/photo-1554658243-8c3d8c5bbd5b?w=1200&h=800&fit=crop',
    date: '2025-05-10',
    author: 'Coach Ahtisham',
    readTime: '6 min',
  },
  {
    id: 2,
    category: 'Training',
    title: 'Progressive Overload Without Burnout',
    excerpt: 'A practical approach to increase weight or reps safely week to week.',
    image: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?w=1200&h=800&fit=crop',
    date: '2025-04-28',
    author: 'Coach Ali',
    readTime: '7 min',
  },
  {
    id: 3,
    category: 'Mindset',
    title: 'Consistency Beats Intensity',
    excerpt: 'Build habits that last—so results show up even when motivation dips.',
    image: 'https://images.unsplash.com/photo-1517964603305-7a61f74f5f5b?w=1200&h=800&fit=crop',
    date: '2025-04-02',
    author: 'Admin Team',
    readTime: '5 min',
  },
];


export const userDashboard = {
  profile: {
    name: 'Mohammed Ali',
    membership: 'Premium',
    membershipExpiry: '2025-12-31',
    weight: 78,
    goal: 'Lose 6 kg',
  },
  workouts: [
    { day: 'Mon', exercise: 'Full Body Strength', completed: true },
    { day: 'Tue', exercise: 'Cardio + Core', completed: false },
    { day: 'Wed', exercise: 'Upper Body', completed: false },
    { day: 'Thu', exercise: 'Mobility Session', completed: true },
    { day: 'Fri', exercise: 'Lower Body', completed: false },
    { day: 'Sat', exercise: 'Active Recovery', completed: false },
    { day: 'Sun', exercise: 'Rest Day', completed: false },
  ],
  diet: [
    { meal: 'Breakfast', plan: 'Oats + berries + protein shake' },
    { meal: 'Lunch', plan: 'Chicken bowl with veggies' },
    { meal: 'Dinner', plan: 'Salmon + roasted potatoes' },
    { meal: 'Snacks', plan: 'Greek yogurt + nuts' },
  ],
  progress: [
    { week: 'Week 1', weight: 84, notes: 'Starting strong.' },
    { week: 'Week 2', weight: 82.5, notes: 'Better consistency.' },
    { week: 'Week 3', weight: 81, notes: 'More energy.' },
  ],
  attendance: [
    { date: '2025-05-01', duration: '60 min', checkIn: 'Yes' },
    { date: '2025-05-03', duration: '45 min', checkIn: 'Yes' },
    { date: '2025-05-05', duration: '60 min', checkIn: 'Yes' },
  ],
  payments: [
    { id: 'PMT-1021', date: '2025-04-01', description: 'Premium Membership', amount: 7500, status: 'Paid' },
    { id: 'PMT-0987', date: '2025-01-01', description: 'Premium Membership', amount: 3500, status: 'Paid' },
  ],
  // Booking list can be used by future integration
  bookings: [],
};

