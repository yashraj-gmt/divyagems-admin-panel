const STORAGE_KEY = 'divyagems_categories';

const INITIAL_CATEGORIES = [
  { 
    id: '1', 
    name: 'Healing Crystals', 
    slug: 'healing-crystals', 
    description: 'Natural raw crystals for energy healing, meditation, and spiritual balance.', 
    imageUrl: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 1, 
    isActive: true, 
    productsCount: 15 
  },
  { 
    id: '11', 
    name: 'Amethyst', 
    slug: 'amethyst', 
    description: 'Purple quartz crystals for calming, spiritual growth, and high vibration.', 
    imageUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 2, 
    isActive: true, 
    productsCount: 8 
  },
  { 
    id: '12', 
    name: 'Quartz', 
    slug: 'quartz', 
    description: 'Clear quartz crystals for amplification, intention, and energy clearing.', 
    imageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 3, 
    isActive: true, 
    productsCount: 5 
  },
  { 
    id: '13', 
    name: 'Selenite', 
    slug: 'selenite', 
    description: 'Pristine white selenite slabs and wands for clearing space and charging gems.', 
    imageUrl: '', 
    displayOrder: 4, 
    isActive: true, 
    productsCount: 2 
  },
  { 
    id: '2', 
    name: 'Gemstone Spheres', 
    slug: 'gemstone-spheres', 
    description: 'Perfectly polished crystal spheres for home decor, meditation, and feng shui.', 
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 5, 
    isActive: true, 
    productsCount: 4 
  },
  { 
    id: '21', 
    name: 'Rose Quartz Sphere', 
    slug: 'rose-quartz-sphere', 
    description: 'Soft pink rose quartz sphere to attract love, compassion, and emotional healing.', 
    imageUrl: '', 
    displayOrder: 6, 
    isActive: true, 
    productsCount: 2 
  },
  { 
    id: '22', 
    name: 'Clear Quartz Sphere', 
    slug: 'clear-quartz-sphere', 
    description: 'Crystal sphere carved from clear quartz crystal.', 
    imageUrl: '', 
    displayOrder: 7, 
    isActive: false, 
    productsCount: 2 
  },
  { 
    id: '3', 
    name: 'Tumbled Stones', 
    slug: 'tumbled-stones', 
    description: 'Small polished crystals pocket-stones suitable for grids and chakra therapies.', 
    imageUrl: 'https://images.unsplash.com/photo-1615111784767-4d7c415f3ec7?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 8, 
    isActive: true, 
    productsCount: 50 
  },
  { 
    id: '31', 
    name: 'Citrine Tumbled', 
    slug: 'citrine-tumbled', 
    description: 'Glistening golden citrine tumbled stones for wealth, success, and positive energy.', 
    imageUrl: '', 
    displayOrder: 9, 
    isActive: true, 
    productsCount: 25 
  },
  { 
    id: '4', 
    name: 'Pendants', 
    slug: 'pendants', 
    description: 'Beautiful wearable crystal pendants and necklaces wire-wrapped in silver.', 
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&auto=format&fit=crop&q=60', 
    displayOrder: 10, 
    isActive: true, 
    productsCount: 65 
  },
  { 
    id: '41', 
    name: 'Lapis Lazuli Pendant', 
    slug: 'lapis-lazuli-pendant', 
    description: 'Deep blue lapis lazuli pendant with golden pyrite inclusions.', 
    imageUrl: '', 
    displayOrder: 11, 
    isActive: true, 
    productsCount: 30 
  }
];

export const categoryService = {
  getAll: async () => {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 300));
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES));
      return INITIAL_CATEGORIES;
    }
    return JSON.parse(data);
  },
  
  saveAll: (categories) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  },
  
  create: async (categoryData) => {
    await new Promise(r => setTimeout(r, 400));
    const categories = await categoryService.getAll();
    
    // Auto-generate slug if empty
    let slug = categoryData.slug?.trim();
    if (!slug) {
      slug = categoryData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    const newCategory = {
      ...categoryData,
      id: Math.random().toString(36).substring(2, 9),
      slug,
      productsCount: 0,
      imageUrl: categoryData.imageUrl || '',
      displayOrder: Number(categoryData.displayOrder) || 0
    };
    
    categories.push(newCategory);
    categoryService.saveAll(categories);
    return newCategory;
  },
  
  update: async (id, categoryData) => {
    await new Promise(r => setTimeout(r, 400));
    const categories = await categoryService.getAll();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Category not found');
    
    // Auto-generate slug if empty
    let slug = categoryData.slug?.trim();
    if (!slug) {
      slug = categoryData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }

    categories[index] = {
      ...categories[index],
      ...categoryData,
      slug,
      displayOrder: Number(categoryData.displayOrder) || 0
    };
    
    categoryService.saveAll(categories);
    return categories[index];
  },
  
  delete: async (id) => {
    await new Promise(r => setTimeout(r, 400));
    const categories = await categoryService.getAll();
    const target = categories.find(c => c.id === id);
    if (!target) throw new Error('Category not found');
    
    // Check if category has products
    const hasProducts = target.productsCount > 0;
    
    if (hasProducts) {
      const error = new Error('Cannot delete category');
      error.status = 400;
      error.hasProducts = true;
      error.productsCount = target.productsCount;
      throw error;
    }
    
    const filtered = categories.filter(c => c.id !== id);
    categoryService.saveAll(filtered);
    return true;
  },
  
  toggleStatus: async (id) => {
    await new Promise(r => setTimeout(r, 300));
    const categories = await categoryService.getAll();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Category not found');
    
    categories[index].isActive = !categories[index].isActive;
    categoryService.saveAll(categories);
    return categories[index];
  }
};
