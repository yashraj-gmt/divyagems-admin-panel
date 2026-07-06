const STORAGE_KEY = 'divyagems_reviews';

const INITIAL_REVIEWS = [
  {
    id: 'REV-2001',
    productId: 'PROD-9001',
    productName: 'Amethyst Uruguay Cluster',
    rating: 5,
    title: 'Absolutely Stunning Purple Clusters!',
    body: 'I bought this cluster for my nightstand. The depth of color is incredible, and it has a beautiful calming vibration. Came packaged very securely in bubble wrap. Highly recommend this store for authentic crystals.',
    userName: 'Priya S.',
    isVerifiedPurchase: true,
    helpfulCount: 12,
    isApproved: false,
    createdAt: '2026-07-02T15:30:00Z'
  },
  {
    id: 'REV-2002',
    productId: 'PROD-9002',
    productName: 'Clear Quartz Raw Point',
    rating: 4,
    title: 'Very clear crystal with great energy',
    body: 'Good sizing and clarity is decent. There are some minor internal fractures but that is normal for raw stones. Very nice energy booster for my meditation space.',
    userName: 'Arjun K.',
    isVerifiedPurchase: true,
    helpfulCount: 5,
    isApproved: true,
    createdAt: '2026-07-01T10:15:00Z'
  },
  {
    id: 'REV-2003',
    productId: 'PROD-9003',
    productName: 'Rose Quartz Polished Sphere',
    rating: 2,
    title: 'Slightly smaller than expected',
    body: 'The sphere is nicely polished but it feels lighter and smaller than the 80mm listed description. Color is pale pink, almost white under bright light. Delivery took longer than expected.',
    userName: 'Neha G.',
    isVerifiedPurchase: false,
    helpfulCount: 1,
    isApproved: false,
    createdAt: '2026-07-02T09:00:00Z'
  },
  {
    id: 'REV-2004',
    productId: 'PROD-9004',
    productName: 'Citrine Tumbled Stones',
    rating: 5,
    title: 'Bright and joyful citrine tumbled crystals!',
    body: 'Genuine heat-treated amethyst-style citrine, beautifully tumbled with high gloss. Put them in my money bowl and they bring such a vibrant solar plexus energy to the room. Extremely satisfied.',
    userName: 'Karan M.',
    isVerifiedPurchase: true,
    helpfulCount: 8,
    isApproved: true,
    createdAt: '2026-06-30T14:22:00Z'
  },
  {
    id: 'REV-2005',
    productId: 'PROD-9001',
    productName: 'Amethyst Uruguay Cluster',
    rating: 5,
    title: 'Best amethyst purchase ever',
    body: 'The crystals are deep dark violet and shine beautifully. No broken teeth. Worth every rupee! Will buy again.',
    userName: 'Shalini N.',
    isVerifiedPurchase: true,
    helpfulCount: 3,
    isApproved: false,
    createdAt: '2026-07-03T11:45:00Z'
  },
  {
    id: 'REV-2006',
    productId: 'PROD-9005',
    productName: 'Black Tourmaline Protection Shield',
    rating: 5,
    title: 'Excellent grounding raw black tourmaline',
    body: 'Substantial weight, raw and rugged as described. I placed it at the entrance of my house. Perfect for blocking negative vibes. Delivery was very fast.',
    userName: 'Amit V.',
    isVerifiedPurchase: true,
    helpfulCount: 6,
    isApproved: true,
    createdAt: '2026-06-28T16:10:00Z'
  },
  {
    id: 'REV-2007',
    productId: 'PROD-9002',
    productName: 'Clear Quartz Raw Point',
    rating: 3,
    title: 'Decent raw crystal',
    body: 'It is okay. A bit cloudy and smaller than the listing photos. It does have a nice natural shape though.',
    userName: 'Rohan P.',
    isVerifiedPurchase: false,
    helpfulCount: 0,
    isApproved: false,
    createdAt: '2026-07-02T18:05:00Z'
  },
  {
    id: 'REV-2008',
    productId: 'PROD-9006',
    productName: 'Selenite Cleansing Plate',
    rating: 5,
    title: 'Perfect for charging my crystal jewelry',
    body: 'Beautiful satin spar selenite slab, nicely engraved with a flower of life grid. I place my rings and bracelets on it overnight. Great item!',
    userName: 'Emily D.',
    isVerifiedPurchase: true,
    helpfulCount: 14,
    isApproved: true,
    createdAt: '2026-06-25T13:40:00Z'
  }
];

export const reviewService = {
  getAll: async (params = {}) => {
    // Simulate delay
    await new Promise(r => setTimeout(r, 350));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    let reviewsList;
    if (!rawData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_REVIEWS));
      reviewsList = [...INITIAL_REVIEWS];
    } else {
      reviewsList = JSON.parse(rawData);
    }
    
    let filtered = [...reviewsList];
    
    // 1. Filter: isApproved (tab-based check)
    // params.isApproved can be true (Approved tab), false (Pending tab), or undefined (All tab)
    if (params.isApproved !== undefined) {
      filtered = filtered.filter(r => r.isApproved === params.isApproved);
    }
    
    // 2. Filter: Search (Product Name or Reviewer Name)
    if (params.search) {
      const q = params.search.trim().toLowerCase();
      filtered = filtered.filter(
        r => 
          r.productName.toLowerCase().includes(q) || 
          r.userName.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q)
      );
    }
    
    // 3. Sort (Default by createdAt desc)
    const sortBy = params.sortBy || 'createdAt';
    const sortDir = params.sortDir || 'desc';
    const isAsc = sortDir === 'asc';
    
    filtered.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      
      if (sortBy === 'createdAt') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      } else if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }
      
      if (valA < valB) return isAsc ? -1 : 1;
      if (valA > valB) return isAsc ? 1 : -1;
      return 0;
    });
    
    // 4. Paginate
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
  
  approve: async (id) => {
    // Simulate delay
    await new Promise(r => setTimeout(r, 400));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) throw new Error('No reviews found');
    
    const reviewsList = JSON.parse(rawData);
    const index = reviewsList.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Review not found');
    
    reviewsList[index].isApproved = true;
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviewsList));
    return reviewsList[index];
  },
  
  delete: async (id) => {
    // Simulate delay
    await new Promise(r => setTimeout(r, 400));
    
    let rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) throw new Error('No reviews found');
    
    const reviewsList = JSON.parse(rawData);
    const filteredList = reviewsList.filter(r => r.id !== id);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredList));
    return true;
  },
  
  getPendingCount: async () => {
    let rawData = localStorage.getItem(STORAGE_KEY);
    let reviewsList = rawData ? JSON.parse(rawData) : INITIAL_REVIEWS;
    return reviewsList.filter(r => !r.isApproved).length;
  }
};
