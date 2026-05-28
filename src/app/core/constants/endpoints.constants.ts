/** API endpoint path builders. All paths are relative to the base URL defined in api.constants. */
export const endpoints = {
  /** Base path for product CRUD operations */
  products: '/bp/products',
  /** @param id - Product identifier */
  getById: (id: string) => `/bp/products/${id}`,
  /** @param id - Product identifier */
  update: (id: string) => `/bp/products/${id}`,
  /** @param id - Product identifier */
  delete: (id: string) => `/bp/products/${id}`,
  /** @param id - Product identifier to check */
  verifyId: (id: string) => `/bp/products/verification/${id}`,
} as const;
