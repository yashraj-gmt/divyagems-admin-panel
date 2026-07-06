const STORAGE_KEY = 'divyagems_users';
const ADMIN_PROFILE_KEY = 'divyagems_admin_profile';

const INITIAL_USERS = [
  {
    id: 'USR-1001',
    firstName: 'Arjun',
    lastName: 'Sharma',
    email: 'arjun.sharma@example.com',
    phone: '9876543210',
    alternatePhone: '9876543211',
    profileImageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=60',
    roles: ['CUSTOMER'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-01T10:00:00Z'
  },
  {
    id: 'USR-1002',
    firstName: 'Priya',
    lastName: 'Patel',
    email: 'priya.patel@example.com',
    phone: '9999988888',
    alternatePhone: '',
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=60',
    roles: ['CUSTOMER', 'STAFF'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-05T14:30:00Z'
  },
  {
    id: 'USR-1003',
    firstName: 'Rohan',
    lastName: 'Mehta',
    email: 'admin@divyagems.com',
    phone: '9876543210',
    alternatePhone: '',
    profileImageUrl: '',
    roles: ['ADMIN'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-05-15T09:15:00Z'
  },
  {
    id: 'USR-1004',
    firstName: 'Ananya',
    lastName: 'Sen',
    email: 'ananya.sen@example.com',
    phone: '9666655555',
    alternatePhone: '',
    profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format&fit=crop&q=60',
    roles: ['CUSTOMER'],
    isEmailVerified: false,
    isActive: true,
    createdAt: '2026-06-10T11:20:00Z'
  },
  {
    id: 'USR-1005',
    firstName: 'Kabir',
    lastName: 'Singh',
    email: 'kabir.singh@example.com',
    phone: '9555544444',
    alternatePhone: '',
    profileImageUrl: '',
    roles: ['CUSTOMER'],
    isEmailVerified: true,
    isActive: false,
    createdAt: '2026-06-12T16:00:00Z'
  },
  {
    id: 'USR-1006',
    firstName: 'Neha',
    lastName: 'Gupta',
    email: 'neha.gupta@example.com',
    phone: '9444433333',
    alternatePhone: '9444422222',
    profileImageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format&fit=crop&q=60',
    roles: ['CUSTOMER'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-14T08:45:00Z'
  },
  {
    id: 'USR-1007',
    firstName: 'Aditya',
    lastName: 'Rao',
    email: 'aditya.rao@example.com',
    phone: '9333322222',
    alternatePhone: '',
    profileImageUrl: '',
    roles: ['CUSTOMER'],
    isEmailVerified: false,
    isActive: false,
    createdAt: '2026-06-18T12:10:00Z'
  },
  {
    id: 'USR-1008',
    firstName: 'Vikram',
    lastName: 'Joshi',
    email: 'vikram.joshi@example.com',
    phone: '9222211111',
    alternatePhone: '',
    profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=60',
    roles: ['STAFF'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-20T10:30:00Z'
  },
  {
    id: 'USR-1009',
    firstName: 'Shalini',
    lastName: 'Nair',
    email: 'shalini.nair@example.com',
    phone: '9111100000',
    alternatePhone: '9111199999',
    profileImageUrl: '',
    roles: ['CUSTOMER'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-22T15:55:00Z'
  },
  {
    id: 'USR-10010',
    firstName: 'Amit',
    lastName: 'Varma',
    email: 'amit.varma@example.com',
    phone: '9000099999',
    alternatePhone: '',
    profileImageUrl: '',
    roles: ['CUSTOMER'],
    isEmailVerified: true,
    isActive: true,
    createdAt: '2026-06-25T11:40:00Z'
  }
];

const DEFAULT_ADMIN = {
  id: 'USR-1003',
  firstName: 'Rohan',
  lastName: 'Mehta',
  email: 'admin@divyagems.com',
  phone: '9876543210',
  alternatePhone: '',
  profileImageUrl: '',
  roles: ['ADMIN'],
  isEmailVerified: true,
  isActive: true,
  createdAt: '2026-05-15T09:15:00Z'
};

const syncUserListWithAdmin = (adminData) => {
  let rawData = localStorage.getItem(STORAGE_KEY);
  if (rawData) {
    const list = JSON.parse(rawData);
    const index = list.findIndex(u => u.id === adminData.id);
    if (index !== -1) {
      list[index] = {
        ...list[index],
        firstName: adminData.firstName,
        lastName: adminData.lastName,
        phone: adminData.phone,
        alternatePhone: adminData.alternatePhone,
        profileImageUrl: adminData.profileImageUrl
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  }
};

export const userService = {
  getAll: async (params = {}) => {
    await new Promise(r => setTimeout(r, 300));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    let usersList;
    if (!rawData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
      usersList = [...INITIAL_USERS];
    } else {
      usersList = JSON.parse(rawData);
    }
    
    let filtered = [...usersList];
    
    if (params.search) {
      const q = params.search.trim().toLowerCase();
      filtered = filtered.filter(
        u => 
          u.firstName.toLowerCase().includes(q) || 
          u.lastName.toLowerCase().includes(q) || 
          u.email.toLowerCase().includes(q)
      );
    }
    
    if (params.isActive !== undefined && params.isActive !== '') {
      const activeBool = params.isActive === 'true';
      filtered = filtered.filter(u => u.isActive === activeBool);
    }
    
    const sortBy = params.sortBy || 'createdAt';
    const sortDir = params.sortDir || 'desc';
    const isAsc = sortDir === 'asc';
    
    filtered.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      
      if (sortBy === 'createdAt') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      } else if (sortBy === 'name') {
        valA = `${a.firstName} ${a.lastName}`.toLowerCase();
        valB = `${b.firstName} ${b.lastName}`.toLowerCase();
      } else if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }
      
      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
    
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const items = filtered.slice(startIndex, endIndex);
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / limit);
    
    return {
      items,
      totalItems,
      page,
      totalPages,
      limit
    };
  },
  
  toggleActiveStatus: async (id) => {
    await new Promise(r => setTimeout(r, 400));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) throw new Error('No users found');
    
    const usersList = JSON.parse(rawData);
    const index = usersList.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');
    
    usersList[index].isActive = !usersList[index].isActive;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usersList));
    return usersList[index];
  },

  getCurrentProfile: async () => {
    await new Promise(r => setTimeout(r, 200));
    let rawAdmin = localStorage.getItem(ADMIN_PROFILE_KEY);
    if (!rawAdmin) {
      localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(DEFAULT_ADMIN));
      return { ...DEFAULT_ADMIN };
    }
    return JSON.parse(rawAdmin);
  },

  updateProfile: async (data) => {
    await new Promise(r => setTimeout(r, 400));
    let rawAdmin = localStorage.getItem(ADMIN_PROFILE_KEY);
    const admin = rawAdmin ? JSON.parse(rawAdmin) : { ...DEFAULT_ADMIN };
    
    admin.firstName = data.firstName;
    admin.lastName = data.lastName;
    admin.phone = data.phone;
    admin.alternatePhone = data.alternatePhone || '';

    localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(admin));
    syncUserListWithAdmin(admin);
    return admin;
  },

  updateProfileImage: async (profileImageUrl) => {
    await new Promise(r => setTimeout(r, 400));
    let rawAdmin = localStorage.getItem(ADMIN_PROFILE_KEY);
    const admin = rawAdmin ? JSON.parse(rawAdmin) : { ...DEFAULT_ADMIN };
    
    admin.profileImageUrl = profileImageUrl;
    
    localStorage.setItem(ADMIN_PROFILE_KEY, JSON.stringify(admin));
    syncUserListWithAdmin(admin);
    return admin;
  },

  changePassword: async (currentPassword, _newPassword) => {
    await new Promise(r => setTimeout(r, 600));
    // Hardcoded mock check matching standard admin123 developer password
    if (currentPassword !== 'admin123') {
      throw new Error('Current password is incorrect.');
    }
    return true;
  }
};
