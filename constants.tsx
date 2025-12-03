import { TripPackage, Category, User, Booking, Agency, AdminPayout, AdminBookingDetail, AgencyBookingDetail } from './types';

// Helper to generate rich data for existing mocks
const enrichPackage = (pkg: TripPackage, index: number): TripPackage => ({
  ...pkg,
  images: [
    pkg.imageUrl,
    `https://picsum.photos/800/600?random=${index + 10}`,
    `https://picsum.photos/800/600?random=${index + 20}`,
    `https://picsum.photos/800/600?random=${index + 30}`,
    `https://picsum.photos/800/600?random=${index + 40}`,
  ],
  longDescription: `Experience the ultimate journey in ${pkg.location}. This carefully curated package combines adventure, culture, and relaxation. You will explore hidden gems, taste authentic local cuisine, and stay in comfortable, hand-picked accommodations. Whether you are an adrenaline junkie or looking for a peaceful escape, this trip offers something for everyone.`,
  itinerary: [
    { day: 1, title: 'Arrival & Welcome Dinner', description: 'Arrive at the airport and transfer to your hotel. Meet your guide and fellow travelers for a traditional welcome dinner.' },
    { day: 2, title: 'City Tour & Cultural Immersion', description: 'Visit historical landmarks, ancient temples, and bustling markets. Learn about the local history and traditions from an expert guide.' },
    { day: 3, title: 'Adventure & Exploration', description: 'Head out into nature for a day of hiking, swimming, or sightseeing. Enjoy a picnic lunch with breathtaking views.' },
    { day: 4, title: 'Leisure & Departure', description: 'Enjoy a free morning to shop for souvenirs or relax at a cafe before your transfer to the airport for your flight home.' },
  ],
  inclusions: [
    '3 Nights Accommodation',
    'Daily Breakfast & Welcome Dinner',
    'Airport Transfers',
    'English-speaking Guide',
    'Entrance Fees to all attractions'
  ],
  exclusions: [
    'International Flights',
    'Travel Insurance',
    'Personal Expenses',
    'Tips for guide and driver'
  ],
  agency: {
    name: 'Wanderlust Travels',
    logo: `https://ui-avatars.com/api/?name=Wanderlust+Travels&background=0D8ABC&color=fff`,
    rating: 4.9,
    verified: true,
    joined: '2018'
  },
  reviewsList: [
    { id: 'r1', author: 'Sarah Jenkins', date: 'Oct 2023', rating: 5, content: 'Absolutely amazing experience! The guide was knowledgeable and the itinerary was perfect.', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: 'r2', author: 'Michael Chen', date: 'Sep 2023', rating: 4, content: 'Great trip overall. The hotels were nice, but the bus ride on day 2 was a bit long.', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: 'r3', author: 'Emma Wilson', date: 'Aug 2023', rating: 5, content: 'Highlight of my year. Highly recommended for solo travelers!', avatar: 'https://i.pravatar.cc/150?u=3' }
  ]
});

export const MOCK_PACKAGES: TripPackage[] = [
  {
    id: '1',
    title: 'Hidden Bali Swing & Waterfall Tour',
    location: 'Bali, Indonesia',
    price: 120,
    currency: '$',
    rating: 4.8,
    reviews: 234,
    duration: '1 Day',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    tags: ['Adventure', 'Nature'],
    shortDescription: 'Experience the thrill of the jungle swing and explore hidden waterfalls in this day tour.'
  },
  {
    id: '2',
    title: 'Santorini Sunset Catamaran Cruise',
    location: 'Santorini, Greece',
    price: 180,
    currency: '$',
    rating: 4.9,
    reviews: 890,
    duration: '5 Hours',
    imageUrl: 'https://picsum.photos/400/300?random=2',
    tags: ['Luxury', 'Romantic'],
    shortDescription: 'Sail across the caldera while enjoying a gourmet dinner and the world-famous sunset.'
  },
  {
    id: '3',
    title: 'Swiss Alps Hiking Adventure',
    location: 'Interlaken, Switzerland',
    price: 450,
    currency: '$',
    rating: 4.7,
    reviews: 120,
    duration: '3 Days',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    tags: ['Trekking', 'Mountains'],
    shortDescription: 'Traverse breathtaking mountain trails and stay in authentic Swiss chalets.'
  }
];

// Combine and enrich
const BASE_PACKAGES = [
  ...MOCK_PACKAGES,
  {
    id: '4',
    title: 'Kyoto Ancient Temples & Tea Ceremony',
    location: 'Kyoto, Japan',
    price: 250,
    currency: '$',
    rating: 4.9,
    reviews: 450,
    duration: '2 Days',
    imageUrl: 'https://picsum.photos/400/300?random=4',
    tags: ['Culture', 'History'],
    shortDescription: 'Immerse yourself in Japanese tradition with private temple visits and an authentic tea ceremony.'
  },
  {
    id: '5',
    title: 'Amazon Rainforest Expedition',
    location: 'Manaus, Brazil',
    price: 890,
    currency: '$',
    rating: 4.6,
    reviews: 85,
    duration: '5 Days',
    imageUrl: 'https://picsum.photos/400/300?random=5',
    tags: ['Adventure', 'Wildlife'],
    shortDescription: 'Deep dive into the Amazon with expert guides to spot wildlife and camp in the jungle.'
  },
  {
    id: '6',
    title: 'Maldives Luxury Water Villa Escape',
    location: 'Male, Maldives',
    price: 2200,
    currency: '$',
    rating: 5.0,
    reviews: 310,
    duration: '7 Days',
    imageUrl: 'https://picsum.photos/400/300?random=6',
    tags: ['Honeymoon', 'Beach', 'Luxury'],
    shortDescription: 'Ultimate relaxation in a private overwater villa with all-inclusive dining and spa treatments.'
  }
];

export const ALL_PACKAGES: TripPackage[] = BASE_PACKAGES.map(enrichPackage);

export const CATEGORIES: Category[] = [
  { id: '1', label: 'Adventure' },
  { id: '2', label: 'Trekking' },
  { id: '3', label: 'Beach' },
  { id: '4', label: 'Honeymoon' },
  { id: '5', label: 'Family' },
  { id: '6', label: 'City Tours' },
];

// --- Mock Dashboard Data ---

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  phone: '+1 555 123 4567',
  country: 'United States',
  avatar: 'https://i.pravatar.cc/300?u=alex'
};

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    reference: 'TRIP-837291',
    packageId: '1',
    packageTitle: 'Hidden Bali Swing & Waterfall Tour',
    packageImage: 'https://picsum.photos/400/300?random=1',
    date: '2023-12-15',
    bookingDate: '2023-11-20',
    guests: 2,
    totalPrice: 264, // 120*2 + 10%
    currency: '$',
    status: 'upcoming',
    paymentStatus: 'paid',
    travelers: [
      { id: 't1', firstName: 'Alex', lastName: 'Johnson', age: '32', gender: 'male', nationality: 'us' },
      { id: 't2', firstName: 'Emily', lastName: 'Johnson', age: '29', gender: 'female', nationality: 'us' }
    ]
  },
  {
    id: 'b2',
    reference: 'TRIP-992811',
    packageId: '4',
    packageTitle: 'Kyoto Ancient Temples & Tea Ceremony',
    packageImage: 'https://picsum.photos/400/300?random=4',
    date: '2023-10-05',
    bookingDate: '2023-09-01',
    guests: 1,
    totalPrice: 275,
    currency: '$',
    status: 'completed',
    paymentStatus: 'paid',
    travelers: [
      { id: 't1', firstName: 'Alex', lastName: 'Johnson', age: '32', gender: 'male', nationality: 'us' }
    ]
  },
  {
    id: 'b3',
    reference: 'TRIP-110293',
    packageId: '2',
    packageTitle: 'Santorini Sunset Catamaran Cruise',
    packageImage: 'https://picsum.photos/400/300?random=2',
    date: '2023-08-15',
    bookingDate: '2023-08-01',
    guests: 2,
    totalPrice: 396,
    currency: '$',
    status: 'cancelled',
    paymentStatus: 'refunded',
    travelers: [
      { id: 't1', firstName: 'Alex', lastName: 'Johnson', age: '32', gender: 'male', nationality: 'us' },
      { id: 't2', firstName: 'Emily', lastName: 'Johnson', age: '29', gender: 'female', nationality: 'us' }
    ]
  }
];

// --- Mock Agency Data ---

export const MOCK_AGENCY_PROFILE = {
  name: 'Wanderlust Travels',
  email: 'contact@wanderlust.com',
  logo: 'https://ui-avatars.com/api/?name=Wanderlust+Travels&background=059669&color=fff',
  joined: '2018'
};

export const MOCK_AGENCY_STATS = {
  totalPackages: 12,
  upcomingBookings: 45,
  monthlyEarnings: 12450,
  pendingApprovals: 2
};

export const MOCK_AGENCY_RECENT_BOOKINGS = [
  { id: 'ab1', customer: 'Alice Smith', package: 'Hidden Bali Swing', date: 'Dec 15, 2023', status: 'confirmed', amount: '$264' },
  { id: 'ab2', customer: 'John Doe', package: 'Santorini Sunset', date: 'Dec 18, 2023', status: 'pending', amount: '$396' },
  { id: 'ab3', customer: 'Robert Fox', package: 'Kyoto Temples', date: 'Dec 20, 2023', status: 'confirmed', amount: '$550' },
  { id: 'ab4', customer: 'Emily Blunt', package: 'Amazon Expedition', date: 'Jan 05, 2024', status: 'cancelled', amount: '$0' },
  { id: 'ab5', customer: 'Michael Jordan', package: 'Swiss Alps Hiking', date: 'Jan 10, 2024', status: 'confirmed', amount: '$450' },
];

export const MOCK_AGENCY_PACKAGES: TripPackage[] = [
  { ...ALL_PACKAGES[0], status: 'published' },
  { ...ALL_PACKAGES[1], status: 'published' },
  { ...ALL_PACKAGES[3], status: 'published' },
  { 
    id: 'draft1',
    title: 'Patagonia Glaciers Trek (Draft)',
    location: 'El Calafate, Argentina',
    price: 1200,
    currency: '$',
    rating: 0,
    reviews: 0,
    duration: '5 Days',
    imageUrl: 'https://picsum.photos/400/300?random=draft1',
    tags: ['Trekking', 'Nature'],
    shortDescription: 'Working on a new itinerary for the Perito Moreno Glacier.',
    status: 'draft'
  },
  { 
    id: 'sub1',
    title: 'Vietnam Street Food Tour',
    location: 'Hanoi, Vietnam',
    price: 85,
    currency: '$',
    rating: 0,
    reviews: 0,
    duration: '4 Hours',
    imageUrl: 'https://picsum.photos/400/300?random=sub1',
    tags: ['Food', 'Culture'],
    shortDescription: 'A culinary journey through the old quarter.',
    status: 'submitted'
  }
];

export const MOCK_AGENCY_ALL_BOOKINGS: AgencyBookingDetail[] = [
  {
    id: 'ab1',
    reference: 'BK-77281',
    packageId: '1',
    packageTitle: 'Hidden Bali Swing & Waterfall Tour',
    packageImage: 'https://picsum.photos/400/300?random=1',
    date: '2023-12-15',
    bookingDate: '2023-11-20',
    guests: 2,
    totalPrice: 264,
    currency: '$',
    status: 'confirmed',
    paymentStatus: 'paid',
    customerName: 'Alice Smith',
    customerEmail: 'alice.smith@example.com',
    customerPhone: '+1 555 987 6543',
    customerAvatar: 'https://i.pravatar.cc/150?u=alice',
    travelers: [
      { id: 't1', firstName: 'Alice', lastName: 'Smith', age: '28', gender: 'female', nationality: 'us' },
      { id: 't2', firstName: 'Bob', lastName: 'Smith', age: '30', gender: 'male', nationality: 'us' }
    ]
  },
  {
    id: 'ab2',
    reference: 'BK-33921',
    packageId: '2',
    packageTitle: 'Santorini Sunset Catamaran Cruise',
    packageImage: 'https://picsum.photos/400/300?random=2',
    date: '2023-12-18',
    bookingDate: '2023-12-01',
    guests: 1,
    totalPrice: 198, // 180 + 10%
    currency: '$',
    status: 'pending',
    paymentStatus: 'unpaid',
    customerName: 'John Doe',
    customerEmail: 'john.doe@example.com',
    customerPhone: '+1 555 111 2222',
    customerAvatar: 'https://i.pravatar.cc/150?u=john',
    travelers: [
      { id: 't1', firstName: 'John', lastName: 'Doe', age: '35', gender: 'male', nationality: 'uk' }
    ]
  },
  {
    id: 'ab3',
    reference: 'BK-11029',
    packageId: '4',
    packageTitle: 'Kyoto Ancient Temples',
    packageImage: 'https://picsum.photos/400/300?random=4',
    date: '2023-12-20',
    bookingDate: '2023-11-15',
    guests: 2,
    totalPrice: 550,
    currency: '$',
    status: 'confirmed',
    paymentStatus: 'paid',
    customerName: 'Robert Fox',
    customerEmail: 'robert.fox@example.com',
    customerPhone: '+1 555 444 3333',
    customerAvatar: 'https://i.pravatar.cc/150?u=robert',
    travelers: [
      { id: 't1', firstName: 'Robert', lastName: 'Fox', age: '40', gender: 'male', nationality: 'ca' },
      { id: 't2', firstName: 'Sarah', lastName: 'Fox', age: '38', gender: 'female', nationality: 'ca' }
    ]
  },
  {
    id: 'ab4',
    reference: 'BK-99221',
    packageId: '5',
    packageTitle: 'Amazon Rainforest Expedition',
    packageImage: 'https://picsum.photos/400/300?random=5',
    date: '2024-01-05',
    bookingDate: '2023-12-10',
    guests: 1,
    totalPrice: 979,
    currency: '$',
    status: 'cancelled',
    paymentStatus: 'refunded',
    customerName: 'Emily Blunt',
    customerEmail: 'emily.b@example.com',
    customerPhone: '+1 555 777 8888',
    customerAvatar: 'https://i.pravatar.cc/150?u=emily',
    travelers: [
      { id: 't1', firstName: 'Emily', lastName: 'Blunt', age: '29', gender: 'female', nationality: 'au' }
    ]
  },
  {
    id: 'ab5',
    reference: 'BK-55441',
    packageId: '3',
    packageTitle: 'Swiss Alps Hiking',
    packageImage: 'https://picsum.photos/400/300?random=3',
    date: '2024-01-10',
    bookingDate: '2023-12-05',
    guests: 1,
    totalPrice: 495,
    currency: '$',
    status: 'confirmed',
    paymentStatus: 'paid',
    customerName: 'Michael Jordan',
    customerEmail: 'mj@example.com',
    customerPhone: '+1 555 232 2323',
    customerAvatar: 'https://i.pravatar.cc/150?u=michael',
    travelers: [
      { id: 't1', firstName: 'Michael', lastName: 'Jordan', age: '45', gender: 'male', nationality: 'us' }
    ]
  },
  {
    id: 'ab6',
    reference: 'BK-66778',
    packageId: '6',
    packageTitle: 'Maldives Luxury Water Villa',
    packageImage: 'https://picsum.photos/400/300?random=6',
    date: '2023-09-10',
    bookingDate: '2023-08-01',
    guests: 2,
    totalPrice: 4840,
    currency: '$',
    status: 'completed',
    paymentStatus: 'paid',
    customerName: 'David Kim',
    customerEmail: 'david.kim@example.com',
    customerPhone: '+82 10 1234 5678',
    customerAvatar: 'https://i.pravatar.cc/150?u=david',
    travelers: [
      { id: 't1', firstName: 'David', lastName: 'Kim', age: '31', gender: 'male', nationality: 'kr' },
      { id: 't2', firstName: 'Ji-oo', lastName: 'Kim', age: '29', gender: 'female', nationality: 'kr' }
    ]
  }
];

// --- Mock Payout Data ---

export const MOCK_AGENCY_PAYOUTS = [
  { id: 'po_10293', amount: 1450.00, status: 'paid', date: 'Oct 01, 2023', method: 'Bank Transfer •••• 4432' },
  { id: 'po_10294', amount: 2100.50, status: 'paid', date: 'Nov 01, 2023', method: 'Bank Transfer •••• 4432' },
  { id: 'po_10295', amount: 1850.00, status: 'processing', date: 'Dec 01, 2023', method: 'Bank Transfer •••• 4432' },
];

export const MOCK_AGENCY_EARNINGS_HISTORY = [
  { month: 'Jan', amount: 1200 },
  { month: 'Feb', amount: 1900 },
  { month: 'Mar', amount: 1500 },
  { month: 'Apr', amount: 2200 },
  { month: 'May', amount: 2800 },
  { month: 'Jun', amount: 2600 },
  { month: 'Jul', amount: 3200 },
  { month: 'Aug', amount: 3800 },
  { month: 'Sep', amount: 2500 },
  { month: 'Oct', amount: 1450 },
  { month: 'Nov', amount: 2100 },
  { month: 'Dec', amount: 1850 },
];

// --- Mock Super Admin Data ---

export const MOCK_ADMIN_PROFILE = {
  name: 'Super Admin',
  email: 'admin@tripgenie.com',
  logo: 'https://ui-avatars.com/api/?name=Super+Admin&background=1e293b&color=fff',
  joined: '2023'
};

export const MOCK_ADMIN_STATS = {
  totalUsers: 8450,
  totalAgencies: 142,
  totalPackages: 890,
  totalBookings: 12500,
  totalRevenue: 3450000,
  pendingApprovals: 5
};

export const MOCK_PENDING_APPROVALS = [
  { id: 'pa1', type: 'agency', name: 'Nomad Adventures', date: '2 hours ago', status: 'pending' },
  { id: 'pa2', type: 'package', name: 'Tokyo Street Food Tour', agency: 'Japan Travels', date: '5 hours ago', status: 'pending' },
  { id: 'pa3', type: 'package', name: 'Alps Ski Resort', agency: 'Swiss Tours', date: '1 day ago', status: 'pending' },
  { id: 'pa4', type: 'agency', name: 'Desert Safari Co.', date: '2 days ago', status: 'pending' },
  { id: 'pa5', type: 'dispute', name: 'Booking #99281 Refund Request', user: 'John Doe', date: '3 hours ago', status: 'pending' },
];

export const MOCK_PLATFORM_REVENUE = [
  { month: 'Jan', amount: 120000 },
  { month: 'Feb', amount: 145000 },
  { month: 'Mar', amount: 138000 },
  { month: 'Apr', amount: 180000 },
  { month: 'May', amount: 210000 },
  { month: 'Jun', amount: 240000 },
  { month: 'Jul', amount: 290000 },
  { month: 'Aug', amount: 310000 },
  { month: 'Sep', amount: 280000 },
  { month: 'Oct', amount: 300000 },
  { month: 'Nov', amount: 320000 },
  { month: 'Dec', amount: 345000 },
];

export const MOCK_ALL_AGENCIES: Agency[] = [
  {
    id: 'ag_1',
    name: 'Wanderlust Travels',
    owner: 'Sarah Jenkins',
    email: 'contact@wanderlust.com',
    status: 'approved',
    joined: '2018-03-12',
    location: 'San Francisco, CA',
    logo: `https://ui-avatars.com/api/?name=Wanderlust+Travels&background=0D8ABC&color=fff`,
    packagesCount: 12,
    rating: 4.9,
    verified: true,
    documents: [
      { name: 'Business License.pdf', url: '#', type: 'pdf' },
      { name: 'ID_Sarah_Jenkins.png', url: '#', type: 'image' }
    ]
  },
  {
    id: 'ag_2',
    name: 'Nomad Adventures',
    owner: 'Mike Ross',
    email: 'mike@nomadadv.com',
    status: 'pending',
    joined: '2023-11-05',
    location: 'Denver, CO',
    logo: `https://ui-avatars.com/api/?name=Nomad+Adventures&background=f59e0b&color=fff`,
    packagesCount: 0,
    rating: 0,
    verified: false,
    documents: [
      { name: 'Incorporation_Doc.pdf', url: '#', type: 'pdf' }
    ]
  },
  {
    id: 'ag_3',
    name: 'Global Treks',
    owner: 'Jessica Pearson',
    email: 'jessica@globaltreks.com',
    status: 'approved',
    joined: '2020-06-22',
    location: 'New York, NY',
    logo: `https://ui-avatars.com/api/?name=Global+Treks&background=10b981&color=fff`,
    packagesCount: 8,
    rating: 4.7,
    verified: true,
    documents: []
  },
  {
    id: 'ag_4',
    name: 'Desert Safari Co.',
    owner: 'Ahmed Khan',
    email: 'ahmed@desertsafari.com',
    status: 'pending',
    joined: '2023-11-20',
    location: 'Dubai, UAE',
    logo: `https://ui-avatars.com/api/?name=Desert+Safari&background=f59e0b&color=fff`,
    packagesCount: 2,
    rating: 0,
    verified: false,
    documents: [
      { name: 'Trade_License.pdf', url: '#', type: 'pdf' },
      { name: 'Passport.jpg', url: '#', type: 'image' }
    ]
  },
  {
    id: 'ag_5',
    name: 'Scammy Tours',
    owner: 'Jimmy McGill',
    email: 'jimmy@lwyrup.com',
    status: 'rejected',
    joined: '2023-10-01',
    location: 'Albuquerque, NM',
    logo: `https://ui-avatars.com/api/?name=Scammy+Tours&background=ef4444&color=fff`,
    packagesCount: 0,
    rating: 0,
    verified: false,
    documents: []
  },
  {
    id: 'ag_6',
    name: 'Alpine Wonders',
    owner: 'Heidi Klum',
    email: 'info@alpinewonders.ch',
    status: 'approved',
    joined: '2019-01-15',
    location: 'Zurich, Switzerland',
    logo: `https://ui-avatars.com/api/?name=Alpine+Wonders&background=0D8ABC&color=fff`,
    packagesCount: 15,
    rating: 4.9,
    verified: true,
    documents: []
  }
];

export const MOCK_ADMIN_BOOKINGS: AdminBookingDetail[] = [
  { ...MOCK_AGENCY_ALL_BOOKINGS[0], agencyName: 'Wanderlust Travels', id: 'admin_bk_1' },
  { ...MOCK_AGENCY_ALL_BOOKINGS[1], agencyName: 'Santorini Sails', id: 'admin_bk_2' },
  { ...MOCK_AGENCY_ALL_BOOKINGS[2], agencyName: 'Kyoto Cultural Tours', id: 'admin_bk_3' },
  { 
    ...MOCK_AGENCY_ALL_BOOKINGS[3], 
    agencyName: 'Amazon Explorers', 
    id: 'admin_bk_4',
    status: 'failed',
    paymentStatus: 'failed'
  },
  { ...MOCK_AGENCY_ALL_BOOKINGS[4], agencyName: 'Alpine Wonders', id: 'admin_bk_5' },
  { ...MOCK_AGENCY_ALL_BOOKINGS[5], agencyName: 'Maldives Luxury', id: 'admin_bk_6' }
];

// --- Mock Admin Payouts ---

export const MOCK_ADMIN_PAYOUTS: AdminPayout[] = [
  {
    id: 'po_99881',
    agencyName: 'Wanderlust Travels',
    agencyId: 'ag_1',
    amount: 2450.00,
    commission: 272.00,
    grossTotal: 2722.00,
    status: 'pending',
    date: 'Dec 15, 2023',
    method: 'Bank Transfer',
    bookingsCount: 8,
    bankDetails: { bankName: 'Chase', last4: '8832' }
  },
  {
    id: 'po_99882',
    agencyName: 'Global Treks',
    agencyId: 'ag_3',
    amount: 1890.50,
    commission: 210.00,
    grossTotal: 2100.50,
    status: 'paid',
    date: 'Dec 01, 2023',
    method: 'Stripe Connect',
    bookingsCount: 5,
    bankDetails: { bankName: 'Stripe', last4: '4242' }
  },
  {
    id: 'po_99883',
    agencyName: 'Alpine Wonders',
    agencyId: 'ag_6',
    amount: 4500.00,
    commission: 500.00,
    grossTotal: 5000.00,
    status: 'processing',
    date: 'Dec 14, 2023',
    method: 'Bank Transfer',
    bookingsCount: 12,
    bankDetails: { bankName: 'UBS', last4: '1122' }
  },
  {
    id: 'po_99884',
    agencyName: 'Nomad Adventures',
    agencyId: 'ag_2',
    amount: 120.00,
    commission: 13.00,
    grossTotal: 133.00,
    status: 'failed',
    date: 'Nov 15, 2023',
    method: 'Bank Transfer',
    bookingsCount: 1,
    bankDetails: { bankName: 'Wells Fargo', last4: '0000' }
  },
  {
    id: 'po_99885',
    agencyName: 'Wanderlust Travels',
    agencyId: 'ag_1',
    amount: 3200.00,
    commission: 355.00,
    grossTotal: 3555.00,
    status: 'paid',
    date: 'Nov 01, 2023',
    method: 'Bank Transfer',
    bookingsCount: 10,
    bankDetails: { bankName: 'Chase', last4: '8832' }
  }
];

export const MOCK_PAYOUT_STATS = {
  pendingTotal: 6950.00,
  paidTotal: 154500.00,
  failedTotal: 120.00,
  pendingCount: 2,
  paidCount: 145,
  failedCount: 1
};