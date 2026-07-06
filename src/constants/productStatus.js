export const ProductStatusEnum = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
};

export const ProductStatusDetails = {
  [ProductStatusEnum.DRAFT]: { label: 'Draft', color: 'bg-gray-100 text-gray-800' },
  [ProductStatusEnum.ACTIVE]: { label: 'Active', color: 'bg-green-100 text-green-800' },
  [ProductStatusEnum.INACTIVE]: { label: 'Inactive', color: 'bg-red-100 text-red-800' },
  [ProductStatusEnum.OUT_OF_STOCK]: { label: 'Out of Stock', color: 'bg-amber-100 text-amber-800' },
};
